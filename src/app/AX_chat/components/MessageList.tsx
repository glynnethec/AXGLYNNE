import React, { useRef, useEffect, useState } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

type Message = {
  role: 'user' | 'ai';
  content: string;
};

interface MessageListProps {
  messages: Message[];
  isTyping: boolean;
  hasStarted: boolean;
  onRegenerate?: () => void;
}

const INTERNAL_ROUTES = new Set([
  '/Panel',
  '/models_provider',
  '/Create_you_GLYNNE_model',
  '/studio/qlora-fine-tuning',
  '/Librarymodel',
  '/tools/glynne-ax-fit',
  '/tools/glynne-ai-offline',
  '/tools/glynne-claude-free',
  '/AX_voice',
  '/AX_chat',
  '/AX_chat_public',
  '/case-studies/servex',
  '/Methodology',
  '/Industries',
  '/About',
  '/security',
  '/docs',
  '/ai-available',
  '/contact',
]);

function CodeBlock({ className, children }: { className?: string; children: React.ReactNode }) {
  const [copied, setCopied] = useState(false);
  const match = /language-(\w+)/.exec(className || '');
  const language = match ? match[1] : 'code';
  const codeText = String(children).replace(/\n$/, '');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Silent
    }
  };

  return (
    <div style={{
      margin: '0.85em 0',
      borderRadius: '12px',
      overflow: 'hidden',
      border: '1px solid rgba(255,255,255,0.12)',
      backgroundColor: '#0d0e12',
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '6px 12px',
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        fontSize: '11px',
        color: '#9ca3af',
        fontFamily: 'monospace',
      }}>
        <span>{language}</span>
        <button
          type="button"
          onClick={handleCopy}
          style={{
            background: 'transparent',
            border: 'none',
            color: copied ? '#34d399' : '#d1d5db',
            cursor: 'pointer',
            fontSize: '11px',
            padding: '2px 6px',
            borderRadius: '4px',
          }}
        >
          {copied ? 'Copiado' : 'Copiar'}
        </button>
      </div>
      <pre style={{
        margin: 0,
        padding: '12px 14px',
        overflowX: 'auto',
        fontSize: '13px',
        lineHeight: 1.55,
        color: '#e5e7eb',
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
      }}>
        <code>{codeText}</code>
      </pre>
    </div>
  );
}

