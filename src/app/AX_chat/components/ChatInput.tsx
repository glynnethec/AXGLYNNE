import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { ChatAttachment } from '../types';

interface ChatInputProps {
  inputValue: string;
  setInputValue: React.Dispatch<React.SetStateAction<string>>;
  handleSend: (e: React.FormEvent) => void;
  hasStarted: boolean;
  isTyping?: boolean;
  onStop?: () => void;
  codeModeEnabled: boolean;
  setCodeModeEnabled: (enabled: boolean) => void;
  attachments: ChatAttachment[];
  setAttachments: React.Dispatch<React.SetStateAction<ChatAttachment[]>>;
}

const MAX_FILE_BYTES = 60 * 1024;

export default function ChatInput({
  inputValue,
  setInputValue,
  handleSend,
  hasStarted,
  isTyping = false,
  onStop,
  codeModeEnabled,
  setCodeModeEnabled,
  attachments,
  setAttachments,
}: ChatInputProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<any>(null);
  const [isListening, setIsListening] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const maxHeight = hasStarted ? 180 : 220;
    el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`;
  }, [inputValue, hasStarted]);

  const processFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList || []).slice(0, 3);
    if (files.length === 0) return;

    const loaded: ChatAttachment[] = [];
    for (const file of files) {
      if (file.size > MAX_FILE_BYTES) {
        const sliced = await file.slice(0, MAX_FILE_BYTES).text();
        loaded.push({
          name: file.name,
          size: file.size,
          type: file.type || 'text/plain',
          content: `${sliced}\n\n[Truncated at 60KB]`,
        });
      } else {
        const text = await file.text();
        loaded.push({
          name: file.name,
          size: file.size,
          type: file.type || 'text/plain',
          content: text,
        });
      }
    }

    setAttachments((prev) => [...prev, ...loaded].slice(0, 3));
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      await processFiles(e.target.files);
    }
    e.target.value = '';
  };

  const handleDrop = async (e: React.DragEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer?.files?.length) {
      await processFiles(e.dataTransfer.files);
    }
  };

  const toggleVoiceInput = () => {
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      router.push('/AX_voice');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = navigator.language || 'es-ES';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setInputValue((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    setIsListening(true);
    recognition.start();
  };

  const canSubmit = Boolean(inputValue.trim() || attachments.length > 0);

  return (
    <div className={`chat-input-wrapper ${hasStarted ? 'started' : ''}`} style={{
      position: 'fixed',
      left: '50%',
      bottom: hasStarted ? '2rem' : '50%',
      transform: hasStarted ? 'translate(-50%, 0)' : 'translate(-50%, 50%)',
      width: 'calc(100% - 4rem)',
      maxWidth: hasStarted ? '900px' : '700px',
      transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
      zIndex: 100,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}>

      {/* Centered Heading */}
      <h1 className="chat-heading" style={{
        position: 'absolute',
        bottom: '100%',
        left: '50%',
        transform: 'translate(-50%, -3rem)',
        fontSize: 'clamp(32px, 5vw, 48px)',
        fontWeight: 400,
        color: '#f5f5f7',
        letterSpacing: '-0.02em',
        margin: 0,
        textAlign: 'center',
        opacity: hasStarted ? 0 : 1,
        pointerEvents: hasStarted ? 'none' : 'auto',
        transition: 'opacity 0.4s ease',
        whiteSpace: 'nowrap',
      }}>
        How can AX help you today?
      </h1>

      <form
        className="chat-input-form"
        onSubmit={handleSend}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          backgroundColor: hasStarted ? 'rgba(20, 20, 20, 0.78)' : '#111111',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRadius: '24px',
          padding: '16px',
          boxShadow: hasStarted ? '0 10px 30px rgba(0,0,0,0.5)' : '0 12px 40px rgba(0,0,0,0.6), 0 1px 3px rgba(0,0,0,0.4)',
          border: isDragging ? '1px solid rgba(52, 211, 153, 0.7)' : '1px solid rgba(255,255,255,0.1)',
          transition: 'all 0.5s ease',
        }}
      >
        {attachments.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
            {attachments.map((att, idx) => (
              <span key={`${att.name}-${idx}`} style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 10px',
                borderRadius: '999px',
                backgroundColor: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.12)',
                fontSize: '11px',
                color: '#e4e4e7',
              }}>
                <span>{att.name}</span>
                <button
                  type="button"
                  onClick={() => setAttachments((prev) => prev.filter((_, i) => i !== idx))}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#a1a1aa',
                    cursor: 'pointer',
                    padding: 0,
                    fontSize: '12px',
                    lineHeight: 1,
                  }}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}

        <textarea
          ref={textareaRef}
          className="chat-textarea"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !isTyping) {
              e.preventDefault();
              handleSend(e as any);
            }
          }}
          placeholder="Ask about GLYNNE, our methodology, or drop code/files here..."
          rows={hasStarted ? 1 : 3}
          style={{
            border: 'none',
            outline: 'none',
            fontSize: '15px',
            color: '#f5f5f7',
            width: '100%',
            padding: '4px',
            fontWeight: 300,
            backgroundColor: 'transparent',
            fontFamily: 'inherit',
            resize: 'none',
            overflowY: 'auto',
            lineHeight: 1.5,
            letterSpacing: '0.01em',
            transition: 'all 0.2s ease',
          }}
        />

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".txt,.md,.json,.csv,.ts,.tsx,.js,.jsx,.py,.yaml,.yml,.sql"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />

        {/* Tools Row */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '12px',
        }}>
          {/* Left Tools */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Attach code or text file"
              style={{ background: 'transparent', border: 'none', padding: '6px', cursor: 'pointer', color: '#a1a1a6', display: 'flex' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" /></svg>
            </button>

            {/* Code Mode Toggle */}
            <button
              type="button"
              onClick={() => setCodeModeEnabled(!codeModeEnabled)}
              title="Toggle Cloudflare Code Mode MCP orchestration"
              style={{
                background: codeModeEnabled ? 'rgba(52, 211, 153, 0.14)' : '#2c2c2e',
                border: codeModeEnabled ? '1px solid rgba(52, 211, 153, 0.4)' : '1px solid rgba(255,255,255,0.06)',
                height: '24px',
                padding: '0 10px',
                borderRadius: '16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '11px',
                fontWeight: 600,
                color: codeModeEnabled ? '#6ee7b7' : '#8e8e93',
                transition: 'all 0.25s ease',
              }}
            >
              <span style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: codeModeEnabled ? '#34d399' : '#71717a',
              }} />
              Code Mode
            </button>

            {/* AX Voice Switch */}
            <button
              type="button"
              onClick={() => router.push('/AX_voice')}
              title="Ir a AX Voice"
              style={{
                background: '#2c2c2e',
                border: '1px solid rgba(255,255,255,0.05)',
                height: '24px',
                padding: '0 10px 0 26px',
                borderRadius: '16px',
                cursor: 'pointer',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                transition: 'background 0.3s ease',
                fontSize: '11px',
                fontWeight: 600,
                color: '#8e8e93',
                letterSpacing: '0.02em',
                userSelect: 'none',
              }}
            >
              <div style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: '#ffffff',
                boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
                position: 'absolute',
                left: '1px',
                transition: 'transform 0.3s ease',
              }} />
              AX Voice
            </button>
          </div>

          {/* Right Tools */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              type="button"
              onClick={toggleVoiceInput}
              title={isListening ? 'Stop dictation' : 'Voice dictation'}
              style={{
                background: 'transparent',
                border: 'none',
                padding: '6px',
                cursor: 'pointer',
                color: isListening ? '#f87171' : '#a1a1a6',
                display: 'flex',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
            </button>

            {isTyping && onStop ? (
              <button
                type="button"
                onClick={onStop}
                title="Stop generating"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '32px',
                  height: '32px',
                  backgroundColor: '#ffffff',
                  borderRadius: '50%',
                  color: '#111111',
                  cursor: 'pointer',
                  border: 'none',
                }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="4" y="4" width="16" height="16" rx="2" />
                </svg>
              </button>
            ) : (
              <button type="submit" disabled={!canSubmit} style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '32px',
                height: '32px',
                backgroundColor: canSubmit ? '#ffffff' : '#3a3a3c',
                borderRadius: '50%',
                color: canSubmit ? '#111111' : '#8e8e93',
                cursor: canSubmit ? 'pointer' : 'default',
                border: 'none',
                transition: 'all 0.3s ease',
              }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'translateX(-1px)' }}><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>
              </button>
            )}
          </div>
        </div>
      </form>

      {/* Quick-Starter Suggestions */}
      {!hasStarted && (
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '8px',
          marginTop: '14px',
          maxWidth: '700px',
        }}>
          {[
            'What is GLYNNE & how do you work?',
            'Teach me how to use the Panel tools',
            'How do I get a Free AI Model API key?',
            'How do I train my own model (QLoRA)?',
          ].map((promptText) => (
            <button
              key={promptText}
              type="button"
              onClick={() => setInputValue(promptText)}
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                borderRadius: '9999px',
                padding: '7px 14px',
                fontSize: '12px',
                color: '#d4d4d8',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              {promptText}
            </button>
          ))}
        </div>
      )}

      {/* Subtext */}
      <div className="chat-subtext" style={{
        fontSize: '11px',
        color: '#888',
        marginTop: '1rem',
        opacity: hasStarted ? 1 : 0,
        transition: 'opacity 0.5s ease 0.3s',
        textAlign: 'center',
      }}>
        AX Glynne AI can make mistakes. Consider verifying important information.
      </div>

      <style>{`
        @media (max-width: 700px) {
          .chat-subtext {
            display: none !important;
          }
          .chat-input-wrapper.started {
            bottom: 1rem !important;
            width: calc(100% - 1rem) !important;
          }
          .chat-input-form {
            padding: 10px 12px !important;
            border-radius: 18px !important;
          }
          .chat-textarea {
            font-size: 14px !important;
          }
          .chat-heading {
            font-size: 26px !important;
          }
        }
      `}</style>
    </div>
  );
}
