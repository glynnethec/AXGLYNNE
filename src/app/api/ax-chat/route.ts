import { NextRequest } from 'next/server';
import { getBackendUrl } from '@/lib/backendUrl';
import type { ChatAttachment, ChatStreamEvent, CodeModeTrace } from '@/app/AX_chat/types';

export const runtime = 'nodejs';

interface RequestPayload {
  messages: Array<{
    role: 'user' | 'ai';
    content: string;
    attachments?: ChatAttachment[];
  }>;
  user_name?: string;
  code_mode?: boolean;
}

const MAX_CONTEXT_MESSAGES = 24;
const CODEMODE_TIMEOUT_MS = 12_000;
const AX_CORE_TIMEOUT_MS = 45_000;

function encodeSSE(event: ChatStreamEvent): Uint8Array {
  return new TextEncoder().encode(`data: ${JSON.stringify(event)}\n\n`);
}

function buildContextMessages(messages: RequestPayload['messages']) {
  const windowed =
    messages.length > MAX_CONTEXT_MESSAGES
      ? messages.slice(messages.length - MAX_CONTEXT_MESSAGES)
      : messages;

  return windowed
    .filter((msg) => msg && (msg.content?.trim() || (msg.attachments && msg.attachments.length > 0)))
    .map((msg) => {
      if (!msg.attachments || msg.attachments.length === 0) {
        return { role: msg.role, content: msg.content.trim() };
      }

      const attachmentBlock = msg.attachments
        .map((att) => `\n\n[Attached File: ${att.name} (${att.type || 'text/plain'})]\n\`\`\`\n${att.content}\n\`\`\``)
        .join('');

      return {
        role: msg.role,
        content: `${msg.content.trim()}${attachmentBlock}`,
      };
    });
}

function combineSignals(parent: AbortSignal, timeoutMs: number): AbortSignal {
  const timeoutSignal = AbortSignal.timeout(timeoutMs);
  if (typeof AbortSignal.any === 'function') {
    return AbortSignal.any([parent, timeoutSignal]);
  }
  return parent;
}

async function streamTextSmoothly(
  controller: ReadableStreamDefaultController<Uint8Array>,
  fullText: string,
  signal: AbortSignal
) {
  // Split into natural word/whitespace chunks so UI renders smoothly without blocking
  const tokens = fullText.match(/\S+\s*|\n+/g) || [fullText];
  const chunkSize = tokens.length > 180 ? 4 : 2;

  for (let i = 0; i < tokens.length; i += chunkSize) {
    if (signal.aborted) return;
    const slice = tokens.slice(i, i + chunkSize).join('');
    controller.enqueue(encodeSSE({ type: 'delta', text: slice }));
    await new Promise((resolve) => setTimeout(resolve, 14));
  }
}

