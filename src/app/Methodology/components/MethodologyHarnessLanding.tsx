'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AbsoluteFill } from 'remotion';
import { Player, Thumbnail } from '@remotion/player';
import { useTheme } from '@/lib/ThemeContext';

import { AxPlatformShowcaseScene } from './harness_ai_video/compositions/elevenlabs/AxPlatformShowcaseScene';
import { ModelPowerLimitsScene } from './harness_ai_video/compositions/elevenlabs/ModelPowerLimitsScene';
import { BenchmarkBarsScene } from './harness_ai_video/compositions/elevenlabs/BenchmarkBarsScene';
import {
  HairlineMapScene1,
  HairlineMapScene2,
  HairlineIndustryRevolutionScene,
} from './harness_ai_video/compositions/elevenlabs/HairlineMapScenes';
import { TerrainBuildingScene } from './harness_ai_video/compositions/elevenlabs/TerrainBuildingScene';
import { PromptGenerationScene } from './harness_ai_video/compositions/elevenlabs/PromptGenerationScene';
import { DoksPart1HeroSearchScene } from './harness_ai_video/compositions/elevenlabs/DoksAiShowcaseScene';
import { OutroGlynneBrandScene } from './harness_ai_video/compositions/elevenlabs/IntroModelWheelScene';

