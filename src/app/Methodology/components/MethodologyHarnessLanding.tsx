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
            fontSize: 'clamp(32px, 5vw, 62px)',
            fontWeight: 400,
            letterSpacing: '-0.03em',
            lineHeight: 1.06,
            margin: 0,
            maxWidth: '1120px',
            color: textMain,
          }}
        >
          Our Engineering Methodology: From Business Complexity to Intelligent Operations.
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
          Every GLYNNE solution begins with understanding the real business process. We investigate operational requirements, design the system architecture, integrate AI where it adds measurable value, and build controlled workflows that can be validated, monitored, and improved—with <strong style={{ color: textMain, fontWeight: 500 }}>reduced operational uncertainty</strong>.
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
            href="/case-studies/servex"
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
              metric: 'Reduced Dependency',
              label: 'Reduced Vendor Dependency',
              detail: 'Swap foundation models or run open-weights locally without rewriting core business logic.',
            },
            {
              metric: 'Governed Execution',
              label: 'Rule-Based Accuracy',
              detail: 'Every action passes through typed tools, pre-audits, and human-in-the-loop review gates.',
            },
            {
              metric: '6 Phases',
              label: 'Full Engineering Lifecycle',
              detail: 'From process discovery and technical blueprint to validated deployment and continuous evolution.',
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

      {/* 1.5 SIX-PHASE ENGINEERING METHODOLOGY + DELIVERABLES */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '0 0 84px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        <div style={{ maxWidth: '860px' }}>
          <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
            01.5 // STRUCTURED DELIVERY — SIX ENGINEERING PHASES
          </span>
          <h2 style={{ fontSize: 'clamp(26px, 3.6vw, 42px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: '10px 0 0 0', color: textMain }}>
            Six Phases from Operational Audit to Production Evolution
          </h2>
        </div>

        <div className="meth-grid-3">
          {[
            {
              phase: '01 // DISCOVERY & PROCESS AUDIT',
              title: 'Discovery & Process Audit',
              desc: 'Understand the company, operational processes, people, data sources, and bottlenecks before writing code.',
              deliverable: 'Process Assessment',
            },
            {
              phase: '02 // ARCHITECTURE & SYSTEM DESIGN',
              title: 'Architecture & System Design',
              desc: 'Design the software architecture, infrastructure, system integrations, databases, and permission boundaries.',
              deliverable: 'Technical Blueprint',
            },
            {
              phase: '03 // AI RESEARCH & INTEGRATION',
              title: 'AI Research & Integration',
              desc: 'Select appropriate models, design specialized agents, configure MCP tools, and evaluate domain adaptations.',
              deliverable: 'AI System Specification',
            },
            {
              phase: '04 // CONTROLLED ENGINEERING & VALIDATION',
              title: 'Controlled Engineering & Validation',
              desc: 'Build, test, validate, and govern every operation through deterministic rules and verification gates.',
              deliverable: 'Working Software · Test & Validation Report',
            },
            {
              phase: '05 // DEPLOYMENT & OPERATIONS',
              title: 'Deployment & Operations',
              desc: 'Deploy into production, configure monitoring and observability, and document operational workflows.',
              deliverable: 'Production Documentation',
            },
            {
              phase: '06 // OPTIMIZATION & EVOLUTION',
              title: 'Optimization & Evolution',
              desc: 'Measure operational results, resolve edge cases, and expand system capabilities as the business grows.',
              deliverable: 'Telemetry & Evolution Roadmap',
            },
          ].map((item) => (
            <div
              key={item.phase}
              style={{
                padding: '24px',
                borderRadius: '20px',
                border: `1px solid ${borderSubtle}`,
                backgroundColor: cardSurface,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontFamily: monoFont, fontSize: '10.5px', letterSpacing: '0.12em', color: textMuted }}>
                  {item.phase}
                </span>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 500, color: textMain }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.6, color: textMuted, fontWeight: 300 }}>
                  {item.desc}
                </p>
              </div>
              <div
                style={{
                  paddingTop: '12px',
                  borderTop: `1px solid ${borderSubtle}`,
                  fontFamily: monoFont,
                  fontSize: '11px',
                  color: textMain,
                }}
              >
                Deliverable: {item.deliverable}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 1.8 HUMAN-LED. AI-POWERED. ENGINEERING-CONTROLLED. */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '0 0 84px 0',
        }}
      >
        <div
          style={{
            padding: '40px 32px',
            borderRadius: '24px',
            border: `1px solid ${borderSubtle}`,
            backgroundColor: cardSurface,
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
          }}
        >
          <div style={{ maxWidth: '860px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
              OUR OPERATING MODEL
            </span>
            <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 42px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: 0, color: textMain }}>
              Human-Led. AI-Powered. Engineering-Controlled.
            </h2>
            <p style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.65, margin: 0, color: textMuted }}>
              GLYNNE applies a human-led engineering model in which specialized technical leadership defines architecture, requirements, and quality standards, while AI-powered systems accelerate research, development, testing, and execution. Every critical component is subject to engineering review, validation, and controlled deployment.
            </p>
          </div>

          <div className="meth-grid-3">
            {[
              {
                tag: '01 // DIRECTION',
                title: 'Human Engineering Direction',
                desc: 'Specialized technical leadership defines system architecture, business requirements, security boundaries, and acceptance criteria.',
              },
              {
                tag: '02 // ACCELERATION',
                title: 'AI-Assisted Development & Execution',
                desc: 'AI-powered workflows accelerate technical research, code synthesis, test generation, and structured operational tasks.',
              },
              {
                tag: '03 // GOVERNANCE',
                title: 'Validation, Oversight & Quality Assurance',
                desc: 'Every critical component undergoes deterministic validation, engineering review, and controlled production deployment.',
              },
            ].map((block) => (
              <div
                key={block.title}
                style={{
                  padding: '22px',
                  borderRadius: '16px',
                  border: `1px solid ${borderSubtle}`,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <span style={{ fontFamily: monoFont, fontSize: '10.5px', letterSpacing: '0.12em', color: textMuted }}>
                  {block.tag}
                </span>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 500, color: textMain }}>
                  {block.title}
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.55, color: textMuted, fontWeight: 300 }}>
                  {block.desc}
                </p>
              </div>
            ))}
          </div>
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
                02 // TECHNOLOGY PHILOSOPHY — WHY THE AI HARNESS MATTERS
              </span>
              <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 48px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.1, margin: '12px 0 0 0', color: '#ffffff' }}>
                Model benchmarks don&apos;t scale your enterprise. Building the AI Harness does.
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
                <div style={{ fontSize: '17px', fontWeight: 500, color: '#ffffff' }}>Reduced Vendor Dependency</div>
                <p style={{ fontSize: '13.5px', color: '#a1a1aa', margin: '6px 0 0 0', lineHeight: 1.55 }}>
                  Own the orchestration layer so you control cost, latency, and security—regardless of which model runs underneath.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1.5 SIX-PHASE ENGINEERING METHODOLOGY + DELIVERABLES */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '0 0 84px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        <div style={{ maxWidth: '860px' }}>
          <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
            01.5 // STRUCTURED DELIVERY — SIX ENGINEERING PHASES
          </span>
          <h2 style={{ fontSize: 'clamp(26px, 3.6vw, 42px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: '10px 0 0 0', color: textMain }}>
            Six Phases from Operational Audit to Production Evolution
          </h2>
        </div>

        <div className="meth-grid-3">
          {[
            {
              phase: '01 // DISCOVERY & PROCESS AUDIT',
              title: 'Discovery & Process Audit',
              desc: 'Understand the company, operational processes, people, data sources, and bottlenecks before writing code.',
              deliverable: 'Process Assessment',
            },
            {
              phase: '02 // ARCHITECTURE & SYSTEM DESIGN',
              title: 'Architecture & System Design',
              desc: 'Design the software architecture, infrastructure, system integrations, databases, and permission boundaries.',
              deliverable: 'Technical Blueprint',
            },
            {
              phase: '03 // AI RESEARCH & INTEGRATION',
              title: 'AI Research & Integration',
              desc: 'Select appropriate models, design specialized agents, configure MCP tools, and evaluate domain adaptations.',
              deliverable: 'AI System Specification',
            },
            {
              phase: '04 // CONTROLLED ENGINEERING & VALIDATION',
              title: 'Controlled Engineering & Validation',
              desc: 'Build, test, validate, and govern every operation through deterministic rules and verification gates.',
              deliverable: 'Working Software · Test & Validation Report',
            },
            {
              phase: '05 // DEPLOYMENT & OPERATIONS',
              title: 'Deployment & Operations',
              desc: 'Deploy into production, configure monitoring and observability, and document operational workflows.',
              deliverable: 'Production Documentation',
            },
            {
              phase: '06 // OPTIMIZATION & EVOLUTION',
              title: 'Optimization & Evolution',
              desc: 'Measure operational results, resolve edge cases, and expand system capabilities as the business grows.',
              deliverable: 'Telemetry & Evolution Roadmap',
            },
          ].map((item) => (
            <div
              key={item.phase}
              style={{
                padding: '24px',
                borderRadius: '20px',
                border: `1px solid ${borderSubtle}`,
                backgroundColor: cardSurface,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontFamily: monoFont, fontSize: '10.5px', letterSpacing: '0.12em', color: textMuted }}>
                  {item.phase}
                </span>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 500, color: textMain }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.6, color: textMuted, fontWeight: 300 }}>
                  {item.desc}
                </p>
              </div>
              <div
                style={{
                  paddingTop: '12px',
                  borderTop: `1px solid ${borderSubtle}`,
                  fontFamily: monoFont,
                  fontSize: '11px',
                  color: textMain,
                }}
              >
                Deliverable: {item.deliverable}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 1.8 HUMAN-LED. AI-POWERED. ENGINEERING-CONTROLLED. */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '0 0 84px 0',
        }}
      >
        <div
          style={{
            padding: '40px 32px',
            borderRadius: '24px',
            border: `1px solid ${borderSubtle}`,
            backgroundColor: cardSurface,
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
          }}
        >
          <div style={{ maxWidth: '860px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
              OUR OPERATING MODEL
            </span>
            <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 42px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: 0, color: textMain }}>
              Human-Led. AI-Powered. Engineering-Controlled.
            </h2>
            <p style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.65, margin: 0, color: textMuted }}>
              GLYNNE applies a human-led engineering model in which specialized technical leadership defines architecture, requirements, and quality standards, while AI-powered systems accelerate research, development, testing, and execution. Every critical component is subject to engineering review, validation, and controlled deployment.
            </p>
          </div>

          <div className="meth-grid-3">
            {[
              {
                tag: '01 // DIRECTION',
                title: 'Human Engineering Direction',
                desc: 'Specialized technical leadership defines system architecture, business requirements, security boundaries, and acceptance criteria.',
              },
              {
                tag: '02 // ACCELERATION',
                title: 'AI-Assisted Development & Execution',
                desc: 'AI-powered workflows accelerate technical research, code synthesis, test generation, and structured operational tasks.',
              },
              {
                tag: '03 // GOVERNANCE',
                title: 'Validation, Oversight & Quality Assurance',
                desc: 'Every critical component undergoes deterministic validation, engineering review, and controlled production deployment.',
              },
            ].map((block) => (
              <div
                key={block.title}
                style={{
                  padding: '22px',
                  borderRadius: '16px',
                  border: `1px solid ${borderSubtle}`,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <span style={{ fontFamily: monoFont, fontSize: '10.5px', letterSpacing: '0.12em', color: textMuted }}>
                  {block.tag}
                </span>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 500, color: textMain }}>
                  {block.title}
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.55, color: textMuted, fontWeight: 300 }}>
                  {block.desc}
                </p>
              </div>
            ))}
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

      {/* 1.5 SIX-PHASE ENGINEERING METHODOLOGY + DELIVERABLES */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '0 0 84px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        <div style={{ maxWidth: '860px' }}>
          <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
            01.5 // STRUCTURED DELIVERY — SIX ENGINEERING PHASES
          </span>
          <h2 style={{ fontSize: 'clamp(26px, 3.6vw, 42px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: '10px 0 0 0', color: textMain }}>
            Six Phases from Operational Audit to Production Evolution
          </h2>
        </div>

        <div className="meth-grid-3">
          {[
            {
              phase: '01 // DISCOVERY & PROCESS AUDIT',
              title: 'Discovery & Process Audit',
              desc: 'Understand the company, operational processes, people, data sources, and bottlenecks before writing code.',
              deliverable: 'Process Assessment',
            },
            {
              phase: '02 // ARCHITECTURE & SYSTEM DESIGN',
              title: 'Architecture & System Design',
              desc: 'Design the software architecture, infrastructure, system integrations, databases, and permission boundaries.',
              deliverable: 'Technical Blueprint',
            },
            {
              phase: '03 // AI RESEARCH & INTEGRATION',
              title: 'AI Research & Integration',
              desc: 'Select appropriate models, design specialized agents, configure MCP tools, and evaluate domain adaptations.',
              deliverable: 'AI System Specification',
            },
            {
              phase: '04 // CONTROLLED ENGINEERING & VALIDATION',
              title: 'Controlled Engineering & Validation',
              desc: 'Build, test, validate, and govern every operation through deterministic rules and verification gates.',
              deliverable: 'Working Software · Test & Validation Report',
            },
            {
              phase: '05 // DEPLOYMENT & OPERATIONS',
              title: 'Deployment & Operations',
              desc: 'Deploy into production, configure monitoring and observability, and document operational workflows.',
              deliverable: 'Production Documentation',
            },
            {
              phase: '06 // OPTIMIZATION & EVOLUTION',
              title: 'Optimization & Evolution',
              desc: 'Measure operational results, resolve edge cases, and expand system capabilities as the business grows.',
              deliverable: 'Telemetry & Evolution Roadmap',
            },
          ].map((item) => (
            <div
              key={item.phase}
              style={{
                padding: '24px',
                borderRadius: '20px',
                border: `1px solid ${borderSubtle}`,
                backgroundColor: cardSurface,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontFamily: monoFont, fontSize: '10.5px', letterSpacing: '0.12em', color: textMuted }}>
                  {item.phase}
                </span>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 500, color: textMain }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.6, color: textMuted, fontWeight: 300 }}>
                  {item.desc}
                </p>
              </div>
              <div
                style={{
                  paddingTop: '12px',
                  borderTop: `1px solid ${borderSubtle}`,
                  fontFamily: monoFont,
                  fontSize: '11px',
                  color: textMain,
                }}
              >
                Deliverable: {item.deliverable}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 1.8 HUMAN-LED. AI-POWERED. ENGINEERING-CONTROLLED. */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '0 0 84px 0',
        }}
      >
        <div
          style={{
            padding: '40px 32px',
            borderRadius: '24px',
            border: `1px solid ${borderSubtle}`,
            backgroundColor: cardSurface,
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
          }}
        >
          <div style={{ maxWidth: '860px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
              OUR OPERATING MODEL
            </span>
            <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 42px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: 0, color: textMain }}>
              Human-Led. AI-Powered. Engineering-Controlled.
            </h2>
            <p style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.65, margin: 0, color: textMuted }}>
              GLYNNE applies a human-led engineering model in which specialized technical leadership defines architecture, requirements, and quality standards, while AI-powered systems accelerate research, development, testing, and execution. Every critical component is subject to engineering review, validation, and controlled deployment.
            </p>
          </div>

          <div className="meth-grid-3">
            {[
              {
                tag: '01 // DIRECTION',
                title: 'Human Engineering Direction',
                desc: 'Specialized technical leadership defines system architecture, business requirements, security boundaries, and acceptance criteria.',
              },
              {
                tag: '02 // ACCELERATION',
                title: 'AI-Assisted Development & Execution',
                desc: 'AI-powered workflows accelerate technical research, code synthesis, test generation, and structured operational tasks.',
              },
              {
                tag: '03 // GOVERNANCE',
                title: 'Validation, Oversight & Quality Assurance',
                desc: 'Every critical component undergoes deterministic validation, engineering review, and controlled production deployment.',
              },
            ].map((block) => (
              <div
                key={block.title}
                style={{
                  padding: '22px',
                  borderRadius: '16px',
                  border: `1px solid ${borderSubtle}`,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <span style={{ fontFamily: monoFont, fontSize: '10.5px', letterSpacing: '0.12em', color: textMuted }}>
                  {block.tag}
                </span>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 500, color: textMain }}>
                  {block.title}
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.55, color: textMuted, fontWeight: 300 }}>
                  {block.desc}
                </p>
              </div>
            ))}
          </div>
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

      {/* 1.5 SIX-PHASE ENGINEERING METHODOLOGY + DELIVERABLES */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '0 0 84px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        <div style={{ maxWidth: '860px' }}>
          <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
            01.5 // STRUCTURED DELIVERY — SIX ENGINEERING PHASES
          </span>
          <h2 style={{ fontSize: 'clamp(26px, 3.6vw, 42px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: '10px 0 0 0', color: textMain }}>
            Six Phases from Operational Audit to Production Evolution
          </h2>
        </div>

        <div className="meth-grid-3">
          {[
            {
              phase: '01 // DISCOVERY & PROCESS AUDIT',
              title: 'Discovery & Process Audit',
              desc: 'Understand the company, operational processes, people, data sources, and bottlenecks before writing code.',
              deliverable: 'Process Assessment',
            },
            {
              phase: '02 // ARCHITECTURE & SYSTEM DESIGN',
              title: 'Architecture & System Design',
              desc: 'Design the software architecture, infrastructure, system integrations, databases, and permission boundaries.',
              deliverable: 'Technical Blueprint',
            },
            {
              phase: '03 // AI RESEARCH & INTEGRATION',
              title: 'AI Research & Integration',
              desc: 'Select appropriate models, design specialized agents, configure MCP tools, and evaluate domain adaptations.',
              deliverable: 'AI System Specification',
            },
            {
              phase: '04 // CONTROLLED ENGINEERING & VALIDATION',
              title: 'Controlled Engineering & Validation',
              desc: 'Build, test, validate, and govern every operation through deterministic rules and verification gates.',
              deliverable: 'Working Software · Test & Validation Report',
            },
            {
              phase: '05 // DEPLOYMENT & OPERATIONS',
              title: 'Deployment & Operations',
              desc: 'Deploy into production, configure monitoring and observability, and document operational workflows.',
              deliverable: 'Production Documentation',
            },
            {
              phase: '06 // OPTIMIZATION & EVOLUTION',
              title: 'Optimization & Evolution',
              desc: 'Measure operational results, resolve edge cases, and expand system capabilities as the business grows.',
              deliverable: 'Telemetry & Evolution Roadmap',
            },
          ].map((item) => (
            <div
              key={item.phase}
              style={{
                padding: '24px',
                borderRadius: '20px',
                border: `1px solid ${borderSubtle}`,
                backgroundColor: cardSurface,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontFamily: monoFont, fontSize: '10.5px', letterSpacing: '0.12em', color: textMuted }}>
                  {item.phase}
                </span>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 500, color: textMain }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.6, color: textMuted, fontWeight: 300 }}>
                  {item.desc}
                </p>
              </div>
              <div
                style={{
                  paddingTop: '12px',
                  borderTop: `1px solid ${borderSubtle}`,
                  fontFamily: monoFont,
                  fontSize: '11px',
                  color: textMain,
                }}
              >
                Deliverable: {item.deliverable}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 1.8 HUMAN-LED. AI-POWERED. ENGINEERING-CONTROLLED. */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '0 0 84px 0',
        }}
      >
        <div
          style={{
            padding: '40px 32px',
            borderRadius: '24px',
            border: `1px solid ${borderSubtle}`,
            backgroundColor: cardSurface,
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
          }}
        >
          <div style={{ maxWidth: '860px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
              OUR OPERATING MODEL
            </span>
            <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 42px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: 0, color: textMain }}>
              Human-Led. AI-Powered. Engineering-Controlled.
            </h2>
            <p style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.65, margin: 0, color: textMuted }}>
              GLYNNE applies a human-led engineering model in which specialized technical leadership defines architecture, requirements, and quality standards, while AI-powered systems accelerate research, development, testing, and execution. Every critical component is subject to engineering review, validation, and controlled deployment.
            </p>
          </div>

          <div className="meth-grid-3">
            {[
              {
                tag: '01 // DIRECTION',
                title: 'Human Engineering Direction',
                desc: 'Specialized technical leadership defines system architecture, business requirements, security boundaries, and acceptance criteria.',
              },
              {
                tag: '02 // ACCELERATION',
                title: 'AI-Assisted Development & Execution',
                desc: 'AI-powered workflows accelerate technical research, code synthesis, test generation, and structured operational tasks.',
              },
              {
                tag: '03 // GOVERNANCE',
                title: 'Validation, Oversight & Quality Assurance',
                desc: 'Every critical component undergoes deterministic validation, engineering review, and controlled production deployment.',
              },
            ].map((block) => (
              <div
                key={block.title}
                style={{
                  padding: '22px',
                  borderRadius: '16px',
                  border: `1px solid ${borderSubtle}`,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <span style={{ fontFamily: monoFont, fontSize: '10.5px', letterSpacing: '0.12em', color: textMuted }}>
                  {block.tag}
                </span>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 500, color: textMain }}>
                  {block.title}
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.55, color: textMuted, fontWeight: 300 }}>
                  {block.desc}
                </p>
              </div>
            ))}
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

      {/* 1.5 SIX-PHASE ENGINEERING METHODOLOGY + DELIVERABLES */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '0 0 84px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        <div style={{ maxWidth: '860px' }}>
          <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
            01.5 // STRUCTURED DELIVERY — SIX ENGINEERING PHASES
          </span>
          <h2 style={{ fontSize: 'clamp(26px, 3.6vw, 42px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: '10px 0 0 0', color: textMain }}>
            Six Phases from Operational Audit to Production Evolution
          </h2>
        </div>

        <div className="meth-grid-3">
          {[
            {
              phase: '01 // DISCOVERY & PROCESS AUDIT',
              title: 'Discovery & Process Audit',
              desc: 'Understand the company, operational processes, people, data sources, and bottlenecks before writing code.',
              deliverable: 'Process Assessment',
            },
            {
              phase: '02 // ARCHITECTURE & SYSTEM DESIGN',
              title: 'Architecture & System Design',
              desc: 'Design the software architecture, infrastructure, system integrations, databases, and permission boundaries.',
              deliverable: 'Technical Blueprint',
            },
            {
              phase: '03 // AI RESEARCH & INTEGRATION',
              title: 'AI Research & Integration',
              desc: 'Select appropriate models, design specialized agents, configure MCP tools, and evaluate domain adaptations.',
              deliverable: 'AI System Specification',
            },
            {
              phase: '04 // CONTROLLED ENGINEERING & VALIDATION',
              title: 'Controlled Engineering & Validation',
              desc: 'Build, test, validate, and govern every operation through deterministic rules and verification gates.',
              deliverable: 'Working Software · Test & Validation Report',
            },
            {
              phase: '05 // DEPLOYMENT & OPERATIONS',
              title: 'Deployment & Operations',
              desc: 'Deploy into production, configure monitoring and observability, and document operational workflows.',
              deliverable: 'Production Documentation',
            },
            {
              phase: '06 // OPTIMIZATION & EVOLUTION',
              title: 'Optimization & Evolution',
              desc: 'Measure operational results, resolve edge cases, and expand system capabilities as the business grows.',
              deliverable: 'Telemetry & Evolution Roadmap',
            },
          ].map((item) => (
            <div
              key={item.phase}
              style={{
                padding: '24px',
                borderRadius: '20px',
                border: `1px solid ${borderSubtle}`,
                backgroundColor: cardSurface,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontFamily: monoFont, fontSize: '10.5px', letterSpacing: '0.12em', color: textMuted }}>
                  {item.phase}
                </span>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 500, color: textMain }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.6, color: textMuted, fontWeight: 300 }}>
                  {item.desc}
                </p>
              </div>
              <div
                style={{
                  paddingTop: '12px',
                  borderTop: `1px solid ${borderSubtle}`,
                  fontFamily: monoFont,
                  fontSize: '11px',
                  color: textMain,
                }}
              >
                Deliverable: {item.deliverable}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 1.8 HUMAN-LED. AI-POWERED. ENGINEERING-CONTROLLED. */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '0 0 84px 0',
        }}
      >
        <div
          style={{
            padding: '40px 32px',
            borderRadius: '24px',
            border: `1px solid ${borderSubtle}`,
            backgroundColor: cardSurface,
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
          }}
        >
          <div style={{ maxWidth: '860px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
              OUR OPERATING MODEL
            </span>
            <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 42px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: 0, color: textMain }}>
              Human-Led. AI-Powered. Engineering-Controlled.
            </h2>
            <p style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.65, margin: 0, color: textMuted }}>
              GLYNNE applies a human-led engineering model in which specialized technical leadership defines architecture, requirements, and quality standards, while AI-powered systems accelerate research, development, testing, and execution. Every critical component is subject to engineering review, validation, and controlled deployment.
            </p>
          </div>

          <div className="meth-grid-3">
            {[
              {
                tag: '01 // DIRECTION',
                title: 'Human Engineering Direction',
                desc: 'Specialized technical leadership defines system architecture, business requirements, security boundaries, and acceptance criteria.',
              },
              {
                tag: '02 // ACCELERATION',
                title: 'AI-Assisted Development & Execution',
                desc: 'AI-powered workflows accelerate technical research, code synthesis, test generation, and structured operational tasks.',
              },
              {
                tag: '03 // GOVERNANCE',
                title: 'Validation, Oversight & Quality Assurance',
                desc: 'Every critical component undergoes deterministic validation, engineering review, and controlled production deployment.',
              },
            ].map((block) => (
              <div
                key={block.title}
                style={{
                  padding: '22px',
                  borderRadius: '16px',
                  border: `1px solid ${borderSubtle}`,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <span style={{ fontFamily: monoFont, fontSize: '10.5px', letterSpacing: '0.12em', color: textMuted }}>
                  {block.tag}
                </span>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 500, color: textMain }}>
                  {block.title}
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.55, color: textMuted, fontWeight: 300 }}>
                  {block.desc}
                </p>
              </div>
            ))}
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

      {/* 1.5 SIX-PHASE ENGINEERING METHODOLOGY + DELIVERABLES */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '0 0 84px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        <div style={{ maxWidth: '860px' }}>
          <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
            01.5 // STRUCTURED DELIVERY — SIX ENGINEERING PHASES
          </span>
          <h2 style={{ fontSize: 'clamp(26px, 3.6vw, 42px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: '10px 0 0 0', color: textMain }}>
            Six Phases from Operational Audit to Production Evolution
          </h2>
        </div>

        <div className="meth-grid-3">
          {[
            {
              phase: '01 // DISCOVERY & PROCESS AUDIT',
              title: 'Discovery & Process Audit',
              desc: 'Understand the company, operational processes, people, data sources, and bottlenecks before writing code.',
              deliverable: 'Process Assessment',
            },
            {
              phase: '02 // ARCHITECTURE & SYSTEM DESIGN',
              title: 'Architecture & System Design',
              desc: 'Design the software architecture, infrastructure, system integrations, databases, and permission boundaries.',
              deliverable: 'Technical Blueprint',
            },
            {
              phase: '03 // AI RESEARCH & INTEGRATION',
              title: 'AI Research & Integration',
              desc: 'Select appropriate models, design specialized agents, configure MCP tools, and evaluate domain adaptations.',
              deliverable: 'AI System Specification',
            },
            {
              phase: '04 // CONTROLLED ENGINEERING & VALIDATION',
              title: 'Controlled Engineering & Validation',
              desc: 'Build, test, validate, and govern every operation through deterministic rules and verification gates.',
              deliverable: 'Working Software · Test & Validation Report',
            },
            {
              phase: '05 // DEPLOYMENT & OPERATIONS',
              title: 'Deployment & Operations',
              desc: 'Deploy into production, configure monitoring and observability, and document operational workflows.',
              deliverable: 'Production Documentation',
            },
            {
              phase: '06 // OPTIMIZATION & EVOLUTION',
              title: 'Optimization & Evolution',
              desc: 'Measure operational results, resolve edge cases, and expand system capabilities as the business grows.',
              deliverable: 'Telemetry & Evolution Roadmap',
            },
          ].map((item) => (
            <div
              key={item.phase}
              style={{
                padding: '24px',
                borderRadius: '20px',
                border: `1px solid ${borderSubtle}`,
                backgroundColor: cardSurface,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontFamily: monoFont, fontSize: '10.5px', letterSpacing: '0.12em', color: textMuted }}>
                  {item.phase}
                </span>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 500, color: textMain }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.6, color: textMuted, fontWeight: 300 }}>
                  {item.desc}
                </p>
              </div>
              <div
                style={{
                  paddingTop: '12px',
                  borderTop: `1px solid ${borderSubtle}`,
                  fontFamily: monoFont,
                  fontSize: '11px',
                  color: textMain,
                }}
              >
                Deliverable: {item.deliverable}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 1.8 HUMAN-LED. AI-POWERED. ENGINEERING-CONTROLLED. */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '0 0 84px 0',
        }}
      >
        <div
          style={{
            padding: '40px 32px',
            borderRadius: '24px',
            border: `1px solid ${borderSubtle}`,
            backgroundColor: cardSurface,
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
          }}
        >
          <div style={{ maxWidth: '860px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
              OUR OPERATING MODEL
            </span>
            <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 42px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: 0, color: textMain }}>
              Human-Led. AI-Powered. Engineering-Controlled.
            </h2>
            <p style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.65, margin: 0, color: textMuted }}>
              GLYNNE applies a human-led engineering model in which specialized technical leadership defines architecture, requirements, and quality standards, while AI-powered systems accelerate research, development, testing, and execution. Every critical component is subject to engineering review, validation, and controlled deployment.
            </p>
          </div>

          <div className="meth-grid-3">
            {[
              {
                tag: '01 // DIRECTION',
                title: 'Human Engineering Direction',
                desc: 'Specialized technical leadership defines system architecture, business requirements, security boundaries, and acceptance criteria.',
              },
              {
                tag: '02 // ACCELERATION',
                title: 'AI-Assisted Development & Execution',
                desc: 'AI-powered workflows accelerate technical research, code synthesis, test generation, and structured operational tasks.',
              },
              {
                tag: '03 // GOVERNANCE',
                title: 'Validation, Oversight & Quality Assurance',
                desc: 'Every critical component undergoes deterministic validation, engineering review, and controlled production deployment.',
              },
            ].map((block) => (
              <div
                key={block.title}
                style={{
                  padding: '22px',
                  borderRadius: '16px',
                  border: `1px solid ${borderSubtle}`,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <span style={{ fontFamily: monoFont, fontSize: '10.5px', letterSpacing: '0.12em', color: textMuted }}>
                  {block.tag}
                </span>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 500, color: textMain }}>
                  {block.title}
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.55, color: textMuted, fontWeight: 300 }}>
                  {block.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6.5 TECHNICAL DOMAINS — INFRASTRUCTURE, PROCESSES, RULES & OPERATIONS */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '88px 0 0 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        <div style={{ maxWidth: '860px' }}>
          <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
            06.5 // TECHNICAL ARCHITECTURE PILLARS
          </span>
          <h2 style={{ fontSize: 'clamp(26px, 3.6vw, 42px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: '10px 0 0 0', color: textMain }}>
            How Each Technical Layer Works for Your Business
          </h2>
        </div>

        <div className="meth-grid-2-equal">
          {[
            {
              domain: '01 // INFRASTRUCTURE',
              what: 'Designs private cloud, bare-metal GPU, or on-premise execution environments tailored to your security and latency needs.',
              why: 'To maintain enterprise data governance, predictable performance, and reduced vendor dependency.',
              tech: 'NVIDIA H100 SXM5, vLLM, TensorRT-LLM, Ollama, GGUF / Safetensors, Row-Level Security.',
              receives: 'Dedicated, documented deployment architecture owned and controlled by your organization.',
            },
            {
              domain: '02 // PROCESSES',
              what: 'Audits manual workflows, legacy databases, and file pipelines before designing automated orchestration.',
              why: 'Automating a broken or undocumented process creates technical debt instead of operational value.',
              tech: 'Process Assessment mapping, vectorized in-memory matrices, state-machine workflows.',
              receives: 'A clear Process Assessment and streamlined end-to-end automated pipeline.',
            },
            {
              domain: '03 // RULES & VALIDATION',
              what: 'Encodes business constraints, pricing formulas, and schema checks into deterministic software tools.',
              why: 'Ensures rule-based accuracy and reduced operational uncertainty rather than relying on raw LLM guesses.',
              tech: 'Model Context Protocol (MCP) tool harnesses, XML/JSON schema validators, pre-audit diff checks.',
              receives: 'Validated outputs, structured change logs, and human-in-the-loop approval checkpoints.',
            },
            {
              domain: '04 // OPERATIONS & EVOLUTION',
              what: 'Deploys monitoring, telemetry, and structured documentation so teams can operate and evolve the system.',
              why: 'Enterprise systems must remain observable, auditable, and adaptable as business rules change.',
              tech: 'Audit logs, executive PDF/CSV reporting, modular QLoRA fine-tuning pipelines.',
              receives: 'Production Documentation, operational telemetry, and a continuous improvement roadmap.',
            },
          ].map((pillar) => (
            <div
              key={pillar.domain}
              style={{
                padding: '28px',
                borderRadius: '20px',
                border: `1px solid ${borderSubtle}`,
                backgroundColor: cardSurface,
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              <div style={{ fontFamily: monoFont, fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', color: textMain }}>
                {pillar.domain}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px', lineHeight: 1.55 }}>
                <div>
                  <strong style={{ color: textMain, fontWeight: 500 }}>What GLYNNE does: </strong>
                  <span style={{ color: textMuted, fontWeight: 300 }}>{pillar.what}</span>
                </div>
                <div>
                  <strong style={{ color: textMain, fontWeight: 500 }}>Why it does it: </strong>
                  <span style={{ color: textMuted, fontWeight: 300 }}>{pillar.why}</span>
                </div>
                <div>
                  <strong style={{ color: textMain, fontWeight: 500 }}>Technology used: </strong>
                  <span style={{ color: textMuted, fontWeight: 300 }}>{pillar.tech}</span>
                </div>
                <div>
                  <strong style={{ color: textMain, fontWeight: 500 }}>What the client receives: </strong>
                  <span style={{ color: textMuted, fontWeight: 300 }}>{pillar.receives}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6.8 METHODOLOGY IN PRACTICE: SERVEX US */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '64px 0 0 0',
        }}
      >
        <div
          style={{
            padding: '40px 32px',
            borderRadius: '24px',
            border: `1px solid ${borderSubtle}`,
            backgroundColor: cardSurface,
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px' }}>
            <div style={{ maxWidth: '720px' }}>
              <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
                07 // METHODOLOGY IN PRACTICE
              </span>
              <h2 style={{ fontSize: 'clamp(24px, 3.2vw, 38px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: '8px 0 0 0', color: textMain }}>
                Methodology in Practice: SERVEX US
              </h2>
            </div>
            <Link
              href="/case-studies/servex"
              style={{
                padding: '12px 24px',
                borderRadius: '999px',
                backgroundColor: textMain,
                color: isDark ? '#111111' : '#ffffff',
                fontSize: '13.5px',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Explore the Full SERVEX Case Study →
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
              gap: '12px',
            }}
          >
            {[
              { k: 'Problem', v: 'Manual catalog processing across complex product lines' },
              { k: 'Diagnosis', v: 'DB3 databases, OFDA XML trees, and repetitive operations' },
              { k: 'Architecture', v: 'ALYSA AI agent and deterministic MCP Tool Harness' },
              { k: 'Validation', v: 'Business rules, pre-audit diffs, and structural checks' },
              { k: 'Result', v: 'Automated task execution and 4 structured deliverables' },
            ].map((item) => (
              <div
                key={item.k}
                style={{
                  padding: '16px',
                  borderRadius: '14px',
                  border: `1px solid ${borderSubtle}`,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <span style={{ fontFamily: monoFont, fontSize: '10.5px', letterSpacing: '0.12em', textTransform: 'uppercase', color: textMuted }}>
                  {item.k}
                </span>
                <span style={{ fontSize: '13.5px', lineHeight: 1.5, color: textMain, fontWeight: 400 }}>
                  {item.v}
                </span>
              </div>
            ))}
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
              href="/case-studies/servex"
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

      {/* 1.5 SIX-PHASE ENGINEERING METHODOLOGY + DELIVERABLES */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '0 0 84px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        <div style={{ maxWidth: '860px' }}>
          <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
            01.5 // STRUCTURED DELIVERY — SIX ENGINEERING PHASES
          </span>
          <h2 style={{ fontSize: 'clamp(26px, 3.6vw, 42px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: '10px 0 0 0', color: textMain }}>
            Six Phases from Operational Audit to Production Evolution
          </h2>
        </div>

        <div className="meth-grid-3">
          {[
            {
              phase: '01 // DISCOVERY & PROCESS AUDIT',
              title: 'Discovery & Process Audit',
              desc: 'Understand the company, operational processes, people, data sources, and bottlenecks before writing code.',
              deliverable: 'Process Assessment',
            },
            {
              phase: '02 // ARCHITECTURE & SYSTEM DESIGN',
              title: 'Architecture & System Design',
              desc: 'Design the software architecture, infrastructure, system integrations, databases, and permission boundaries.',
              deliverable: 'Technical Blueprint',
            },
            {
              phase: '03 // AI RESEARCH & INTEGRATION',
              title: 'AI Research & Integration',
              desc: 'Select appropriate models, design specialized agents, configure MCP tools, and evaluate domain adaptations.',
              deliverable: 'AI System Specification',
            },
            {
              phase: '04 // CONTROLLED ENGINEERING & VALIDATION',
              title: 'Controlled Engineering & Validation',
              desc: 'Build, test, validate, and govern every operation through deterministic rules and verification gates.',
              deliverable: 'Working Software · Test & Validation Report',
            },
            {
              phase: '05 // DEPLOYMENT & OPERATIONS',
              title: 'Deployment & Operations',
              desc: 'Deploy into production, configure monitoring and observability, and document operational workflows.',
              deliverable: 'Production Documentation',
            },
            {
              phase: '06 // OPTIMIZATION & EVOLUTION',
              title: 'Optimization & Evolution',
              desc: 'Measure operational results, resolve edge cases, and expand system capabilities as the business grows.',
              deliverable: 'Telemetry & Evolution Roadmap',
            },
          ].map((item) => (
            <div
              key={item.phase}
              style={{
                padding: '24px',
                borderRadius: '20px',
                border: `1px solid ${borderSubtle}`,
                backgroundColor: cardSurface,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontFamily: monoFont, fontSize: '10.5px', letterSpacing: '0.12em', color: textMuted }}>
                  {item.phase}
                </span>
                <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 500, color: textMain }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.6, color: textMuted, fontWeight: 300 }}>
                  {item.desc}
                </p>
              </div>
              <div
                style={{
                  paddingTop: '12px',
                  borderTop: `1px solid ${borderSubtle}`,
                  fontFamily: monoFont,
                  fontSize: '11px',
                  color: textMain,
                }}
              >
                Deliverable: {item.deliverable}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 1.8 HUMAN-LED. AI-POWERED. ENGINEERING-CONTROLLED. */}
      <section
        className="meth-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '0 0 84px 0',
        }}
      >
        <div
          style={{
            padding: '40px 32px',
            borderRadius: '24px',
            border: `1px solid ${borderSubtle}`,
            backgroundColor: cardSurface,
            display: 'flex',
            flexDirection: 'column',
            gap: '28px',
          }}
        >
          <div style={{ maxWidth: '860px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
              OUR OPERATING MODEL
            </span>
            <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 42px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: 0, color: textMain }}>
              Human-Led. AI-Powered. Engineering-Controlled.
            </h2>
            <p style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.65, margin: 0, color: textMuted }}>
              GLYNNE applies a human-led engineering model in which specialized technical leadership defines architecture, requirements, and quality standards, while AI-powered systems accelerate research, development, testing, and execution. Every critical component is subject to engineering review, validation, and controlled deployment.
            </p>
          </div>

          <div className="meth-grid-3">
            {[
              {
                tag: '01 // DIRECTION',
                title: 'Human Engineering Direction',
                desc: 'Specialized technical leadership defines system architecture, business requirements, security boundaries, and acceptance criteria.',
              },
              {
                tag: '02 // ACCELERATION',
                title: 'AI-Assisted Development & Execution',
                desc: 'AI-powered workflows accelerate technical research, code synthesis, test generation, and structured operational tasks.',
              },
              {
                tag: '03 // GOVERNANCE',
                title: 'Validation, Oversight & Quality Assurance',
                desc: 'Every critical component undergoes deterministic validation, engineering review, and controlled production deployment.',
              },
            ].map((block) => (
              <div
                key={block.title}
                style={{
                  padding: '22px',
                  borderRadius: '16px',
                  border: `1px solid ${borderSubtle}`,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                <span style={{ fontFamily: monoFont, fontSize: '10.5px', letterSpacing: '0.12em', color: textMuted }}>
                  {block.tag}
                </span>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 500, color: textMain }}>
                  {block.title}
                </h3>
                <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.55, color: textMuted, fontWeight: 300 }}>
                  {block.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
