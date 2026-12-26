'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AbsoluteFill } from 'remotion';
import { Player } from '@remotion/player';
import { useTheme } from '@/lib/ThemeContext';

export const MONO_FONT = "'SF Mono', Monaco, 'Courier New', monospace";

export function useSecurityThemeTokens() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return {
    isDark,
    textColor: isDark ? '#ffffff' : '#111111',
    subtextColor: isDark ? '#a1a1aa' : '#52525b',
    mutedColor: isDark ? '#71717a' : '#71717a',
    borderLine: isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.12)',
    borderStrong: isDark ? 'rgba(255, 255, 255, 0.28)' : 'rgba(0, 0, 0, 0.25)',
    cardBg: isDark ? 'rgba(18, 18, 22, 0.58)' : 'rgba(255, 255, 255, 0.78)',
    surfaceElevated: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.03)',
    terminalBg: isDark ? 'rgba(8, 8, 12, 0.94)' : '#0f1014',
    accentBg: isDark ? '#ffffff' : '#111111',
    accentFg: isDark ? '#000000' : '#ffffff',
  };
}

const AdaptiveSceneFrame: React.FC<{
  SceneComponent: React.FC;
  isDark: boolean;
}> = ({ SceneComponent, isDark }) => (
  <AbsoluteFill
    style={{
      backgroundColor: '#FFFFFF',
      filter: isDark ? 'invert(1)' : 'none',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        width: 1920,
        height: 1080,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <SceneComponent />
    </div>
  </AbsoluteFill>
);

export function SecurityRemotionPreview({
  SceneComponent,
  durationInFrames,
  badge,
  caption,
}: {
  SceneComponent: React.FC;
  durationInFrames: number;
  badge: string;
  caption?: string;
}) {
  const tokens = useSecurityThemeTokens();
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<React.ComponentRef<typeof Player>>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 760px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = Boolean(entries[0]?.isIntersecting);
        if (intersecting) {
          setHasEntered(true);
          playerRef.current?.play();
        } else {
          playerRef.current?.pause();
        }
      },
      { rootMargin: '200px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isDesktop]);

  return (
    <div
      ref={containerRef}
      translate="no"
      className="notranslate"
      style={{
        width: '100%',
        borderRadius: '14px',
        overflow: 'hidden',
        border: `1px solid ${tokens.borderLine}`,
        backgroundColor: tokens.isDark ? '#050507' : '#ffffff',
        position: 'relative',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 14px',
          borderBottom: `1px solid ${tokens.borderLine}`,
          backgroundColor: tokens.surfaceElevated,
          fontFamily: MONO_FONT,
          fontSize: '10px',
          letterSpacing: '0.09em',
          textTransform: 'uppercase',
          color: tokens.subtextColor,
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', color: tokens.textColor, fontWeight: 700 }}>
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: '#22c55e',
            }}
          />
          <span>{badge}</span>
        </div>
        {caption && <span>{caption}</span>}
      </div>

      <div style={{ width: '100%', aspectRatio: '16 / 9', position: 'relative' }}>
        {isDesktop && hasEntered ? (
          <Player
            ref={playerRef}
            component={AdaptiveSceneFrame}
            inputProps={{ SceneComponent, isDark: tokens.isDark }}
            durationInFrames={durationInFrames}
            fps={30}
            compositionWidth={1920}
            compositionHeight={1080}
            style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
            autoPlay
            loop
            initiallyMuted
            controls={false}
            acknowledgeRemotionLicense
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              padding: '24px',
              textAlign: 'center',
              background: tokens.isDark
                ? 'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.06) 0%, #050507 72%)'
                : 'radial-gradient(circle at 50% 45%, rgba(0,0,0,0.04) 0%, #ffffff 72%)',
            }}
          >
            <span
              style={{
                fontFamily: MONO_FONT,
                fontSize: '11px',
                letterSpacing: '0.12em',
                color: tokens.subtextColor,
              }}
            >
              {badge}
            </span>
            <span style={{ fontSize: '14px', fontWeight: 600, color: tokens.textColor }}>
              Deterministic Control Plane Active
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
