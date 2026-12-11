'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  getCurrentUser,
  getAuthToken,
  fetchChatList,
  fetchChatMessages,
  createChatHistory,
  updateChatHistory,
  renameChatHistory,
  deleteChatHistory,
} from '@/lib/supabaseClient';
import { usePageAbort } from '@/lib/backendFetch';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import MessageList from './components/MessageList';
import ChatInput from './components/ChatInput';
import ChatSidebar from './components/ChatSidebar';
import { useTheme } from '@/lib/ThemeContext';
import type { ChatAttachment, ChatMessage, ChatStreamEvent, CodeModeTrace } from './types';

export default function AXChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const { theme } = useTheme();
  const [inputValue, setInputValue] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [statusLabel, setStatusLabel] = useState<string>('');
  const [codeModeEnabled, setCodeModeEnabled] = useState(true);
  const [attachments, setAttachments] = useState<ChatAttachment[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [showExitModal, setShowExitModal] = useState(false);

  // Multi-Chat States
  const [chatList, setChatList] = useState<{ id: number, role: string, created_at: string }[]>([]);
  const [currentChatId, setCurrentChatId] = useState<number | null>(null);

  const router = useRouter();
  const pageSignal = usePageAbort();
  const activeAbortRef = useRef<AbortController | null>(null);

  // 🔒 PROTECCIÓN DE RUTA PARA USUARIOS LOGUEADOS
  useEffect(() => {
    const checkUser = async () => {
      const user = await getCurrentUser();
      if (!user) {
        router.replace('/login');
      } else {
        setUserProfile({
          ...user.raw.user_metadata,
          email: user.email,
          id: user.id
        });
      }
    };
    checkUser();
  }, [router]);

  // 🚫 INTERCEPTAR NAVEGACIÓN (Atrás / Cierre)
  useEffect(() => {
    // 1. Advertencia nativa al recargar/cerrar pestaña
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);

    // 2. Interceptar el botón "Atrás" del navegador
    // Empujar un estado al historial para evitar que el primer "Atrás" abandone la página
    window.history.pushState(null, '', window.location.href);
    const handlePopState = () => {
      // Evitar la navegación empujando de nuevo el estado
      window.history.pushState(null, '', window.location.href);
      setShowExitModal(true);
    };
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // 📥 CARGAR LISTA DE CHATS DE SUPABASE
  useEffect(() => {
    const loadChats = async () => {
      if (userProfile?.id) {
        const list = await fetchChatList(userProfile.id);
        setChatList(list);
        if (list && list.length > 0) {
          // Opcional: auto-cargar el último chat
          // Pero dejaremos que inicie uno nuevo por defecto, 
          // a menos que el usuario seleccione uno.
        }
      }
    };
    loadChats();
  }, [userProfile]);

  // 📝 ACTIONS DE LA BARRA LATERAL
  const handleNewChat = () => {
    activeAbortRef.current?.abort();
    setMessages([]);
    setCurrentChatId(null);
    setHasStarted(false);
    setIsTyping(false);
    setStatusLabel('');
    setAttachments([]);
  };

  const handleSelectChat = async (chatId: number) => {
    activeAbortRef.current?.abort();
    setCurrentChatId(chatId);
    const history = await fetchChatMessages(chatId);
    setMessages(history);
    setHasStarted(true);
    setIsTyping(false);
    setStatusLabel('');
  };

  const handleDeleteChat = async (chatId: number) => {
    const ok = await deleteChatHistory(chatId);
    if (!ok) return;
    setChatList((prev) => prev.filter((c) => c.id !== chatId));
    if (currentChatId === chatId) {
      handleNewChat();
    }
  };

  const handleRenameChat = async (chatId: number, newTitle: string) => {
    const ok = await renameChatHistory(chatId, newTitle);
    if (!ok) return;
    setChatList((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, role: newTitle.slice(0, 60) } : c))
    );
  };

  const handleStop = () => {
    activeAbortRef.current?.abort();
    activeAbortRef.current = null;
    setIsTyping(false);
    setStatusLabel('');
  };

  useEffect(() => {
    // Read URL parameters on mount
    const searchParams = new URLSearchParams(window.location.search);
    const q = searchParams.get('q');
    if (q) {
      setInputValue(q);
      // Clean the URL so refreshing doesn't keep populating it
      window.history.replaceState({}, '', '/AX_chat');
    }
  }, []);

  const streamConversation = async (conversationMessages: ChatMessage[], existingChatId: number | null) => {
    activeAbortRef.current?.abort();
    const requestController = new AbortController();
    activeAbortRef.current = requestController;

    const onPageAbort = () => requestController.abort();
    pageSignal?.addEventListener('abort', onPageAbort, { once: true });

    setIsTyping(true);
    setStatusLabel('Connecting to AX Core...');

    let activeChatId = existingChatId;
    if (userProfile?.id) {
      if (!activeChatId) {
        const newId = await createChatHistory(userProfile.id, conversationMessages);
        if (newId) {
          activeChatId = newId;
          setCurrentChatId(newId);
          fetchChatList(userProfile.id).then((list) => setChatList(list));
        }
      } else {
        updateChatHistory(activeChatId, conversationMessages);
      }
    }

    // Add placeholder AI message that streams in real-time
    setMessages([...conversationMessages, { role: 'ai', content: '', traces: [] }]);

    let accumulatedText = '';
    let accumulatedTraces: CodeModeTrace[] = [];

    try {
      const token = await getAuthToken().catch(() => null);
      const response = await fetch('/api/ax-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          messages: conversationMessages,
          user_name: userProfile?.full_name || userProfile?.name || undefined,
          code_mode: codeModeEnabled,
        }),
        signal: requestController.signal,
      });

      if (!response.ok || !response.body) {
        throw new Error(`HTTP ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() || '';

        for (const rawEvent of events) {
          const line = rawEvent
            .split('\n')
            .find((l) => l.startsWith('data:'));
          if (!line) continue;

          let parsed: ChatStreamEvent;
          try {
            parsed = JSON.parse(line.slice(5).trim());
          } catch {
            continue;
          }

          if (parsed.type === 'status') {
            setStatusLabel(parsed.label);
          } else if (parsed.type === 'trace') {
            const idx = accumulatedTraces.findIndex((t) => t.id === parsed.trace.id);
            if (idx >= 0) {
              accumulatedTraces = accumulatedTraces.map((t, i) => (i === idx ? parsed.trace : t));
            } else {
              accumulatedTraces = [...accumulatedTraces, parsed.trace];
            }
            setMessages((prev) => {
              const updated = [...prev];
              const last = updated[updated.length - 1];
              if (last?.role === 'ai') {
                updated[updated.length - 1] = { ...last, traces: accumulatedTraces };
              }
              return updated;
            });
          } else if (parsed.type === 'delta') {
            accumulatedText += parsed.text;
            setStatusLabel('');
            setMessages((prev) => {
              const updated = [...prev];
              const last = updated[updated.length - 1];
              if (last?.role === 'ai') {
                updated[updated.length - 1] = { ...last, content: accumulatedText };
              }
              return updated;
            });
          } else if (parsed.type === 'error') {
            accumulatedText = parsed.message;
            setMessages((prev) => {
              const updated = [...prev];
              const last = updated[updated.length - 1];
              if (last?.role === 'ai') {
                updated[updated.length - 1] = { ...last, content: accumulatedText };
              }
              return updated;
            });
          }
        }
      }

      if (activeChatId && accumulatedText) {
        const finalMessages: ChatMessage[] = [
          ...conversationMessages,
          {
            role: 'ai',
            content: accumulatedText,
            ...(accumulatedTraces.length > 0 ? { traces: accumulatedTraces } : {}),
          },
        ];
        updateChatHistory(activeChatId, finalMessages);
      }
    } catch (error: any) {
      if (error?.name === 'AbortError') {
        if (activeChatId && accumulatedText.trim()) {
          const partialMessages: ChatMessage[] = [
            ...conversationMessages,
            {
              role: 'ai',
              content: accumulatedText,
              ...(accumulatedTraces.length > 0 ? { traces: accumulatedTraces } : {}),
            },
          ];
          updateChatHistory(activeChatId, partialMessages);
        }
        return;
      }
      setMessages((prev) => {
        const updated = [...prev];
        const last = updated[updated.length - 1];
        const fallbackText = accumulatedText || 'Network Error: Could not connect to AX Core.';
        if (last?.role === 'ai') {
          updated[updated.length - 1] = { ...last, content: fallbackText };
        }
        return updated;
      });
    } finally {
      pageSignal?.removeEventListener('abort', onPageAbort);
      if (activeAbortRef.current === requestController) {
        activeAbortRef.current = null;
      }
      setIsTyping(false);
      setStatusLabel('');
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if ((!inputValue.trim() && attachments.length === 0) || isTyping) return;

    const userMsg = inputValue.trim() || 'Analyze the attached file(s).';
    const currentAttachments = attachments;

    setInputValue('');
    setAttachments([]);
    if (!hasStarted) setHasStarted(true);

    const newMessages: ChatMessage[] = [
      ...messages,
      {
        role: 'user',
        content: userMsg,
        ...(currentAttachments.length > 0 ? { attachments: currentAttachments } : {}),
      },
    ];
    setMessages(newMessages);

    await streamConversation(newMessages, currentChatId);
  };

  const handleRegenerate = async () => {
    if (isTyping || messages.length === 0) return;
    const lastIndex = messages.length - 1;
    const trimmed = messages[lastIndex]?.role === 'ai' ? messages.slice(0, lastIndex) : messages;
    if (trimmed.length === 0) return;
    setMessages(trimmed);
    await streamConversation(trimmed, currentChatId);
  };

  const handleEditMessage = async (index: number, newContent: string) => {
    if (isTyping || index < 0 || index >= messages.length) return;
    const target = messages[index];
    if (!target || target.role !== 'user') return;

    const branched: ChatMessage[] = [
      ...messages.slice(0, index),
      { ...target, content: newContent },
    ];
    setMessages(branched);
    await streamConversation(branched, currentChatId);
  };

  if (!userProfile) return null;

  return (
    <div data-theme={theme}>
      <BackgroundWrapper theme={theme}>
        <div style={{ display: 'flex', minHeight: '100vh', width: '100vw' }}>

          <ChatSidebar
            isOpen={isSidebarOpen}
            setIsOpen={setIsSidebarOpen}
            userProfile={userProfile}
            chatList={chatList}
            onNewChat={handleNewChat}
            onSelectChat={handleSelectChat}
            onDeleteChat={handleDeleteChat}
            onRenameChat={handleRenameChat}
            currentChatId={currentChatId}
            onExit={() => setShowExitModal(true)}
          />

          <div style={{
            flex: 1,
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
          }}>

            <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 60, display: 'flex', gap: 12 }}>
              {!isSidebarOpen && (
                <button
                  onClick={() => setIsSidebarOpen(true)}
                  style={{
                    background: theme === 'light' ? 'rgba(255, 255, 255, 0.85)' : 'transparent',
                    border: theme === 'light' ? '1px solid rgba(15, 23, 42, 0.15)' : '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: 6,
                    color: theme === 'light' ? '#0f172a' : '#fff',
                    width: 40,
                    height: 40,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    backdropFilter: 'blur(8px)',
                    boxShadow: theme === 'light' ? '0 4px 12px rgba(15, 23, 42, 0.05)' : 'none'
                  }}
                >
                  <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="20" width="20" xmlns="http://www.w3.org/2000/svg">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                  </svg>
                </button>
              )}
            </div>

            <MessageList
              messages={messages}
              isTyping={isTyping}
              statusLabel={statusLabel}
              hasStarted={hasStarted}
              onRegenerate={handleRegenerate}
              onEditMessage={handleEditMessage}
            />

            <ChatInput
              inputValue={inputValue}
              setInputValue={setInputValue}
              handleSend={handleSend}
              hasStarted={hasStarted}
              isTyping={isTyping}
              onStop={handleStop}
              codeModeEnabled={codeModeEnabled}
              setCodeModeEnabled={setCodeModeEnabled}
              attachments={attachments}
              setAttachments={setAttachments}
            />
          </div>
        </div>

        {/* MODAL DE CONFIRMACIÓN DE SALIDA */}
        {showExitModal && (
          <div className="md-logout-overlay">
            <div className="md-logout-modal">
              <h3>End Session?</h3>
              <p>Your chat history is securely saved. Are you sure you want to leave the immersive interface?</p>
              <div className="md-logout-actions">
                <button className="md-btn-cancel" onClick={() => setShowExitModal(false)}>Cancel</button>
                <button className="md-btn-confirm" onClick={() => {
                  window.onbeforeunload = null;
                  router.push('/Panel');
                }}>Exit Chat</button>
              </div>
            </div>
          </div>
        )}

        <style dangerouslySetInnerHTML={{
          __html: `
        /* ── Light Mode Overrides for AX_chat ── */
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
        [data-theme="light"] .ax-code-block {
          background-color: #f8fafc !important;
          border-color: rgba(15, 23, 42, 0.14) !important;
        }
        [data-theme="light"] .ax-code-block pre {
          color: #0f172a !important;
        }
        [data-theme="light"] .ax-code-header {
          background-color: rgba(15, 23, 42, 0.05) !important;
          border-bottom-color: rgba(15, 23, 42, 0.1) !important;
          color: #475569 !important;
        }
        [data-theme="light"] .ax-code-header button {
          color: #0f172a !important;
        }
        [data-theme="light"] .ax-trace-card {
          background-color: rgba(15, 23, 42, 0.04) !important;
          border-color: rgba(15, 23, 42, 0.12) !important;
          color: #1e293b !important;
        }
        [data-theme="light"] .ax-md-table,
        [data-theme="light"] .ax-md-table th,
        [data-theme="light"] .ax-md-table td {
          border-color: rgba(15, 23, 42, 0.14) !important;
        }
        [data-theme="light"] .ax-md-table th {
          background-color: rgba(15, 23, 42, 0.05) !important;
        }
        [data-theme="light"] .ax-md-blockquote {
          background-color: rgba(15, 23, 42, 0.04) !important;
          border-left-color: rgba(15, 23, 42, 0.35) !important;
          color: #334155 !important;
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

        /* MODAL STYLES (Copied from Dashboard Logout) */
        .md-logout-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(8px);
          z-index: 999999;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: fadeIn 0.3s ease;
        }

        .md-logout-modal {
          position: relative;
          background-image:
            linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(15, 15, 15, 0.95), rgba(5, 5, 5, 0.98));
          background-size: 20px 20px, 20px 20px, 100% 100%;
          background-position: center center;
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-top: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 4px;
          padding: 40px 32px;
          width: 90%;
          max-width: 420px;
          text-align: center;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8), inset 0 0 40px rgba(255, 255, 255, 0.02);
          animation: scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .md-logout-modal h3 {
          font-family: var(--font-orbitron), sans-serif;
          font-size: 18px;
          font-weight: 600;
          color: #fff;
          letter-spacing: 0.15em;
          margin-bottom: 16px;
          text-transform: uppercase;
          text-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
        }

        .md-logout-modal p {
          font-size: 14px;
          color: #a1a1aa;
          line-height: 1.5;
          margin-bottom: 32px;
        }

        .md-logout-actions {
          display: flex;
          gap: 16px;
          justify-content: center;
        }

        .md-btn-cancel {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #fff;
          padding: 12px 24px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          transition: all 0.2s ease;
          flex: 1;
        }

        .md-btn-cancel:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.4);
          transform: translateY(-1px);
        }

        .md-btn-confirm {
          background: rgba(220, 38, 38, 0.15);
          border: 1px solid rgba(220, 38, 38, 0.4);
          color: #fca5a5;
          padding: 12px 24px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          transition: all 0.2s ease;
          flex: 1;
          box-shadow: 0 0 15px rgba(220, 38, 38, 0.1);
        }

        .md-btn-confirm:hover {
          background: rgba(220, 38, 38, 0.25);
          border-color: rgba(220, 38, 38, 0.8);
          color: #fff;
          text-shadow: 0 0 8px rgba(255, 255, 255, 0.5);
          box-shadow: 0 0 20px rgba(220, 38, 38, 0.3);
          transform: translateY(-1px);
        }
      `}} />
      </BackgroundWrapper>
    </div>
  );
}
