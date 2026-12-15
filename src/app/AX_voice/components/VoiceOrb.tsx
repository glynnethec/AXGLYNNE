'use client';

import React, { useEffect, useRef, useState } from 'react';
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
  const [audioLevel, setAudioLevel] = useState(0);
  const orbStateRef = useRef(orbState);
  const speakingStartRef = useRef<number>(0);

  useEffect(() => {
    if (orbState === 'speaking' && orbStateRef.current !== 'speaking') {
      speakingStartRef.current = Date.now();
    }
    orbStateRef.current = orbState;
  }, [orbState]);

  useEffect(() => {
    let raf = 0;
    let audioContext: AudioContext | null = null;
    let analyser: AnalyserNode | null = null;
    let audioConnected = false;
    let smoothed = 0;

    const tryConnectAudio = () => {
      if (audioConnected || !audioRef?.current) return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        audioContext = new AudioCtx();
        analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.72;
        const source = audioContext.createMediaElementSource(audioRef.current);
        source.connect(analyser);
        analyser.connect(audioContext.destination);
        audioConnected = true;
      } catch {
        // Fallback cadence if media element source is already attached
      }
    };

    const tick = () => {
      const currentState = orbStateRef.current;

      if (currentState === 'speaking' && !audioConnected && audioRef?.current) {
        tryConnectAudio();
      }
      if (audioContext && audioContext.state === 'suspended') {
        audioContext.resume().catch(() => {});
      }

      let target = 0;

      if (currentState === 'speaking') {
        let realVol = 0;
        if (analyser) {
          const dataArray = new Uint8Array(analyser.frequencyBinCount);
          analyser.getByteFrequencyData(dataArray);
          let sum = 0;
          const bins = Math.min(48, dataArray.length);
          for (let i = 0; i < bins; i++) {
            sum += dataArray[i];
          }
          realVol = Math.min(1, (sum / bins / 255) * 2.4);
        }

        if (realVol > 0.02) {
          target = realVol;
        } else {
          const t = (Date.now() - speakingStartRef.current) / 1000;
          target =
            0.28 +
            0.26 * Math.abs(Math.sin(t * 7.2)) +
            0.18 * Math.abs(Math.sin(t * 13.5 + 0.9));
        }
      } else if (currentState === 'thinking') {
        target = 0.22 + 0.1 * Math.sin(Date.now() * 0.006);
      } else if (currentState === 'listening') {
        target = 0.14 + 0.06 * Math.sin(Date.now() * 0.004);
      } else {
        target = 0;
      }

      smoothed += (target - smoothed) * 0.24;
      setAudioLevel(smoothed);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (audioContext && audioContext.state !== 'closed') {
        audioContext.close().catch(() => {});
      }
    };
  }, [audioRef]);

  const isLight = theme === 'light';
  const waveSpeed =
    orbState === 'speaking'
      ? 0.05 + audioLevel * 0.24
      : orbState === 'thinking'
        ? 0.14
        : orbState === 'listening'
          ? 0.08
          : 0.05;

  const waveFrequency =
    orbState === 'speaking'
      ? 3 + audioLevel * 1.8
      : orbState === 'thinking'
        ? 3.6
        : 3;

  const waveAmplitude =
    orbState === 'speaking'
      ? 0.3 + audioLevel * 0.48
      : orbState === 'listening'
        ? 0.36
        : 0.3;

  const scale = 1 + audioLevel * 0.085;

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
        style={{
          width: '82%',
          height: '82%',
          borderRadius: '50%',
          overflow: 'hidden',
          position: 'relative',
          transform: `scale(${scale.toFixed(4)})`,
          transition: 'box-shadow 0.25s ease, border-color 0.25s ease',
          border: isLight
            ? '1px solid rgba(0, 0, 0, 0.14)'
            : '1px solid rgba(255, 255, 255, 0.16)',
          boxShadow:
            orbState === 'speaking'
              ? isLight
                ? `0 24px 64px rgba(0, 0, 0, ${0.14 + audioLevel * 0.14})`
                : `0 0 ${32 + Math.round(audioLevel * 48)}px rgba(188, 188, 188, ${0.16 + audioLevel * 0.24})`
              : isLight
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
          waveSpeed={waveSpeed}
          waveFrequency={waveFrequency}
          waveAmplitude={waveAmplitude}
          contrast={1 + audioLevel * 0.45}
          brightness={audioLevel * 0.15}
          mouseEffect="erase"
          mouseRadius={0.3}
        />
      </div>
    </div>
  );
}
