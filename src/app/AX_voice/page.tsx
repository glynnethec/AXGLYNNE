'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import GhostFibers from '@/app/AX_chat/components/GhostFibers';
import VoiceOrb from './components/VoiceOrb';
import { useTheme } from '@/lib/ThemeContext';
import { useVoiceSession } from './hooks/useVoiceSession';

export default function AXVoicePage() {
  const router = useRouter();
  const { theme } = useTheme();
  const [showExitModal, setShowExitModal] = useState(false);

  const {
    isReady,
    orbState,
    language,
    isMuted,
    micError,
    micLevel,
    activeEngine,
    charsUsed,
    maxChars,
    hoursUntilReset,
    audioRef,
    selectLanguage,
    handleOrbTap,
    toggleMute,
    endSession,
  } = useVoiceSession();

  if (!isReady) return null;

  const availableChars = Math.max(0, maxChars - charsUsed);
  const percentRemaining = Math.max(0, Math.round((availableChars / maxChars) * 100));
  const isElevenLabs = activeEngine === 'elevenlabs' && availableChars > 0;
  const isLight = theme === 'light';

  const statusLabel = micError
    ? micError
    : isMuted
      ? language === 'en' ? 'MICROPHONE MUTED' : 'MICRÓFONO SILENCIADO'
      : orbState === 'listening'
        ? language === 'en' ? 'LISTENING' : 'ESCUCHANDO'
        : orbState === 'thinking'
          ? language === 'en' ? 'THINKING' : 'PROCESANDO'
          : orbState === 'speaking'
            ? language === 'en' ? 'SPEAKING' : 'HABLANDO'
            : language === 'en' ? 'TAP ORB TO START' : 'TOCA LA ORBE PARA INICIAR';

  return (
    <div
      className="ax-voice-root"
      data-theme={theme}
      style={{
        width: '100%',
        height: '100dvh',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: isLight ? '#f5f5f7' : '#0b0b0d',
      }}
    >
      {/* 🌐 PANEL-STYLED LANGUAGE SELECTION MODAL */}
      {language === null && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: isLight ? 'rgba(255, 255, 255, 0.75)' : 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10000,
            padding: '20px',
            animation: 'fadeIn 0.25s ease',
          }}
        >
          <div
            style={{
              position: 'relative',
              backgroundColor: isLight ? '#ffffff' : '#000000',
              backgroundImage: isLight
                ? 'radial-gradient(rgba(0, 0, 0, 0.15) 1px, transparent 1px)'
                : 'radial-gradient(rgba(255, 255, 255, 0.25) 1px, transparent 1px)',
              backgroundSize: '8px 8px',
              border: isLight ? '1px solid rgba(0, 0, 0, 0.25)' : '1px solid rgba(255, 255, 255, 0.25)',
              borderTop: isLight ? '1px solid rgba(0, 0, 0, 0.4)' : '1px solid rgba(255, 255, 255, 0.4)',
              borderRadius: '6px',
              padding: '32px 28px',
              maxWidth: '400px',
              width: '100%',
              textAlign: 'center',
              boxShadow: isLight
                ? '0 20px 50px rgba(0, 0, 0, 0.12), inset 0 0 30px rgba(0, 0, 0, 0.02)'
                : '0 24px 60px rgba(0, 0, 0, 0.85), inset 0 0 40px rgba(255, 255, 255, 0.02)',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              animation: 'scaleUp 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                paddingBottom: '12px',
                borderBottom: isLight ? '1px solid rgba(0, 0, 0, 0.1)' : '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              <div style={{ display: 'flex', gap: '6px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: isLight ? '#000' : '#ff5f56' }} />
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: isLight ? 'rgba(0,0,0,0.4)' : '#ffbd2e' }} />
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: isLight ? 'rgba(0,0,0,0.2)' : '#27c93f' }} />
              </div>
              <span
                style={{
                  fontFamily: "var(--font-orbitron), 'SF Mono', Monaco, monospace",
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  color: isLight ? '#64748b' : '#8e8e93',
                  textTransform: 'uppercase',
                }}
              >
                SYSTEM // LANGUAGE PROTOCOL
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '14px' }}>
              <svg
                width="38"
                height="38"
                viewBox="0 0 500 500"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ color: isLight ? '#000000' : '#ffffff' }}
              >
                <path
                  d="M 50 248.252 L 50 456.751 192.750 457.379 C 271.263 457.725, 361.262 458.287, 392.750 458.628 L 450 459.248 L 450 250.748 L 450 42.249 307.250 41.621 C 228.737 41.275, 138.738 40.713, 107.250 40.372 L 50 39.752 50 248.252 M 67 248.291 L 67 440.765 108.250 441.368 C 130.938 441.700, 213.287 442.244, 291.250 442.577 L 433 443.184 433 250.709 L 433 58.235 391.750 57.632 C 369.063 57.300, 286.712 56.756, 208.750 56.423 L 67 55.816 67 248.291 M 128.116 83.980 C 107.992 89.424, 91.038 105.784, 83.655 126.882 C 81.077 134.249, 80.576 137.340, 80.204 148.180 C 79.673 163.622, 81.383 172.548, 87.025 183.787 C 93.772 197.229, 104.680 208.233, 117.500 214.531 C 127.055 219.225, 134.751 221, 145.550 221 C 174.345 221, 198.757 203.773, 206.388 178.068 C 207.554 174.140, 208 168.537, 208 157.818 L 208 143 176.500 143 L 145 143 145 155 L 145 167 160.500 167 C 177.973 167, 177.379 166.666, 174.859 175.078 C 173.124 180.868, 168.620 185.570, 161.405 189.122 C 148.447 195.501, 134.730 192.833, 124.556 181.956 C 108.755 165.064, 109.516 135.415, 126.170 119.022 C 133.040 112.260, 140.029 109.650, 149.673 110.246 C 159.182 110.834, 166.448 114.382, 172.726 121.503 L 177.445 126.854 184.577 119.177 C 188.499 114.955, 192.964 110.008, 194.498 108.185 L 197.288 104.869 192.894 100.309 C 186.535 93.709, 177.818 88.354, 168.578 85.369 C 157.254 81.711, 138.840 81.079, 128.116 83.980 M 221 151.500 L 221 219 260 219 L 299 219 L 299 205.500 L 299 192 L 275.500 192 L 252 192 252 138 L 252 84 236.500 84 L 221 84 221 151.500 M 299 84.506 C 299 84.785, 310.025 101.546, 323.500 121.754 L 348 158.496 348 188.748 L 348 219 L 363.500 219 L 379 219 L 379.001 189.250 L 379.001 159.500 404 122 L 429 84.500 410.809 84.227 C 397.075 84.020, 392.328 84.265, 391.434 85.227 C 390.782 85.927, 384.737 95.050, 378 105.500 C 371.263 115.950, 365.244 125.032, 364.625 125.682 C 363.777 126.573, 360.071 121.580, 349.595 105.432 L 335.691 84 317.345 84 C 307.255 84, 299 84.228, 299 84.506 M 85 313 L 85 377 99.989 377 L 114.977 377 L 115.239 337.600 L 115.500 298.201 140.825 337.600 L 166.150 377 L 181.075 377 L 196 377 196 313 L 196 249 L 181.012 249 L 166.023 249 165.762 288.132 L 165.500 327.264 L 140.500 288.179 L 115.500 249.094 L 100.250 249.047 L 85 249 85 313 M 214 313 L 214 377 L 228.988 377 L 243.977 377 L 244.238 337.996 L 244.500 298.993 269.500 337.975 L 294.500 376.956 L 309.250 376.978 L 324 377 L 324 313 L 324 249 L 309.511 249 L 295.023 249 L 294.761 288.502 L 294.500 328.005 L 269.115 288.502 L 243.730 249 L 228.865 249 L 214 249 214 313 M 343 313 L 343 377 L 380.030 377 L 417.060 377 L 416.780 364.250 L 416.500 351.500 394.250 351.231 L 372 350.962 L 372 338.481 L 372 326 L 393.500 326 L 415 326 L 415 313 L 415 300 L 393.500 300 L 372 300 L 372 287.519 L 372 275.038 L 394.250 274.769 L 416.500 274.500 L 416.780 261.750 L 417.060 249 L 380.030 249 L 343 249 L 343 313"
                  stroke="none"
                  fill="currentColor"
                  fillRule="evenodd"
                />
              </svg>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <h2
                  style={{
                    color: isLight ? '#000000' : '#ffffff',
                    fontSize: '18px',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    fontFamily: "var(--font-orbitron), 'SF Mono', Monaco, monospace",
                    textTransform: 'uppercase',
                    margin: 0,
                  }}
                >
                  AX Voice Core
                </h2>
                <p
                  style={{
                    color: isLight ? '#475569' : 'rgba(255, 255, 255, 0.7)',
                    fontSize: '11px',
                    fontWeight: 500,
                    fontFamily: "'SF Mono', Monaco, monospace",
                    margin: 0,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                  }}
                >
                  SELECCIONA TU IDIOMA / SELECT YOUR LANGUAGE
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
              <button
                onClick={() => selectLanguage('es')}
                className="ax-lang-btn"
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  borderRadius: '4px',
                  background: isLight ? '#ffffff' : '#000000',
                  border: isLight ? '1px solid rgba(0, 0, 0, 0.3)' : '1px solid rgba(255, 255, 255, 0.3)',
                  color: isLight ? '#000000' : '#ffffff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  fontFamily: "'SF Mono', Monaco, monospace",
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{ width: '26px', height: '18px', borderRadius: '2px', overflow: 'hidden', display: 'flex', border: '1px solid rgba(255,255,255,0.2)', flexShrink: 0 }}>
                    <svg width="26" height="18" viewBox="0 0 24 18" fill="none">
                      <rect width="24" height="9" fill="#FCD116" />
                      <rect y="9" width="24" height="4.5" fill="#003893" />
                      <rect y="13.5" width="24" height="4.5" fill="#CE1126" />
                    </svg>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '2px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Español</span>
                    <span style={{ fontSize: '10px', opacity: 0.65 }}>NATIVO / LATAM</span>
                  </div>
                </div>
                <span style={{ fontSize: '11px', fontWeight: 700, padding: '3px 9px', borderRadius: '3px', background: isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.1)' }}>ES</span>
              </button>

              <button
                onClick={() => selectLanguage('en')}
                className="ax-lang-btn"
                style={{
                  width: '100%',
                  padding: '14px 18px',
                  borderRadius: '4px',
                  background: isLight ? '#ffffff' : '#000000',
                  border: isLight ? '1px solid rgba(0, 0, 0, 0.3)' : '1px solid rgba(255, 255, 255, 0.3)',
                  color: isLight ? '#000000' : '#ffffff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  fontFamily: "'SF Mono', Monaco, monospace",
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{ width: '26px', height: '18px', borderRadius: '2px', overflow: 'hidden', display: 'flex', border: '1px solid rgba(255,255,255,0.2)', flexShrink: 0 }}>
                    <svg width="26" height="18" viewBox="0 0 24 18" fill="none">
                      <rect width="24" height="18" fill="#B22234" />
                      <path d="M0 2.77h24M0 5.54h24M0 8.3h24M0 11.07h24M0 13.84h24M0 16.6h24" stroke="#FFFFFF" strokeWidth="1.38" />
                      <rect width="9.6" height="9.7" fill="#3C3B6E" />
                      <circle cx="2.4" cy="2.4" r="0.7" fill="#FFF" />
                      <circle cx="4.8" cy="2.4" r="0.7" fill="#FFF" />
                      <circle cx="7.2" cy="2.4" r="0.7" fill="#FFF" />
                      <circle cx="3.6" cy="4.8" r="0.7" fill="#FFF" />
                      <circle cx="6.0" cy="4.8" r="0.7" fill="#FFF" />
                      <circle cx="2.4" cy="7.2" r="0.7" fill="#FFF" />
                      <circle cx="4.8" cy="7.2" r="0.7" fill="#FFF" />
                      <circle cx="7.2" cy="7.2" r="0.7" fill="#FFF" />
                    </svg>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '2px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase' }}>English</span>
                    <span style={{ fontSize: '10px', opacity: 0.65 }}>GLOBAL / US</span>
                  </div>
                </div>
                <span style={{ fontSize: '11px', fontWeight: 700, padding: '3px 9px', borderRadius: '3px', background: isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.1)' }}>EN</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Engine Status Badge — top left */}
      <div
        style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: isLight ? 'rgba(255, 255, 255, 0.85)' : 'rgba(0,0,0,0.5)',
          padding: '8px 14px',
          borderRadius: '999px',
          border: isLight ? '1px solid rgba(15, 23, 42, 0.12)' : '1px solid rgba(255,255,255,0.1)',
          backdropFilter: 'blur(10px)',
          boxShadow: isLight ? '0 4px 12px rgba(15, 23, 42, 0.05)' : 'none',
        }}
      >
        <div
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: isElevenLabs ? '#10b981' : '#f59e0b',
            boxShadow: isElevenLabs ? '0 0 8px #10b981' : '0 0 8px #f59e0b',
          }}
        />
        <span
          style={{
            fontSize: '11px',
            color: isLight ? '#0f172a' : '#ffffff',
            fontWeight: 600,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          {isElevenLabs
            ? `ELEVENLABS HD • ${percentRemaining}% DISPONIBLE`
            : `MODO FREE • EDGE TTS (REINICIO EN ${hoursUntilReset}H)`}
        </span>
      </div>

      {/* GhostFibers Background */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          backgroundColor: isLight ? '#fafafa' : '#020203',
        }}
      >
        <GhostFibers
          glowColor={isLight ? '#52525b' : '#d4d4d8'}
          layers={3}
          twist={1.5}
          threads={54}
          fiberStyle="dots"
          depthOfField={0.6}
          hoverEffect="focus"
          intro={true}
          mouseInteraction={true}
          lineColor={isLight ? '#18181b' : '#e4e4e7'}
          secondaryColor={isLight ? '#71717a' : '#71717a'}
          volume={0.4}
          foldGlow={1.0}
          particles={0.1}
          sparkle={0.22}
          glow={0.38}
          brightness={0.68}
          lightMode={isLight}
          style={{ width: '100%', height: '100%', opacity: isLight ? 0.65 : 0.78 }}
        />
      </div>

      {/* Center Stage: Ferrofluid Orb */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
        <div
          className="ax-voice-inner"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '100dvh',
            position: 'relative',
            zIndex: 10,
            pointerEvents: 'auto',
          }}
        >
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', maxWidth: '400px' }}>
            <div
              onClick={handleOrbTap}
              style={{
                animation: 'orbReveal 1.5s cubic-bezier(0.16, 1, 0.3, 1) 0.3s both',
                width: '100%',
                aspectRatio: '1/1',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                filter:
                  orbState === 'listening'
                    ? isLight
                      ? `brightness(${(1.04 + micLevel * 0.14).toFixed(2)}) drop-shadow(0 0 ${Math.round(24 + micLevel * 22)}px rgba(0,0,0,0.14))`
                      : `brightness(${(1.25 + micLevel * 0.45).toFixed(2)}) drop-shadow(0 0 ${Math.round(26 + micLevel * 26)}px rgba(255,255,255,0.24))`
                    : 'none',
                transition: 'filter 0.3s ease',
                zIndex: 20,
                cursor: 'pointer',
                WebkitTapHighlightColor: 'transparent',
              }}
            >
              <VoiceOrb orbState={orbState} audioRef={audioRef} theme={theme} />
            </div>

            <div
              style={{
                position: 'absolute',
                width: '320px',
                height: '320px',
                borderRadius: '50%',
                background: isLight
                  ? 'radial-gradient(circle, rgba(15, 23, 42, 0.10) 0%, transparent 70%)'
                  : 'radial-gradient(circle, rgba(0, 0, 0, 0.9) 0%, transparent 70%)',
                pointerEvents: 'none',
                zIndex: 10,
                transform: 'translateY(190px) rotateX(75deg)',
              }}
            />
          </div>

          {/* Minimal Live State + Floating Controls */}
          {language !== null && (
            <div
              style={{
                position: 'fixed',
                bottom: '28px',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 100,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <span
                style={{
                  fontSize: '10px',
                  fontFamily: "'SF Mono', Monaco, monospace",
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: micError
                    ? '#ef4444'
                    : isLight
                      ? 'rgba(15, 23, 42, 0.6)'
                      : 'rgba(255, 255, 255, 0.55)',
                }}
              >
                {statusLabel}
              </span>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '6px 10px',
                  borderRadius: '999px',
                  background: isLight ? 'rgba(255, 255, 255, 0.85)' : 'rgba(10, 10, 14, 0.65)',
                  border: isLight ? '1px solid rgba(15, 23, 42, 0.12)' : '1px solid rgba(255, 255, 255, 0.12)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <button
                  onClick={toggleMute}
                  title={isMuted ? 'Activar micrófono' : 'Silenciar micrófono'}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '999px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '11px',
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    background: isMuted
                      ? 'rgba(239, 68, 68, 0.2)'
                      : isLight
                        ? 'rgba(15, 23, 42, 0.08)'
                        : 'rgba(255, 255, 255, 0.1)',
                    color: isMuted ? '#ef4444' : isLight ? '#0f172a' : '#ffffff',
                  }}
                >
                  {isMuted ? 'Muted' : 'Mic On'}
                </button>

                <button
                  onClick={() => setShowExitModal(true)}
                  title="Salir"
                  style={{
                    padding: '8px 14px',
                    borderRadius: '999px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '11px',
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    background: 'transparent',
                    color: isLight ? 'rgba(15, 23, 42, 0.65)' : 'rgba(255, 255, 255, 0.65)',
                  }}
                >
                  Exit
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Exit Modal */}
      {showExitModal && (
        <div className="md-logout-overlay">
          <div className="md-logout-modal">
            <h3>End Session?</h3>
            <p>Your voice session is securely saved. Are you sure you want to leave the immersive interface?</p>
            <div className="md-logout-actions">
              <button className="md-btn-cancel" onClick={() => setShowExitModal(false)}>
                Cancel
              </button>
              <button
                className="md-btn-confirm"
                onClick={() => {
                  endSession();
                  router.push('/');
                }}
              >
                Exit Voice
              </button>
            </div>
          </div>
        </div>
      )}

      <style
        dangerouslySetInnerHTML={{
          __html: `
            html, body {
              background-color: ${isLight ? '#f5f5f7' : '#0b0b0d'} !important;
            }
            .ax-lang-btn {
              transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .ax-lang-btn:hover {
              background: ${isLight ? '#000000' : '#ffffff'} !important;
              color: ${isLight ? '#ffffff' : '#000000'} !important;
              border-color: ${isLight ? '#000000' : '#ffffff'} !important;
              transform: translateY(-1px);
            }
            @keyframes orbReveal {
              0% { opacity: 0; transform: scale(0.6) translateY(30px); filter: blur(40px); }
              50% { opacity: 0.6; filter: blur(15px); }
              100% { opacity: 1; transform: scale(1) translateY(0); filter: blur(0px); }
            }
            .md-logout-overlay {
              position: fixed;
              inset: 0;
              background: ${isLight ? 'rgba(245, 245, 247, 0.75)' : 'rgba(0, 0, 0, 0.85)'};
              backdrop-filter: blur(16px);
              -webkit-backdrop-filter: blur(16px);
              z-index: 10000;
              display: flex;
              align-items: center;
              justify-content: center;
              animation: fadeIn 0.3s ease;
            }
            .md-logout-modal {
              position: relative;
              background-color: ${isLight ? 'rgba(255, 255, 255, 0.95)' : 'rgba(18, 18, 22, 0.95)'};
              border: 1px solid ${isLight ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)'};
              border-radius: 20px;
              padding: 40px;
              max-width: 400px;
              width: 90%;
              text-align: center;
            }
            .md-logout-modal h3 {
              font-family: var(--font-orbitron), sans-serif;
              font-size: 18px;
              font-weight: 600;
              color: ${isLight ? '#0f172a' : '#fff'};
              letter-spacing: 0.15em;
              margin-bottom: 16px;
              text-transform: uppercase;
            }
            .md-logout-modal p {
              font-size: 14px;
              color: ${isLight ? '#64748b' : '#a1a1aa'};
              line-height: 1.5;
              margin-bottom: 32px;
            }
            .md-logout-actions {
              display: flex;
              gap: 16px;
              justify-content: center;
            }
            .md-btn-cancel, .md-btn-confirm {
              flex: 1;
              padding: 12px;
              border-radius: 12px;
              font-size: 14px;
              font-weight: 600;
              cursor: pointer;
            }
            .md-btn-cancel {
              background: ${isLight ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.05)'};
              color: ${isLight ? '#475569' : '#a1a1aa'};
              border: 1px solid ${isLight ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)'};
            }
            .md-btn-confirm {
              background: ${isLight ? '#0f172a' : '#fff'};
              color: ${isLight ? '#fff' : '#000'};
              border: none;
            }
            @keyframes fadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            @keyframes scaleUp {
              from { opacity: 0; transform: scale(0.9) translateY(10px); }
              to { opacity: 1; transform: scale(1) translateY(0); }
            }
          `,
        }}
      />
    </div>
  );
}
