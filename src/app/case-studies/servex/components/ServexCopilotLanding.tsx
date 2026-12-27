'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AbsoluteFill } from 'remotion';
import { Player, Thumbnail } from '@remotion/player';
import { useTheme } from '@/lib/ThemeContext';

import { AlysaRevealScene } from './servex_alysa_video/compositions/elevenlabs/AlysaRevealScene';
import { AlysaArchitectureScene } from './servex_alysa_video/compositions/elevenlabs/AlysaArchitectureScene';
import { AlysaWorkflowWheelScene } from './servex_alysa_video/compositions/elevenlabs/AlysaWorkflowWheelScene';
import { ServexCopilotHeroScene } from './servex_alysa_video/compositions/elevenlabs/ServexCopilotHeroScene';
import { ServexLoginScene } from './servex_alysa_video/compositions/elevenlabs/ServexLoginScene';
import { AlysaXmlIngestionScene } from './servex_alysa_video/compositions/elevenlabs/AlysaXmlIngestionScene';
import { AlysaMatrixTableScene } from './servex_alysa_video/compositions/elevenlabs/AlysaMatrixPreviewScene';
import { AlysaExcelOrChatScene } from './servex_alysa_video/compositions/elevenlabs/AlysaExcelOrChatScene';
import { AlysaLiveEditFlowScene } from './servex_alysa_video/compositions/elevenlabs/AlysaLiveEditFlowScene';
import { AlysaPreAuditScene } from './servex_alysa_video/compositions/elevenlabs/AlysaPreAuditScene';
import { AlysaXmlInjectionFinalScene } from './servex_alysa_video/compositions/elevenlabs/AlysaXmlInjectionFinalScene';
import { AlysaDeliverablesScene } from './servex_alysa_video/compositions/elevenlabs/AlysaDeliverablesScene';
import { AlysaMacPdfReviewScene } from './servex_alysa_video/compositions/elevenlabs/AlysaMacPdfReviewScene';
import { AlysaProcessLibraryScene } from './servex_alysa_video/compositions/elevenlabs/AlysaProcessLibraryScene';
import { CetXmlInjectedDarkScene } from './servex_alysa_video/compositions/elevenlabs/CetXmlInjectedDarkScene';
import { CopilotPhilosophyScene } from './servex_alysa_video/compositions/elevenlabs/CopilotPhilosophyScene';

const SceneFrame: React.FC<{
  SceneComponent: React.FC;
  bg: string;
}> = ({ SceneComponent, bg }) => (
  <AbsoluteFill
    style={{
      backgroundColor: bg,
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
  bg,
  durationInFrames,
  frameToDisplay,
  borderRadius = '16px',
}: {
  SceneComponent: React.FC;
  bg: string;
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
        backgroundColor: bg,
        position: 'relative',
      }}
    >
      {mounted ? (
        <Thumbnail
          component={SceneFrame}
          inputProps={{ SceneComponent, bg }}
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
        <div style={{ width: '100%', height: '100%', backgroundColor: bg }} />
      )}
    </div>
  );
}

function CrucialLiveProcess({
  SceneComponent,
  bg,
  durationInFrames,
  badge,
}: {
  SceneComponent: React.FC;
  bg: string;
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
        backgroundColor: bg,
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
          component={SceneFrame}
          inputProps={{ SceneComponent, bg }}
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
        <div style={{ width: '100%', height: '100%', backgroundColor: bg }} />
      )}
    </div>
  );
}

