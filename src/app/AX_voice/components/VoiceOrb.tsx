'use client';

import React, { useEffect, useRef } from 'react';
import LightRays from './LightRays';

interface VoiceOrbProps {
  orbState?: 'idle' | 'listening' | 'thinking' | 'speaking';
  theme?: 'light' | 'dark';
  audioRef?: React.RefObject<HTMLAudioElement | null>;
}

interface AudioWithGraph extends HTMLAudioElement {
  __axAudioCtx?: AudioContext;
  __axAnalyser?: AnalyserNode;
}

export default function VoiceOrb({
  orbState = 'idle',
  theme = 'dark',
  audioRef,
}: VoiceOrbProps) {
  const coreRef = useRef<HTMLDivElement>(null);
  const audioLevelRef = useRef(0);
  const speakingStartRef = useRef<number>(0);

  const isLight = theme === 'light';
  const isSpeaking = orbState === 'speaking';

  useEffect(() => {
    const unlockAudio = () => {
      const el = audioRef?.current as AudioWithGraph | null;
      if (el?.__axAudioCtx && el.__axAudioCtx.state === 'suspended') {
        el.__axAudioCtx.resume().catch(() => {});
      }
    };
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
    };
  }, [audioRef]);

  useEffect(() => {
    if (!isSpeaking) {
      audioLevelRef.current = 0;
      if (coreRef.current) {
        coreRef.current.style.transform = 'scale(1)';
        coreRef.current.style.opacity = orbState === 'listening' ? '0.85' : '0.55';
      }
      return;
    }

    speakingStartRef.current = Date.now();
    let raf = 0;
    let smoothed = 0;

    const getAnalyser = (): AnalyserNode | null => {
      const el = audioRef?.current as AudioWithGraph | null;
      if (!el) return null;
      if (el.__axAnalyser) {
        if (el.__axAudioCtx?.state === 'suspended') {
          el.__axAudioCtx.resume().catch(() => {});
        }
        return el.__axAnalyser;
      }
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        const ctx = new AudioCtx();
        // Only attach MediaElementSource when AudioContext is actively running
        // so we never mute <audio> output into a suspended context.
        if (ctx.state !== 'running') {
          ctx.close().catch(() => {});
          return null;
        }
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.72;
        const source = ctx.createMediaElementSource(el);
        source.connect(analyser);
        analyser.connect(ctx.destination);
        el.__axAudioCtx = ctx;
        el.__axAnalyser = analyser;
        return analyser;
      } catch {
        return null;
      }
    };

    const analyser = getAnalyser();
    const dataArray = new Uint8Array(128);

    const tick = () => {
      let realVol = 0;
      if (analyser) {
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        const bins = 48;
        for (let i = 0; i < bins; i++) {
          sum += dataArray[i];
        }
        realVol = Math.min(1, (sum / bins / 255) * 2.5);
      }

      let target = realVol;
      if (target <= 0.02) {
        const t = (Date.now() - speakingStartRef.current) / 1000;
        target =
          0.26 +
          0.24 * Math.abs(Math.sin(t * 7.2)) +
          0.16 * Math.abs(Math.sin(t * 13.5 + 0.9));
      }

      smoothed += (target - smoothed) * 0.25;
      audioLevelRef.current = smoothed;

      if (coreRef.current) {
        const scale = 1 + smoothed * 0.28;
        coreRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        coreRef.current.style.opacity = (0.65 + smoothed * 0.35).toFixed(3);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isSpeaking, orbState, audioRef]);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Subtle central light flare — no hard circle border */}
      <div
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          WebkitMaskImage:
            'radial-gradient(circle at 50% 42%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.7) 38%, rgba(0,0,0,0) 72%)',
          maskImage:
            'radial-gradient(circle at 50% 42%, rgba(0,0,0,1) 0%, rgba(0,0,0,0.7) 38%, rgba(0,0,0,0) 72%)',
        }}
      >
        <LightRays
          raysOrigin="top-center"
          raysColor={isLight ? '#27272a' : '#ffffff'}
          raysSpeed={isSpeaking ? 0.9 : 0.2}
          lightSpread={0.5}
          rayLength={1.3}
          glow={0.42}
          haze={0.25}
          intensity={0.52}
          opacity={0.48}
          followMouse
          mouseInfluence={0.1}
          raySharpness={0.45}
          atmosphere={0.75}
          lightMode={isLight}
          intro={false}
          audioLevelRef={audioLevelRef}
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Soft central luminous core */}
      <div
        ref={coreRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: '84px',
          height: '84px',
          borderRadius: '50%',
          pointerEvents: 'none',
          opacity: orbState === 'listening' ? 0.85 : 0.55,
          transition: isSpeaking ? 'none' : 'transform 0.35s ease, opacity 0.35s ease',
          background: isLight
            ? 'radial-gradient(circle, rgba(24,24,27,0.28) 0%, rgba(24,24,27,0.08) 45%, rgba(24,24,27,0) 75%)'
            : 'radial-gradient(circle, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.1) 45%, rgba(255,255,255,0) 75%)',
          filter: 'blur(8px)',
        }}
      />
    </div>
  );
}