const DarkSceneFrame: React.FC<{
  SceneComponent: React.FC;
}> = ({ SceneComponent }) => (
  <AbsoluteFill
    style={{
      backgroundColor: '#FFFFFF',
      filter: 'invert(1)',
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

function SceneSnapshot({
  SceneComponent,
  durationInFrames,
  frameToDisplay,
  borderRadius = '16px',
}: {
  SceneComponent: React.FC;
  durationInFrames: number;
  frameToDisplay: number;
  borderRadius?: string;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      translate="no"
      className="notranslate"
      style={{
        width: '100%',
        aspectRatio: '16 / 9',
        borderRadius,
        overflow: 'hidden',
        backgroundColor: '#000000',
        position: 'relative',
      }}
    >
      {mounted ? (
        <Thumbnail
          component={DarkSceneFrame}
          inputProps={{ SceneComponent }}
          durationInFrames={durationInFrames}
          fps={30}
          compositionWidth={1920}
          compositionHeight={1080}
          frameToDisplay={frameToDisplay}
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
          }}
        />
      ) : (
        <div style={{ width: '100%', height: '100%', backgroundColor: '#000000' }} />
      )}
    </div>
  );
}

function CrucialLiveProcess({
  SceneComponent,
  durationInFrames,
  badge,
}: {
  SceneComponent: React.FC;
  durationInFrames: number;
  badge: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<React.ComponentRef<typeof Player>>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 800px)');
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
      { rootMargin: '240px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <div
      ref={containerRef}
      translate="no"
      className="notranslate"
      style={{
        width: '100%',
        aspectRatio: '16 / 9',
        borderRadius: '18px',
        overflow: 'hidden',
        backgroundColor: '#000000',
        position: 'relative',
        border: '1px solid rgba(255, 255, 255, 0.12)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '14px',
          left: '14px',
          zIndex: 20,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '7px',
          padding: '5px 11px',
          borderRadius: '999px',
          backgroundColor: 'rgba(10, 10, 14, 0.78)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          color: '#ffffff',
          fontSize: '10px',
          fontWeight: 600,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: '#22c55e',
          }}
        />
        {badge}
      </div>

      {hasEntered ? (
        <Player
          ref={playerRef}
          component={DarkSceneFrame}
          inputProps={{ SceneComponent }}
          durationInFrames={durationInFrames}
          fps={30}
          compositionWidth={1920}
          compositionHeight={1080}
          style={{
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
          autoPlay
          loop
          initiallyMuted
          controls={false}
          acknowledgeRemotionLicense
        />
      ) : (
        <div style={{ width: '100%', height: '100%', backgroundColor: '#000000' }} />
      )}
    </div>
  );
}

export default function MethodologyHarnessLanding() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const textMain = isDark ? '#ffffff' : '#111111';
  const textMuted = isDark ? '#a1a1aa' : '#52525b';
  const borderSubtle = isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.08)';
  const cardSurface = isDark ? 'rgba(255, 255, 255, 0.03)' : 'rgba(255, 255, 255, 0.72)';
  const monoFont = "'SF Mono', Monaco, 'Courier New', monospace";

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '0px',
      }}
    >
      <style>{`
        .meth-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1.25fr;
          gap: 48px;
          align-items: center;
        }
        .meth-grid-2-equal {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 28px;
        }
        .meth-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .meth-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .meth-grid-2 > *,
        .meth-grid-2-equal > *,
        .meth-grid-3 > *,
        .meth-grid-4 > * {
          min-width: 0;
        }
        @media (max-width: 1024px) {
          .meth-grid-3,
          .meth-grid-4 {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 860px) {
          .meth-grid-2,
          .meth-grid-2-equal,
          .meth-grid-3,
          .meth-grid-4 {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          .meth-w90 {
            width: 94vw !important;
            padding-top: 48px !important;
            padding-bottom: 48px !important;
          }
          .meth-full-banner {
            padding: 56px 3vw !important;
          }
          .meth-cta-row {
            width: 100%;
            flex-direction: column !important;
          }
          .meth-cta-btn {
            width: 100% !important;
            text-align: center !important;
            box-sizing: border-box !important;
          }
        }
      `}</style>

      {/* 1. THESIS STATEMENT — HARNESS AI METHODOLOGY */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '84px 0 72px 0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '24px',
        }}
      >
        <span
          style={{
            fontFamily: monoFont,
            fontSize: '11px',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: textMuted,
            padding: '6px 14px',
            borderRadius: '999px',
            border: `1px solid ${borderSubtle}`,
          }}
        >
          01 // GLYNNE METHODOLOGY — THE AI HARNESS PARADIGM
        </span>

        <h1
          style={{
            fontSize: 'clamp(32px, 5vw, 66px)',
            fontWeight: 400,
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            margin: 0,
            maxWidth: '1120px',
            color: textMain,
          }}
        >
          Model benchmarks don&apos;t scale your enterprise. Building the AI Harness does.
        </h1>

        <p
          style={{
            fontSize: 'clamp(15px, 1.5vw, 19px)',
            fontWeight: 300,
            lineHeight: 1.65,
            margin: 0,
            maxWidth: '880px',
            color: textMuted,
          }}
        >
          Most organizations chase the newest model on a leaderboard while their operations stay trapped in cluttered queues, external SaaS costs, and zero independence. GLYNNE&apos;s methodology flips the equation: we engineer the <strong style={{ color: textMain, fontWeight: 500 }}>custom software harness</strong>—parsers, state machines, security boundaries, and deterministic tools—so AI operates your core systems with zero guesswork.
        </p>

        <div
          className="meth-cta-row"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '14px',
            marginTop: '6px',
          }}
        >
          <Link
            className="meth-cta-btn"
            href="/AX_chat"
            style={{
              padding: '15px 30px',
              borderRadius: '999px',
              backgroundColor: textMain,
              color: isDark ? '#111111' : '#ffffff',
              fontSize: '14px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Consult AX Architect →
          </Link>
          <Link
            className="meth-cta-btn"
            href="/Servex_solution"
            style={{
              padding: '15px 30px',
              borderRadius: '999px',
              backgroundColor: 'transparent',
              color: textMain,
              border: `1px solid ${borderSubtle}`,
              fontSize: '14px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            See Live Case Study (SERVEX)
          </Link>
        </div>

        <div
          className="meth-grid-4"
          style={{
            width: '100%',
            marginTop: '36px',
            textAlign: 'left',
          }}
        >
          {[
            {
              metric: 'Harness > Model',
              label: 'Architectural Principle',
              detail: 'An average model inside an exact tool harness outperforms a frontier model in a generic chat box.',
            },
            {
              metric: 'Zero Lock-In',
              label: 'Sovereign Stack',
              detail: 'Swap foundation models or run open-weights locally without rewriting business logic.',
            },
            {
              metric: '100% Auditable',
              label: 'Deterministic Execution',
              detail: 'Every action passes through typed tools, pre-audits, and human-in-the-loop gates.',
            },
            {
              metric: 'End-to-End',
              label: 'Full AI Lifecycle',
              detail: 'From facility blueprint and data ingestion to live production deployment and telemetry.',
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              style={{
                padding: '24px',
                borderRadius: '20px',
                border: `1px solid ${borderSubtle}`,
                backgroundColor: cardSurface,
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div
                style={{
                  fontSize: 'clamp(22px, 2.4vw, 30px)',
                  fontWeight: 500,
                  letterSpacing: '-0.03em',
                  color: textMain,
                }}
              >
                {kpi.metric}
              </div>
              <div
                style={{
                  fontSize: '12px',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: textMain,
                }}
              >
                {kpi.label}
              </div>
              <p style={{ fontSize: '13.5px', fontWeight: 300, lineHeight: 1.55, margin: 0, color: textMuted }}>
                {kpi.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. FULL-BLEED 100VW DARK BANNER — WHY GENERIC AI FAILS */}
      <section
        className="meth-full-banner"
        style={{
          width: '100vw',
          marginLeft: 'calc(50% - 50vw)',
          marginRight: 'calc(50% - 50vw)',
          backgroundColor: '#050507',
          color: '#ffffff',
          padding: '88px 5vw',
          boxSizing: 'border-box',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div style={{ maxWidth: '1500px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '48px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px' }}>
            <div style={{ maxWidth: '780px' }}>
              <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: '#a1a1aa', textTransform: 'uppercase' }}>
                02 // DIAGNOSING THE INDUSTRY BOTTLENECK
              </span>
              <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 48px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.1, margin: '12px 0 0 0', color: '#ffffff' }}>
                Why Buying Model Tokens Alone Never Solves Operations
              </h2>
            </div>
            <p style={{ maxWidth: '480px', fontSize: '15px', fontWeight: 300, lineHeight: 1.6, margin: 0, color: '#a1a1aa' }}>
              Without exclusive software built around your rules, teams stay stuck in fragmented queues, soaring API bills, and brittle manual handoffs.
            </p>
          </div>

          <div className="meth-grid-3">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)' }}>
                <SceneSnapshot
                  SceneComponent={AxPlatformShowcaseScene}
                  durationInFrames={473}
                  frameToDisplay={290}
                />
              </div>
              <div style={{ padding: '0 4px' }}>
                <div style={{ fontFamily: monoFont, fontSize: '11px', color: '#71717a', marginBottom: '4px' }}>01 / CLUTTERED WORKFLOWS</div>
                <div style={{ fontSize: '17px', fontWeight: 500, color: '#ffffff' }}>The Endless Operational Queue</div>
                <p style={{ fontSize: '13.5px', color: '#a1a1aa', margin: '6px 0 0 0', lineHeight: 1.55 }}>
                  Disconnected tools force specialists to copy-paste between consoles, creating high operating costs and zero autonomy.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)' }}>
                <SceneSnapshot
                  SceneComponent={ModelPowerLimitsScene}
                  durationInFrames={696}
                  frameToDisplay={420}
                />
              </div>
              <div style={{ padding: '0 4px' }}>
                <div style={{ fontFamily: monoFont, fontSize: '11px', color: '#71717a', marginBottom: '4px' }}>02 / THE BENCHMARK TRAP</div>
                <div style={{ fontSize: '17px', fontWeight: 500, color: '#ffffff' }}>Raw Model Power vs. Exclusive Tools</div>
                <p style={{ fontSize: '13.5px', color: '#a1a1aa', margin: '6px 0 0 0', lineHeight: 1.55 }}>
                  Do you need a slightly smarter chatbot—or an exclusive software harness engineered specifically for your data?
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)' }}>
                <SceneSnapshot
                  SceneComponent={BenchmarkBarsScene}
                  durationInFrames={481}
                  frameToDisplay={300}
                />
              </div>
              <div style={{ padding: '0 4px' }}>
                <div style={{ fontFamily: monoFont, fontSize: '11px', color: '#71717a', marginBottom: '4px' }}>03 / EXTERNAL DEPENDENCY</div>
                <div style={{ fontSize: '17px', fontWeight: 500, color: '#ffffff' }}>Breaking Vendor Lock-In</div>
                <p style={{ fontSize: '13.5px', color: '#a1a1aa', margin: '6px 0 0 0', lineHeight: 1.55 }}>
                  Own the orchestration layer so you control cost, latency, and security—regardless of which model runs underneath.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CRUCIAL LIVE PROCESS #1 — DESIGN, ALIGNMENT & BUILD */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '88px 0',
        }}
      >
        <div
          className="meth-grid-2"
          style={{
            padding: '36px',
            borderRadius: '28px',
            border: `1px solid ${borderSubtle}`,
            backgroundColor: cardSurface,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.14em', color: textMuted, textTransform: 'uppercase' }}>
              03 // LIVE ARCHITECTURE — BLUEPRINT TO SYSTEM
            </span>
            <h2 style={{ fontSize: 'clamp(24px, 2.8vw, 36px)', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.15, margin: 0, color: textMain }}>
              Like engineering a high-precision plant before a single specialist steps inside.
            </h2>
            <p style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.65, margin: 0, color: textMuted }}>
              We start by auditing your operational bottleneck, aligning every system boundary, and designing the terrain where AI and human specialists operate together without friction.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '6px' }}>
              {['Process Audit', 'System Alignment', 'Deterministic Terrain'].map((chip) => (
                <span
                  key={chip}
                  style={{
                    fontFamily: monoFont,
                    fontSize: '11px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    border: `1px solid ${borderSubtle}`,
                    color: textMain,
                  }}
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          <CrucialLiveProcess
            SceneComponent={HairlineMapScene1}
            durationInFrames={611}
            badge="Live Process · Design & Alignment"
          />
        </div>
      </section>

      {/* 4. FACILITY READY & UNIFIED FLOW (STATIC SNAPSHOTS) */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '0 0 88px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        <div style={{ maxWidth: '820px' }}>
          <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
            04 // INFRASTRUCTURE &amp; UNIFIED EXECUTION FLOW
          </span>
          <h2 style={{ fontSize: 'clamp(26px, 3.6vw, 44px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: '10px 0 0 0', color: textMain }}>
            The facility is built. Specialists and AI share one unified flow.
          </h2>
        </div>

        <div className="meth-grid-2-equal">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ borderRadius: '18px', overflow: 'hidden', border: `1px solid ${borderSubtle}` }}>
              <SceneSnapshot
                SceneComponent={TerrainBuildingScene}
                durationInFrames={417}
                frameToDisplay={250}
                borderRadius="18px"
              />
            </div>
            <p style={{ fontSize: '14px', color: textMuted, margin: 0, lineHeight: 1.55 }}>
              <strong style={{ color: textMain, fontWeight: 500 }}>Production Environment Ready:</strong> Every database, auth boundary, and API gateway is provisioned before your team onboards.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ borderRadius: '18px', overflow: 'hidden', border: `1px solid ${borderSubtle}` }}>
              <SceneSnapshot
                SceneComponent={HairlineMapScene2}
                durationInFrames={511}
                frameToDisplay={320}
                borderRadius="18px"
              />
            </div>
            <p style={{ fontSize: '14px', color: textMuted, margin: 0, lineHeight: 1.55 }}>
              <strong style={{ color: textMain, fontWeight: 500 }}>Resources &amp; Unified Flow:</strong> Data moves continuously from ingestion to validation and final delivery without manual bottlenecks.
            </p>
          </div>
        </div>
      </section>

      {/* 5. CRUCIAL LIVE PROCESS #2 — WIRING AI INTO DAILY WORKFLOWS */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '0 0 88px 0',
        }}
      >
        <div
          className="meth-grid-2"
          style={{
            padding: '36px',
            borderRadius: '28px',
            border: `1px solid ${borderSubtle}`,
            backgroundColor: cardSurface,
          }}
        >
          <CrucialLiveProcess
            SceneComponent={PromptGenerationScene}
            durationInFrames={504}
            badge="Live Process · Rule-Wired AI"
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.14em', color: textMuted, textTransform: 'uppercase' }}>
              05 // LIVE PROCESS — WIRING INTERNAL RULES
            </span>
            <h2 style={{ fontSize: 'clamp(24px, 2.8vw, 36px)', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.15, margin: 0, color: textMain }}>
              Tailored to your exact business rules and core systems.
            </h2>
            <p style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.65, margin: 0, color: textMuted }}>
              Instead of forcing your company into rigid SaaS templates, GLYNNE wires AI prompts and MCP tools directly into your proprietary schemas, ERPs, and validation rules.
            </p>
          </div>
        </div>
      </section>

      {/* 6. FULL-BLEED 100VW DARK BANNER — THE HARNESS & INDUSTRY REVOLUTION */}
      <section
        className="meth-full-banner"
        style={{
          width: '100vw',
          marginLeft: 'calc(50% - 50vw)',
          marginRight: 'calc(50% - 50vw)',
          backgroundColor: '#050507',
          color: '#ffffff',
          padding: '88px 5vw',
          boxSizing: 'border-box',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <div style={{ maxWidth: '1500px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '48px' }}>
          <div style={{ maxWidth: '820px' }}>
            <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: '#a1a1aa', textTransform: 'uppercase' }}>
              06 // THE HARNESS — CUSTOM ARCHITECTURE VS. GENERIC CONSOLE
            </span>
            <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 48px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.1, margin: '12px 0 0 0', color: '#ffffff' }}>
              The complete ecosystem where AI lives, verifies, and executes.
            </h2>
          </div>

          <div className="meth-grid-2">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)' }}>
                <SceneSnapshot
                  SceneComponent={DoksPart1HeroSearchScene}
                  durationInFrames={492}
                  frameToDisplay={290}
                />
              </div>
              <div style={{ fontSize: '18px', fontWeight: 500 }}>The Full AI Lifecycle</div>
              <p style={{ fontSize: '14px', color: '#a1a1aa', margin: 0, lineHeight: 1.6 }}>
                Every document, tool call, and audit trail lives inside one unified, searchable operational layer built for enterprise speed.
              </p>
            </div>

            <CrucialLiveProcess
              SceneComponent={HairlineIndustryRevolutionScene}
              durationInFrames={798}
              badge="Live Process · Custom Architecture"
            />
          </div>
        </div>
      </section>

      {/* 7. CLOSING BANNER & CTAS */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '88px 0 40px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '40px',
        }}
      >
        <div
          style={{
            padding: '52px 32px',
            borderRadius: '28px',
            border: `1px solid ${borderSubtle}`,
            backgroundColor: cardSurface,
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          <div style={{ width: '100%', maxWidth: '520px', borderRadius: '16px', overflow: 'hidden', border: `1px solid ${borderSubtle}` }}>
            <SceneSnapshot
              SceneComponent={OutroGlynneBrandScene}
              durationInFrames={132}
              frameToDisplay={85}
              borderRadius="16px"
            />
          </div>
          <h3 style={{ fontSize: 'clamp(26px, 3.4vw, 42px)', fontWeight: 400, letterSpacing: '-0.025em', margin: 0, maxWidth: '860px', color: textMain }}>
            Ready to build the AI Harness for your industry?
          </h3>
          <p style={{ fontSize: '15.5px', fontWeight: 300, maxWidth: '700px', lineHeight: 1.65, margin: 0, color: textMuted }}>
            Start an architectural diagnostic with AX or inspect how GLYNNE deployed this exact methodology in production for SERVEX US.
          </p>
          <div className="meth-cta-row" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px', marginTop: '6px' }}>
            <Link
              className="meth-cta-btn"
              href="/AX_chat"
              style={{
                padding: '15px 30px',
                borderRadius: '999px',
                backgroundColor: textMain,
                color: isDark ? '#111111' : '#ffffff',
                fontSize: '14px',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Chat with AX Architect →
            </Link>
            <Link
              className="meth-cta-btn"
              href="/Servex_solution"
              style={{
                padding: '15px 30px',
                borderRadius: '999px',
                backgroundColor: 'transparent',
                color: textMain,
                border: `1px solid ${borderSubtle}`,
                fontSize: '14px',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              View SERVEX Case Study →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