export default function ServexCopilotLanding() {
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
        .glynne-grid-2 {
          display: grid;
          grid-template-columns: 1fr 1.25fr;
          gap: 48px;
          align-items: center;
        }
        .glynne-grid-2-equal {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 28px;
        }
        .glynne-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .glynne-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .glynne-grid-2 > *,
        .glynne-grid-2-equal > *,
        .glynne-grid-3 > *,
        .glynne-grid-4 > * {
          min-width: 0;
        }
        @media (max-width: 1024px) {
          .glynne-grid-3,
          .glynne-grid-4 {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 860px) {
          .glynne-grid-2,
          .glynne-grid-2-equal,
          .glynne-grid-3,
          .glynne-grid-4 {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          .glynne-w90 {
            width: 94vw !important;
            padding-top: 48px !important;
            padding-bottom: 48px !important;
          }
          .glynne-full-banner {
            padding: 56px 3vw !important;
          }
          .glynne-cta-row {
            width: 100%;
            flex-direction: column !important;
          }
          .glynne-cta-btn {
            width: 100% !important;
            text-align: center !important;
            box-sizing: border-box !important;
          }
        }
      `}</style>

      {/* 1. COMMERCIAL FLAGSHIP STATEMENT — REWRITING INDUSTRY RULES */}
      <section
        className="glynne-w90"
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
          01 // GLYNNE × SERVEX US — INDUSTRY DISRUPTION CASE STUDY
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
          Engineering Intelligent Automation for Complex Enterprise Catalog Operations.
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
          GLYNNE designed and developed a specialized AI-powered engineering system for <strong style={{ color: textMain, fontWeight: 500 }}>SERVEX US</strong>, transforming complex catalog workflows involving CET, DB3 databases, and OFDA XML structures into controlled, automated operations.
        </p>

        {/* Project Identification Bar */}
        <div
          style={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: '12px',
            marginTop: '8px',
            padding: '18px 22px',
            borderRadius: '18px',
            border: `1px solid ${borderSubtle}`,
            backgroundColor: cardSurface,
            textAlign: 'left',
          }}
        >
          {[
            { k: 'Client', v: 'SERVEX US' },
            { k: 'Industry', v: 'Contract Furniture & Catalog Management' },
            { k: 'Solution', v: 'SERVEXCOPILOT × ALYSA' },
            { k: 'Engineering Partner', v: 'GLYNNE S.A.S.' },
            { k: 'Scope', v: 'Custom AI Automation & Enterprise Software' },
          ].map((meta) => (
            <div key={meta.k} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <span style={{ fontFamily: monoFont, fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: textMuted }}>
                {meta.k}
              </span>
              <span style={{ fontSize: '13.5px', fontWeight: 500, color: textMain }}>
                {meta.v}
              </span>
            </div>
          ))}
        </div>

        <div
          className="glynne-cta-row"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '14px',
            marginTop: '6px',
          }}
        >
          <a
            className="glynne-cta-btn"
            href="https://servexcopilot.com"
            target="_blank"
            rel="noopener noreferrer"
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
            Experience servexcopilot.com →
          </a>
          <a
            className="glynne-cta-btn"
            href="https://servex-us.com"
            target="_blank"
            rel="noopener noreferrer"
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
            About SERVEX US (servex-us.com)
          </a>
        </div>

        {/* Executive KPI & Bottleneck Disruption Strip */}
        <div
          className="glynne-grid-4"
          style={{
            width: '100%',
            marginTop: '36px',
            textAlign: 'left',
          }}
        >
          {[
            {
              metric: '>90%',
              label: 'Automation Coverage',
              detail: 'Eliminates repetitive row-by-row .db3 editing and manual XML tag validation across the defined workflow scope.',
            },
            {
              metric: 'Schema-Checked',
              label: 'Structural Validation',
              detail: 'Deterministic MCP parsers verify cross-references and integrity rules before XML injection.',
            },
            {
              metric: 'Hours → Min',
              label: 'Processing Time',
              detail: 'Massive price, suffix, and option updates executed across catalog hierarchies in minutes.',
            },
            {
              metric: '4 Artifacts',
              label: 'Generated Deliverables',
              detail: 'Production .XML, working .XLSX, client .CSV changelog, and 8-page executive .PDF.',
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
                  fontSize: 'clamp(28px, 3vw, 38px)',
                  fontWeight: 500,
                  letterSpacing: '-0.03em',
                  color: textMain,
                }}
              >
                {kpi.metric}
              </div>
              <div
                style={{
                  fontSize: '13px',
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

        <p
          style={{
            margin: '-8px 0 0 0',
            fontSize: '12px',
            fontWeight: 300,
            color: textMuted,
            maxWidth: '820px',
            textAlign: 'center',
            lineHeight: 1.5,
          }}
        >
          Note: Automation coverage measured across the defined workflow scope. Actual results depend on catalog structure, operation type, and validation requirements.
        </p>
      </section>

      {/* 2. FULL-BLEED 100VW DARK BRANDING BANNER — THE HARNESS ARCHITECTURE */}
      <section
        className="glynne-full-banner"
        style={{
          width: '100vw',
          marginLeft: 'calc(50% - 50vw)',
          marginRight: 'calc(50% - 50vw)',
          backgroundColor: '#070709',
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
                02 // SYSTEMS BUILT FOR AI TO OPERATE
              </span>
              <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 48px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.1, margin: '12px 0 0 0', color: '#ffffff' }}>
                How GLYNNE Turns Obsolescence into Autonomous Scale
              </h2>
            </div>
            <p style={{ maxWidth: '480px', fontSize: '15px', fontWeight: 300, lineHeight: 1.6, margin: 0, color: '#a1a1aa' }}>
              Generic AI fails in enterprise engineering because it guesses. GLYNNE builds the custom tool harness around the model—giving ALYSA deterministic control over SERVEX&apos;s hardest operational bottleneck.
            </p>
          </div>

          <div className="glynne-grid-3">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)' }}>
                <SceneSnapshot
                  SceneComponent={AlysaRevealScene}
                  bg="#070709"
                  durationInFrames={508}
                  frameToDisplay={270}
                />
              </div>
              <div style={{ padding: '0 4px' }}>
                <div style={{ fontFamily: monoFont, fontSize: '11px', color: '#71717a', marginBottom: '4px' }}>01 / SPECIALIZED AI AGENT</div>
                <div style={{ fontSize: '17px', fontWeight: 500, color: '#ffffff' }}>Meet ALYSA — Built for SERVEX</div>
                <p style={{ fontSize: '13.5px', color: '#a1a1aa', margin: '6px 0 0 0', lineHeight: 1.55 }}>
                  ALYSA is a specialized AI agent developed for SERVEX&apos;s catalog engineering workflows. It interprets operational instructions and coordinates controlled tools to analyze, transform, and validate catalog data under predefined business rules.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)' }}>
                <SceneSnapshot
                  SceneComponent={AlysaArchitectureScene}
                  bg="#070709"
                  durationInFrames={672}
                  frameToDisplay={420}
                />
              </div>
              <div style={{ padding: '0 4px' }}>
                <div style={{ fontFamily: monoFont, fontSize: '11px', color: '#71717a', marginBottom: '4px' }}>02 / PROPRIETARY MCP HARNESS</div>
                <div style={{ fontSize: '17px', fontWeight: 500, color: '#ffffff' }}>Controlled Tool Execution &amp; Deterministic Validation</div>
                <p style={{ fontSize: '13.5px', color: '#a1a1aa', margin: '6px 0 0 0', lineHeight: 1.55 }}>
                  AI-generated instructions are translated into structured tool operations. Critical transformations are executed through predefined rules, validated inputs, schema checks, and controlled software functions. AI interprets instructions and proposes actions; the software tool harness executes authorized operations.
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)' }}>
                <SceneSnapshot
                  SceneComponent={AlysaWorkflowWheelScene}
                  bg="#070709"
                  durationInFrames={485}
                  frameToDisplay={320}
                />
              </div>
              <div style={{ padding: '0 4px' }}>
                <div style={{ fontFamily: monoFont, fontSize: '11px', color: '#71717a', marginBottom: '4px' }}>03 / CLOSED-LOOP PIPELINE</div>
                <div style={{ fontSize: '17px', fontWeight: 500, color: '#ffffff' }}>Unpack. Audit. Mutate. Compile.</div>
                <p style={{ fontSize: '13.5px', color: '#a1a1aa', margin: '6px 0 0 0', lineHeight: 1.55 }}>
                  From raw OFDA XML upload to validated deliverables—without opening a single legacy desktop interface.
                </p>
              </div>
            </div>
          </div>

          {/* ALYSA Operational Workflow (6 Steps) */}
          <div
            style={{
              padding: '24px',
              borderRadius: '16px',
              border: '1px solid rgba(255,255,255,0.1)',
              backgroundColor: 'rgba(255,255,255,0.02)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.14em', color: '#a1a1aa', textTransform: 'uppercase' }}>
              ALYSA — OPERATIONAL WORKFLOW
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '12px',
              }}
            >
              {[
                '01. Understand operational instructions',
                '02. Analyze catalog structures and data',
                '03. Execute authorized MCP tools',
                '04. Apply business rules and calculations',
                '05. Validate generated structures',
                '06. Prepare reports and deliverables',
              ].map((step) => (
                <div
                  key={step}
                  style={{
                    padding: '12px 14px',
                    borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.09)',
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    fontFamily: monoFont,
                    fontSize: '12px',
                    color: '#e4e4e7',
                    lineHeight: 1.45,
                  }}
                >
                  {step}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. WORKSPACE & ENTERPRISE SSO (90VW BENTO WITH STATIC SNAPSHOTS) */}
      <section
        className="glynne-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '88px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '36px',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px' }}>
          <div style={{ maxWidth: '760px' }}>
            <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
              03 // ENTERPRISE COMMAND ENGINE — SERVEXCOPILOT.COM
            </span>
            <h2 style={{ fontSize: 'clamp(26px, 3.6vw, 44px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: '10px 0 0 0', color: textMain }}>
              A sovereign AI operating system built exclusively for @servex-us.com.
            </h2>
          </div>
          <a
            href="https://servexcopilot.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '12px 24px',
              borderRadius: '999px',
              backgroundColor: textMain,
              color: isDark ? '#111111' : '#ffffff',
              fontSize: '13px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Open servexcopilot.com →
          </a>
        </div>

        <div className="glynne-grid-2-equal">
          <div
            style={{
              padding: '24px',
              borderRadius: '24px',
              border: `1px solid ${borderSubtle}`,
              backgroundColor: cardSurface,
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div style={{ borderRadius: '14px', overflow: 'hidden', border: `1px solid ${borderSubtle}` }}>
              <SceneSnapshot
                SceneComponent={ServexCopilotHeroScene}
                bg="#FFFFFF"
                durationInFrames={474}
                frameToDisplay={240}
                borderRadius="14px"
              />
            </div>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: 500, margin: '0 0 6px 0', color: textMain }}>
                Full Process Lifecycle Management
              </h3>
              <p style={{ fontSize: '14px', fontWeight: 300, lineHeight: 1.6, margin: 0, color: textMuted }}>
                GLYNNE replaced fragmented desktop scripts and manual spreadsheets with a unified cloud command center—built to scale SERVEX&apos;s catalog capacity without expanding manual headcount.
              </p>
            </div>
          </div>

          <div
            style={{
              padding: '24px',
              borderRadius: '24px',
              border: `1px solid ${borderSubtle}`,
              backgroundColor: cardSurface,
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div style={{ borderRadius: '14px', overflow: 'hidden', border: `1px solid ${borderSubtle}` }}>
              <SceneSnapshot
                SceneComponent={ServexLoginScene}
                bg="#E5E7EA"
                durationInFrames={453}
                frameToDisplay={260}
                borderRadius="14px"
              />
            </div>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: 500, margin: '0 0 6px 0', color: textMain }}>
                Enterprise-Grade Microsoft SSO &amp; RLS
              </h3>
              <p style={{ fontSize: '14px', fontWeight: 300, lineHeight: 1.6, margin: 0, color: textMuted }}>
                Locked to @servex-us.com corporate identities with Row-Level Security (RLS), protecting proprietary manufacturer pricing, finishes, and catalog IP at every step.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CRUCIAL LIVE PROCESS #1 — 7-STEP MCP INGESTION */}
      <section
        className="glynne-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '32px 0 88px 0',
        }}
      >
        <div
          className="glynne-grid-2"
          style={{
            padding: '36px',
            borderRadius: '28px',
            border: `1px solid ${borderSubtle}`,
            backgroundColor: cardSurface,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.14em', color: textMuted, textTransform: 'uppercase' }}>
              04 // LIVE PROCESS — AUTONOMOUS XML DIAGNOSTIC
            </span>
            <h2 style={{ fontSize: 'clamp(24px, 2.8vw, 36px)', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.15, margin: 0, color: textMain }}>
              What used to take hours of manual inspection now resolves in seconds.
            </h2>
            <p style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.65, margin: 0, color: textMuted }}>
              Drop any OFDA XML file into chat. ALYSA triggers a 7-step MCP pipeline that maps every node, validates pricing structures, and delivers a 5-section diagnostic before a single line is altered.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '6px' }}>
              {['7-Step MCP Pipeline', '5-Section Diagnostic', 'Zero Blind Edits'].map((chip) => (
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
            SceneComponent={AlysaXmlIngestionScene}
            bg="#060608"
            durationInFrames={840}
            badge="Live Process · 7-Step Audit"
          />
        </div>
      </section>

      {/* 5. IN-MEMORY MATRIX & DUAL-MODE CONTROL (STATIC SNAPSHOTS) */}
      <section
        className="glynne-w90"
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
            05 // REPLACING LEGACY .DB3 INTERFACES
          </span>
          <h2 style={{ fontSize: 'clamp(26px, 3.6vw, 44px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.12, margin: '10px 0 0 0', color: textMain }}>
            Obsolete CET tables replaced by an in-memory AI Vector Matrix.
          </h2>
        </div>

        <div className="glynne-grid-2-equal">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ borderRadius: '18px', overflow: 'hidden', border: `1px solid ${borderSubtle}` }}>
              <SceneSnapshot
                SceneComponent={AlysaMatrixTableScene}
                bg="#060608"
                durationInFrames={465}
                frameToDisplay={300}
                borderRadius="18px"
              />
            </div>
            <p style={{ fontSize: '14px', color: textMuted, margin: 0, lineHeight: 1.55 }}>
              <strong style={{ color: textMain, fontWeight: 500 }}>Instant In-Memory Vectorization:</strong> <code style={{ fontFamily: monoFont }}>/exportCETcsv</code> turns massive XML hierarchies into an instant editable matrix—eliminating manual .db3 row-by-row clicking forever.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ borderRadius: '18px', overflow: 'hidden', border: `1px solid ${borderSubtle}` }}>
              <SceneSnapshot
                SceneComponent={AlysaExcelOrChatScene}
                bg="#070709"
                durationInFrames={398}
                frameToDisplay={230}
                borderRadius="18px"
              />
            </div>
            <p style={{ fontSize: '14px', color: textMuted, margin: 0, lineHeight: 1.55 }}>
              <strong style={{ color: textMain, fontWeight: 500 }}>Human Precision + AI Scale:</strong> Engineers can edit cells like Excel or instruct ALYSA in plain English to execute complex cross-catalog updates.
            </p>
          </div>
        </div>

        {/* Before GLYNNE vs With GLYNNE (DB3 & OFDA XML Diagram) */}
        <div
          className="glynne-grid-2-equal"
          style={{
            marginTop: '8px',
          }}
        >
          <div
            style={{
              padding: '24px',
              borderRadius: '20px',
              border: `1px solid ${borderSubtle}`,
              backgroundColor: cardSurface,
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.14em', color: textMuted, textTransform: 'uppercase' }}>
              BEFORE GLYNNE
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                'Manual DB3 editing',
                'Manual XML modifications',
                'Repetitive validation',
              ].map((step, i) => (
                <div
                  key={step}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: `1px solid ${borderSubtle}`,
                    fontFamily: monoFont,
                    fontSize: '12.5px',
                    color: textMuted,
                  }}
                >
                  0{i + 1}. {step}
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              padding: '24px',
              borderRadius: '20px',
              border: `1px solid ${borderSubtle}`,
              backgroundColor: cardSurface,
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.14em', color: textMain, textTransform: 'uppercase', fontWeight: 600 }}>
              WITH GLYNNE
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                'Catalog ingestion',
                'AI-assisted data transformation',
                'Rule-based validation',
                'Reviewed deliverables',
              ].map((step, i) => (
                <div
                  key={step}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '8px',
                    border: `1px solid ${borderSubtle}`,
                    fontFamily: monoFont,
                    fontSize: '12.5px',
                    color: textMain,
                  }}
                >
                  0{i + 1}. {step}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CRUCIAL LIVE PROCESS #2 & #3 — MASS EDITS & CERTIFIED INJECTION */}
      <section
        className="glynne-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '0 0 88px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '40px',
        }}
      >
        <div
          className="glynne-grid-2"
          style={{
            padding: '36px',
            borderRadius: '28px',
            border: `1px solid ${borderSubtle}`,
            backgroundColor: cardSurface,
          }}
        >
          <CrucialLiveProcess
            SceneComponent={AlysaLiveEditFlowScene}
            bg="#060608"
            durationInFrames={1020}
            badge="Live Process · MCP Bulk Edit"
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.14em', color: textMuted, textTransform: 'uppercase' }}>
              06 // LIVE PROCESS — DETERMINISTIC BULK EXECUTION
            </span>
            <h2 style={{ fontSize: 'clamp(24px, 2.8vw, 36px)', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.15, margin: 0, color: textMain }}>
              44+ SKUs repriced across complex filters in seconds.
            </h2>
            <p style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.65, margin: 0, color: textMuted }}>
              ALYSA chains MCP filters (-FG suffix → +8%, &gt;$600 threshold → +$3 USD) directly over the live catalog matrix—maintaining exact math, full change logging, and clear visibility on every modified List Price and Option Price.
            </p>

            {/* 44+ SKU Rule Breakdown */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '8px',
                marginTop: '4px',
              }}
            >
              {[
                { label: 'Suffix filter', op: 'Select SKUs ending in -FG (44+ SKUs affected)' },
                { label: 'Percentage adjustment', op: 'Increase base & option price by +8%' },
                { label: 'Price threshold', op: 'Apply additional +$3 adjustment over $600' },
                { label: 'Validation & Log', op: 'Compare initial vs. final values + audit log' },
              ].map((row) => (
                <div
                  key={row.label}
                  style={{
                    padding: '10px 12px',
                    borderRadius: '10px',
                    border: `1px solid ${borderSubtle}`,
                    backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
                  }}
                >
                  <div style={{ fontFamily: monoFont, fontSize: '10.5px', color: textMain, fontWeight: 600, textTransform: 'uppercase' }}>
                    {row.label}
                  </div>
                  <div style={{ fontSize: '12px', color: textMuted, marginTop: '3px', lineHeight: 1.4 }}>
                    {row.op}
                  </div>
                </div>
              ))}
            </div>
            <p style={{ margin: 0, fontSize: '11.5px', color: textMuted, fontStyle: 'italic' }}>
              Demonstration of a specific business rule configuration for this workflow—not a universal rule across all catalogs.
            </p>
          </div>
        </div>

        <div
          className="glynne-grid-2"
          style={{
            padding: '36px',
            borderRadius: '28px',
            border: `1px solid ${borderSubtle}`,
            backgroundColor: cardSurface,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.14em', color: textMuted, textTransform: 'uppercase' }}>
              07 // LIVE PROCESS — XML STRUCTURAL VALIDATION
            </span>
            <h2 style={{ fontSize: 'clamp(24px, 2.8vw, 36px)', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.15, margin: 0, color: textMain }}>
              XML Structural Validation &amp; Pre-Compilation Checks
            </h2>
            <p style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.65, margin: 0, color: textMuted }}>
              Generated XML files undergo structural validation, cross-reference checks, and predefined integrity rules before delivery via <code style={{ fontFamily: monoFont }}>/executeProcess</code> and Pre-Audit diff review. Final compatibility should be confirmed in the target CET environment.
            </p>
            <div style={{ borderRadius: '14px', overflow: 'hidden', border: `1px solid ${borderSubtle}`, marginTop: '6px' }}>
              <SceneSnapshot
                SceneComponent={AlysaPreAuditScene}
                bg="#060608"
                durationInFrames={481}
                frameToDisplay={320}
                borderRadius="14px"
              />
            </div>
          </div>

          <CrucialLiveProcess
            SceneComponent={AlysaXmlInjectionFinalScene}
            bg="#060608"
            durationInFrames={690}
            badge="Live Process · Certified Injection"
          />
        </div>
      </section>

      {/* 7. FULL-BLEED 100VW DARK DELIVERABLES & GOVERNANCE BANNER */}
      <section
        className="glynne-full-banner"
        style={{
          width: '100vw',
          marginLeft: 'calc(50% - 50vw)',
          marginRight: 'calc(50% - 50vw)',
          backgroundColor: '#060608',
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
              08 // PRODUCTION OUTPUT &amp; ENTERPRISE GOVERNANCE
            </span>
            <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 48px)', fontWeight: 400, letterSpacing: '-0.025em', lineHeight: 1.1, margin: '12px 0 0 0', color: '#ffffff' }}>
              Client-ready deliverables generated automatically.
            </h2>
          </div>

          <div className="glynne-grid-3">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)' }}>
                <SceneSnapshot
                  SceneComponent={AlysaDeliverablesScene}
                  bg="#060608"
                  durationInFrames={600}
                  frameToDisplay={380}
                />
              </div>
              <div style={{ fontSize: '16px', fontWeight: 500 }}>4 Certified Formats (.XML · .XLSX · .CSV · .PDF)</div>
              <p style={{ fontSize: '13.5px', color: '#a1a1aa', margin: 0, lineHeight: 1.55 }}>
                Production CET XML, working Excel matrix, manufacturer CSV changelog, and executive PDF compiled in one pass.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)' }}>
                <SceneSnapshot
                  SceneComponent={AlysaMacPdfReviewScene}
                  bg="#0B0C10"
                  durationInFrames={600}
                  frameToDisplay={320}
                />
              </div>
              <div style={{ fontSize: '16px', fontWeight: 500 }}>8-Page Executive Audit Report</div>
              <p style={{ fontSize: '13.5px', color: '#a1a1aa', margin: 0, lineHeight: 1.55 }}>
                Board-ready audit documentation proving every price delta, validation check, and catalog certification.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ borderRadius: '16px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)' }}>
                <SceneSnapshot
                  SceneComponent={AlysaProcessLibraryScene}
                  bg="#060608"
                  durationInFrames={540}
                  frameToDisplay={340}
                />
              </div>
              <div style={{ fontSize: '16px', fontWeight: 500 }}>Persistent RLS Process Vault</div>
              <p style={{ fontSize: '13.5px', color: '#a1a1aa', margin: 0, lineHeight: 1.55 }}>
                Every catalog version and audit dossier stays archived under Row-Level Security for instant traceability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CLOSING BRANDING — REVOLUTIONIZING INDUSTRIES */}
      <section
        className="glynne-w90"
        style={{
          width: '90vw',
          margin: '0 auto',
          padding: '88px 0 40px 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '48px',
        }}
      >
        <div className="glynne-grid-2-equal">
          <div style={{ borderRadius: '20px', overflow: 'hidden', border: `1px solid ${borderSubtle}` }}>
            <SceneSnapshot
              SceneComponent={CetXmlInjectedDarkScene}
              bg="#070709"
              durationInFrames={540}
              frameToDisplay={340}
              borderRadius="20px"
            />
          </div>
          <div style={{ borderRadius: '20px', overflow: 'hidden', border: `1px solid ${borderSubtle}` }}>
            <SceneSnapshot
              SceneComponent={CopilotPhilosophyScene}
              bg="#070709"
              durationInFrames={453}
              frameToDisplay={280}
              borderRadius="20px"
            />
          </div>
        </div>

        {/* 7.5 BUSINESS IMPACT & OPERATIONAL RESULTS (BEFORE / AFTER) */}
        <div
          style={{
            padding: '36px',
            borderRadius: '24px',
            border: `1px solid ${borderSubtle}`,
            backgroundColor: cardSurface,
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          <div>
            <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
              09 // BUSINESS IMPACT &amp; OPERATIONAL RESULTS
            </span>
            <h3 style={{ fontSize: 'clamp(22px, 2.8vw, 34px)', fontWeight: 400, letterSpacing: '-0.02em', margin: '8px 0 0 0', color: textMain }}>
              Documented Workflow Transformation (Before vs. After)
            </h3>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13.5px' }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${borderSubtle}` }}>
                  <th style={{ padding: '12px 14px', fontFamily: monoFont, fontSize: '11px', color: textMuted, textTransform: 'uppercase' }}>Operational Dimension</th>
                  <th style={{ padding: '12px 14px', fontFamily: monoFont, fontSize: '11px', color: textMuted, textTransform: 'uppercase' }}>Before GLYNNE</th>
                  <th style={{ padding: '12px 14px', fontFamily: monoFont, fontSize: '11px', color: textMain, textTransform: 'uppercase' }}>With SERVEXCOPILOT × ALYSA</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    dim: 'Processing Time',
                    before: 'Multi-hour / multi-week manual catalog cycles',
                    after: 'Minutes per automated catalog execution',
                  },
                  {
                    dim: 'Catalog Scope (Published Test Case)',
                    before: 'Manual row-by-row .db3 & XML inspection',
                    after: '44+ SKUs updated across chained filter rules',
                  },
                  {
                    dim: 'Generated Deliverables',
                    before: 'Fragmented manual file exports',
                    after: '4 structured deliverables (.XML, .XLSX, .CSV, .PDF)',
                  },
                  {
                    dim: 'Automated Operations',
                    before: 'Manual tag edits & spreadsheet formulas',
                    after: '90%+ workflow coverage within defined scope',
                  },
                  {
                    dim: 'Human Interventions',
                    before: 'Repetitive manual entry on every SKU & node',
                    after: 'Rule review, Pre-Audit approval & final CET verification',
                  },
                ].map((row) => (
                  <tr key={row.dim} style={{ borderBottom: `1px solid ${borderSubtle}` }}>
                    <td style={{ padding: '13px 14px', fontWeight: 500, color: textMain }}>{row.dim}</td>
                    <td style={{ padding: '13px 14px', color: textMuted, fontWeight: 300 }}>{row.before}</td>
                    <td style={{ padding: '13px 14px', color: textMain, fontWeight: 400 }}>{row.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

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
            gap: '18px',
          }}
        >
          <span style={{ fontFamily: monoFont, fontSize: '11px', letterSpacing: '0.16em', color: textMuted, textTransform: 'uppercase' }}>
            GLYNNE — CUSTOM ENTERPRISE AUTOMATION
          </span>
          <h3 style={{ fontSize: 'clamp(26px, 3.4vw, 42px)', fontWeight: 400, letterSpacing: '-0.025em', margin: 0, maxWidth: '860px', color: textMain }}>
            Facing Complex Catalog or Data Operations?
          </h3>
          <p style={{ fontSize: '15.5px', fontWeight: 300, maxWidth: '720px', lineHeight: 1.65, margin: 0, color: textMuted }}>
            GLYNNE engineers specialized automation systems for businesses dealing with complex data structures, legacy software, and repetitive operational workflows.
          </p>
          <div className="glynne-cta-row" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px', marginTop: '8px' }}>
            <Link
              className="glynne-cta-btn"
              href="/contact"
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
              Discuss Your Automation Project →
            </Link>
            <a
              className="glynne-cta-btn"
              href="https://servexcopilot.com"
              target="_blank"
              rel="noopener noreferrer"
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
              Launch servexcopilot.com →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
