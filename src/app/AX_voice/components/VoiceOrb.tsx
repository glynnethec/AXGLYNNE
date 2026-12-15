'use client';

import React, { useEffect, useRef } from 'react';
import Dither from './Dither';

interface VoiceOrbProps {
  orbState?: 'idle' | 'listening' | 'thinking' | 'speaking';
  theme?: 'light' | 'dark';
  audioRef?: React.RefObject<HTMLAudioElement | null>;
}

export default function VoiceOrb({
  orbState = 'idle',
  theme = 'dark',
  audioRef,
}: VoiceOrbProps) {
  const circleRef = useRef<HTMLDivElement>(null);
  const audioLevelRef = useRef(0);
  const speakingStartRef = useRef<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const connectedElRef = useRef<HTMLAudioElement | null>(null);

  const isLight = theme === 'light';
  const isSpeaking = orbState === 'speaking';

  useEffect(() => {
    if (!isSpeaking) {
      audioLevelRef.current = 0;
      if (circleRef.current) {
        circleRef.current.style.transform = 'scale(1)';
        circleRef.current.style.boxShadow = isLight
          ? '0 20px 50px rgba(0, 0, 0, 0.1)'
          : '0 20px 60px rgba(0, 0, 0, 0.65)';
      }
      return;
    }

    speakingStartRef.current = Date.now();
    let raf = 0;
    let smoothed = 0;

    const tryConnectAudio = () => {
      const el = audioRef?.current;
      if (!el || connectedElRef.current === el) return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = audioCtxRef.current ?? new AudioCtx();
        audioCtxRef.current = ctx;
        const analyser = analyserRef.current ?? ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.72;
        analyserRef.current = analyser;
        const source = ctx.createMediaElementSource(el);
        source.connect(analyser);
        analyser.connect(ctx.destination);
        connectedElRef.current = el;
      } catch {
        // Fallback cadence if media element source is already attached
      }
    };

    tryConnectAudio();
    if (audioCtxRef.current?.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }

    const dataArray = new Uint8Array(128);

    const tick = () => {
      let realVol = 0;
      if (analyserRef.current) {
        analyserRef.current.getByteFrequencyData(dataArray);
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

      if (circleRef.current) {
        const scale = 1 + smoothed * 0.085;
        circleRef.current.style.transform = `scale(${scale.toFixed(4)})`;
        circleRef.current.style.boxShadow = isLight
          ? `0 24px 64px rgba(0, 0, 0, ${(0.14 + smoothed * 0.16).toFixed(3)})`
          : `0 0 ${Math.round(32 + smoothed * 48)}px rgba(188, 188, 188, ${(0.16 + smoothed * 0.24).toFixed(3)})`;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isSpeaking, isLight, audioRef]);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        ref={circleRef}
        style={{
          width: '82%',
          height: '82%',
          borderRadius: '50%',
          overflow: 'hidden',
          position: 'relative',
          transform: 'scale(1)',
          willChange: 'transform',
          transition: isSpeaking ? 'border-color 0.25s ease' : 'transform 0.35s ease, box-shadow 0.35s ease',
          border: isLight
            ? '1px solid rgba(0, 0, 0, 0.14)'
            : '1px solid rgba(255, 255, 255, 0.16)',
          boxShadow: isLight
            ? '0 20px 50px rgba(0, 0, 0, 0.1)'
            : '0 20px 60px rgba(0, 0, 0, 0.65)',
        }}
      >
        <Dither
          waveColor={isLight ? '#27272a' : '#bcbcbc'}
          backgroundColor={isLight ? '#f4f4f5' : '#120f17'}
          ditherMode="bayer"
          colorNum={4}
          pixelSize={2}
          waveSpeed={0.05}
          waveFrequency={3}
          waveAmplitude={0.3}
          mouseEffect="erase"
          mouseRadius={0.3}
          disableAnimation={!isSpeaking}
          enableMouseInteraction={false}
          clickRipple={false}
          audioLevelRef={audioLevelRef}
        />
      </div>
    </div>
  );
}
