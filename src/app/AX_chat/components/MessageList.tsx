import React, { useRef, useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { ChatMessage, CodeModeTrace } from '../types';

interface MessageListProps {
  messages: ChatMessage[];
  isTyping: boolean;
  statusLabel?: string;
  hasStarted: boolean;
  onRegenerate?: () => void;
  onEditMessage?: (index: number, newContent: string) => void;
}

function CodeBlock({ className, children }: { className?: string; children: React.ReactNode }) {
  const [copied, setCopied] = useState(false);
  const match = /language-(\w+)/.exec(className || '');
  const language = match ? match[1] : 'text';
  const codeText = String(children).replace(/\n$/, '');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="ax-code-block" style={{
      margin: '0.9em 0',
      borderRadius: '12px',
      overflow: 'hidden',
      border: '1px solid rgba(255,255,255,0.12)',
      backgroundColor: '#0c0c0f',
    }}>
      <div className="ax-code-header" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '6px 12px',
        backgroundColor: 'rgba(255,255,255,0.04)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        fontSize: '11px',
        color: '#a1a1aa',
        fontFamily: 'monospace',
      }}>
        <span>{language}</span>
        <button
          type="button"
          onClick={handleCopy}
          style={{
            background: 'transparent',
            border: 'none',
            color: copied ? '#4ade80' : '#d4d4d8',
            cursor: 'pointer',
            fontSize: '11px',
            padding: '2px 6px',
          }}
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre style={{
        margin: 0,
        padding: '12px 14px',
        overflowX: 'auto',
        fontSize: '13px',
        lineHeight: 1.55,
        color: '#e4e4e7',
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
      }}>
        <code>{codeText}</code>
      </pre>
    </div>
  );
}

