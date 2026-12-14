'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AbsoluteFill } from 'remotion';
import { Player } from '@remotion/player';
import { useTheme } from '@/lib/ThemeContext';

import { AlysaRevealScene } from './servex_alysa_video/compositions/elevenlabs/AlysaRevealScene';
import { AlysaArchitectureScene } from './servex_alysa_video/compositions/elevenlabs/AlysaArchitectureScene';
import { AlysaWorkflowWheelScene } from './servex_alysa_video/compositions/elevenlabs/AlysaWorkflowWheelScene';
import { ServexCopilotHeroScene } from './servex_alysa_video/compositions/elevenlabs/ServexCopilotHeroScene';
import { ServexLoginScene } from './servex_alysa_video/compositions/elevenlabs/ServexLoginScene';
import { CopilotWhyScene } from './servex_alysa_video/compositions/elevenlabs/CopilotWhyScene';
import { AlysaChatDemoScene } from './servex_alysa_video/compositions/elevenlabs/AlysaChatDemoScene';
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

interface StepItem {
  step: string;
  tag: string;
  title: string;
  description: string;
  highlights: string[];
  bg: string;
  durationInFrames: number;
  SceneComponent: React.FC;
  ctaLabel?: string;
  ctaHref?: string;
}

const LANDING_STEPS: StepItem[] = [
  {
    step: '01',
    tag: 'AI Engineering Talent',
    title: 'Meet ALYSA — Built for Contract Furniture Catalogs',
    description:
      'Behind every SERVEX project are hours of precision catalog engineering. ALYSA joins the team to absorb repetitive XML manipulation and heavy data audits so engineers can operate at a higher strategic level.',
    highlights: [
      'Purpose-built for OFDA XML & Configura CET workflows',
      'Eliminates manual row-by-row .db3 bottlenecks',
      'Always-on operational partner inside SERVEXcopilot',
    ],
    bg: '#070709',
    durationInFrames: 508,
    SceneComponent: AlysaRevealScene,
  },
  {
    step: '02',
    tag: 'MCP Architecture',
    title: 'Multi-Model AI Wired to Deterministic Tools',
    description:
      'ALYSA is not a generic chatbot that guesses catalog values. Under the hood, it runs on Model Context Protocol (MCP), connecting multiple AI models directly to real XML parsers, pricing math, and validation engines.',
    highlights: [
      'Exact code execution over live catalog trees',
      'Zero hallucinated SKUs, prices, or option codes',
      'Strict schema & cross-reference integrity protection',
    ],
    bg: '#070709',
    durationInFrames: 672,
    SceneComponent: AlysaArchitectureScene,
  },
  {
    step: '03',
    tag: '4-Stage Pipeline',
    title: 'From Request to Clean Compiled XML',
    description:
      'You describe the operational goal in natural language. ALYSA unpacks the OFDA XML, runs an end-to-end structural audit, applies changes safely in memory, and compiles a verified file ready for CET Designer.',
    highlights: [
      '1. Unpack & index full XML node hierarchy',
      '2. Audit pricing, options, and structural health',
      '3. Mutate in memory & compile clean output',
    ],
    bg: '#070709',
    durationInFrames: 485,
    SceneComponent: AlysaWorkflowWheelScene,
  },
  {
    step: '04',
    tag: 'Unified Workspace',
    title: 'SERVEXcopilot — Next-Gen Command Engine',
    description:
      'Every tool, parser, matrix view, and audit pipeline lives inside one unified web platform engineered specifically for SERVEX US.',
    highlights: [
      'Centralized workspace at servexcopilot.com',
      'Real-time streaming telemetry & process logs',
      'Built for speed, clarity, and zero local setup',
    ],
    bg: '#FFFFFF',
    durationInFrames: 474,
    SceneComponent: ServexCopilotHeroScene,
    ctaLabel: 'Open SERVEXcopilot',
    ctaHref: 'https://servexcopilot.com',
  },
  {
    step: '05',
    tag: 'Enterprise Security',
    title: 'Locked-Down @servex-us.com Microsoft SSO',
    description:
      'Team members sign straight in with their corporate Microsoft SSO account. No extra passwords, no unmanaged exports, and full environment isolation for SERVEX.',
    highlights: [
      'Native @servex-us.com Microsoft Entra / SSO',
      'Row-Level Security (RLS) per workspace & process',
      'Zero unauthorized external access to client catalogs',
    ],
    bg: '#E5E7EA',
    durationInFrames: 453,
    SceneComponent: ServexLoginScene,
  },
  {
    step: '06',
    tag: 'Human-in-the-Loop',
    title: 'Why It Is Called Copilot — You Stay in Control',
    description:
      'This is not about pushing a magic button and hoping nothing breaks. ALYSA proposes each step in chat, surfaces every affected node, and waits for your confirmation before committing changes.',
    highlights: [
      'Transparent step-by-step execution',
      'Inspectable diffs before XML injection',
      'Full engineering oversight at every stage',
    ],
    bg: '#070709',
    durationInFrames: 484,
    SceneComponent: CopilotWhyScene,
  },
  {
    step: '07',
    tag: 'Conversational Ingestion',
    title: 'Drop the XML in Chat & Inspect Instantly',
    description:
      'Start by dropping any OFDA XML file directly into the ALYSA chat—just like messaging a senior teammate. Ask for a diagnostic before touching a single line.',
    highlights: [
      'Instant file ingestion inside conversational UI',
      'No manual opening of massive multi-megabyte XMLs',
      'Immediate structural & pricing summary',
    ],
    bg: '#060608',
    durationInFrames: 570,
    SceneComponent: AlysaChatDemoScene,
  },
  {
    step: '08',
    tag: '7-Step MCP Audit',
    title: 'Universal CET Desctructuring & Diagnostic',
    description:
      'As the seven MCP steps run, ALYSA reads every node, cross-checks the entire catalog tree, breaks down product categories, verifies pricing rules, and flags anomalies automatically.',
    highlights: [
      '7-step automated MCP ingestion pipeline',
      '5-section comprehensive catalog diagnostic',
      'Knows every anomaly before any edit begins',
    ],
    bg: '#060608',
    durationInFrames: 840,
    SceneComponent: AlysaXmlIngestionScene,
  },
  {
    step: '09',
    tag: 'Live Vector Matrix',
    title: 'From Raw XML Tags to Live Editable Matrix',
    description:
      'One click on Preview XML in Matrix turns thousands of nested XML lines into a high-speed, structured in-memory table—without exporting or corrupting source files.',
    highlights: [
      'Powered by /exportCETcsv in-memory engine',
      'Instant filtering across thousands of SKUs & features',
      'Zero risk of unclosed tags or broken references',
    ],
    bg: '#060608',
    durationInFrames: 465,
    SceneComponent: AlysaMatrixTableScene,
  },
  {
    step: '10',
    tag: 'Dual-Mode Editing',
    title: 'Operate Like Excel — Or Simply Tell ALYSA',
    description:
      'Work directly in the spreadsheet-style matrix or instruct ALYSA in plain English to filter, calculate, and update hundreds of rows simultaneously.',
    highlights: [
      'Familiar grid editing for precision manual tweaks',
      'Natural-language commands for bulk operations',
      'Seamless switching between UI and AI chat',
    ],
    bg: '#070709',
    durationInFrames: 398,
    SceneComponent: AlysaExcelOrChatScene,
  },
  {
    step: '11',
    tag: 'Mass Adjustments',
    title: 'Live MCP Filters & Bulk Price Updates in Seconds',
    description:
      'Filter SKUs by suffix (such as -FG) or price threshold (>$600), apply +8% or +$3 USD adjustments across dozens of products at once, and track every modified row in real time.',
    highlights: [
      'Precision multi-criteria MCP filtering',
      'Deterministic bulk math with zero rounding drift',
      'Live counter of modified SKUs & option prices',
    ],
    bg: '#060608',
    durationInFrames: 1020,
    SceneComponent: AlysaLiveEditFlowScene,
  },
  {
    step: '12',
    tag: 'Pre-Audit Gate',
    title: 'Pre-Audit Confirmation Before Injection',
    description:
      'Before anything is written back to XML, SERVEXcopilot runs a Pre-Audit comparison modal summarizing every List Price and Option Price change so nothing slips through.',
    highlights: [
      'Side-by-side baseline vs. modified comparison',
      'Exact count of List Price & Option Price deltas',
      'Explicit human sign-off before final compilation',
    ],
    bg: '#060608',
    durationInFrames: 481,
    SceneComponent: AlysaPreAuditScene,
  },
  {
    step: '13',
    tag: 'Certified Injection',
    title: 'Comparative Audit & 100% Safe XML Injection',
    description:
      'Once confirmed, /executeProcess validates discrepancies, certifies a 100% Safe Catalog, and deterministically injects every approved change back into the OFDA XML structure.',
    highlights: [
      'Automated discrepancy & reference verification',
      '100% Safe Catalog certification badge',
      'Zero-corruption XML tree reconstruction',
    ],
    bg: '#060608',
    durationInFrames: 690,
    SceneComponent: AlysaXmlInjectionFinalScene,
  },
  {
    step: '14',
    tag: '4 Certified Deliverables',
    title: 'Production XML, Excel, CSV & Executive PDF',
    description:
      'Every completed run produces four ready-to-deliver artifacts: the updated CET XML catalog, working XLSX, client-facing CSV changelog, and a polished executive audit report.',
    highlights: [
      '.XML — Ready for Configura CET Designer',
      '.XLSX & .CSV — Full item-level change traceability',
      '.PDF — Executive audit report for stakeholders',
    ],
    bg: '#060608',
    durationInFrames: 600,
    SceneComponent: AlysaDeliverablesScene,
  },
  {
    step: '15',
    tag: 'Executive Reporting',
    title: '8-Page Audit Report Ready for Stakeholders',
    description:
      'Automatically generate a multi-page executive PDF documenting scope, pricing deltas, anomaly checks, and catalog certification—ready to share with manufacturers and internal leads.',
    highlights: [
      'Consistent, client-ready PDF formatting',
      'Complete breakdown of verified catalog metrics',
      'Eliminates manual post-update documentation',
    ],
    bg: '#0B0C10',
    durationInFrames: 600,
    SceneComponent: AlysaMacPdfReviewScene,
  },
  {
    step: '16',
    tag: 'Process Vault',
    title: 'Persistent Process History & RLS Catalog Vault',
    description:
      'Every run is archived in a persistent, RLS-protected Process Library—preserving exact catalog states, audit dossiers, and deliverables for instant rollback or future updates.',
    highlights: [
      'Full historical traceability per catalog & process ID',
      'Instant access to previous states and reports',
      'Built-in governance for enterprise teams',
    ],
    bg: '#060608',
    durationInFrames: 540,
    SceneComponent: AlysaProcessLibraryScene,
  },
  {
    step: '17',
    tag: 'CET Ready',
    title: 'Structured XML Injection Ready for CET Designer',
    description:
      'The final output preserves every OFDA tag, cross-reference, and finish code required by Configura CET Designer—moving from hours of manual .db3 editing to minutes of verified automation.',
    highlights: [
      '100% compatible with Configura & CET Designer',
      'Verified cross-references and tag closure',
      'Immediate drop-in for production catalog builds',
    ],
    bg: '#070709',
    durationInFrames: 540,
    SceneComponent: CetXmlInjectedDarkScene,
    ctaLabel: 'Visit SERVEX US',
    ctaHref: 'https://servex-us.com',
  },
  {
    step: '18',
    tag: 'Philosophy',
    title: 'Not a Replacement — Your Exclusive Copilot',
    description:
      'AI absorbs the operational noise, repetitive validation, and tedious XML math. Your engineers retain the judgment, precision, and creative vision that define SERVEX.',
    highlights: [
      'Built by GLYNNE Enterprise AI Engineering',
      'Engineered around real SERVEX workflows since 2004',
      'Scale catalog capacity without scaling manual overhead',
    ],
    bg: '#070709',
    durationInFrames: 453,
    SceneComponent: CopilotPhilosophyScene,
  },
];