const MessageBubble = React.memo(function MessageBubble({
  m,
  index,
  isLast,
  isTyping,
  copiedIndex,
  onCopy,
  onRegenerate,
}: {
  m: Message;
  index: number;
  isLast: boolean;
  isTyping: boolean;
  copiedIndex: number | null;
  onCopy: (content: string, index: number) => void;
  onRegenerate?: () => void;
}) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start',
      width: '100%'
    }}>
      <div className="msg-bubble" style={{
        maxWidth: '80%',
        padding: m.role === 'user' ? '16px 24px' : '16px 0',
        borderRadius: '24px',
        fontSize: '15px',
        lineHeight: 1.6,
        backgroundColor: m.role === 'user' ? '#f5f5f7' : 'transparent',
        color: m.role === 'user' ? '#111111' : '#f5f5f7',
        border: 'none',
        borderBottomRightRadius: m.role === 'user' ? '6px' : '24px',
        borderBottomLeftRadius: m.role === 'ai' ? '6px' : '24px',
        boxShadow: m.role === 'user' ? '0 10px 30px rgba(0,0,0,0.5)' : 'none'
      }}>
        {m.role === 'user' ? (
          m.content
        ) : (
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              p: ({node: _n, ...props}) => <p style={{ margin: '0 0 1em 0' }} {...props} />,
              ul: ({node: _n, ...props}) => <ul style={{ paddingLeft: '1.5em', margin: '0 0 1em 0', listStyleType: 'disc' }} {...props} />,
              ol: ({node: _n, ...props}) => <ol style={{ paddingLeft: '1.5em', margin: '0 0 1em 0', listStyleType: 'decimal' }} {...props} />,
              li: ({node: _n, ...props}) => <li style={{ marginBottom: '0.5em' }} {...props} />,
              h1: ({node: _n, ...props}) => <h1 style={{ fontSize: '1.5em', fontWeight: '600', margin: '1em 0 0.5em', color: '#fff' }} {...props} />,
              h2: ({node: _n, ...props}) => <h2 style={{ fontSize: '1.3em', fontWeight: '600', margin: '1em 0 0.5em', color: '#fff' }} {...props} />,
              h3: ({node: _n, ...props}) => <h3 style={{ fontSize: '1.1em', fontWeight: '600', margin: '1em 0 0.5em', color: '#fff' }} {...props} />,
              strong: ({node: _n, ...props}) => <strong style={{ fontWeight: 600, color: '#fff' }} {...props} />,
              code: ({node: _n, className, children, ...props}) => {
                const isBlock = Boolean(className) || String(children).includes('\n');
                if (isBlock) {
                  return <CodeBlock className={className}>{children}</CodeBlock>;
                }
                const text = String(children).trim();
                if (INTERNAL_ROUTES.has(text)) {
                  return (
                    <Link
                      href={text}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        backgroundColor: 'rgba(96, 165, 250, 0.14)',
                        border: '1px solid rgba(96, 165, 250, 0.35)',
                        color: '#93c5fd',
                        padding: '1px 8px',
                        borderRadius: '999px',
                        fontFamily: 'monospace',
                        fontSize: '0.86em',
                        textDecoration: 'none',
                      }}
                    >
                      {text} ↗
                    </Link>
                  );
                }
                return <code style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: '0.2em 0.4em', borderRadius: '4px', fontFamily: 'monospace', fontSize: '0.9em' }} {...props}>{children}</code>;
              },
              a: ({node: _n, href, ...props}) => {
                if (href && INTERNAL_ROUTES.has(href)) {
                  return <Link href={href} style={{ color: '#93c5fd', textDecoration: 'underline' }} {...props} />;
                }
                return <a href={href} style={{ color: '#60a5fa', textDecoration: 'underline' }} target="_blank" rel="noopener noreferrer" {...props} />;
              }
            }}
          >
            {m.content}
          </ReactMarkdown>
        )}
        {m.role === 'ai' && m.content && !(isTyping && isLast) && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '6px' }}>
            <button
              type="button"
              onClick={() => onCopy(m.content, index)}
              style={{
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.12)',
                color: copiedIndex === index ? '#34d399' : '#9ca3af',
                fontSize: '11px',
                padding: '3px 9px',
                borderRadius: '999px',
                cursor: 'pointer',
              }}
            >
              {copiedIndex === index ? 'Copiado' : 'Copiar'}
            </button>
            {onRegenerate && isLast && (
              <button
                type="button"
                onClick={onRegenerate}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: '#9ca3af',
                  fontSize: '11px',
                  padding: '3px 9px',
                  borderRadius: '999px',
                  cursor: 'pointer',
                }}
              >
                Regenerar
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
});

export default function MessageList({ messages, isTyping, hasStarted, onRegenerate }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopyMessage = React.useCallback(async (content: string, index: number) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1800);
    } catch {
      // Silent
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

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
      zIndex: 50
    }}>
      <div style={{ width: '100%', maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
         {messages.map((m, i) => (
           <MessageBubble
             key={i}
             m={m}
             index={i}
             isLast={i === messages.length - 1}
             isTyping={isTyping}
             copiedIndex={copiedIndex}
             onCopy={handleCopyMessage}
             onRegenerate={onRegenerate}
           />
         ))}
         
         {isTyping && (
           <div style={{ display: 'flex', justifyContent: 'flex-start', width: '100%' }}>
             <div style={{
               padding: '16px 0',
               display: 'flex',
               gap: '6px',
               alignItems: 'center'
             }}>
               <div className="typing-dot"></div>
               <div className="typing-dot" style={{ animationDelay: '0.2s' }}></div>
               <div className="typing-dot" style={{ animationDelay: '0.4s' }}></div>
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
            max-width: 90% !important;
          }
        }
      `}</style>
    </div>
  );
}
