'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Player, type PlayerRef } from '@remotion/player';
import { DynamicVideoComposition } from './servex_alysa_video/compositions/DynamicVideoComposition';
import {
  INITIAL_VIDEO_PROJECT,
  calculateProjectDurationInFrames,
} from './servex_alysa_video/schema';

export default function ServexAlysaVideoSection() {
  const playerRef = useRef<PlayerRef>(null);
  const userMutedRef = useRef(false);
  const [mounted, setMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia('(min-width: 800px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!mounted || !isDesktop) return;

    const ensureAudioPlaying = () => {
      const player = playerRef.current;
      if (!player) return;
      try {
        if (!userMutedRef.current) {
          player.unmute();
          player.setVolume(1);
        }
        if (!player.isPlaying()) {
          player.play();
        }
      } catch {
        // Browser autoplay policy may block unmuted audio until user gesture
      }
    };

    ensureAudioPlaying();
    const timer = window.setTimeout(ensureAudioPlaying, 150);

    const onFirstInteraction = () => {
      ensureAudioPlaying();
    };

    window.addEventListener('pointerdown', onFirstInteraction, { once: true, passive: true });
    window.addEventListener('keydown', onFirstInteraction, { once: true, passive: true });
    window.addEventListener('touchstart', onFirstInteraction, { once: true, passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', onFirstInteraction);
      window.removeEventListener('keydown', onFirstInteraction);
      window.removeEventListener('touchstart', onFirstInteraction);
    };
  }, [mounted, isDesktop]);

  const toggleMute = () => {
    const player = playerRef.current;
    if (!player) return;
    if (player.isMuted()) {
      userMutedRef.current = false;
      player.unmute();
      player.setVolume(1);
      setIsMuted(false);
    } else {
      userMutedRef.current = true;
      player.mute();
      setIsMuted(true);
    }
    if (!player.isPlaying()) {
      player.play();
    }
  };

  const durationInFrames = useMemo(
    () => calculateProjectDurationInFrames(INITIAL_VIDEO_PROJECT),
    []
  );

  if (!isDesktop) return null;

  return (
    <>
      <main
        translate="no"
        className="notranslate"
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100vw',
          marginLeft: 'calc(50% - 50vw)',
          marginRight: 'calc(50% - 50vw)',
          aspectRatio: '16 / 9',
          overflow: 'hidden',
          backgroundColor: '#FFFFFF',
        }}
      >
        {mounted ? (
          <Player
            ref={playerRef}
            component={DynamicVideoComposition}
            inputProps={{ project: INITIAL_VIDEO_PROJECT }}
            durationInFrames={durationInFrames}
            fps={INITIAL_VIDEO_PROJECT.fps}
            compositionWidth={1920}
            compositionHeight={1080}
            style={{
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
            }}
            autoPlay
            loop
            initiallyMuted={false}
            controls={false}
            acknowledgeRemotionLicense
          />
        ) : (
          <div
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: '#FFFFFF',
            }}
          />
        )}
      </main>

      {mounted && (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Activar audio' : 'Silenciar audio'}
          title={isMuted ? 'Activar audio' : 'Silenciar audio'}
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '46px',
            height: '46px',
            borderRadius: '999px',
            border: '1px solid rgba(255, 255, 255, 0.22)',
            backgroundColor: 'rgba(17, 17, 17, 0.78)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            color: '#ffffff',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.28)',
            cursor: 'pointer',
            transition: 'transform 0.2s ease, background-color 0.2s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.08)';
            e.currentTarget.style.backgroundColor = 'rgba(17, 17, 17, 0.94)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.backgroundColor = 'rgba(17, 17, 17, 0.78)';
          }}
        >
          {isMuted ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <line x1="23" y1="9" x2="17" y2="15" />
              <line x1="17" y1="9" x2="23" y2="15" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
            </svg>
          )}
        </button>
      )}
    </>
  );
}