const ScenePreviewComposition: React.FC<{
  SceneComponent: React.FC;
  bg: string;
}> = ({ SceneComponent, bg }) => {
  return (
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
};

function LazyScenePreview({
  SceneComponent,
  bg,
  durationInFrames,
}: {
  SceneComponent: React.FC;
  bg: string;
  durationInFrames: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      { rootMargin: '280px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        aspectRatio: '16 / 9',
        borderRadius: '18px',
        overflow: 'hidden',
        backgroundColor: bg,
        position: 'relative',
      }}
    >
      {isVisible ? (
        <Player
          component={ScenePreviewComposition}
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

  return (
    <section
      className="servex-landing-section"
      style={{
        width: '90vw',
        maxWidth: 'none',
        margin: '0 auto',
        padding: '48px 0 24px 0',
        display: 'flex',
        flexDirection: 'column',
        gap: '64px',
        boxSizing: 'border-box',
      }}
    >
      <style>{`
        .servex-step-row {
          display: grid;
          grid-template-columns: 0.9fr 1.4fr;
          gap: 48px;
          align-items: center;
        }
        .servex-step-row > * {
          min-width: 0;
        }
        .servex-step-row.reverse .servex-step-visual {
          order: -1;
        }
        @media (max-width: 960px) {
          .servex-step-row {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          .servex-step-row.reverse .servex-step-visual {
            order: 0 !important;
          }
        }
        @media (max-width: 640px) {
          .servex-landing-section {
            width: 94vw !important;
            padding: 28px 0 16px 0 !important;
            gap: 36px !important;
          }
          .servex-steps-list {
            gap: 28px !important;
          }
          .servex-step-card {
            padding: 18px !important;
            border-radius: 20px !important;
          }
          .servex-cta-group {
            width: 100%;
            flex-direction: column !important;
          }
          .servex-cta-btn {
            width: 100%;
            text-align: center;
            box-sizing: border-box;
          }
          .servex-bottom-banner {
            padding: 28px 18px !important;
            border-radius: 20px !important;
          }
        }
      `}</style>

      {/* Editorial Landing Header */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '20px',
          padding: '16px 12px 24px',
        }}
      >
        <span
          style={{
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: isDark ? '#a1a1aa' : '#6b7280',
            padding: '6px 14px',
            borderRadius: '999px',
            border: isDark
              ? '1px solid rgba(255,255,255,0.12)'
              : '1px solid rgba(0,0,0,0.08)',
            backgroundColor: isDark
              ? 'rgba(255,255,255,0.04)'
              : 'rgba(0,0,0,0.03)',
          }}
        >
          SERVEXCOPILOT × ALYSA × GLYNNE
        </span>

        <h1
          style={{
            fontSize: 'clamp(32px, 4.5vw, 56px)',
            fontWeight: 400,
            letterSpacing: '-0.03em',
            lineHeight: 1.08,
            margin: 0,
            maxWidth: '900px',
            color: isDark ? '#ffffff' : '#111111',
          }}
        >
          Every Stage of Autonomous CET Catalog Engineering
        </h1>

        <p
          style={{
            fontSize: 'clamp(15px, 1.5vw, 18px)',
            fontWeight: 300,
            lineHeight: 1.6,
            margin: 0,
            maxWidth: '760px',
            color: isDark ? '#a1a1aa' : '#6b7280',
          }}
        >
          Explore the complete workflow shown above—step by step. From MCP-powered OFDA XML ingestion to live matrix editing, pre-audit validation, and certified multi-format deliverables.
        </p>

        <div
          className="servex-cta-group"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '14px',
            marginTop: '8px',
          }}
        >
          <a
            className="servex-cta-btn"
            href="https://servexcopilot.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '14px 28px',
              borderRadius: '999px',
              backgroundColor: isDark ? '#ffffff' : '#111111',
              color: isDark ? '#111111' : '#ffffff',
              fontSize: '14px',
              fontWeight: 600,
              textDecoration: 'none',
              transition: 'transform 0.2s ease, opacity 0.2s ease',
            }}
          >
            Launch SERVEXcopilot →
          </a>
          <a
            className="servex-cta-btn"
            href="https://servex-us.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '14px 28px',
              borderRadius: '999px',
              backgroundColor: 'transparent',
              color: isDark ? '#ffffff' : '#111111',
              border: isDark
                ? '1px solid rgba(255,255,255,0.22)'
                : '1px solid rgba(0,0,0,0.2)',
              fontSize: '14px',
              fontWeight: 600,
              textDecoration: 'none',
              transition: 'transform 0.2s ease, background-color 0.2s ease',
            }}
          >
            Visit servex-us.com
          </a>
        </div>
      </div>

      {/* Step-by-Step Interactive Architecture Breakdown */}
      <div className="servex-steps-list" style={{ display: 'flex', flexDirection: 'column', gap: '56px' }}>
        {LANDING_STEPS.map((item, idx) => {
          const isReverse = idx % 2 === 1;
          return (
            <article
              key={item.step}
              className={`servex-step-row servex-step-card ${isReverse ? 'reverse' : ''}`}
              style={{
                padding: '32px',
                borderRadius: '28px',
                border: isDark
                  ? '1px solid rgba(255,255,255,0.09)'
                  : '1px solid rgba(0,0,0,0.06)',
                backgroundColor: isDark
                  ? 'rgba(255, 255, 255, 0.03)'
                  : 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                boxShadow: isDark
                  ? '0 16px 48px rgba(0,0,0,0.35)'
                  : '0 16px 48px rgba(0,0,0,0.04)',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', textAlign: 'left' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      padding: '4px 10px',
                      borderRadius: '999px',
                      backgroundColor: isDark ? '#ffffff' : '#111111',
                      color: isDark ? '#111111' : '#ffffff',
                    }}
                  >
                    STEP {item.step}
                  </span>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: isDark ? '#a1a1aa' : '#6b7280',
                    }}
                  >
                    {item.tag}
                  </span>
                </div>

                <h2
                  style={{
                    fontSize: 'clamp(22px, 2.4vw, 30px)',
                    fontWeight: 400,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.2,
                    margin: 0,
                    color: isDark ? '#ffffff' : '#111111',
                  }}
                >
                  {item.title}
                </h2>

                <p
                  style={{
                    fontSize: '15px',
                    fontWeight: 300,
                    lineHeight: 1.65,
                    margin: 0,
                    color: isDark ? '#a1a1aa' : '#52525b',
                  }}
                >
                  {item.description}
                </p>

                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '4px 0 0 0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                  }}
                >
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        fontSize: '13.5px',
                        color: isDark ? '#d4d4d8' : '#27272a',
                      }}
                    >
                      <span
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          flexShrink: 0,
                          backgroundColor: isDark ? '#ffffff' : '#111111',
                        }}
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>

                {item.ctaHref && item.ctaLabel && (
                  <div style={{ paddingTop: '8px' }}>
                    <a
                      href={item.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-block',
                        padding: '10px 20px',
                        borderRadius: '999px',
                        fontSize: '13px',
                        fontWeight: 600,
                        textDecoration: 'none',
                        backgroundColor: isDark ? '#ffffff' : '#111111',
                        color: isDark ? '#111111' : '#ffffff',
                      }}
                    >
                      {item.ctaLabel} →
                    </a>
                  </div>
                )}
              </div>

              <div
                className="servex-step-visual"
                style={{
                  borderRadius: '18px',
                  overflow: 'hidden',
                  border: isDark
                    ? '1px solid rgba(255,255,255,0.12)'
                    : '1px solid rgba(0,0,0,0.08)',
                  boxShadow: isDark
                    ? '0 12px 32px rgba(0,0,0,0.45)'
                    : '0 12px 32px rgba(0,0,0,0.08)',
                }}
              >
                <LazyScenePreview
                  SceneComponent={item.SceneComponent}
                  bg={item.bg}
                  durationInFrames={item.durationInFrames}
                />
              </div>
            </article>
          );
        })}
      </div>

      {/* Final Landing CTA Banner */}
      <div
        className="servex-bottom-banner"
        style={{
          padding: '48px 32px',
          borderRadius: '28px',
          border: isDark
            ? '1px solid rgba(255,255,255,0.12)'
            : '1px solid rgba(0,0,0,0.08)',
          backgroundColor: isDark
            ? 'rgba(255,255,255,0.04)'
            : 'rgba(255,255,255,0.8)',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '18px',
        }}
      >
        <h3
          style={{
            fontSize: 'clamp(24px, 3vw, 34px)',
            fontWeight: 400,
            letterSpacing: '-0.02em',
            margin: 0,
            color: isDark ? '#ffffff' : '#111111',
          }}
        >
          Built for SERVEX US. Powered by ALYSA.
        </h3>
        <p
          style={{
            fontSize: '15px',
            fontWeight: 300,
            maxWidth: '640px',
            lineHeight: 1.6,
            margin: 0,
            color: isDark ? '#a1a1aa' : '#52525b',
          }}
        >
          Access the live workspace at servexcopilot.com or learn more about SERVEX US digital catalog engineering at servex-us.com.
        </p>
        <div className="servex-cta-group" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '14px' }}>
          <a
            className="servex-cta-btn"
            href="https://servexcopilot.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '14px 28px',
              borderRadius: '999px',
              backgroundColor: isDark ? '#ffffff' : '#111111',
              color: isDark ? '#111111' : '#ffffff',
              fontSize: '14px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Go to servexcopilot.com →
          </a>
          <a
            className="servex-cta-btn"
            href="https://servex-us.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '14px 28px',
              borderRadius: '999px',
              backgroundColor: 'transparent',
              color: isDark ? '#ffffff' : '#111111',
              border: isDark
                ? '1px solid rgba(255,255,255,0.22)'
                : '1px solid rgba(0,0,0,0.2)',
              fontSize: '14px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Go to servex-us.com →
          </a>
        </div>
      </div>
    </section>
  );
}
