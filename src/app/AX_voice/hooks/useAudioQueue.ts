'use client';

import { useCallback, useEffect, useRef } from 'react';
import { VoiceLanguage } from '../types/voice';

interface AudioQueueItem {
  audioBase64: string;
  text: string;
}

interface UseAudioQueueOptions {
  languageRef: React.MutableRefObject<VoiceLanguage | null>;
  onPlaybackStart: () => void;
  onQueueDrained: () => void;
}

/**
 * Cola de reproducción de audio sin cortes (gapless) para streaming de voz oración-por-oración.
 * Maneja desbloqueo de autoplay en iOS/Android, reproducción HTMLAudioElement para reactividad del orb
 * y fallback automático a Web SpeechSynthesis si el audio falla.
 */
export function useAudioQueue({
  languageRef,
  onPlaybackStart,
  onQueueDrained,
}: UseAudioQueueOptions) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const queueRef = useRef<AudioQueueItem[]>([]);
  const isPlayingRef = useRef(false);
  const streamFinishedRef = useRef(false);
  const playbackEpochRef = useRef(0);

  const onPlaybackStartRef = useRef(onPlaybackStart);
  const onQueueDrainedRef = useRef(onQueueDrained);
  onPlaybackStartRef.current = onPlaybackStart;
  onQueueDrainedRef.current = onQueueDrained;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!audioRef.current) {
      const el = new Audio();
      el.setAttribute('playsinline', 'true');
      (el as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
      audioRef.current = el;
    }
    return () => {
      const el = audioRef.current;
      if (el) {
        try {
          el.pause();
          el.src = '';
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const unlockAudio = useCallback(() => {
    if (typeof window === 'undefined') return;
    if (!audioRef.current) {
      const el = new Audio();
      el.setAttribute('playsinline', 'true');
      (el as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
      audioRef.current = el;
    }
    const el = audioRef.current;
    try {
      el.muted = false;
      el.volume = 1.0;
      el.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      const p = el.play();
      if (p !== undefined) {
        p.then(() => {
          if (audioRef.current && audioRef.current.src.startsWith('data:audio/wav')) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
          }
        }).catch(() => {});
      }
    } catch {
      // ignore
    }

    if (window.speechSynthesis) {
      try {
        const u = new SpeechSynthesisUtterance('');
        u.volume = 0;
        window.speechSynthesis.speak(u);
      } catch {
        // ignore
      }
    }
  }, []);

  const playNext = useCallback((epoch: number) => {
    if (epoch !== playbackEpochRef.current) return;

    const next = queueRef.current.shift();
    if (!next) {
      isPlayingRef.current = false;
      if (streamFinishedRef.current) {
        onQueueDrainedRef.current();
      }
      return;
    }

    isPlayingRef.current = true;
    const el = audioRef.current;

    const finishItem = () => {
      if (epoch !== playbackEpochRef.current) return;
      playNext(epoch);
    };

    const speakWithBrowserFallback = (text: string) => {
      if (epoch !== playbackEpochRef.current) return;
      if (typeof window === 'undefined' || !window.speechSynthesis || !text.trim()) {
        finishItem();
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = languageRef.current === 'en' ? 'en-US' : 'es-CO';
        utterance.onstart = () => {
          if (epoch === playbackEpochRef.current) onPlaybackStartRef.current();
        };
        utterance.onend = finishItem;
        utterance.onerror = finishItem;
        window.speechSynthesis.speak(utterance);
      } catch {
        finishItem();
      }
    };

    if (!el || !next.audioBase64) {
      speakWithBrowserFallback(next.text);
      return;
    }

    el.onplay = () => {
      if (epoch === playbackEpochRef.current) {
        onPlaybackStartRef.current();
      }
    };
    el.onended = finishItem;
    el.onerror = () => speakWithBrowserFallback(next.text);
    el.src = `data:audio/mp3;base64,${next.audioBase64}`;

    el.play().catch(() => {
      speakWithBrowserFallback(next.text);
    });
  }, [languageRef]);

  const startTurn = useCallback(() => {
    playbackEpochRef.current += 1;
    queueRef.current = [];
    isPlayingRef.current = false;
    streamFinishedRef.current = false;
    return playbackEpochRef.current;
  }, []);

  const enqueueChunk = useCallback((item: AudioQueueItem, epoch: number) => {
    if (epoch !== playbackEpochRef.current) return;
    queueRef.current.push(item);
    if (!isPlayingRef.current) {
      playNext(epoch);
    }
  }, [playNext]);

  const markStreamComplete = useCallback((epoch: number) => {
    if (epoch !== playbackEpochRef.current) return;
    streamFinishedRef.current = true;
    if (!isPlayingRef.current && queueRef.current.length === 0) {
      onQueueDrainedRef.current();
    }
  }, []);

  const stopAll = useCallback(() => {
    playbackEpochRef.current += 1;
    queueRef.current = [];
    isPlayingRef.current = false;
    streamFinishedRef.current = true;

    const el = audioRef.current;
    if (el) {
      try {
        el.onplay = null;
        el.onended = null;
        el.onerror = null;
        el.pause();
        el.currentTime = 0;
      } catch {
        // ignore
      }
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }, []);

  return {
    audioRef,
    unlockAudio,
    startTurn,
    enqueueChunk,
    markStreamComplete,
    stopAll,
  };
}
