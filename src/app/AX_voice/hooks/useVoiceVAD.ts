'use client';

import { useCallback, useEffect, useRef } from 'react';

export type VadMode = 'handsfree' | 'push_to_talk';

interface UseVoiceVADOptions {
  isSessionActive: boolean;
  isMuted: boolean;
  vadMode: VadMode;
  orbStateRef: React.MutableRefObject<'idle' | 'listening' | 'thinking' | 'speaking'>;
  isProcessingRef: React.MutableRefObject<boolean>;
  useWhisperSttRef: React.MutableRefObject<boolean>;
  speechStartTimeRef: React.MutableRefObject<number>;
  onMicPermissionDenied: () => void;
  onStreamReady: () => void;
  onDuckChange: (ducked: boolean) => void;
  onInterrupt: (wasThinking: boolean) => void;
  onMobileSpeechEnd: () => void;
}

/**
 * Hook de VAD (Voice Activity Detection) con:
 * - Calibración adaptativa del piso de ruido ambiental.
 * - Discriminación espectral de voz humana (F1 + F2 vs sub-graves y fricción alta).
 * - Barge-In en dos etapas (Ducking a los ~120ms, Interrupción real a los ~420ms).
 * - Soporte de modo Push-to-Talk para entornos ruidosos sin cortes falsos.
 */