function TraceAccordion({ traces }: { traces: CodeModeTrace[] }) {
  const [expanded, setExpanded] = useState(false);

  if (!traces || traces.length === 0) return null;

  const lastTrace = traces[traces.length - 1];
  const isRunning = traces.some((t) => t.status === 'running');

  return (
    <div className="ax-trace-card" style={{
      marginBottom: '10px',
      borderRadius: '12px',
      border: '1px solid rgba(255,255,255,0.1)',
      backgroundColor: 'rgba(255,255,255,0.03)',
      overflow: 'hidden',
      fontSize: '12px',
    }}>
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          padding: '8px 12px',
          background: 'transparent',
          border: 'none',
          color: 'inherit',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            backgroundColor: isRunning ? '#facc15' : lastTrace.status === 'error' ? '#f87171' : '#34d399',
          }} />
          <span style={{ fontWeight: 500 }}>{lastTrace.title}</span>
          {typeof lastTrace.durationMs === 'number' && (
            <span style={{ color: '#71717a' }}>{lastTrace.durationMs}ms</span>
          )}
        </span>
        <span style={{ color: '#71717a', fontSize: '11px' }}>
          {expanded ? 'Hide trace' : 'View trace'}
        </span>
      </button>

      {expanded && (
        <div style={{
          padding: '8px 12px 12px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          color: '#a1a1aa',
        }}>
          {traces.map((trace) => (
            <div key={trace.id} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {trace.mcpConnectors && trace.mcpConnectors.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {trace.mcpConnectors.map((conn) => (
                    <span key={conn} style={{
                      padding: '2px 8px',
                      borderRadius: '999px',
                      backgroundColor: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      fontSize: '11px',
                      fontFamily: 'monospace',
                    }}>
                      {conn}
                    </span>
                  ))}
                </div>
              )}
              {trace.outputSummary && (
                <div style={{ fontSize: '12px' }}>{trace.outputSummary}</div>
              )}
              {trace.code && (
                <pre style={{
                  margin: 0,
                  padding: '8px 10px',
                  borderRadius: '8px',
                  backgroundColor: '#09090b',
                  border: '1px solid rgba(255,255,255,0.08)',
                  overflowX: 'auto',
                  fontSize: '11px',
                  color: '#d4d4d8',
                  fontFamily: 'monospace',
                }}>
                  <code>{trace.code}</code>
                </pre>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function MessageList({
  messages,
  isTyping,
  statusLabel,
  hasStarted,
  onRegenerate,
  onEditMessage,
}: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editDraft, setEditDraft] = useState('');

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, statusLabel]);

  const handleCopyMessage = async (content: string, index: number) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const startEditing = (index: number, currentContent: string) => {
    setEditingIndex(index);
    setEditDraft(currentContent);
  };

  const submitEdit = (index: number) => {
    if (!editDraft.trim() || !onEditMessage) return;
    onEditMessage(index, editDraft.trim());
    setEditingIndex(null);
    setEditDraft('');
  };

  return (
    <div className="msg-list-wrapper" style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: hasStarted ? '180px' : '0',
      padding: '6rem 2rem 20px 2rem',
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      opacity: hasStarted ? 1 : 0,
      transition: 'opacity 0.6s ease',
      pointerEvents: hasStarted ? 'auto' : 'none',
      zIndex: 50,
    }}>
      <div style={{ width: '100%', maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {messages.map((m, i) => {
          const isLastAi = m.role === 'ai' && i === messages.length - 1;
          const isEditing = editingIndex === i && m.role === 'user';

          return (
            <div key={i} style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: m.role === 'user' ? 'flex-end' : 'flex-start',
              width: '100%',
              gap: '4px',
            }}>
              <div className="msg-bubble" style={{
                maxWidth: m.role === 'user' ? '80%' : '88%',
                width: isEditing ? 'min(620px, 88%)' : undefined,
                padding: m.role === 'user' ? '14px 20px' : '10px 0',
                borderRadius: '24px',
                fontSize: '15px',
                lineHeight: 1.65,
                backgroundColor: m.role === 'user' ? '#f5f5f7' : 'transparent',
                color: m.role === 'user' ? '#111111' : '#f5f5f7',
                border: 'none',
                borderBottomRightRadius: m.role === 'user' ? '6px' : '24px',
                borderBottomLeftRadius: m.role === 'ai' ? '6px' : '24px',
                boxShadow: m.role === 'user' ? '0 10px 30px rgba(0,0,0,0.45)' : 'none',
              }}>
                {m.role === 'user' ? (
                  isEditing ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <textarea
                        value={editDraft}
                        onChange={(e) => setEditDraft(e.target.value)}
                        rows={3}
                        style={{
                          width: '100%',
                          borderRadius: '10px',
                          border: '1px solid rgba(17,17,17,0.2)',
                          padding: '8px 10px',
                          fontSize: '14px',
                          fontFamily: 'inherit',
                          resize: 'vertical',
                          color: '#111111',
                          backgroundColor: '#ffffff',
                          outline: 'none',
                        }}
                      />
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                        <button
                          type="button"
                          onClick={() => setEditingIndex(null)}
                          style={{
                            padding: '5px 12px',
                            borderRadius: '999px',
                            border: '1px solid rgba(17,17,17,0.2)',
                            background: 'transparent',
                            color: '#3f3f46',
                            fontSize: '12px',
                            cursor: 'pointer',
                          }}
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => submitEdit(i)}
                          style={{
                            padding: '5px 12px',
                            borderRadius: '999px',
                            border: 'none',
                            background: '#111111',
                            color: '#ffffff',
                            fontSize: '12px',
                            cursor: 'pointer',
                          }}
                        >
                          Save & Send
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      {m.attachments && m.attachments.length > 0 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
                          {m.attachments.map((att, idx) => (
                            <span key={`${att.name}-${idx}`} style={{
                              fontSize: '11px',
                              padding: '3px 8px',
                              borderRadius: '999px',
                              backgroundColor: 'rgba(17,17,17,0.08)',
                              color: '#27272a',
                              fontFamily: 'monospace',
                            }}>
                              {att.name}
                            </span>
                          ))}
                        </div>
                      )}
                      <div style={{ whiteSpace: 'pre-wrap' }}>{m.content}</div>
                    </div>
                  )
                ) : (
                  <div>
                    {m.traces && m.traces.length > 0 && <TraceAccordion traces={m.traces} />}

                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        p: ({ ...props }) => <p style={{ margin: '0 0 0.9em 0' }} {...props} />,
                        ul: ({ ...props }) => <ul style={{ paddingLeft: '1.5em', margin: '0 0 0.9em 0', listStyleType: 'disc' }} {...props} />,
                        ol: ({ ...props }) => <ol style={{ paddingLeft: '1.5em', margin: '0 0 0.9em 0', listStyleType: 'decimal' }} {...props} />,
                        li: ({ ...props }) => <li style={{ marginBottom: '0.4em' }} {...props} />,
                        h1: ({ ...props }) => <h1 style={{ fontSize: '1.45em', fontWeight: 600, margin: '1em 0 0.5em', color: '#fff' }} {...props} />,
                        h2: ({ ...props }) => <h2 style={{ fontSize: '1.25em', fontWeight: 600, margin: '1em 0 0.5em', color: '#fff' }} {...props} />,
                        h3: ({ ...props }) => <h3 style={{ fontSize: '1.1em', fontWeight: 600, margin: '1em 0 0.5em', color: '#fff' }} {...props} />,
                        strong: ({ ...props }) => <strong style={{ fontWeight: 600, color: '#fff' }} {...props} />,
                        blockquote: ({ ...props }) => (
                          <blockquote
                            className="ax-md-blockquote"
                            style={{
                              margin: '0.85em 0',
                              padding: '0.4em 1em',
                              borderLeft: '3px solid rgba(255,255,255,0.28)',
                              color: '#d4d4d8',
                              backgroundColor: 'rgba(255,255,255,0.03)',
                              borderRadius: '0 8px 8px 0',
                            }}
                            {...props}
                          />
                        ),
                        hr: () => <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.12)', margin: '1.2em 0' }} />,
                        table: ({ ...props }) => (
                          <div style={{ overflowX: 'auto', margin: '0.9em 0' }}>
                            <table
                              className="ax-md-table"
                              style={{
                                width: '100%',
                                borderCollapse: 'collapse',
                                fontSize: '13.5px',
                                border: '1px solid rgba(255,255,255,0.12)',
                              }}
                              {...props}
                            />
                          </div>
                        ),
                        th: ({ ...props }) => (
                          <th
                            style={{
                              textAlign: 'left',
                              padding: '8px 12px',
                              borderBottom: '1px solid rgba(255,255,255,0.14)',
                              backgroundColor: 'rgba(255,255,255,0.05)',
                              fontWeight: 600,
                            }}
                            {...props}
                          />
                        ),
                        td: ({ ...props }) => (
                          <td
                            style={{
                              padding: '8px 12px',
                              borderBottom: '1px solid rgba(255,255,255,0.08)',
                            }}
                            {...props}
                          />
                        ),
                        pre: ({ children }) => <>{children}</>,
                        code: ({ className, children, ...props }) => {
                          const isBlock = Boolean(className) || String(children).includes('\n');
                          if (isBlock) {
                            return <CodeBlock className={className}>{children}</CodeBlock>;
                          }
                          return (
                            <code
                              style={{
                                backgroundColor: 'rgba(255,255,255,0.1)',
                                padding: '0.18em 0.4em',
                                borderRadius: '4px',
                                fontFamily: 'monospace',
                                fontSize: '0.9em',
                              }}
                              {...props}
                            >
                              {children}
                            </code>
                          );
                        },
                        a: ({ ...props }) => <a style={{ color: '#60a5fa', textDecoration: 'underline' }} target="_blank" rel="noopener noreferrer" {...props} />,
                      }}
                    >
                      {m.content}
                    </ReactMarkdown>

                    {m.content && !(isLastAi && isTyping) && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '6px' }}>
                        <button
                          type="button"
                          onClick={() => handleCopyMessage(m.content, i)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: copiedIndex === i ? '#4ade80' : '#71717a',
                            fontSize: '11px',
                            cursor: 'pointer',
                            padding: '2px 4px',
                          }}
                        >
                          {copiedIndex === i ? 'Copied' : 'Copy'}
                        </button>
                        {isLastAi && onRegenerate && (
                          <button
                            type="button"
                            onClick={onRegenerate}
                            style={{
                              background: 'transparent',
                              border: 'none',
                              color: '#71717a',
                              fontSize: '11px',
                              cursor: 'pointer',
                              padding: '2px 4px',
                            }}
                          >
                            Regenerate
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {m.role === 'user' && !isEditing && !isTyping && onEditMessage && (
                <button
                  type="button"
                  onClick={() => startEditing(i, m.content)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#71717a',
                    fontSize: '11px',
                    cursor: 'pointer',
                    padding: '0 8px',
                  }}
                >
                  Edit
                </button>
              )}
            </div>
          );
        })}

        {isTyping && (
          <div style={{ display: 'flex', justifyContent: 'flex-start', width: '100%' }}>
            <div style={{
              padding: '8px 0',
              display: 'flex',
              gap: '10px',
              alignItems: 'center',
            }}>
              <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
                <div className="typing-dot"></div>
                <div className="typing-dot" style={{ animationDelay: '0.2s' }}></div>
                <div className="typing-dot" style={{ animationDelay: '0.4s' }}></div>
              </div>
              {statusLabel && (
                <span style={{ fontSize: '12px', color: '#a1a1aa', letterSpacing: '0.01em' }}>
                  {statusLabel}
                </span>
              )}
            </div>
          </div>
        )}
        <div ref={messagesEndRef} style={{ height: '20px' }} />
      </div>
      <style>{`
        @media (max-width: 700px) {
          .msg-list-wrapper {
            padding: 4rem 1rem 10px 1rem !important;
            bottom: 120px !important;
          }
          .msg-bubble {
            font-size: 14px !important;
            max-width: 92% !important;
          }
        }
      `}</style>
    </div>
  );
}
