'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { backendFetch, usePageAbort } from '@/lib/backendFetch';
import GhostFibers from '../AX_chat/components/GhostFibers';
import MessageList from '../AX_chat/components/MessageList';
import ChatInput from '../AX_chat/components/ChatInput';
import { useTheme } from '@/lib/ThemeContext';

const PUBLIC_CHAT_MAX_CHARS = 20000;
const PUBLIC_CHAT_STORAGE_KEY = 'ax_public_chat_chars_v1';
const PUBLIC_CHAT_MESSAGES_KEY = 'ax_public_chat_messages_v1';

export default function AXChatPublicPage() {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string }[]>([]);
  const { theme } = useTheme();
  const [inputValue, setInputValue] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [charsUsed, setCharsUsed] = useState<number>(0);
  const [isQuotaExhausted, setIsQuotaExhausted] = useState<boolean>(false);

  const router = useRouter();
  const pageSignal = usePageAbort();

  // Cargar cuota e historial de la pestaña actual (persiste mientras no cierre la pestaña/ventana)
  useEffect(() => {
    try {
      const saved = Number(sessionStorage.getItem(PUBLIC_CHAT_STORAGE_KEY) || '0');
      const validChars = Number.isFinite(saved) && saved > 0 ? Math.min(PUBLIC_CHAT_MAX_CHARS, saved) : 0;
      setCharsUsed(validChars);
      if (validChars >= PUBLIC_CHAT_MAX_CHARS) {
        setIsQuotaExhausted(true);
      }

      const rawMsgs = sessionStorage.getItem(PUBLIC_CHAT_MESSAGES_KEY);
      if (rawMsgs) {
        const parsed = JSON.parse(rawMsgs);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
          setHasStarted(true);
        }
      }
    } catch {}
  }, []);

  // Guardar conversación en caché de pestaña cada vez que cambia
  useEffect(() => {
    try {
      if (messages.length > 0) {
        sessionStorage.setItem(PUBLIC_CHAT_MESSAGES_KEY, JSON.stringify(messages));
      }
    } catch {}
  }, [messages]);

  // Leer parámetro ?q= si viene desde el Home
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const q = searchParams.get('q');
    if (q) {
      setInputValue(q);
      window.history.replaceState({}, '', '/AX_chat_public');
    }
  }, []);

  const addCharsToTabQuota = (delta: number) => {
    if (delta <= 0) return;
    setCharsUsed((prev) => {
      const next = Math.min(PUBLIC_CHAT_MAX_CHARS, prev + delta);
      try {
        sessionStorage.setItem(PUBLIC_CHAT_STORAGE_KEY, String(next));
      } catch {}
      if (next >= PUBLIC_CHAT_MAX_CHARS) {
        setIsQuotaExhausted(true);
      }
      return next;
    });
  };

  const streamOrFetchReply = async (
    conversationMessages: { role: 'user' | 'ai'; content: string }[]
  ) => {
    const payload = JSON.stringify({
      messages: conversationMessages,
    });

    const appendFinalMessage = (aiText: string) => {
      setMessages((prev) => [...prev, { role: 'ai' as const, content: aiText }]);
      addCharsToTabQuota(aiText.length);
    };

    try {
      const streamRes = await backendFetch('/api/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        signal: pageSignal,
      });

      if (
        streamRes.ok &&
        streamRes.body &&
        streamRes.headers.get('content-type')?.includes('text/event-stream')
      ) {
        const reader = streamRes.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let accumulated = '';
        let placeholderAdded = false;

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const events = buffer.split('\n\n');
          buffer = events.pop() || '';

          for (const rawEvent of events) {
            const line = rawEvent.trim();
            if (!line.startsWith('data:')) continue;
            try {
              const evt = JSON.parse(line.slice(5).trim());
              if (evt.type === 'delta' && evt.text) {
                accumulated += evt.text;
                if (!placeholderAdded) {
                  placeholderAdded = true;
                  setIsTyping(false);
                  setMessages((prev) => [...prev, { role: 'ai' as const, content: accumulated }]);
                } else {
                  setMessages((prev) => {
                    const updated = [...prev];
                    updated[updated.length - 1] = { role: 'ai' as const, content: accumulated };
                    return updated;
                  });
                }
              } else if (evt.type === 'error' && !accumulated) {
                appendFinalMessage(`System Error: ${evt.message || 'AX Core error'}`);
                return;
              }
            } catch {
              // Ignore malformed SSE chunk
            }
          }
        }

        if (accumulated) {
          addCharsToTabQuota(accumulated.length);
          return;
        }
      }

      const response = await backendFetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        signal: pageSignal,
      });
      const data = await response.json();

      if (data.status === 'success') {
        appendFinalMessage(data.reply);
      } else {
        appendFinalMessage('System Error: AX Intelligence Core is currently offline or unreachable.');
      }
    } catch (error: unknown) {
      const errName = error && typeof error === 'object' && 'name' in error ? (error as { name: string }).name : '';
      if (errName === 'AbortError' || error === 'PAGE_UNMOUNTED') {
        return;
      }
      appendFinalMessage('Network Error: Could not connect to AX Core.');
    } finally {
      setIsTyping(false);
    }
  };

  const handleRegenerate = async () => {
    if (isTyping || messages.length === 0 || isQuotaExhausted) return;
    const trimmed = messages[messages.length - 1].role === 'ai' ? messages.slice(0, -1) : messages;
    if (trimmed.length === 0) return;
    setMessages(trimmed);
    setIsTyping(true);
    await streamOrFetchReply(trimmed);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping || isQuotaExhausted) return;

    const userMsg = inputValue.trim();
    setInputValue('');
    if (!hasStarted) setHasStarted(true);

    const newMessages = [...messages, { role: 'user' as const, content: userMsg }];
    setMessages(newMessages);
    setIsTyping(true);
    addCharsToTabQuota(userMsg.length);

    await streamOrFetchReply(newMessages);
  };

  const availableChars = Math.max(0, PUBLIC_CHAT_MAX_CHARS - charsUsed);
  const percentRemaining = Math.max(0, Math.round((availableChars / PUBLIC_CHAT_MAX_CHARS) * 100));

  return (
    <div data-theme={theme} style={{ position: 'relative', minHeight: '100vh', width: '100vw', overflowX: 'hidden' }}>
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          backgroundColor: theme === 'light' ? '#fafafa' : '#020203',
        }}
      >
        <GhostFibers
          glowColor={theme === 'light' ? '#52525b' : '#d4d4d8'}
          layers={3}
          twist={1.5}
          threads={54}
          fiberStyle="dots"
          depthOfField={0.6}
          hoverEffect="focus"
          intro={true}
          mouseInteraction={true}
          lineColor={theme === 'light' ? '#18181b' : '#e4e4e7'}
          secondaryColor={theme === 'light' ? '#71717a' : '#71717a'}
          volume={0.4}
          foldGlow={1.0}
          particles={0.1}
          sparkle={0.22}
          glow={0.38}
          brightness={0.68}
          lightMode={theme === 'light'}
          style={{ width: '100%', height: '100%', opacity: theme === 'light' ? 0.65 : 0.78 }}
        />
      </div>

      {/* Top Bar: Quota Pill (Left) + Home/Login (Right) — Sin Sidebar */}
      <div
        style={{
          position: 'fixed',
          top: '18px',
          left: '20px',
          right: '20px',
          zIndex: 120,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            pointerEvents: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: theme === 'light' ? 'rgba(255, 255, 255, 0.85)' : 'rgba(0,0,0,0.55)',
            padding: '7px 13px',
            borderRadius: '999px',
            border: theme === 'light' ? '1px solid rgba(15, 23, 42, 0.12)' : '1px solid rgba(255,255,255,0.12)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: !isQuotaExhausted ? '#10b981' : '#f59e0b',
              boxShadow: !isQuotaExhausted ? '0 0 8px #10b981' : '0 0 8px #f59e0b',
            }}
          />
          <span
            style={{
              fontSize: '11px',
              color: theme === 'light' ? '#0f172a' : '#ffffff',
              fontWeight: 600,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            {!isQuotaExhausted ? `AX CHAT • ${percentRemaining}% DISPONIBLE` : 'CUOTA DE PESTAÑA AGOTADA'}
          </span>
        </div>

        <div style={{ pointerEvents: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={() => router.push('/')}
            style={{
              background: theme === 'light' ? 'rgba(255, 255, 255, 0.85)' : 'rgba(0,0,0,0.55)',
              color: theme === 'light' ? '#0f172a' : '#ffffff',
              border: theme === 'light' ? '1px solid rgba(15, 23, 42, 0.12)' : '1px solid rgba(255,255,255,0.14)',
              backdropFilter: 'blur(10px)',
              borderRadius: '999px',
              padding: '7px 14px',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => router.push('/contact')}
            style={{
              background: theme === 'light' ? 'rgba(255, 255, 255, 0.85)' : 'rgba(0,0,0,0.55)',
              color: theme === 'light' ? '#0f172a' : '#ffffff',
              border: theme === 'light' ? '1px solid rgba(15, 23, 42, 0.12)' : '1px solid rgba(255,255,255,0.14)',
              backdropFilter: 'blur(10px)',
              borderRadius: '999px',
              padding: '7px 14px',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Contacto
          </button>
          <button
            type="button"
            onClick={() => router.push('/login')}
            style={{
              background: theme === 'light' ? '#0f172a' : '#ffffff',
              color: theme === 'light' ? '#ffffff' : '#000000',
              border: 'none',
              borderRadius: '999px',
              padding: '7px 14px',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            Iniciar sesión
          </button>
        </div>
      </div>

      <div style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'flex', minHeight: '100vh', width: '100vw' }}>
          <div
            style={{
              flex: 1,
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <MessageList
              messages={messages}
              isTyping={isTyping}
              hasStarted={hasStarted}
              onRegenerate={handleRegenerate}
            />

            {!isQuotaExhausted && (
              <ChatInput
                inputValue={inputValue}
                setInputValue={setInputValue}
                handleSend={handleSend}
                hasStarted={hasStarted}
              />
            )}
          </div>
        </div>

        {/* 🔒 MODAL DE CUOTA AGOTADA (20,000 CARACTERES POR PESTAÑA) */}
        {isQuotaExhausted && (
          <div className="md-logout-overlay">
            <div className="md-logout-modal">
              <div
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.15em',
                  opacity: 0.6,
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                }}
              >
                {'/// CHAT_QUOTA_LIMIT_REACHED'}
              </div>
              <h3>Límite de Chat Alcanzado</h3>
              <p>
                Has alcanzado el límite de 20,000 caracteres de la sesión pública en esta pestaña. Inicia sesión para
                acceso continuo con historial guardado o vuelve al inicio.
              </p>
              <div className="md-logout-actions">
                <button className="md-btn-cancel" onClick={() => router.push('/')}>
                  Volver al inicio
                </button>
                <button className="md-btn-confirm" onClick={() => router.push('/login')}>
                  Iniciar sesión
                </button>
              </div>
            </div>
          </div>
        )}

        <style
          dangerouslySetInnerHTML={{
            __html: `
        [data-theme="light"] .msg-bubble {
          color: #0f172a !important;
          box-shadow: 0 4px 16px rgba(15, 23, 42, 0.08) !important;
        }
        [data-theme="light"] .msg-bubble h1,
        [data-theme="light"] .msg-bubble h2,
        [data-theme="light"] .msg-bubble h3,
        [data-theme="light"] .msg-bubble strong {
          color: #0f172a !important;
        }
        [data-theme="light"] .msg-bubble code {
          background-color: rgba(15, 23, 42, 0.08) !important;
          color: #0f172a !important;
        }
        [data-theme="light"] .chat-heading {
          color: #0f172a !important;
        }
        [data-theme="light"] .chat-input-form {
          background-color: rgba(255, 255, 255, 0.88) !important;
          border-color: rgba(15, 23, 42, 0.12) !important;
          box-shadow: 0 12px 36px rgba(15, 23, 42, 0.08) !important;
        }
        [data-theme="light"] .chat-textarea {
          color: #0f172a !important;
        }
        [data-theme="light"] .chat-textarea::placeholder {
          color: #64748b !important;
        }
        [data-theme="light"] .chat-subtext {
          color: #64748b !important;
        }
        @keyframes typingBounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-4px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scaleUp {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .typing-dot {
          width: 5px;
          height: 5px;
          background-color: #888;
          border-radius: 50%;
          animation: typingBounce 1.4s infinite ease-in-out both;
        }
        .md-logout-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: ${theme === 'light' ? 'rgba(245, 245, 247, 0.75)' : 'rgba(0, 0, 0, 0.85)'};
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          z-index: 999999;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.3s ease;
        }
        .md-logout-modal {
          position: relative;
          background-color: ${theme === 'light' ? 'rgba(255, 255, 255, 0.95)' : 'rgba(18, 18, 22, 0.95)'};
          background-image: ${
            theme === 'light'
              ? 'linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px)'
              : 'linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)'
          };
          background-size: 20px 20px, 20px 20px;
          border: 1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)'};
          border-radius: 20px;
          padding: 40px;
          max-width: 400px;
          width: 90%;
          text-align: center;
          box-shadow: ${
            theme === 'light'
              ? '0 20px 50px rgba(0, 0, 0, 0.1)'
              : '0 20px 50px rgba(0, 0, 0, 0.8), inset 0 0 40px rgba(255, 255, 255, 0.02)'
          };
          animation: scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .md-logout-modal h3 {
          font-family: var(--font-orbitron), sans-serif;
          font-size: 18px;
          font-weight: 600;
          color: ${theme === 'light' ? '#0f172a' : '#fff'};
          letter-spacing: 0.15em;
          margin-bottom: 16px;
          text-transform: uppercase;
        }
        .md-logout-modal p {
          font-size: 14px;
          color: ${theme === 'light' ? '#64748b' : '#a1a1aa'};
          line-height: 1.5;
          margin-bottom: 32px;
        }
        .md-logout-actions {
          display: flex;
          gap: 16px;
          justify-content: center;
        }
        .md-btn-cancel, .md-btn-confirm {
          flex: 1;
          padding: 12px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          letter-spacing: 0.05em;
        }
        .md-btn-cancel {
          background: ${theme === 'light' ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.05)'};
          color: ${theme === 'light' ? '#475569' : '#a1a1aa'};
          border: 1px solid ${theme === 'light' ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)'};
        }
        .md-btn-cancel:hover {
          background: ${theme === 'light' ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)'};
          color: ${theme === 'light' ? '#0f172a' : '#fff'};
        }
        .md-btn-confirm {
          background: ${theme === 'light' ? '#0f172a' : '#fff'};
          color: ${theme === 'light' ? '#fff' : '#000'};
          border: none;
          box-shadow: ${theme === 'light' ? '0 4px 14px rgba(15, 23, 42, 0.2)' : '0 0 20px rgba(255, 255, 255, 0.2)'};
        }
        .md-btn-confirm:hover {
          background: ${theme === 'light' ? '#1e293b' : '#e2e2e5'};
          transform: translateY(-2px);
        }
      `,
          }}
        />
      </div>
    </div>
  );
}
