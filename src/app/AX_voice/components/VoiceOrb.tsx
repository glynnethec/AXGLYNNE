'use client';

import { useEffect, useRef } from 'react';
import Ferrofluid from './Ferrofluid';

interface VoiceOrbProps {
  orbState?: 'idle' | 'thinking' | 'listening' | 'speaking';
  isSpeaking?: boolean;
  isListening?: boolean;
  theme?: 'dark' | 'light';
  audioRef?: React.RefObject<HTMLAudioElement | null>;
}

interface AudioWithGraph extends HTMLAudioElement {
  __axAudioCtx?: AudioContext;
  __axAnalyser?: AnalyserNode;
}

export default function VoiceOrb({
  orbState,
  isSpeaking: isSpeakingProp,
  isListening: isListeningProp,
  theme = 'dark',
  audioRef,
}: VoiceOrbProps) {
  const isSpeaking = isSpeakingProp ?? orbState === 'speaking';
  const isListening = isListeningProp ?? orbState === 'listening';
  const circleRef = useRef<HTMLDivElement>(null);
  const audioLevelRef = useRef(0);
  const isLight = theme === 'light';

  useEffect(() => {
    const unlockAudio = () => {
      const el = audioRef?.current as AudioWithGraph | null | undefined;
      if (el?.__axAudioCtx && el.__axAudioCtx.state === 'suspended') {
        el.__axAudioCtx.resume().catch(() => {});
      }
    };
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
  }, [audioRef]);

  useEffect(() => {
    const circle = circleRef.current;

    if (!isSpeaking) {
      audioLevelRef.current = 0;
      if (circle) {
        circle.style.transform = 'scale(1)';
        circle.style.boxShadow = isLight
          ? '0 20px 55px rgba(0, 0, 0, 0.14), inset 0 0 28px rgba(0, 0, 0, 0.06)'
          : '0 0 55px rgba(255, 255, 255, 0.08), inset 0 0 36px rgba(255, 255, 255, 0.05)';
      }
      return;
    }

    let rafId = 0;
    let freqData: Uint8Array<ArrayBuffer> | null = null;
    let smoothed = 0;

    const getAnalyser = (): AnalyserNode | null => {
      const el = audioRef?.current as AudioWithGraph | null | undefined;
      if (!el) return null;
      if (el.__axAnalyser) {
        if (el.__axAudioCtx?.state === 'suspended') {
          el.__axAudioCtx.resume().catch(() => {});
        }
        return el.__axAnalyser;
      }
      try {
        const AudioCtx =
          window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        const ctx = new AudioCtx();
        if (ctx.state !== 'running') {
          ctx.close().catch(() => {});
          return null;
        }
        const source = ctx.createMediaElementSource(el);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.72;
        source.connect(analyser);
        analyser.connect(ctx.destination);
        el.__axAudioCtx = ctx;
        el.__axAnalyser = analyser;
        return analyser;
      } catch {
        return null;
      }
    };

    const tick = (now: number) => {
      let target = 0;
      const analyser = getAnalyser();
      const el = audioRef?.current;

      if (analyser && el && !el.paused && !el.ended) {
        if (!freqData || freqData.length !== analyser.frequencyBinCount) {
          freqData = new Uint8Array(analyser.frequencyBinCount);
        }
        analyser.getByteFrequencyData(freqData);
        let sum = 0;
        const limit = Math.min(36, freqData.length);
        for (let i = 1; i < limit; i++) {
          sum += freqData[i];
        }
        target = Math.min(1, sum / ((limit - 1) * 105));
      } else {
        target = 0.32 + 0.24 * Math.sin(now * 0.011) + 0.14 * Math.cos(now * 0.023);
      }

      smoothed += (target - smoothed) * 0.24;
      audioLevelRef.current = smoothed;

      if (circle) {
        const scale = 1 + smoothed * 0.075;
        circle.style.transform = `scale(${scale.toFixed(4)})`;
        const glowAlpha = (0.12 + smoothed * 0.28).toFixed(3);
        const glowRadius = Math.round(55 + smoothed * 45);
        circle.style.boxShadow = isLight
          ? `0 22px ${glowRadius}px rgba(0, 0, 0, ${glowAlpha}), inset 0 0 32px rgba(0, 0, 0, 0.08)`
          : `0 0 ${glowRadius}px rgba(255, 255, 255, ${glowAlpha}), inset 0 0 40px rgba(255, 255, 255, 0.08)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [isSpeaking, isListening, isLight, audioRef]);

  return (
    <div
      className="relative flex items-center justify-center select-none pointer-events-none"
      style={{
        width: 'min(74vw, 390px)',
        height: 'min(74vw, 390px)',
      }}
    >
      <div
        ref={circleRef}
        className="relative flex items-center justify-center overflow-hidden rounded-full transition-[border-color,background-color] duration-500"
        style={{
          width: '82%',
          height: '82%',
          borderRadius: '50%',
          backgroundColor: isLight ? '#f4f4f5' : '#09090b',
          border: isLight ? '1px solid rgba(0, 0, 0, 0.16)' : '1px solid rgba(255, 255, 255, 0.22)',
          boxShadow: isLight
            ? '0 20px 55px rgba(0, 0, 0, 0.14), inset 0 0 28px rgba(0, 0, 0, 0.06)'
            : '0 0 55px rgba(255, 255, 255, 0.08), inset 0 0 36px rgba(255, 255, 255, 0.05)',
          willChange: 'transform',
        }}
      >
        <div
          className="absolute inset-0 pointer-events-auto"
          style={{
            borderRadius: '50%',
            overflow: 'hidden',
          }}
        >
          <Ferrofluid
            colors={isLight ? ['#27272a', '#52525b', '#a1a1aa'] : ['#ffffff', '#ffffff', '#ffffff']}
            spikeHeight={1}
            sharpness={2.5}
            tilt={48}
            magnets={2}
            mouseInteraction
            clickPulse
            intro={false}
            lightMode={isLight}
            transparent
            paused={!isSpeaking}
            audioLevelRef={audioLevelRef}
            style={{ width: '100%', height: '100%', opacity: 0.9 }}
          />
        </div>

        {/* Subtle 3D spherical lighting overlay */}
        <div
          className="absolute inset-0 pointer-events-none rounded-full"
          style={{
            background: isLight
              ? 'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0) 48%, rgba(0,0,0,0.12) 100%)'
              : 'radial-gradient(circle at 32% 28%, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 45%, rgba(0,0,0,0.55) 100%)',
          }}
        />
      </div>
    </div>
  );
}