export function useVoiceVAD({
  isSessionActive,
  isMuted,
  vadMode,
  orbStateRef,
  isProcessingRef,
  useWhisperSttRef,
  speechStartTimeRef,
  onMicPermissionDenied,
  onStreamReady,
  onDuckChange,
  onInterrupt,
  onMobileSpeechEnd,
}: UseVoiceVADOptions) {
  const micStreamRef = useRef<MediaStream | null>(null);
  const micAudioCtxRef = useRef<AudioContext | null>(null);
  const micAnalyserRef = useRef<AnalyserNode | null>(null);
  const vadIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const noiseFloorRef = useRef<number>(14);
  const lastVoiceActivityRef = useRef<number>(0);

  // Estado interno de grabación móvil (Whisper STT)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mobileChunksRef = useRef<BlobPart[]>([]);
  const mobileMimeTypeRef = useRef<string>('');
  const mobileHasSpokenRef = useRef<boolean>(false);
  const mobileSpeechFramesRef = useRef<number>(0);
  const mobileRecordStartRef = useRef<number>(0);

  const isMutedRef = useRef(isMuted);
  const vadModeRef = useRef(vadMode);
  const isDuckedRef = useRef(false);

  const onMicPermissionDeniedRef = useRef(onMicPermissionDenied);
  const onStreamReadyRef = useRef(onStreamReady);
  const onDuckChangeRef = useRef(onDuckChange);
  const onInterruptRef = useRef(onInterrupt);
  const onMobileSpeechEndRef = useRef(onMobileSpeechEnd);

  useEffect(() => {
    isMutedRef.current = isMuted;
    vadModeRef.current = vadMode;
    onMicPermissionDeniedRef.current = onMicPermissionDenied;
    onStreamReadyRef.current = onStreamReady;
    onDuckChangeRef.current = onDuckChange;
    onInterruptRef.current = onInterrupt;
    onMobileSpeechEndRef.current = onMobileSpeechEnd;
  }, [
    isMuted,
    vadMode,
    onMicPermissionDenied,
    onStreamReady,
    onDuckChange,
    onInterrupt,
    onMobileSpeechEnd,
  ]);

  const getSupportedMimeType = (): string => {
    if (typeof window === 'undefined' || typeof MediaRecorder === 'undefined') return '';
    const candidates = [
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/mp4',
      'audio/ogg;codecs=opus',
      'audio/aac',
    ];
    for (const mime of candidates) {
      try {
        if (MediaRecorder.isTypeSupported(mime)) return mime;
      } catch {}
    }
    return '';
  };

  const stopMobileRecorderSilent = useCallback(() => {
    const rec = mediaRecorderRef.current;
    mediaRecorderRef.current = null;
    mobileHasSpokenRef.current = false;
    mobileSpeechFramesRef.current = 0;
    mobileChunksRef.current = [];
    if (rec) {
      try {
        rec.ondataavailable = null;
        rec.onstop = null;
        if (rec.state !== 'inactive') rec.stop();
      } catch {}
    }
  }, []);

  const startMobileTurnRecording = useCallback(() => {
    if (!useWhisperSttRef.current) return;
    if (!micStreamRef.current || isProcessingRef.current || isMutedRef.current) return;
    if (typeof MediaRecorder === 'undefined') return;

    stopMobileRecorderSilent();

    try {
      const mime = mobileMimeTypeRef.current || getSupportedMimeType();
      mobileMimeTypeRef.current = mime;
      const options = mime ? { mimeType: mime } : undefined;
      const recorder = new MediaRecorder(micStreamRef.current, options);
      mobileChunksRef.current = [];
      mobileHasSpokenRef.current = false;
      mobileSpeechFramesRef.current = 0;
      mobileRecordStartRef.current = Date.now();

      recorder.ondataavailable = (e: BlobEvent) => {
        if (e.data && e.data.size > 0) {
          mobileChunksRef.current.push(e.data);
        }
      };

      recorder.start(200);
      mediaRecorderRef.current = recorder;
    } catch (err) {
      console.warn('Error starting mobile MediaRecorder:', err);
    }
  }, [isProcessingRef, stopMobileRecorderSilent, useWhisperSttRef]);

  const resumeAudioContextIfNeeded = useCallback(() => {
    if (micAudioCtxRef.current && micAudioCtxRef.current.state === 'suspended') {
      micAudioCtxRef.current.resume().catch(() => {});
    }
  }, []);

  const setMicTracksEnabled = useCallback((enabled: boolean) => {
    if (micStreamRef.current) {
      try {
        micStreamRef.current.getAudioTracks().forEach((track) => {
          track.enabled = enabled;
        });
      } catch {}
    }
  }, []);

  useEffect(() => {
    setMicTracksEnabled(!isMuted);
  }, [isMuted, setMicTracksEnabled]);

  useEffect(() => {
    if (!isSessionActive) {
      if (vadIntervalRef.current) clearInterval(vadIntervalRef.current);
      vadIntervalRef.current = null;
      stopMobileRecorderSilent();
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

    const startMicVAD = async () => {
      try {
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
        onStreamReadyRef.current();

        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;

        const ctx = new AudioCtx();
        micAudioCtxRef.current = ctx;
        if (ctx.state === 'suspended') {
          try {
            await ctx.resume();
          } catch {}
        }

        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 512;
        analyser.smoothingTimeConstant = 0.25;
        source.connect(analyser);
        micAnalyserRef.current = analyser;

        let consecutiveVoiceHits = 0;

        vadIntervalRef.current = setInterval(() => {
          if (!micAnalyserRef.current || isMutedRef.current) return;
          if (micAudioCtxRef.current && micAudioCtxRef.current.state === 'suspended') {
            micAudioCtxRef.current.resume().catch(() => {});
          }

          const binCount = micAnalyserRef.current.frequencyBinCount;
          const dataArray = new Uint8Array(binCount);
          micAnalyserRef.current.getByteFrequencyData(dataArray);

          const subBassAvg = binCount > 1 ? (dataArray[0] + dataArray[1]) / 2 : 0;

          let f1Sum = 0;
          let f1Count = 0;
          let activeF1Bins = 0;
          for (let i = 2; i <= 9 && i < binCount; i++) {
            const val = dataArray[i];
            f1Sum += val;
            f1Count++;
            if (val >= 38) activeF1Bins++;
          }
          const f1Avg = f1Count > 0 ? f1Sum / f1Count : 0;

          let f2Sum = 0;
          let f2Count = 0;
          for (let i = 10; i <= 24 && i < binCount; i++) {
            f2Sum += dataArray[i];
            f2Count++;
          }
          const f2Avg = f2Count > 0 ? f2Sum / f2Count : 0;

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

          // Calibración continua del piso de ruido cuando el sistema está escuchando en silencio
          if (
            orbStateRef.current === 'listening' &&
            !mobileHasSpokenRef.current &&
            totalVolume < noiseFloorRef.current + 10
          ) {
            noiseFloorRef.current = noiseFloorRef.current * 0.94 + totalVolume * 0.06;
          }

          // A. Modo Móvil / Whisper STT
          if (
            orbStateRef.current === 'listening' &&
            useWhisperSttRef.current &&
            !isProcessingRef.current
          ) {
            consecutiveVoiceHits = 0;
            if (isDuckedRef.current) {
              isDuckedRef.current = false;
              onDuckChangeRef.current(false);
            }
            if (!mediaRecorderRef.current || mediaRecorderRef.current.state === 'inactive') {
              startMobileTurnRecording();
            }

            const voiceThreshold = Math.max(24, noiseFloorRef.current + 12);
            const isUserSpeaking =
              totalVolume >= voiceThreshold &&
              f1Avg >= 28 &&
              f2Avg >= 18 &&
              activeF1Bins >= 3 &&
              f1Avg > highAvg * 1.9;

            if (isUserSpeaking) {
              mobileSpeechFramesRef.current++;
              lastVoiceActivityRef.current = Date.now();
              if (mobileSpeechFramesRef.current >= 5) {
                mobileHasSpokenRef.current = true;
              }
            } else if (mobileHasSpokenRef.current) {
              // Silencio de 1750ms para no cortar pausas naturales al hablar
              const silenceMs = Date.now() - (lastVoiceActivityRef.current || Date.now());
              if (silenceMs >= 1750) {
                onMobileSpeechEndRef.current();
              }
            } else {
              mobileSpeechFramesRef.current = Math.max(0, mobileSpeechFramesRef.current - 2);
              if (mobileRecordStartRef.current && Date.now() - mobileRecordStartRef.current > 10000) {
                startMobileTurnRecording();
              }
            }
            return;
          }

          // B. Barge-In Estricto (solo en modo manos libres)
          if (
            vadModeRef.current === 'handsfree' &&
            (orbStateRef.current === 'speaking' || orbStateRef.current === 'thinking')
          ) {
            if (orbStateRef.current === 'speaking') {
              // Ventana de gracia inicial de 600ms para evitar eco del arranque de audio
              if (Date.now() - speechStartTimeRef.current < 600) {
                consecutiveVoiceHits = 0;
                return;
              }
            }

            const requiredThreshold = Math.max(40, noiseFloorRef.current + 24);
            const isHumanSpeech =
              totalVolume >= requiredThreshold &&
              f1Avg >= 46 &&
              f2Avg >= 26 &&
              activeF1Bins >= 4 &&
              f1Avg >= f2Avg * 0.85 &&
              f1Avg > highAvg * 2.45 &&
              subBassAvg <= f1Avg * 1.4;

            if (isHumanSpeech) {
              consecutiveVoiceHits++;
              // Etapa 1 (~120ms): Ducking suave para escuchar si es voz real o ruido corto
              if (consecutiveVoiceHits >= 4 && !isDuckedRef.current && orbStateRef.current === 'speaking') {
                isDuckedRef.current = true;
                onDuckChangeRef.current(true);
              }
              // Etapa 2 (~420ms de voz sostenida): Interrupción real
              if (consecutiveVoiceHits >= 14) {
                consecutiveVoiceHits = 0;
                isDuckedRef.current = false;
                onDuckChangeRef.current(false);
                onInterruptRef.current(orbStateRef.current === 'thinking');
              }
            } else {
              consecutiveVoiceHits = Math.max(0, consecutiveVoiceHits - 2);
              if (consecutiveVoiceHits <= 1 && isDuckedRef.current) {
                isDuckedRef.current = false;
                onDuckChangeRef.current(false);
              }
            }
          } else {
            consecutiveVoiceHits = 0;
            if (isDuckedRef.current) {
              isDuckedRef.current = false;
              onDuckChangeRef.current(false);
            }
          }
        }, 30);
      } catch (err: unknown) {
        const errorName = err && typeof err === 'object' && 'name' in err ? (err as { name: string }).name : '';
        if (errorName === 'NotAllowedError' || errorName === 'PermissionDeniedError') {
          onMicPermissionDeniedRef.current();
        } else {
          console.warn('Microphone VAD initialization error:', err);
        }
      }
    };

    startMicVAD();

    return () => {
      cancelled = true;
      if (vadIntervalRef.current) clearInterval(vadIntervalRef.current);
      vadIntervalRef.current = null;
      stopMobileRecorderSilent();
      if (micStreamRef.current) {
        micStreamRef.current.getTracks().forEach((t) => t.stop());
        micStreamRef.current = null;
      }
      if (micAudioCtxRef.current && micAudioCtxRef.current.state !== 'closed') {
        micAudioCtxRef.current.close().catch(() => {});
        micAudioCtxRef.current = null;
      }
    };
  }, [isSessionActive, orbStateRef, isProcessingRef, useWhisperSttRef, speechStartTimeRef, stopMobileRecorderSilent, startMobileTurnRecording]);

  return {
    mediaRecorderRef,
    mobileChunksRef,
    mobileMimeTypeRef,
    mobileHasSpokenRef,
    mobileSpeechFramesRef,
    lastVoiceActivityRef,
    startMobileTurnRecording,
    stopMobileRecorderSilent,
    resumeAudioContextIfNeeded,
    setMicTracksEnabled,
  };
}
