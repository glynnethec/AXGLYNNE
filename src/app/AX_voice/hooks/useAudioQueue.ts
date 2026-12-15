'use client';

import { useCallback, useEffect, useRef } from 'react';

interface UseAudioQueueOptions {
  onPlaybackStart: () => void;
  onPlaybackComplete: () => void;
  onAutoplayBlocked: () => void;
}

/**
 * Cola de reproducción de audio MP3 (Base64) con soporte para:
 * - Desbloqueo de autoplay en iOS Safari / Android Chrome.
 * - Reproducción secuencial sin cortes de chunks SSE.
 * - Ducking de volumen (atenuar sin cortar) durante sospecha de Barge-In.
 */
export function useAudioQueue({
  onPlaybackStart,
  onPlaybackComplete,
  onAutoplayBlocked,
}: UseAudioQueueOptions) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const queueRef = useRef<string[]>([]);
  const isPlayingRef = useRef<boolean>(false);
  const streamFinishedRef = useRef<boolean>(true);
  const hasStartedTurnAudioRef = useRef<boolean>(false);

  const onPlaybackStartRef = useRef(onPlaybackStart);
  const onPlaybackCompleteRef = useRef(onPlaybackComplete);
  const onAutoplayBlockedRef = useRef(onAutoplayBlocked);

  useEffect(() => {
    onPlaybackStartRef.current = onPlaybackStart;
    onPlaybackCompleteRef.current = onPlaybackComplete;
    onAutoplayBlockedRef.current = onAutoplayBlocked;
  }, [onPlaybackStart, onPlaybackComplete, onAutoplayBlocked]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!audioRef.current) {
      const audioEl = new Audio();
      audioEl.setAttribute('playsinline', 'true');
      (audioEl as unknown as { playsInline: boolean }).playsInline = true;
      audioRef.current = audioEl;
    }
    return () => {
      if (audioRef.current) {
        try {
          audioRef.current.onplay = null;
          audioRef.current.onended = null;
          audioRef.current.onerror = null;
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        } catch {}
      }
    };
  }, []);

  const unlockAudio = useCallback(() => {
    if (typeof window === 'undefined') return;
    if (!audioRef.current) {
      const audioEl = new Audio();
      audioEl.setAttribute('playsinline', 'true');
      (audioEl as unknown as { playsInline: boolean }).playsInline = true;
      audioRef.current = audioEl;
    }
    try {
      audioRef.current.muted = false;
      audioRef.current.volume = 1.0;
      audioRef.current.src =
        'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      const p = audioRef.current.play();
      if (p !== undefined) {
        p.then(() => {
          if (audioRef.current && audioRef.current.src.startsWith('data:audio/wav')) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
          }
        }).catch(() => {});
      }
    } catch {}

    if (window.speechSynthesis) {
      try {
        const u = new SpeechSynthesisUtterance('');
        u.volume = 0;
        window.speechSynthesis.speak(u);
      } catch {}
    }
  }, []);

  const setDuck = useCallback((ducked: boolean) => {
    if (audioRef.current) {
      audioRef.current.volume = ducked ? 0.18 : 1.0;
    }
  }, []);

  const playNextRef = useRef<() => void>(() => {});

  const playNext = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (queueRef.current.length === 0) {
      isPlayingRef.current = false;
      if (streamFinishedRef.current) {
        hasStartedTurnAudioRef.current = false;
        onPlaybackCompleteRef.current();
      }
      return;
    }

    const nextBase64 = queueRef.current.shift()!;
    isPlayingRef.current = true;
    audio.volume = 1.0;
    audio.src = `data:audio/mp3;base64,${nextBase64}`;

    audio.onplay = () => {
      if (!hasStartedTurnAudioRef.current) {
        hasStartedTurnAudioRef.current = true;
        onPlaybackStartRef.current();
      }
    };

    audio.onended = () => {
      playNextRef.current();
    };

    audio.onerror = () => {
      playNextRef.current();
    };

    audio.play().catch((err) => {
      console.warn('Audio autoplay blocked or failed:', err);
      queueRef.current = [];
      isPlayingRef.current = false;
      hasStartedTurnAudioRef.current = false;
      onAutoplayBlockedRef.current();
    });
  }, []);

  useEffect(() => {
    playNextRef.current = playNext;
  }, [playNext]);

  const beginStreamTurn = useCallback(() => {
    queueRef.current = [];
    streamFinishedRef.current = false;
    hasStartedTurnAudioRef.current = false;
    isPlayingRef.current = false;
  }, []);

  const enqueueBase64 = useCallback(
    (base64Str: string) => {
      if (!base64Str) return;
      queueRef.current.push(base64Str);
      if (!isPlayingRef.current) {
        playNext();
      }
    },
    [playNext]
  );

  const markStreamFinished = useCallback(() => {
    streamFinishedRef.current = true;
    if (!isPlayingRef.current && queueRef.current.length === 0) {
      hasStartedTurnAudioRef.current = false;
      onPlaybackCompleteRef.current();
    }
  }, []);

  const clearQueue = useCallback(() => {
    queueRef.current = [];
    streamFinishedRef.current = true;
    isPlayingRef.current = false;
    hasStartedTurnAudioRef.current = false;
    if (audioRef.current) {
      try {
        audioRef.current.onplay = null;
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current.volume = 1.0;
      } catch {}
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
  }, []);

  const speakFallback = useCallback(
    (text: string, language: 'es' | 'en' | null) => {
      if (typeof window === 'undefined' || !window.speechSynthesis) {
        onPlaybackCompleteRef.current();
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'en' ? 'en-US' : 'es-ES';
      utterance.onstart = () => {
        onPlaybackStartRef.current();
      };
      utterance.onend = () => {
        onPlaybackCompleteRef.current();
      };
      utterance.onerror = () => {
        onPlaybackCompleteRef.current();
      };
      window.speechSynthesis.speak(utterance);
    },
    []
  );

  return {
    audioRef,
    unlockAudio,
    setDuck,
    beginStreamTurn,
    enqueueBase64,
    markStreamFinished,
    clearQueue,
    speakFallback,
  };
}
