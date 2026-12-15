'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { getCurrentUser } from '@/lib/supabaseClient';
import { backendFetch, usePageAbort } from '@/lib/backendFetch';
import { useAudioQueue } from './useAudioQueue';
import { useVoiceVAD, VadMode } from './useVoiceVAD';

export type OrbState = 'idle' | 'listening' | 'thinking' | 'speaking';

declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition: new () => SpeechRecognitionInstance;
  }
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onend: (() => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

interface SpeechRecognitionResultEvent {
  results: ArrayLike<{
    0?: { transcript?: string };
  }>;
}

const isLikelyIncompleteThought = (text: string): boolean => {
  const cleaned = text.trim().toLowerCase().replace(/[.,;]+$/, '');
  if (!cleaned) return false;
  const words = cleaned.split(/\s+/);
  if (words.length <= 3 && !/[?!)…]$/.test(text.trim())) return true;
  const lastWord = words[words.length - 1];
  const connectors = new Set([
    'y', 'e', 'o', 'u', 'pero', 'porque', 'como', 'que', 'de', 'del', 'a', 'al',
    'con', 'para', 'por', 'sin', 'sobre', 'entre', 'hacia', 'hasta', 'entonces',
    'ademas', 'además', 'tambien', 'también', 'cuando', 'donde', 'dónde', 'si', 'aunque',
    'and', 'or', 'but', 'because', 'as', 'that', 'of', 'to', 'with', 'for', 'from',
    'about', 'into', 'so', 'also', 'when', 'where', 'if', 'although', 'like',
  ]);
  return connectors.has(lastWord);
};

