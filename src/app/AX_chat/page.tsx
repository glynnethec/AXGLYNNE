'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { getCurrentUser, fetchChatList, fetchChatMessages, createChatHistory, updateChatHistory, renameChatHistory, deleteChatHistory } from '@/lib/supabaseClient';
import { backendFetch, usePageAbort } from '@/lib/backendFetch';
import GhostFibers from './components/GhostFibers';
import MessageList from './components/MessageList';
import ChatInput from './components/ChatInput';
import ChatSidebar from './components/ChatSidebar';
import { useTheme } from '@/lib/ThemeContext';

export default function AXChatPage() {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', content: string }[]>([]);
  const { theme } = useTheme();
  const [inputValue, setInputValue] = useState('');
  const [hasStarted, setHasStarted] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [showExitModal, setShowExitModal] = useState(false);

  // Multi-Chat States
  const [chatList, setChatList] = useState<{ id: number, role: string, created_at: string }[]>([]);
  const [currentChatId, setCurrentChatId] = useState<number | null>(null);

  const router = useRouter();
  const pageSignal = usePageAbort();

  // 🌐 ACCESO PÚBLICO: si hay sesión la carga, si no usa perfil invitado
  useEffect(() => {
    const checkUser = async () => {
      const user = await getCurrentUser();
      if (!user) {
        setUserProfile({
          id: 'guest',
          name: 'Guest',
          full_name: 'Guest',
          email: '',
        });
      } else {
        setUserProfile({
          ...user.raw.user_metadata,
          email: user.email,
          id: user.id
        });
      }
    };
    checkUser();
  }, []);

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

  // 📥 CARGAR LISTA DE CHATS DE SUPABASE (solo usuarios autenticados)
  useEffect(() => {
    const loadChats = async () => {
      if (userProfile?.id && userProfile.id !== 'guest') {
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
    setMessages([]);
    setCurrentChatId(null);
    setHasStarted(false);
  };

  const handleSelectChat = async (chatId: number) => {
    setCurrentChatId(chatId);
    const history = await fetchChatMessages(chatId);
    setMessages(history);
    setHasStarted(true);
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

  const streamOrFetchReply = async (
    conversationMessages: { role: 'user' | 'ai'; content: string }[],
    activeChatId: number | null
  ) => {
    const payload = JSON.stringify({
      messages: conversationMessages,
      user_name: userProfile?.full_name || userProfile?.name || undefined,
    });

    const appendFinalMessage = (aiText: string) => {
      setMessages(prev => {
        const finalMessages = [...prev, { role: 'ai' as const, content: aiText }];
        if (activeChatId) updateChatHistory(activeChatId, finalMessages);
        return finalMessages;
      });
    };

    try {
      const streamRes = await backendFetch('/api/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        signal: pageSignal,
      });

      if (streamRes.ok && streamRes.body && streamRes.headers.get('content-type')?.includes('text/event-stream')) {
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
                  setMessages(prev => [...prev, { role: 'ai' as const, content: accumulated }]);
                } else {
                  setMessages(prev => {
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
          if (activeChatId) {
            updateChatHistory(activeChatId, [...conversationMessages, { role: 'ai' as const, content: accumulated }]);
          }
          return;
        }
      }

      // Fallback to non-streaming /api/chat if /api/chat/stream is unavailable (e.g. 404)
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
        appendFinalMessage("System Error: AX Intelligence Core is currently offline or unreachable.");
      }
    } catch (error: any) {
      if (error?.name === 'AbortError' || error === 'PAGE_UNMOUNTED') {
        return;
      }
      appendFinalMessage("Network Error: Could not connect to AX Core.");
    } finally {
      setIsTyping(false);
    }
  };

  const handleRenameChat = async (chatId: number, newTitle: string) => {
    const ok = await renameChatHistory(chatId, newTitle);
    if (ok) {
      setChatList(prev => prev.map(c => (c.id === chatId ? { ...c, role: newTitle } : c)));
    }
  };

  const handleDeleteChat = async (chatId: number) => {
    const ok = await deleteChatHistory(chatId);
    if (ok) {
      setChatList(prev => prev.filter(c => c.id !== chatId));
      if (currentChatId === chatId) {
        handleNewChat();
      }
    }
  };

  const handleRegenerate = async () => {
    if (isTyping || messages.length === 0) return;
    const trimmed = messages[messages.length - 1].role === 'ai' ? messages.slice(0, -1) : messages;
    if (trimmed.length === 0) return;
    setMessages(trimmed);
    setIsTyping(true);
    await streamOrFetchReply(trimmed, currentChatId);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isTyping) return;

    const userMsg = inputValue.trim();
    setInputValue('');
    if (!hasStarted) setHasStarted(true);

    const newMessages = [...messages, { role: 'user' as const, content: userMsg }];
    setMessages(newMessages);
    setIsTyping(true);

    let activeChatId = currentChatId;

    if (userProfile?.id && userProfile.id !== 'guest') {
      if (!activeChatId) {
        const newId = await createChatHistory(userProfile.id, newMessages);
        if (newId) {
          activeChatId = newId;
          setCurrentChatId(newId);
          fetchChatList(userProfile.id).then(list => setChatList(list));
        }
      } else {
        updateChatHistory(activeChatId, newMessages);
      }
    }

    await streamOrFetchReply(newMessages, activeChatId);
  };

  if (!userProfile) return null;

  return (
    <div data-theme={theme} style={{ position: 'relative', minHeight: '100vh', width: '100vw', overflowX: 'hidden' }}>
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        backgroundColor: theme === 'light' ? '#fafafa' : '#020203',
      }}>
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
      <div style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'flex', minHeight: '100vh', width: '100vw' }}>

          <ChatSidebar
            isOpen={isSidebarOpen}
            setIsOpen={setIsSidebarOpen}
            userProfile={userProfile}
            chatList={chatList}
            onNewChat={handleNewChat}
            onSelectChat={handleSelectChat}
            onRenameChat={handleRenameChat}
            onDeleteChat={handleDeleteChat}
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
              hasStarted={hasStarted}
              onRegenerate={handleRegenerate}
            />

            <ChatInput
              inputValue={inputValue}
              setInputValue={setInputValue}
              handleSend={handleSend}
              hasStarted={hasStarted}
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
      </div>
    </div>
  );
}