export async function POST(req: NextRequest) {
  let payload: RequestPayload;
  try {
    payload = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON payload' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const authHeader = req.headers.get('authorization');
  const codeModeEnabled = payload.code_mode !== false;
  const enrichedMessages = buildContextMessages(payload.messages || []);
  const cloudflareCodeModeUrl = process.env.CLOUDFLARE_CODEMODE_URL?.replace(/\/+$/, '');
  const backendBase = getBackendUrl();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (evt: ChatStreamEvent) => {
        if (!req.signal.aborted) {
          controller.enqueue(encodeSSE(evt));
        }
      };

      try {
        send({ type: 'status', label: 'Analyzing prompt & context...' });

        // 1. Optional Cloudflare Code Mode Worker (when configured)
        let codeModeContext = '';
        if (codeModeEnabled && cloudflareCodeModeUrl) {
          const traceId = `cm_${Date.now()}`;
          const startTime = Date.now();

          send({ type: 'status', label: 'Executing MCP tools in Cloudflare Code Mode isolate...' });
          send({
            type: 'trace',
            trace: {
              id: traceId,
              title: 'Cloudflare Code Mode · V8 Isolate',
              status: 'running',
              mcpConnectors: ['codemode.search', 'codemode.execute'],
            },
          });

          try {
            const cmRes = await fetch(`${cloudflareCodeModeUrl}/execute`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                ...(authHeader ? { Authorization: authHeader } : {}),
              },
              body: JSON.stringify({
                messages: enrichedMessages,
                user_name: payload.user_name,
              }),
              signal: combineSignals(req.signal, CODEMODE_TIMEOUT_MS),
            });

            if (cmRes.ok) {
              const cmData = await cmRes.json();
              const durationMs = Date.now() - startTime;
              const completedTrace: CodeModeTrace = {
                id: traceId,
                title: 'Cloudflare Code Mode · V8 Isolate',
                status: 'success',
                code: cmData.code || undefined,
                mcpConnectors: cmData.connectors || ['mcp.codemode'],
                outputSummary: cmData.summary || 'Sandbox execution completed',
                durationMs,
              };
              send({ type: 'trace', trace: completedTrace });

              if (cmData.reply) {
                send({ type: 'status', label: 'Streaming response...' });
                await streamTextSmoothly(controller, cmData.reply, req.signal);
                send({ type: 'done' });
                controller.close();
                return;
              }

              if (cmData.context) {
                codeModeContext = `\n\n[Code Mode Sandbox Result]\n${typeof cmData.context === 'string' ? cmData.context : JSON.stringify(cmData.context)}`;
              }
            } else {
              send({
                type: 'trace',
                trace: {
                  id: traceId,
                  title: 'Cloudflare Code Mode · Fallback',
                  status: 'error',
                  outputSummary: `Worker returned HTTP ${cmRes.status}; falling back to AX Core.`,
                  durationMs: Date.now() - startTime,
                },
              });
            }
          } catch (cmErr: any) {
            if (cmErr?.name === 'AbortError') {
              controller.close();
              return;
            }
            send({
              type: 'trace',
              trace: {
                id: traceId,
                title: 'Cloudflare Code Mode · Fallback',
                status: 'error',
                outputSummary: 'Sandbox unreachable; routed directly to AX Core.',
                durationMs: Date.now() - startTime,
              },
            });
          }
        }

        // 2. Route to AX Core (GLYNNE_LOGIC_2026)
        send({ type: 'status', label: 'Synthesizing with AX Core...' });

        const finalMessages =
          codeModeContext && enrichedMessages.length > 0
            ? [
                ...enrichedMessages.slice(0, -1),
                {
                  ...enrichedMessages[enrichedMessages.length - 1],
                  content: `${enrichedMessages[enrichedMessages.length - 1].content}${codeModeContext}`,
                },
              ]
            : enrichedMessages;

        const upstreamRes = await fetch(`${backendBase}/api/chat`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(authHeader ? { Authorization: authHeader } : {}),
          },
          body: JSON.stringify({
            messages: finalMessages,
            user_name: payload.user_name,
            stream: true,
          }),
          signal: combineSignals(req.signal, AX_CORE_TIMEOUT_MS),
        });

        if (!upstreamRes.ok) {
          send({
            type: 'error',
            message: `AX Core returned HTTP ${upstreamRes.status}.`,
          });
          send({ type: 'done' });
          controller.close();
          return;
        }

        const contentType = upstreamRes.headers.get('content-type') || '';

        // If upstream natively returns SSE, forward its text deltas
        if (contentType.includes('text/event-stream') && upstreamRes.body) {
          const reader = upstreamRes.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';

          while (true) {
            const { value, done } = await reader.read();
            if (done || req.signal.aborted) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || '';

            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed.startsWith('data:')) continue;
              const raw = trimmed.slice(5).trim();
              if (raw === '[DONE]') continue;

              try {
                const parsed = JSON.parse(raw);
                const delta =
                  parsed?.delta ??
                  parsed?.reply ??
                  parsed?.choices?.[0]?.delta?.content ??
                  '';
                if (delta) {
                  send({ type: 'delta', text: delta });
                }
              } catch {
                if (raw) send({ type: 'delta', text: raw });
              }
            }
          }
          send({ type: 'done' });
          controller.close();
          return;
        }

        // Standard JSON response from /api/chat -> stream smoothly to client
        const data = await upstreamRes.json();
        if (data?.status === 'success' && typeof data.reply === 'string') {
          await streamTextSmoothly(controller, data.reply, req.signal);
        } else {
          send({
            type: 'error',
            message: data?.message || 'AX Intelligence Core is currently offline or unreachable.',
          });
        }

        send({ type: 'done' });
        controller.close();
      } catch (err: any) {
        if (err?.name !== 'AbortError') {
          send({ type: 'error', message: 'Network Error: Could not connect to AX Core.' });
          send({ type: 'done' });
        }
        try {
          controller.close();
        } catch {
          // Ignore already-closed stream
        }
      }
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    },
  });
}