export function useVoiceSession() {
  const pageSignal = usePageAbort();
  const isMountedRef = useRef(true);

  const [orbState, setOrbState] = useState<OrbState>('idle');
  const [transcript, setTranscript] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([]);
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [language, setLanguage] = useState<'es' | 'en' | null>(null);
  const [vadMode, setVadMode] = useState<VadMode>('handsfree');

  const [useMockTTS, setUseMockTTS] = useState(false);
  const [activeEngine, setActiveEngine] = useState<'elevenlabs' | 'edge'>('elevenlabs');
  const [charsUsed, setCharsUsed] = useState<number>(0);
  const [maxChars, setMaxChars] = useState<number>(10000);
  const [hoursUntilReset, setHoursUntilReset] = useState<number>(48);
  const [isQuotaExhausted, setIsQuotaExhausted] = useState<boolean>(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  const [userId, setUserId] = useState<string>('default_user');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [unsupportedBrowser, setUnsupportedBrowser] = useState(false);

  // Refs para acceso síncrono dentro de callbacks de audio/STT/VAD
  const userIdRef = useRef<string>('default_user');
  const orbStateRef = useRef<OrbState>('idle');
  const isSessionActiveRef = useRef(false);
  const isQuotaExhaustedRef = useRef(false);
  const isMutedRef = useRef(false);
  const useMockTTSRef = useRef(false);
  const activeEngineRef = useRef<'elevenlabs' | 'edge'>('elevenlabs');
  const aiResponseRef = useRef('');
  const messagesRef = useRef<{ role: string; content: string }[]>([]);
  const languageRef = useRef<'es' | 'en' | null>(null);
  const vadModeRef = useRef<VadMode>('handsfree');

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const silenceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isProcessingRef = useRef<boolean>(false);
  const speechStartTimeRef = useRef<number>(0);
  const transcriptRef = useRef<string>('');
  const committedTranscriptRef = useRef<string>('');
  const sessionTranscriptRef = useRef<string>('');
  const turnAbortRef = useRef<AbortController | null>(null);
  const lastSentUserTextRef = useRef<string>('');

  const useWhisperSttRef = useRef<boolean>(false);
  const isTranscribingMobileRef = useRef<boolean>(false);

  const handleSendTranscriptRef = useRef<(overrideText?: string) => void>(() => {});
  const startMobileTurnRef = useRef<() => void>(() => {});
  const stopMobileRecorderRef = useRef<() => void>(() => {});

  const startRecognitionSafe = useCallback(() => {
    if (useWhisperSttRef.current) {
      startMobileTurnRef.current();
      return;
    }
    try {
      if (recognitionRef.current && !isMutedRef.current) {
        recognitionRef.current.lang = languageRef.current === 'en' ? 'en-US' : 'es-CO';
        recognitionRef.current.start();
      }
    } catch {}
  }, []);

  const stopRecognitionSafe = useCallback(() => {
    stopMobileRecorderRef.current();
    try {
      recognitionRef.current?.stop();
    } catch {}
  }, []);

  const {
    audioRef,
    unlockAudio,
    setDuck,
    beginStreamTurn,
    enqueueBase64,
    markStreamFinished,
    clearQueue,
    speakFallback,
  } = useAudioQueue({
    onPlaybackStart: () => {
      speechStartTimeRef.current = Date.now();
      orbStateRef.current = 'speaking';
      setOrbState('speaking');
      stopRecognitionSafe();
    },
    onPlaybackComplete: () => {
      isProcessingRef.current = false;
      setAiResponse('');
      setTranscript('');
      if (isQuotaExhaustedRef.current) {
        isSessionActiveRef.current = false;
        setIsSessionActive(false);
        orbStateRef.current = 'idle';
        setOrbState('idle');
        stopRecognitionSafe();
        return;
      }
      if (isSessionActiveRef.current) {
        setTimeout(() => {
          if (isSessionActiveRef.current && orbStateRef.current !== 'speaking') {
            orbStateRef.current = 'listening';
            setOrbState('listening');
            if (vadModeRef.current === 'handsfree') {
              startRecognitionSafe();
            }
          }
        }, 180);
      } else {
        orbStateRef.current = 'idle';
        setOrbState('idle');
      }
    },
    onAutoplayBlocked: () => {
      if (aiResponseRef.current) {
        speakFallback(aiResponseRef.current, languageRef.current);
      } else {
        isProcessingRef.current = false;
        if (isSessionActiveRef.current) {
          orbStateRef.current = 'listening';
          setOrbState('listening');
          startRecognitionSafe();
        }
      }
    },
  });

  const applyQuotaSnapshot = useCallback((snapshot: Record<string, unknown>, uid: string) => {
    if (!snapshot || typeof snapshot !== 'object') return;
    const nowSec = Date.now() / 1000;
    const resetAtSec = typeof snapshot.reset_at === 'number' ? snapshot.reset_at : null;

    if (resetAtSec && nowSec >= resetAtSec) {
      setCharsUsed(0);
      setMaxChars(10000);
      setHoursUntilReset(48);
      setIsQuotaExhausted(false);
      isQuotaExhaustedRef.current = false;
      setActiveEngine('elevenlabs');
      activeEngineRef.current = 'elevenlabs';
      setUseMockTTS(false);
      useMockTTSRef.current = false;
      try {
        localStorage.removeItem(`ax_tts_quota_${uid}`);
      } catch {}
      return;
    }

    const mChars =
      typeof snapshot.max_chars === 'number' && snapshot.max_chars > 0 ? snapshot.max_chars : 10000;
    const cUsed =
      typeof snapshot.chars_used === 'number' ? Math.min(mChars, Math.max(0, snapshot.chars_used)) : 0;
    const isExhausted = Boolean(snapshot.exhausted) || cUsed >= mChars || mChars - cUsed <= 0;
    const effectiveCharsUsed = isExhausted ? mChars : cUsed;
    const engine: 'elevenlabs' | 'edge' =
      isExhausted || snapshot.used_engine === 'edge' ? 'edge' : 'elevenlabs';

    let hoursLeft = typeof snapshot.hours_until_reset === 'number' ? snapshot.hours_until_reset : 48;
    if (resetAtSec) {
      hoursLeft = Math.max(0.1, Math.round(((resetAtSec - nowSec) / 3600) * 10) / 10);
    }

    setMaxChars(mChars);
    setCharsUsed(effectiveCharsUsed);
    setHoursUntilReset(hoursLeft);
    setIsQuotaExhausted(isExhausted);
    isQuotaExhaustedRef.current = isExhausted;
    setActiveEngine(engine);
    activeEngineRef.current = engine;
    setUseMockTTS(engine === 'edge');
    useMockTTSRef.current = engine === 'edge';

    if (isExhausted && !isProcessingRef.current && orbStateRef.current !== 'speaking') {
      isSessionActiveRef.current = false;
      setIsSessionActive(false);
      orbStateRef.current = 'idle';
      setOrbState('idle');
      stopRecognitionSafe();
    }

    if (uid && uid !== 'default_user') {
      try {
        localStorage.setItem(
          `ax_tts_quota_${uid}`,
          JSON.stringify({
            chars_used: effectiveCharsUsed,
            max_chars: mChars,
            exhausted: isExhausted,
            used_engine: engine,
            reset_at: resetAtSec || nowSec + hoursLeft * 3600,
            hours_until_reset: hoursLeft,
          })
        );
      } catch {}
    }
  }, [stopRecognitionSafe]);

  const interruptAiImmediate = useCallback(
    (preserveLastUserTurn: boolean = false) => {
      if (turnAbortRef.current) {
        try {
          turnAbortRef.current.abort();
        } catch {}
        turnAbortRef.current = null;
      }
      if (silenceTimerRef.current) {
        clearTimeout(silenceTimerRef.current);
        silenceTimerRef.current = null;
      }
      clearQueue();
      setAiResponse('');
      isProcessingRef.current = false;
      isTranscribingMobileRef.current = false;

      if (preserveLastUserTurn && lastSentUserTextRef.current) {
        const prevMsgs = messagesRef.current;
        if (prevMsgs.length > 0 && prevMsgs[prevMsgs.length - 1].role === 'user') {
          setMessages(prevMsgs.slice(0, -1));
        }
        committedTranscriptRef.current = lastSentUserTextRef.current;
        sessionTranscriptRef.current = '';
        transcriptRef.current = lastSentUserTextRef.current;
        setTranscript(lastSentUserTextRef.current);
        lastSentUserTextRef.current = '';
      } else {
        committedTranscriptRef.current = '';
        sessionTranscriptRef.current = '';
        transcriptRef.current = '';
        setTranscript('');
        lastSentUserTextRef.current = '';
      }

      orbStateRef.current = 'listening';
      setOrbState('listening');
      startRecognitionSafe();
    },
    [clearQueue, startRecognitionSafe]
  );

  const finishMobileTurnRef = useRef<() => void>(() => {});

  const {
    mediaRecorderRef,
    mobileChunksRef,
    mobileMimeTypeRef,
    mobileHasSpokenRef,
    mobileSpeechFramesRef,
    startMobileTurnRecording,
    stopMobileRecorderSilent,
    resumeAudioContextIfNeeded,
    setMicTracksEnabled,
  } = useVoiceVAD({
    isSessionActive,
    isMuted,
    vadMode,
    orbStateRef,
    isProcessingRef,
    useWhisperSttRef,
    speechStartTimeRef,
    onMicPermissionDenied: () => {
      isSessionActiveRef.current = false;
      setIsSessionActive(false);
      orbStateRef.current = 'idle';
      setOrbState('idle');
    },
    onStreamReady: () => {
      if (
        isSessionActiveRef.current &&
        orbStateRef.current === 'listening' &&
        !isProcessingRef.current &&
        !isMutedRef.current
      ) {
        startRecognitionSafe();
      }
    },
    onDuckChange: setDuck,
    onInterrupt: (wasThinking) => interruptAiImmediate(wasThinking),
    onMobileSpeechEnd: () => finishMobileTurnRef.current(),
  });

  useEffect(() => {
    startMobileTurnRef.current = startMobileTurnRecording;
    stopMobileRecorderRef.current = stopMobileRecorderSilent;
  }, [startMobileTurnRecording, stopMobileRecorderSilent]);

  const finishMobileTurnAndSend = useCallback(() => {
    if (!useWhisperSttRef.current || isProcessingRef.current || isTranscribingMobileRef.current) return;
    const rec = mediaRecorderRef.current;
    if (!rec) return;

    isTranscribingMobileRef.current = true;
    mobileHasSpokenRef.current = false;
    mobileSpeechFramesRef.current = 0;
    mediaRecorderRef.current = null;

    orbStateRef.current = 'thinking';
    setOrbState('thinking');

    const finalizeBlobAndSend = async () => {
      const chunks = mobileChunksRef.current.slice();
      mobileChunksRef.current = [];
      const mime = mobileMimeTypeRef.current || 'audio/webm';
      const blob = new Blob(chunks, { type: mime });

      if (!blob || blob.size < 600) {
        isTranscribingMobileRef.current = false;
        if (isSessionActiveRef.current && !isProcessingRef.current) {
          orbStateRef.current = 'listening';
          setOrbState('listening');
          startMobileTurnRecording();
        }
        return;
      }

      try {
        const ext =
          mime.includes('mp4') || mime.includes('aac') ? 'm4a' : mime.includes('ogg') ? 'ogg' : 'webm';
        const formData = new FormData();
        formData.append('file', blob, `voice.${ext}`);
        formData.append('language', languageRef.current || 'es');

        const res = await backendFetch('/api/voice_transcribe', {
          method: 'POST',
          body: formData,
        });
        const data = await res.json();
        const text = (data?.text || '').trim();
        isTranscribingMobileRef.current = false;

        if (!isMountedRef.current || !isSessionActiveRef.current) return;

        if (text.length > 1) {
          transcriptRef.current = text;
          setTranscript(text);
          handleSendTranscriptRef.current(text);
        } else if (!isProcessingRef.current) {
          orbStateRef.current = 'listening';
          setOrbState('listening');
          startMobileTurnRecording();
        }
      } catch (err) {
        console.warn('Mobile STT error:', err);
        isTranscribingMobileRef.current = false;
        if (isSessionActiveRef.current && !isProcessingRef.current) {
          orbStateRef.current = 'listening';
          setOrbState('listening');
          startMobileTurnRecording();
        }
      }
    };

    try {
      if (rec.state !== 'inactive') {
        rec.onstop = () => finalizeBlobAndSend();
        rec.stop();
      } else {
        finalizeBlobAndSend();
      }
    } catch {
      finalizeBlobAndSend();
    }
  }, [
    mediaRecorderRef,
    mobileChunksRef,
    mobileHasSpokenRef,
    mobileMimeTypeRef,
    mobileSpeechFramesRef,
    startMobileTurnRecording,
  ]);

  useEffect(() => {
    finishMobileTurnRef.current = finishMobileTurnAndSend;
  }, [finishMobileTurnAndSend]);

  const handleSendTranscript = useCallback(
    async (overrideText?: string) => {
      if (isProcessingRef.current) return;
      if (silenceTimerRef.current) {
        clearTimeout(silenceTimerRef.current);
        silenceTimerRef.current = null;
      }

      const currentText = (
        (typeof overrideText === 'string' ? overrideText : '') ||
        transcriptRef.current ||
        [committedTranscriptRef.current, sessionTranscriptRef.current].filter(Boolean).join(' ') ||
        transcript
      ).trim();

      committedTranscriptRef.current = '';
      sessionTranscriptRef.current = '';
      transcriptRef.current = '';
      setTranscript('');

      if (!currentText) {
        isProcessingRef.current = false;
        if (isSessionActiveRef.current) {
          orbStateRef.current = 'listening';
          setOrbState('listening');
          startRecognitionSafe();
        } else {
          orbStateRef.current = 'idle';
          setOrbState('idle');
        }
        return;
      }

      isProcessingRef.current = true;
      lastSentUserTextRef.current = currentText;
      stopRecognitionSafe();

      orbStateRef.current = 'thinking';
      setOrbState('thinking');

      const newMessages = [...messagesRef.current, { role: 'user', content: currentText }];
      setMessages(newMessages);

      if (turnAbortRef.current) {
        try {
          turnAbortRef.current.abort();
        } catch {}
      }
      const turnController = new AbortController();
      turnAbortRef.current = turnController;
      const onPageAbort = () => turnController.abort();
      pageSignal?.addEventListener?.('abort', onPageAbort, { once: true });

      const effectiveUserId = userIdRef.current || userId;
      const forceBasicVoice = useMockTTSRef.current || activeEngineRef.current === 'edge';

      try {
        // Intentar primero streaming SSE (/api/voice_chat/stream) para latencia < 1s
        const res = await backendFetch('/api/voice_chat/stream', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: newMessages,
            use_mock_tts: forceBasicVoice,
            user_id: effectiveUserId,
            language: languageRef.current || 'es',
          }),
          signal: turnController.signal,
        });

        lastSentUserTextRef.current = '';

        if (!isMountedRef.current || !isSessionActiveRef.current) {
          isProcessingRef.current = false;
          return;
        }

        if (!res.ok || !res.body) {
          throw new Error(`HTTP ${res.status}`);
        }

        beginStreamTurn();
        const reader = res.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let sseBuffer = '';
        let accumulatedReply = '';
        let receivedAnyAudioChunk = false;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (!isMountedRef.current || !isSessionActiveRef.current) {
            isProcessingRef.current = false;
            return;
          }

          sseBuffer += decoder.decode(value, { stream: true });
          const events = sseBuffer.split('\n\n');
          sseBuffer = events.pop() || '';

          for (const rawEvent of events) {
            const line = rawEvent
              .split('\n')
              .find((l) => l.startsWith('data:'));
            if (!line) continue;

            try {
              const payload = JSON.parse(line.slice(5).trim());
              if (payload.type === 'audio_chunk') {
                if (payload.text) {
                  accumulatedReply = [accumulatedReply, payload.text].filter(Boolean).join(' ');
                  aiResponseRef.current = accumulatedReply;
                  setAiResponse(accumulatedReply);
                }
                if (payload.audio_base64) {
                  receivedAnyAudioChunk = true;
                  enqueueBase64(payload.audio_base64);
                }
              } else if (payload.type === 'quota_exhausted') {
                isProcessingRef.current = false;
                clearQueue();
                applyQuotaSnapshot(payload, effectiveUserId);
                return;
              } else if (payload.type === 'done') {
                applyQuotaSnapshot(payload, effectiveUserId);
                const finalReply = (payload.reply || accumulatedReply).trim();
                if (finalReply) {
                  aiResponseRef.current = finalReply;
                  setAiResponse(finalReply);
                  setMessages((prev) => [...prev, { role: 'ai', content: finalReply }]);
                }
                if (!receivedAnyAudioChunk && finalReply) {
                  speakFallback(finalReply, languageRef.current);
                } else {
                  markStreamFinished();
                }
              } else if (payload.type === 'error') {
                throw new Error(payload.message || 'Voice stream error');
              }
            } catch (parseErr) {
              if (parseErr instanceof SyntaxError) continue;
              throw parseErr;
            }
          }
        }
      } catch (err: unknown) {
        const isAbort = err && typeof err === 'object' && 'name' in err && (err as { name: string }).name === 'AbortError';
        if (isAbort) {
          isProcessingRef.current = false;
          return;
        }
        console.error('Error in voice_chat stream:', err);
        isProcessingRef.current = false;
        clearQueue();
        if (isSessionActiveRef.current) {
          const fallback =
            languageRef.current === 'en'
              ? 'Sorry, there was a temporary connection issue. Please try speaking again.'
              : 'Disculpa, hubo un problema temporal de conexión. Intenta hablarme de nuevo.';
          setAiResponse(fallback);
          speakFallback(fallback, languageRef.current);
        } else {
          setOrbState('idle');
        }
      }
    },
    [
      applyQuotaSnapshot,
      beginStreamTurn,
      clearQueue,
      enqueueBase64,
      markStreamFinished,
      pageSignal,
      speakFallback,
      startRecognitionSafe,
      stopRecognitionSafe,
      transcript,
      userId,
    ]
  );

  useEffect(() => {
    handleSendTranscriptRef.current = handleSendTranscript;
  }, [handleSendTranscript]);

  // Sincronización de usuario y cuota
  useEffect(() => {
    const checkUser = async () => {
      const user = await getCurrentUser();
      setIsLoggedIn(Boolean(user?.id));
      let uid = user?.id || '';
      if (!uid) {
        try {
          let guestId = localStorage.getItem('ax_voice_guest_id');
          if (!guestId) {
            const bytes = new Uint8Array(6);
            crypto.getRandomValues(bytes);
            guestId = `guest_${Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')}`;
            localStorage.setItem('ax_voice_guest_id', guestId);
          }
          uid = guestId;
        } catch {
          uid = 'default_user';
        }
      }
      setUserId(uid);
      userIdRef.current = uid;

      try {
        const cachedRaw = localStorage.getItem(`ax_tts_quota_${uid}`);
        if (cachedRaw) applyQuotaSnapshot(JSON.parse(cachedRaw), uid);
      } catch {}

      const metaUsage = (user as { user_metadata?: { ax_tts_usage?: Record<string, unknown> } })?.user_metadata
        ?.ax_tts_usage;
      if (metaUsage && typeof metaUsage === 'object') {
        applyQuotaSnapshot(metaUsage, uid);
      }

      setIsAuthenticated(true);

      try {
        const res = await backendFetch(`/api/tts_status?user_id=${encodeURIComponent(uid)}`);
        if (res.ok) {
          const statusData = await res.json();
          applyQuotaSnapshot(statusData, uid);
        }
      } catch (err) {
        console.warn('Could not fetch initial TTS quota status:', err);
      }
    };
    checkUser();
  }, [applyQuotaSnapshot]);

  // Sync refs
  useEffect(() => {
    if (orbState === 'speaking' && orbStateRef.current !== 'speaking') {
      speechStartTimeRef.current = Date.now();
    }
    orbStateRef.current = orbState;
    isSessionActiveRef.current = isSessionActive;
    useMockTTSRef.current = useMockTTS;
    activeEngineRef.current = activeEngine;
    aiResponseRef.current = aiResponse;
    messagesRef.current = messages;
    languageRef.current = language;
    vadModeRef.current = vadMode;
  }, [orbState, isSessionActive, useMockTTS, activeEngine, aiResponse, messages, language, vadMode]);

  // Sync mute
  useEffect(() => {
    isMutedRef.current = isMuted;
    setMicTracksEnabled(!isMuted);
    if (isMuted) {
      stopRecognitionSafe();
    } else if (isSessionActiveRef.current && orbStateRef.current === 'listening') {
      startRecognitionSafe();
    }
  }, [isMuted, setMicTracksEnabled, startRecognitionSafe, stopRecognitionSafe]);

  // Sync language
  useEffect(() => {
    if (recognitionRef.current && language) {
      recognitionRef.current.lang = language === 'en' ? 'en-US' : 'es-CO';
    }
  }, [language]);

  // Reset mute when session ends
  useEffect(() => {
    if (!isSessionActive) setIsMuted(false);
  }, [isSessionActive]);

  // Inicializar Web Speech API (Desktop) o Whisper STT (Móvil / Safari / Firefox)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    isMountedRef.current = true;

    const ua = navigator.userAgent || '';
    const isMobileDevice = /Android|iPhone|iPad|iPod|Mobile|CriOS|FxiOS|EdgiOS/i.test(ua);
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (isMobileDevice || !SpeechRecognition) {
      useWhisperSttRef.current = true;
      setUnsupportedBrowser(false);
    } else {
      useWhisperSttRef.current = false;
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'es-CO';

      recognition.onresult = (event: SpeechRecognitionResultEvent) => {
        let fullSessionText = '';
        for (let i = 0; i < event.results.length; ++i) {
          fullSessionText += event.results[i][0]?.transcript || '';
        }
        sessionTranscriptRef.current = fullSessionText.trim();
        const combined = [committedTranscriptRef.current, sessionTranscriptRef.current]
          .filter(Boolean)
          .join(' ')
          .replace(/\s+/g, ' ')
          .trim();

        transcriptRef.current = combined;
        setTranscript(combined);

        if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);

        // Tiempos calibrados para no cortar pausas naturales al hablar
        const waitMs = isLikelyIncompleteThought(combined) ? 2500 : 1850;
        silenceTimerRef.current = setTimeout(() => {
          if (!isSessionActiveRef.current || orbStateRef.current !== 'listening' || isProcessingRef.current) return;
          if (vadModeRef.current === 'push_to_talk') return; // En PTT el usuario decide cuándo enviar
          handleSendTranscriptRef.current();
        }, waitMs);
      };

      recognition.onend = () => {
        if (silenceTimerRef.current) {
          clearTimeout(silenceTimerRef.current);
          silenceTimerRef.current = null;
        }
        if (!isSessionActiveRef.current) {
          setOrbState('idle');
          return;
        }
        if (orbStateRef.current === 'listening' && !isProcessingRef.current) {
          if (sessionTranscriptRef.current) {
            committedTranscriptRef.current = [committedTranscriptRef.current, sessionTranscriptRef.current]
              .filter(Boolean)
              .join(' ')
              .replace(/\s+/g, ' ')
              .trim();
            sessionTranscriptRef.current = '';
          }
          if (committedTranscriptRef.current && vadModeRef.current === 'handsfree') {
            silenceTimerRef.current = setTimeout(() => {
              if (
                isSessionActiveRef.current &&
                orbStateRef.current === 'listening' &&
                !isProcessingRef.current &&
                transcriptRef.current.trim()
              ) {
                handleSendTranscriptRef.current();
              }
            }, 1500);
          }
          try {
            if (recognitionRef.current && !isMutedRef.current) {
              recognitionRef.current.lang = languageRef.current === 'en' ? 'en-US' : 'es-CO';
              recognitionRef.current.start();
            }
          } catch {}
        }
      };

      recognition.onerror = (event: { error: string }) => {
        if ((event.error === 'no-speech' || event.error === 'aborted') && isSessionActiveRef.current) {
          return;
        }
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          isSessionActiveRef.current = false;
          setIsSessionActive(false);
          setOrbState('idle');
        } else {
          console.warn('Speech recognition transient error:', event.error);
        }
      };

      recognitionRef.current = recognition;
    }

    const stopAll = () => {
      isSessionActiveRef.current = false;
      if (silenceTimerRef.current) {
        clearTimeout(silenceTimerRef.current);
        silenceTimerRef.current = null;
      }
      clearQueue();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.onresult = null;
          recognitionRef.current.onend = null;
          recognitionRef.current.onerror = null;
          recognitionRef.current.abort();
          recognitionRef.current.stop();
        } catch {}
        recognitionRef.current = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        stopRecognitionSafe();
        setMicTracksEnabled(false);
      } else if (document.visibilityState === 'visible') {
        if (isSessionActiveRef.current && !isMutedRef.current) {
          setMicTracksEnabled(true);
          if (orbStateRef.current === 'listening') {
            startRecognitionSafe();
          }
        }
      }
    };

    window.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', stopAll);

    return () => {
      isMountedRef.current = false;
      window.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', stopAll);
      stopAll();
    };
  }, [clearQueue, setMicTracksEnabled, startRecognitionSafe, stopRecognitionSafe]);

  const handleSelectLanguage = useCallback(
    (lang: 'es' | 'en') => {
      if (isQuotaExhaustedRef.current) return;
      unlockAudio();
      resumeAudioContextIfNeeded();

      languageRef.current = lang;
      setLanguage(lang);
      try {
        sessionStorage.setItem('ax_voice_language', lang);
      } catch {}

      isProcessingRef.current = false;
      isSessionActiveRef.current = true;
      orbStateRef.current = 'listening';
      setIsSessionActive(true);
      setOrbState('listening');
      startRecognitionSafe();
    },
    [resumeAudioContextIfNeeded, startRecognitionSafe, unlockAudio]
  );

  const toggleListening = useCallback(() => {
    if (isQuotaExhaustedRef.current) return;
    unlockAudio();
    resumeAudioContextIfNeeded();

    if (isSessionActiveRef.current) {
      if (orbStateRef.current === 'speaking' || orbStateRef.current === 'thinking') {
        interruptAiImmediate(orbStateRef.current === 'thinking');
      } else if (useWhisperSttRef.current && mobileHasSpokenRef.current) {
        finishMobileTurnAndSend();
      } else if (transcriptRef.current.trim()) {
        handleSendTranscriptRef.current();
      } else if (vadModeRef.current === 'push_to_talk' && orbStateRef.current === 'listening') {
        startRecognitionSafe();
      }
    } else {
      isProcessingRef.current = false;
      isSessionActiveRef.current = true;
      orbStateRef.current = 'listening';
      setIsSessionActive(true);
      setTranscript('');
      setAiResponse('');
      setOrbState('listening');
      startRecognitionSafe();
    }
  }, [
    finishMobileTurnAndSend,
    interruptAiImmediate,
    mobileHasSpokenRef,
    resumeAudioContextIfNeeded,
    startRecognitionSafe,
    unlockAudio,
  ]);

  const endSession = useCallback(() => {
    isSessionActiveRef.current = false;
    setIsSessionActive(false);
    orbStateRef.current = 'idle';
    setOrbState('idle');
    clearQueue();
    stopRecognitionSafe();
  }, [clearQueue, stopRecognitionSafe]);

  // Atajo de teclado Espacio para interrumpir o enviar turno al instante
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !e.repeat && languageRef.current !== null) {
        const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
        if (tag === 'input' || tag === 'textarea' || tag === 'button') return;
        e.preventDefault();
        toggleListening();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleListening]);

  return {
    orbState,
    transcript,
    aiResponse,
    isSessionActive,
    language,
    vadMode,
    setVadMode,
    activeEngine,
    charsUsed,
    maxChars,
    hoursUntilReset,
    isQuotaExhausted,
    isLoggedIn,
    isAuthenticated,
    isMuted,
    setIsMuted,
    unsupportedBrowser,
    setUnsupportedBrowser,
    audioRef,
    handleSelectLanguage,
    toggleListening,
    endSession,
  };
}
