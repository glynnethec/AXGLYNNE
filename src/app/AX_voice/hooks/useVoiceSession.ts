'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { backendFetch, usePageAbort } from '@/lib/backendFetch';
import { getCurrentUser } from '@/lib/supabaseClient';
import {
  OrbState,
  QuotaSnapshot,
  VoiceEngine,
  VoiceLanguage,
  VoiceMessage,
  VoiceStreamEvent,
} from '../types/voice';
import { useAudioQueue } from './useAudioQueue';

const MAX_DEFAULT_CHARS = 7000;

function getSupportedMimeType(): string {
  if (typeof window === 'undefined' || typeof MediaRecorder === 'undefined') return '';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
    'audio/ogg',
  ];
  for (const mime of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(mime)) return mime;
    } catch {
      // ignore
    }
  }
  return '';
}

export function useVoiceSession() {
  const pageSignal = usePageAbort();

  const [isReady, setIsReady] = useState(false);
  const [orbState, setOrbState] = useState<OrbState>('idle');
  const [language, setLanguage] = useState<VoiceLanguage | null>(null);
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);

  const [activeEngine, setActiveEngine] = useState<VoiceEngine>('elevenlabs');
  const [charsUsed, setCharsUsed] = useState(0);
  const [maxChars, setMaxChars] = useState(MAX_DEFAULT_CHARS);
  const [hoursUntilReset, setHoursUntilReset] = useState(48);

  const isMountedRef = useRef(true);
  const userIdRef = useRef('default_user');
  const orbStateRef = useRef<OrbState>('idle');
  const languageRef = useRef<VoiceLanguage | null>(null);
  const isSessionActiveRef = useRef(false);
  const isMutedRef = useRef(false);
  const isProcessingRef = useRef(false);
  const activeEngineRef = useRef<VoiceEngine>('elevenlabs');
  const messagesRef = useRef<VoiceMessage[]>([]);
  const speechStartTimeRef = useRef(0);

  // Mic & VAD refs
  const micStreamRef = useRef<MediaStream | null>(null);
  const micAudioCtxRef = useRef<AudioContext | null>(null);
  const micAnalyserRef = useRef<AnalyserNode | null>(null);
  const vadIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const noiseFloorRef = useRef(12);

  // MediaRecorder turn capture refs
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const hasSpokenInTurnRef = useRef(false);
  const speechFramesRef = useRef(0);
  const lastVoiceAtRef = useRef(0);
  const recordStartedAtRef = useRef(0);
  const isTranscribingRef = useRef(false);
  const discardOnStopRef = useRef(false);
  const turnAbortRef = useRef<AbortController | null>(null);

  const setOrb = useCallback((next: OrbState) => {
    orbStateRef.current = next;
    setOrbState(next);
  }, []);

  const applyQuotaSnapshot = useCallback((snapshot: QuotaSnapshot | null | undefined, uid: string) => {
    if (!snapshot || typeof snapshot !== 'object') return;
    const nowSec = Date.now() / 1000;
    const resetAtSec = typeof snapshot.reset_at === 'number' ? snapshot.reset_at : null;

    if (resetAtSec && nowSec >= resetAtSec) {
      setCharsUsed(0);
      setMaxChars(MAX_DEFAULT_CHARS);
      setHoursUntilReset(48);
      setActiveEngine('elevenlabs');
      activeEngineRef.current = 'elevenlabs';
      try {
        localStorage.removeItem(`ax_tts_quota_${uid}`);
      } catch {
        // ignore
      }
      return;
    }

    const mChars = typeof snapshot.max_chars === 'number' && snapshot.max_chars > 0 ? snapshot.max_chars : MAX_DEFAULT_CHARS;
    const cUsed = typeof snapshot.chars_used === 'number' ? Math.min(mChars, Math.max(0, snapshot.chars_used)) : 0;
    const isExhausted = Boolean(snapshot.exhausted) || cUsed >= mChars || mChars - cUsed <= 0;
    const effectiveUsed = isExhausted ? mChars : cUsed;
    const engine: VoiceEngine = isExhausted || snapshot.used_engine === 'edge' ? 'edge' : 'elevenlabs';

    let hoursLeft = typeof snapshot.hours_until_reset === 'number' ? snapshot.hours_until_reset : 48;
    if (resetAtSec) {
      hoursLeft = Math.max(0.1, Math.round(((resetAtSec - nowSec) / 3600) * 10) / 10);
    }

    setMaxChars(mChars);
    setCharsUsed(effectiveUsed);
    setHoursUntilReset(hoursLeft);
    setActiveEngine(engine);
    activeEngineRef.current = engine;

    if (uid && uid !== 'default_user') {
      try {
        localStorage.setItem(
          `ax_tts_quota_${uid}`,
          JSON.stringify({
            chars_used: effectiveUsed,
            max_chars: mChars,
            exhausted: isExhausted,
            used_engine: engine,
            reset_at: resetAtSec || nowSec + hoursLeft * 3600,
            hours_until_reset: hoursLeft,
          })
        );
      } catch {
        // ignore
      }
    }
  }, []);

  const startTurnRecordingRef = useRef<() => void>(() => {});

  const { audioRef, unlockAudio, startTurn, enqueueChunk, markStreamComplete, stopAll } = useAudioQueue({
    languageRef,
    onPlaybackStart: () => {
      if (!isMountedRef.current || !isSessionActiveRef.current) return;
      speechStartTimeRef.current = Date.now();
      setOrb('speaking');
    },
    onQueueDrained: () => {
      isProcessingRef.current = false;
      if (!isMountedRef.current) return;
      if (isSessionActiveRef.current) {
        setOrb('listening');
        if (!isMutedRef.current) {
          startTurnRecordingRef.current();
        }
      } else {
        setOrb('idle');
      }
    },
  });

  const stopRecorderSilently = useCallback(() => {
    const rec = mediaRecorderRef.current;
    if (rec && rec.state !== 'inactive') {
      discardOnStopRef.current = true;
      try {
        rec.stop();
      } catch {
        // ignore
      }
    }
    mediaRecorderRef.current = null;
    recordedChunksRef.current = [];
    hasSpokenInTurnRef.current = false;
    speechFramesRef.current = 0;
  }, []);

  const sendTranscriptToBackend = useCallback(async (userText: string) => {
    const cleanText = userText.trim();
    if (!cleanText || !isSessionActiveRef.current || !isMountedRef.current) {
      isProcessingRef.current = false;
      if (isSessionActiveRef.current && !isMutedRef.current) {
        setOrb('listening');
        startTurnRecordingRef.current();
      }
      return;
    }

    isProcessingRef.current = true;
    stopRecorderSilently();
    setOrb('thinking');

    const nextMessages: VoiceMessage[] = [...messagesRef.current, { role: 'user', content: cleanText }];
    messagesRef.current = nextMessages;

    if (turnAbortRef.current) {
      try {
        turnAbortRef.current.abort();
      } catch {
        // ignore
      }
    }
    const turnController = new AbortController();
    turnAbortRef.current = turnController;
    const onPageAbort = () => turnController.abort();
    pageSignal?.addEventListener?.('abort', onPageAbort, { once: true });

    const playbackEpoch = startTurn();
    const uid = userIdRef.current;
    const forceEdge = activeEngineRef.current === 'edge';
    const lang = languageRef.current || 'es';

    try {
      const res = await backendFetch('/api/voice_chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages,
          use_mock_tts: forceEdge,
          user_id: uid,
          language: lang,
        }),
        signal: turnController.signal,
      });

      if (!res.ok || !res.body) {
        throw new Error(`HTTP ${res.status}`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let lineBuffer = '';
      let finalReply = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (turnController.signal.aborted || !isMountedRef.current || !isSessionActiveRef.current) {
          try {
            reader.cancel();
          } catch {
            // ignore
          }
          return;
        }

        lineBuffer += decoder.decode(value, { stream: true });
        const lines = lineBuffer.split('\n');
        lineBuffer = lines.pop() || '';

        for (const rawLine of lines) {
          const trimmed = rawLine.trim();
          if (!trimmed) continue;
          let evt: VoiceStreamEvent;
          try {
            evt = JSON.parse(trimmed) as VoiceStreamEvent;
          } catch {
            continue;
          }

          if (evt.type === 'audio_chunk') {
            enqueueChunk(
              { audioBase64: evt.audio_base64, text: evt.text },
              playbackEpoch
            );
          } else if (evt.type === 'done') {
            finalReply = evt.reply || finalReply;
            applyQuotaSnapshot(evt, uid);
          } else if (evt.type === 'error') {
            throw new Error(evt.detail || 'Voice stream error');
          }
        }
      }

      if (lineBuffer.trim()) {
        try {
          const evt = JSON.parse(lineBuffer.trim()) as VoiceStreamEvent;
          if (evt.type === 'audio_chunk') {
            enqueueChunk({ audioBase64: evt.audio_base64, text: evt.text }, playbackEpoch);
          } else if (evt.type === 'done') {
            finalReply = evt.reply || finalReply;
            applyQuotaSnapshot(evt, uid);
          }
        } catch {
          // ignore trailing partial
        }
      }

      if (finalReply) {
        messagesRef.current = [...messagesRef.current, { role: 'ai', content: finalReply }];
      }
      markStreamComplete(playbackEpoch);
    } catch (err: unknown) {
      if ((err as { name?: string })?.name === 'AbortError') {
        isProcessingRef.current = false;
        return;
      }
      console.error('[AX Voice] Stream error:', err);
      stopAll();
      isProcessingRef.current = false;
      if (isMountedRef.current && isSessionActiveRef.current) {
        setOrb('listening');
        if (!isMutedRef.current) startTurnRecordingRef.current();
      } else if (isMountedRef.current) {
        setOrb('idle');
      }
    } finally {
      pageSignal?.removeEventListener?.('abort', onPageAbort);
    }
  }, [applyQuotaSnapshot, enqueueChunk, markStreamComplete, pageSignal, setOrb, startTurn, stopAll, stopRecorderSilently]);

  const startTurnRecording = useCallback(() => {
    if (!micStreamRef.current || !isSessionActiveRef.current || isMutedRef.current || isProcessingRef.current) return;
    if (typeof MediaRecorder === 'undefined') return;

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      discardOnStopRef.current = true;
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }

    recordedChunksRef.current = [];
    hasSpokenInTurnRef.current = false;
    speechFramesRef.current = 0;
    discardOnStopRef.current = false;
    recordStartedAtRef.current = Date.now();

    const mimeType = getSupportedMimeType();
    try {
      const recorder = mimeType
        ? new MediaRecorder(micStreamRef.current, { mimeType })
        : new MediaRecorder(micStreamRef.current);

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          recordedChunksRef.current.push(e.data);
        }
      };
      recorder.start(250);
      mediaRecorderRef.current = recorder;
    } catch (err) {
      console.warn('[AX Voice] Could not start MediaRecorder:', err);
    }
  }, []);

  startTurnRecordingRef.current = startTurnRecording;

  const finishTurnAndTranscribe = useCallback(async () => {
    const rec = mediaRecorderRef.current;
    if (!rec || rec.state === 'inactive' || isTranscribingRef.current || isProcessingRef.current) return;

    isTranscribingRef.current = true;
    discardOnStopRef.current = false;
    setOrb('thinking');

    const mimeType = rec.mimeType || 'audio/webm';
    const blob = await new Promise<Blob | null>((resolve) => {
      rec.onstop = () => {
        if (discardOnStopRef.current) {
          resolve(null);
          return;
        }
        const chunks = recordedChunksRef.current;
        recordedChunksRef.current = [];
        resolve(chunks.length > 0 ? new Blob(chunks, { type: mimeType }) : null);
      };
      try {
        rec.stop();
      } catch {
        resolve(null);
      }
    });

    mediaRecorderRef.current = null;
    hasSpokenInTurnRef.current = false;
    speechFramesRef.current = 0;

    if (!blob || blob.size < 1800 || !isSessionActiveRef.current || !isMountedRef.current) {
      isTranscribingRef.current = false;
      if (isSessionActiveRef.current && !isMutedRef.current) {
        setOrb('listening');
        startTurnRecording();
      }
      return;
    }

    try {
      const ext = mimeType.includes('mp4') ? 'm4a' : mimeType.includes('ogg') ? 'ogg' : 'webm';
      const formData = new FormData();
      formData.append('file', blob, `voice.${ext}`);
      formData.append('language', languageRef.current || 'es');

      const res = await backendFetch('/api/voice_transcribe', {
        method: 'POST',
        body: formData,
        signal: pageSignal,
      });

      if (!res.ok) throw new Error(`STT HTTP ${res.status}`);
      const data = await res.json();
      const text = (data?.text || '').trim();
      isTranscribingRef.current = false;

      if (text && isSessionActiveRef.current && isMountedRef.current) {
        await sendTranscriptToBackend(text);
      } else if (isSessionActiveRef.current && !isMutedRef.current) {
        setOrb('listening');
        startTurnRecording();
      }
    } catch (err: unknown) {
      isTranscribingRef.current = false;
      if ((err as { name?: string })?.name !== 'AbortError') {
        console.warn('[AX Voice] Transcription error:', err);
      }
      if (isSessionActiveRef.current && isMountedRef.current && !isMutedRef.current) {
        setOrb('listening');
        startTurnRecording();
      }
    }
  }, [pageSignal, sendTranscriptToBackend, setOrb, startTurnRecording]);

  const interruptImmediately = useCallback(() => {
    if (turnAbortRef.current) {
      try {
        turnAbortRef.current.abort();
      } catch {
        // ignore
      }
      turnAbortRef.current = null;
    }
    stopAll();
    isProcessingRef.current = false;
    isTranscribingRef.current = false;
    if (isSessionActiveRef.current) {
      setOrb('listening');
      if (!isMutedRef.current) startTurnRecording();
    } else {
      setOrb('idle');
    }
  }, [setOrb, startTurnRecording, stopAll]);

  // 1. Public guest / Supabase user initialization + quota sync
  useEffect(() => {
    isMountedRef.current = true;
    const initUser = async () => {
      const user = await getCurrentUser();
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
      userIdRef.current = uid;

      try {
        const cached = localStorage.getItem(`ax_tts_quota_${uid}`);
        if (cached) applyQuotaSnapshot(JSON.parse(cached), uid);
      } catch {
        // ignore
      }

      const metaUsage = (user as { user_metadata?: { ax_tts_usage?: QuotaSnapshot } } | null)?.user_metadata?.ax_tts_usage;
      if (metaUsage) applyQuotaSnapshot(metaUsage, uid);

      if (isMountedRef.current) setIsReady(true);

      try {
        const res = await backendFetch(`/api/tts_status?user_id=${encodeURIComponent(uid)}`, {
          signal: pageSignal,
        });
        if (res.ok && isMountedRef.current) {
          applyQuotaSnapshot(await res.json(), uid);
        }
      } catch {
        // ignore
      }
    };

    initUser();
    return () => {
      isMountedRef.current = false;
    };
  }, [applyQuotaSnapshot, pageSignal]);

  // 2. WebAudio adaptive VAD + mic lifecycle
  useEffect(() => {
    if (!isSessionActive) {
      stopRecorderSilently();
      if (vadIntervalRef.current) {
        clearInterval(vadIntervalRef.current);
        vadIntervalRef.current = null;
      }
      if (micStreamRef.current) {
        micStreamRef.current.getTracks().forEach((t) => t.stop());
        micStreamRef.current = null;
      }
      if (micAudioCtxRef.current && micAudioCtxRef.current.state !== 'closed') {
        micAudioCtxRef.current.close().catch(() => {});
        micAudioCtxRef.current = null;
      }
      return;
    }

    let cancelled = false;
    const startMic = async () => {
      try {
        setMicError(null);
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        micStreamRef.current = stream;

        if (orbStateRef.current === 'listening' && !isProcessingRef.current && !isMutedRef.current) {
          startTurnRecording();
        }

        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        micAudioCtxRef.current = ctx;
        if (ctx.state === 'suspended') {
          await ctx.resume().catch(() => {});
        }

        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 512;
        analyser.smoothingTimeConstant = 0.2;
        source.connect(analyser);
        micAnalyserRef.current = analyser;

        const binCount = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(binCount);
        let bargeInHits = 0;

        vadIntervalRef.current = setInterval(() => {
          if (!micAnalyserRef.current || !isSessionActiveRef.current || isMutedRef.current) return;
          if (micAudioCtxRef.current?.state === 'suspended') {
            micAudioCtxRef.current.resume().catch(() => {});
          }

          micAnalyserRef.current.getByteFrequencyData(dataArray);

          const subBassAvg = binCount > 1 ? (dataArray[0] + dataArray[1]) / 2 : 0;

          let f1Sum = 0;
          let f1Count = 0;
          let activeF1Bins = 0;
          for (let i = 2; i <= 9 && i < binCount; i++) {
            const v = dataArray[i];
            f1Sum += v;
            f1Count++;
            if (v >= 36) activeF1Bins++;
          }
          const f1Avg = f1Count > 0 ? f1Sum / f1Count : 0;

          let f2Sum = 0;
          let f2Count = 0;
          for (let i = 10; i <= 24 && i < binCount; i++) {
            f2Sum += dataArray[i];
            f2Count++;
          }
          const f2Avg = f2Count > 0 ? f2Sum / f2Count : 0;
          const vocalAvg = (f1Sum + f2Sum) / Math.max(1, f1Count + f2Count);

          let highSum = 0;
          let highCount = 0;
          for (let i = 33; i <= 85 && i < binCount; i++) {
            highSum += dataArray[i];
            highCount++;
          }
          const highAvg = highCount > 0 ? highSum / highCount : 0;

          let totalSum = 0;
          let totalCount = 0;
          for (let i = 2; i <= 32 && i < binCount; i++) {
            totalSum += dataArray[i];
            totalCount++;
          }
          const totalVolume = totalCount > 0 ? totalSum / totalCount : 0;

          if (orbStateRef.current !== 'speaking' && !hasSpokenInTurnRef.current && totalVolume < noiseFloorRef.current + 8) {
            noiseFloorRef.current = noiseFloorRef.current * 0.95 + totalVolume * 0.05;
          }

          if (orbStateRef.current === 'listening' && !isProcessingRef.current && !isTranscribingRef.current) {
            bargeInHits = 0;
            if (!mediaRecorderRef.current || mediaRecorderRef.current.state === 'inactive') {
              startTurnRecording();
            }

            const voiceThreshold = Math.max(20, noiseFloorRef.current + 9);
            const isSpeakingNow =
              totalVolume >= voiceThreshold &&
              f1Avg >= 24 &&
              f2Avg >= 14 &&
              activeF1Bins >= 3 &&
              f1Avg > highAvg * 1.7;

            if (isSpeakingNow) {
              speechFramesRef.current += 1;
              lastVoiceAtRef.current = Date.now();
              if (speechFramesRef.current >= 4) {
                hasSpokenInTurnRef.current = true;
              }
            } else if (hasSpokenInTurnRef.current) {
              if (Date.now() - lastVoiceAtRef.current >= 900) {
                finishTurnAndTranscribe();
              }
            } else {
              speechFramesRef.current = Math.max(0, speechFramesRef.current - 2);
              if (recordStartedAtRef.current && Date.now() - recordStartedAtRef.current > 10000) {
                startTurnRecording();
              }
            }
          } else if (orbStateRef.current === 'speaking' || orbStateRef.current === 'thinking') {
            if (orbStateRef.current === 'speaking' && Date.now() - speechStartTimeRef.current < 250) {
              bargeInHits = 0;
              return;
            }
            const requiredThreshold = Math.max(36, noiseFloorRef.current + 20);
            const isHumanBargeIn =
              totalVolume >= requiredThreshold &&
              vocalAvg >= 30 &&
              f1Avg >= 42 &&
              f2Avg >= 24 &&
              activeF1Bins >= 4 &&
              f1Avg >= f2Avg * 0.85 &&
              f1Avg > highAvg * 2.35 &&
              subBassAvg <= f1Avg * 1.45;

            if (isHumanBargeIn) {
              bargeInHits += 1;
              if (bargeInHits >= 7) {
                bargeInHits = 0;
                interruptImmediately();
              }
            } else {
              bargeInHits = Math.max(0, bargeInHits - 2);
            }
          } else {
            bargeInHits = 0;
          }
        }, 30);
      } catch (err: unknown) {
        const name = (err as { name?: string })?.name;
        if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
          setMicError('Permiso de micrófono denegado');
          isSessionActiveRef.current = false;
          setIsSessionActive(false);
          setOrb('idle');
        } else {
          console.warn('[AX Voice] Mic initialization error:', err);
        }
      }
    };

    startMic();

    return () => {
      cancelled = true;
      stopRecorderSilently();
      if (vadIntervalRef.current) {
        clearInterval(vadIntervalRef.current);
        vadIntervalRef.current = null;
      }
      if (micStreamRef.current) {
        micStreamRef.current.getTracks().forEach((t) => t.stop());
        micStreamRef.current = null;
      }
      if (micAudioCtxRef.current && micAudioCtxRef.current.state !== 'closed') {
        micAudioCtxRef.current.close().catch(() => {});
        micAudioCtxRef.current = null;
      }
    };
  }, [finishTurnAndTranscribe, interruptImmediately, isSessionActive, setOrb, startTurnRecording, stopRecorderSilently]);

  const selectLanguage = useCallback((lang: VoiceLanguage) => {
    unlockAudio();
    languageRef.current = lang;
    setLanguage(lang);
    try {
      sessionStorage.setItem('ax_voice_language', lang);
    } catch {
      // ignore
    }
    isProcessingRef.current = false;
    isSessionActiveRef.current = true;
    setIsSessionActive(true);
    setOrb('listening');
  }, [setOrb, unlockAudio]);

  const handleOrbTap = useCallback(() => {
    unlockAudio();
    if (!isSessionActiveRef.current) {
      isProcessingRef.current = false;
      isSessionActiveRef.current = true;
      setIsSessionActive(true);
      setOrb('listening');
      return;
    }
    if (orbStateRef.current === 'speaking' || orbStateRef.current === 'thinking') {
      interruptImmediately();
    } else if (hasSpokenInTurnRef.current) {
      finishTurnAndTranscribe();
    }
  }, [finishTurnAndTranscribe, interruptImmediately, setOrb, unlockAudio]);

  const toggleMute = useCallback(() => {
    const next = !isMutedRef.current;
    isMutedRef.current = next;
    setIsMuted(next);
    if (micStreamRef.current) {
      micStreamRef.current.getAudioTracks().forEach((t) => {
        t.enabled = !next;
      });
    }
    if (next) {
      stopRecorderSilently();
    } else if (isSessionActiveRef.current && orbStateRef.current === 'listening') {
      startTurnRecording();
    }
  }, [startTurnRecording, stopRecorderSilently]);

  const endSession = useCallback(() => {
    if (turnAbortRef.current) {
      try {
        turnAbortRef.current.abort();
      } catch {
        // ignore
      }
    }
    stopAll();
    stopRecorderSilently();
    isSessionActiveRef.current = false;
    isProcessingRef.current = false;
    setIsSessionActive(false);
    setOrb('idle');
  }, [setOrb, stopAll, stopRecorderSilently]);

  return {
    isReady,
    orbState,
    language,
    isSessionActive,
    isMuted,
    micError,
    activeEngine,
    charsUsed,
    maxChars,
    hoursUntilReset,
    audioRef,
    selectLanguage,
    handleOrbTap,
    toggleMute,
    endSession,
  };
}
