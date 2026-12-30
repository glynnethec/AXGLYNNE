'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  HERO_METRICS,
  CET_LEGACY_STAGES,
  ALYSA_CORE_PILLARS,
  WORKFLOW_STEPS,
  type FrameAsset,
} from './servexOfficialData';

const MONO = "'SF Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace";

function FrameStage({
  frame,
  theme = 'dark',
  onZoom,
  priority = false,
}: {
  frame: FrameAsset;
  theme?: 'light' | 'dark';
  onZoom: (frame: FrameAsset) => void;
  priority?: boolean;
}) {
  const isLight = theme === 'light';
  return (
    <figure style={{ margin: 0, width: '100%', minWidth: 0 }}>
      <div
        role="button"
        tabIndex={0}
        onClick={() => onZoom(frame)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onZoom(frame);
          }
        }}
        className="svx-frame-card"
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '16 / 9',
          borderRadius: '14px',
          overflow: 'hidden',
          border: isLight
            ? '1px solid rgba(10, 10, 10, 0.10)'
            : '1px solid rgba(255, 255, 255, 0.10)',
          backgroundColor: isLight ? '#F4F5F7' : '#0B0C10',
          boxShadow: isLight
            ? '0 20px 52px rgba(0, 0, 0, 0.07)'
            : '0 24px 68px rgba(0, 0, 0, 0.65)',
          cursor: 'zoom-in',
          WebkitTapHighlightColor: 'transparent',
        }}
      >
        <img
          src={frame.src}
          alt={frame.label}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
        <div
          className="svx-frame-overlay"
          style={{
            position: 'absolute',
            bottom: '10px',
            right: '10px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 10px',
            borderRadius: '999px',
            backgroundColor: 'rgba(10, 10, 12, 0.88)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            color: '#FFFFFF',
            fontFamily: MONO,
            fontSize: '10px',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          }}
        >
          <span>{frame.timestamp}</span>
          <span style={{ opacity: 0.45 }}>·</span>
          <span>Tap to Zoom</span>
        </div>
      </div>
      <figcaption
        className="svx-figcaption"
        style={{
          marginTop: '10px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          gap: '8px 16px',
          flexWrap: 'wrap',
        }}
      >
        <span
          style={{
            fontSize: '13px',
            lineHeight: 1.5,
            color: isLight ? '#52525B' : '#A1A1AA',
            fontWeight: 400,
          }}
        >
          {frame.caption}
        </span>
        <span
          style={{
            fontFamily: MONO,
            fontSize: '10px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#71717A',
          }}
        >
          {frame.label}
        </span>
      </figcaption>
    </figure>
  );
}

export default function ServexOfficialSite() {
  const router = useRouter();
  const [stepFrameIdx, setStepFrameIdx] = useState<Record<string, number>>({});
  const [lightboxFrame, setLightboxFrame] = useState<FrameAsset | null>(null);
  const [activeStepId, setActiveStepId] = useState<string>(WORKFLOW_STEPS[0].id);
  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const navBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Keyboard Escape + body scroll lock for mobile/desktop lightbox
  useEffect(() => {
    if (!lightboxFrame) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxFrame(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxFrame]);

  // Track active step while scrolling; scroll ONLY the horizontal rail (never vertical window)
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveStepId(id);
          const container = navContainerRef.current;
          const btn = navBtnRefs.current[id];
          if (container && btn) {
            const targetLeft =
              btn.offsetLeft - container.clientWidth / 2 + btn.clientWidth / 2;
            container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
          }
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.05 }
    );

    WORKFLOW_STEPS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      className="svx-official-root"
      style={{
        width: '100%',
        backgroundColor: '#FFFFFF',
        color: '#0A0A0A',
        overflowX: 'clip',
      }}
    >
      <style>{`
        .svx-official-root * {
          box-sizing: border-box;
        }
        .svx-container {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 0 32px;
        }
        .svx-section-hero {
          padding-top: 112px;
          padding-bottom: 96px;
        }
        .svx-section-pad {
          padding: 96px 0;
        }
        .svx-section-walkthrough {
          padding: 104px 0 120px 0;
        }
        .svx-stack-lg {
          display: flex;
          flex-direction: column;
          gap: 84px;
        }
        .svx-stack-steps {
          display: flex;
          flex-direction: column;
          gap: 96px;
        }
        .svx-cet-box {
          padding: 44px 36px;
          border-radius: 24px;
        }
        .svx-cet-card {
          padding: 20px;
          border-radius: 18px;
        }
        .svx-frame-card {
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease;
        }
        .svx-frame-card:hover {
          transform: translateY(-3px);
        }
        .svx-pill-btn {
          min-height: 44px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          transition: transform 0.2s ease, opacity 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
          -webkit-tap-highlight-color: transparent;
        }
        .svx-pill-btn:hover {
          transform: translateY(-1px);
        }
        .svx-cta-row {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        .svx-grid-4 {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }
        .svx-grid-2 {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 36px;
          align-items: center;
        }
        .svx-step-layout {
          display: grid;
          grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.38fr);
          gap: 44px;
          align-items: start;
        }
        .svx-metrics-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
        }
        .svx-sticky-rail {
          position: sticky;
          top: 68px;
          z-index: 30;
          background-color: rgba(6, 6, 8, 0.92);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          padding: 12px 0;
          margin-bottom: 56px;
        }
        .svx-step-nav,
        .svx-subtabs {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
          scroll-snap-type: x proximity;
          padding-bottom: 2px;
        }
        .svx-step-nav::-webkit-scrollbar,
        .svx-subtabs::-webkit-scrollbar {
          display: none;
        }
        .svx-step-nav > button,
        .svx-subtabs > button {
          scroll-snap-align: start;
          flex: 0 0 auto;
          min-height: 36px;
          -webkit-tap-highlight-color: transparent;
        }
        .svx-desktop-swap-text {
          order: 2;
        }
        .svx-desktop-swap-media {
          order: 1;
        }
        .svx-step-article {
          scroll-margin-top: 136px;
        }
        .svx-code-line {
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          white-space: nowrap;
          max-width: 100%;
        }

        @media (max-width: 1024px) {
          .svx-grid-4 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .svx-step-layout {
            grid-template-columns: minmax(0, 1fr);
            gap: 28px;
          }
        }

        @media (max-width: 768px) {
          .svx-container {
            padding: 0 16px;
          }
          .svx-section-hero {
            padding-top: 88px;
            padding-bottom: 56px;
          }
          .svx-section-pad {
            padding: 56px 0;
          }
          .svx-section-walkthrough {
            padding: 60px 0 72px 0;
          }
          .svx-stack-lg {
            gap: 48px;
          }
          .svx-stack-steps {
            gap: 56px;
          }
          .svx-grid-2 {
            grid-template-columns: minmax(0, 1fr);
            gap: 24px;
          }
          .svx-grid-4 {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px 12px;
          }
          /* Ensure text always precedes media on mobile even in alternating desktop rows */
          .svx-desktop-swap-text {
            order: 1;
          }
          .svx-desktop-swap-media {
            order: 2;
          }
          .svx-cet-box {
            padding: 20px 14px;
            border-radius: 16px;
          }
          .svx-cet-card {
            padding: 14px;
            border-radius: 14px;
          }
          .svx-sticky-rail {
            top: 60px;
            margin-left: -16px;
            margin-right: -16px;
            padding: 10px 16px;
            margin-bottom: 40px;
          }
          .svx-step-article {
            scroll-margin-top: 120px;
            padding-top: 44px !important;
          }
          .svx-step-article:first-child {
            padding-top: 0 !important;
          }
          .svx-topbar-divider {
            display: none;
          }
          .svx-telemetry-pill {
            border-radius: 12px !important;
            line-height: 1.45 !important;
            width: 100%;
          }
          .svx-frame-overlay {
            bottom: 8px !important;
            right: 8px !important;
            padding: 4px 8px !important;
            font-size: 9px !important;
          }
          .svx-lightbox-backdrop {
            padding: 12px !important;
          }
        }

        @media (max-width: 480px) {
          .svx-cta-row {
            flex-direction: column;
            width: 100%;
          }
          .svx-cta-row > * {
            width: 100%;
          }
          .svx-metrics-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
          }
        }
      `}</style>

      {/* ===================================================================== */}
      {/* ACT I · LIGHT MODE — SERVEX FOUNDATIONS, CONFIGURA & LEGACY REALITY   */}
      {/* ===================================================================== */}
      <section
        className="svx-section-hero"
        style={{
          position: 'relative',
          width: '100%',
          backgroundColor: '#FFFFFF',
          color: '#0A0A0A',
          overflow: 'hidden',
        }}
      >
        {/* Zero-GPU Light Topographic Contour Backdrop — mobile-safe SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            opacity: 0.22,
            pointerEvents: 'none',
          }}
        >
          <g fill="none" stroke="#71717A" strokeWidth="1">
            <path d="M-120 180 C 180 90, 420 260, 740 160 C 1060 60, 1260 220, 1560 140" />
            <path d="M-120 260 C 210 150, 460 340, 780 230 C 1090 120, 1290 290, 1560 210" />
            <path d="M-120 350 C 240 240, 490 420, 820 310 C 1120 200, 1320 370, 1560 290" />
            <path d="M-120 450 C 260 330, 520 510, 860 400 C 1150 290, 1340 460, 1560 380" />
            <path d="M-120 560 C 280 440, 540 620, 880 510 C 1180 400, 1360 560, 1560 490" />
            <path d="M-120 680 C 300 560, 560 730, 920 620 C 1200 520, 1380 680, 1560 610" />
            <path d="M-120 790 C 320 670, 600 840, 960 730 C 1240 630, 1400 780, 1560 720" />
          </g>
        </svg>

        <div className="svx-container" style={{ position: 'relative', zIndex: 2 }}>
          {/* Top Editorial Bar */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '10px 16px',
              paddingBottom: '22px',
              borderBottom: '1px solid #E5E7EB',
              marginBottom: '36px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px 14px' }}>
              <img
                src="/servex_logo.svg"
                alt="SERVEX"
                style={{ height: '24px', width: 'auto', display: 'block' }}
              />
              <span className="svx-topbar-divider" style={{ color: '#D4D4D8' }}>|</span>
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: '10.5px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#737373',
                  fontWeight: 600,
                }}
              >
                SERVEXCOPILOT × ALYSA · OFFICIAL CASE STUDY
              </span>
            </div>
            <div
              style={{
                fontFamily: MONO,
                fontSize: '10.5px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#737373',
              }}
            >
              CONTRACT FURNITURE · EST. 2004 · GLYNNE S.A.S.
            </div>
          </div>

          {/* Hero Statement */}
          <div style={{ maxWidth: '940px', marginBottom: '36px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                borderRadius: '999px',
                border: '1px solid #E5E7EB',
                backgroundColor: 'rgba(255, 255, 255, 0.88)',
                fontFamily: MONO,
                fontSize: '10px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#111111',
                marginBottom: '18px',
                maxWidth: '100%',
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: '#0A0A0A',
                  flexShrink: 0,
                }}
              />
              <span>PRODUCTION AI HARNESS · CONFIGURA CET &amp; OFDA XML</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(30px, 5.2vw, 68px)',
                fontWeight: 400,
                letterSpacing: '-0.035em',
                lineHeight: 1.06,
                color: '#0A0A0A',
                margin: '0 0 18px 0',
              }}
            >
              From manual catalog engineering to an autonomous AI workflow.
            </h1>

            <p
              style={{
                fontSize: 'clamp(15px, 1.7vw, 20px)',
                lineHeight: 1.6,
                color: '#52525B',
                fontWeight: 300,
                maxWidth: '760px',
                margin: '0 0 28px 0',
              }}
            >
              Behind every Servex catalog project are hours of precision engineering that keep
              every SKU, finish, and price rock solid. Together with GLYNNE S.A.S., Servex built{' '}
              <strong style={{ color: '#0A0A0A', fontWeight: 500 }}>SERVEXCOPILOT</strong> powered
              by <strong style={{ color: '#0A0A0A', fontWeight: 500 }}>ALYSA</strong>—turning weeks
              of legacy CET updates into a deterministic, auditable, step-by-step AI pipeline.
            </p>

            <div className="svx-cta-row">
              <button
                type="button"
                className="svx-pill-btn"
                onClick={() => scrollToId('the-cet-bottleneck')}
                style={{
                  padding: '13px 24px',
                  borderRadius: '999px',
                  backgroundColor: '#0A0A0A',
                  color: '#FFFFFF',
                  border: '1px solid #0A0A0A',
                  fontSize: '14px',
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                See the CET Bottleneck ↓
              </button>
              <button
                type="button"
                className="svx-pill-btn"
                onClick={() => scrollToId('step-by-step-walkthrough')}
                style={{
                  padding: '13px 24px',
                  borderRadius: '999px',
                  backgroundColor: '#FFFFFF',
                  color: '#0A0A0A',
                  border: '1px solid #D4D4D8',
                  fontSize: '14px',
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                10-Step Update Process ↓
              </button>
              <a
                href="https://servexcopilot.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="svx-pill-btn"
                style={{
                  padding: '13px 24px',
                  borderRadius: '999px',
                  backgroundColor: 'transparent',
                  color: '#52525B',
                  border: '1px solid #E5E7EB',
                  fontSize: '14px',
                  fontWeight: 500,
                  textDecoration: 'none',
                }}
              >
                servexcopilot.com ↗
              </a>
            </div>
          </div>

          {/* Primary Hero Frame — Scene 01 */}
          <FrameStage
            frame={{
              src: '/SERVEX/frames/frame-01-el-intro.jpg',
              label: '01 · SERVEX Orbital Ecosystem',
              caption:
                'Servex US digital engineering ecosystem: CET Extensions (+45), OFDA XML (100%), Revit & CAD (3D), Specification (20+ YRS), and Next-Gen Automation.',
              timestamp: '00:10',
            }}
            theme="light"
            onZoom={setLightboxFrame}
            priority
          />

          {/* 4 Swiss Metric Columns */}
          <div
            className="svx-grid-4"
            style={{
              marginTop: '36px',
              paddingTop: '28px',
              borderTop: '1px solid #E5E7EB',
            }}
          >
            {HERO_METRICS.map((m) => (
              <div key={m.label}>
                <div style={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: '6px', marginBottom: '6px' }}>
                  <span
                    style={{
                      fontSize: 'clamp(26px, 3.4vw, 44px)',
                      fontWeight: 400,
                      letterSpacing: '-0.04em',
                      color: '#0A0A0A',
                      lineHeight: 1,
                    }}
                  >
                    {m.value}
                  </span>
                  <span
                    style={{
                      fontFamily: MONO,
                      fontSize: '10px',
                      letterSpacing: '0.12em',
                      color: '#737373',
                      fontWeight: 600,
                    }}
                  >
                    {m.unit}
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.45, color: '#52525B' }}>
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 01, 02 & 03 · EVOLUTION, CONFIGURA BRIDGE & WBS.XML ANATOMY */}
      <section
        className="svx-section-pad"
        style={{
          width: '100%',
          backgroundColor: '#FAFAFA',
          borderTop: '1px solid #E5E7EB',
          borderBottom: '1px solid #E5E7EB',
        }}
      >
        <div className="svx-container svx-stack-lg">
          {/* Row 1: Two Decades Evolution */}
          <div className="svx-grid-2">
            <div>
              <div
                style={{
                  fontFamily: MONO,
                  fontSize: '11px',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: '#737373',
                  marginBottom: '12px',
                }}
              >
                CHAPTER 01 · EVOLUTION SINCE 2004
              </div>
              <h2
                style={{
                  fontSize: 'clamp(24px, 3.4vw, 44px)',
                  fontWeight: 400,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.1,
                  color: '#0A0A0A',
                  margin: '0 0 16px 0',
                }}
              >
                World-class design isn’t enough if catalog operations rely on slow tools.
              </h2>
              <p style={{ fontSize: '15px', lineHeight: 1.65, color: '#52525B', margin: '0 0 18px 0' }}>
                For over two decades, Servex has connected leading contract furniture manufacturers
                with the digital specification world—publishing 45+ CET extensions and 360° BIM/XML
                libraries. The next chapter demanded dedicated AI technology engineered specifically
                for how Servex works.
              </p>
              <div
                style={{
                  display: 'flex',
                  gap: '8px',
                  flexWrap: 'wrap',
                  fontFamily: MONO,
                  fontSize: '11px',
                  color: '#0A0A0A',
                }}
              >
                <span style={{ padding: '6px 12px', borderRadius: '999px', border: '1px solid #E5E7EB', backgroundColor: '#FFFFFF' }}>
                  CET Designer
                </span>
                <span style={{ padding: '6px 12px', borderRadius: '999px', border: '1px solid #E5E7EB', backgroundColor: '#FFFFFF' }}>
                  Revit &amp; SketchUp
                </span>
                <span style={{ padding: '6px 12px', borderRadius: '999px', border: '1px solid #E5E7EB', backgroundColor: '#FFFFFF' }}>
                  OFDA 4.0 XML
                </span>
              </div>
            </div>
            <FrameStage
              frame={{
                src: '/SERVEX/frames/frame-02b-evolution-creds.jpg',
                label: '02 · Two Decades of Leadership',
                caption: 'Servex credentials: +20 Years Design DNA, +45 CET Extensions, 360° BIM & XML ecosystem.',
                timestamp: '00:21',
              }}
              theme="light"
              onZoom={setLightboxFrame}
            />
          </div>

          {/* Row 2: Configura Bridge & Single OFDA XML (Text first on mobile!) */}
          <div className="svx-grid-2">
            <div className="svx-desktop-swap-media">
              <FrameStage
                frame={{
                  src: '/SERVEX/frames/frame-03-el-configura-bridge.jpg',
                  label: '03 · Configura & OFDA XML Convergence',
                  caption: 'Pricing & SKUs, 3D Models & Materials, Options & Rules, and Marketplace Menu all converge on one OFDA XML file.',
                  timestamp: '00:45',
                }}
                theme="light"
                onZoom={setLightboxFrame}
              />
            </div>
            <div className="svx-desktop-swap-text">
              <div
                style={{
                  fontFamily: MONO,
                  fontSize: '11px',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: '#737373',
                  marginBottom: '12px',
                }}
              >
                CHAPTER 02 · THE CRITICAL ASSET
              </div>
              <h2
                style={{
                  fontSize: 'clamp(24px, 3.4vw, 44px)',
                  fontWeight: 400,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.1,
                  color: '#0A0A0A',
                  margin: '0 0 16px 0',
                }}
              >
                Everything inside Configura and CET Designer converges on a single OFDA XML file.
              </h2>
              <p style={{ fontSize: '15px', lineHeight: 1.65, color: '#52525B', margin: 0 }}>
                Manufacturers deliver quarterly pricebooks, finishes, and 3D models. Servex
                engineers and validates them for the Configura Marketplace, where thousands of
                designers and dealers specify spaces in 3D and quote to the exact cent. Nothing in
                that XML file can afford to break.
              </p>
            </div>
          </div>

          {/* Row 3: Anatomy of WBS.XML */}
          <div className="svx-grid-2">
            <div>
              <div
                style={{
                  fontFamily: MONO,
                  fontSize: '11px',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: '#737373',
                  marginBottom: '12px',
                }}
              >
                CHAPTER 03 · ANATOMY OF WBS.XML
              </div>
              <h2
                style={{
                  fontSize: 'clamp(24px, 3.4vw, 44px)',
                  fontWeight: 400,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.1,
                  color: '#0A0A0A',
                  margin: '0 0 16px 0',
                }}
              >
                7,775+ nested lines where one broken cross-reference derails the entire build.
              </h2>
              <p style={{ fontSize: '15px', lineHeight: 1.65, color: '#52525B', margin: 0 }}>
                Every SKU links its base price, 3D geometry (<code style={{ fontFamily: MONO, fontSize: '12.5px', color: '#0A0A0A', wordBreak: 'break-word' }}>3-CHR14-C.cmsym</code>),
                material finishes, and option surcharges (e.g., Base $252 + Option $12 ={' '}
                <strong style={{ color: '#0A0A0A', fontWeight: 500 }}>$264 USD</strong>). A single
                unclosed tag or mismatched reference corrupts the catalog inside CET Designer.
              </p>
            </div>
            <FrameStage
              frame={{
                src: '/SERVEX/frames/frame-04-el-xml-tour.jpg',
                label: '04 · Live OFDA XML Tour (WBS.XML)',
                caption: 'Line 3,120 / 7,775 of WBS.XML: live assembly linking Base $252 + Option $12 = $264 USD with 3D .cmsym and material refs.',
                timestamp: '01:02',
              }}
              theme="light"
              onZoom={setLightboxFrame}
            />
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* CHAPTER 04 · THE PROBLEM PREMISE & INEFFICIENT CET LEGACY INTERFACE   */}
      {/* ===================================================================== */}
      <section
        id="the-cet-bottleneck"
        className="svx-section-pad"
        style={{
          width: '100%',
          backgroundColor: '#FFFFFF',
          color: '#0A0A0A',
          scrollMarginTop: '72px',
        }}
      >
        <div className="svx-container svx-stack-lg">
          {/* Part A: The Premise of the Problem */}
          <div className="svx-grid-2">
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 12px',
                  borderRadius: '999px',
                  border: '1px solid #E5E7EB',
                  backgroundColor: '#FAFAFA',
                  fontFamily: MONO,
                  fontSize: '10px',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#0A0A0A',
                  marginBottom: '16px',
                  maxWidth: '100%',
                }}
              >
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#DC2626', flexShrink: 0 }} />
                <span>THE INDUSTRY PREMISE · WHY THIS REVOLUTION EXISTS</span>
              </div>
              <h2
                style={{
                  fontSize: 'clamp(26px, 3.8vw, 48px)',
                  fontWeight: 400,
                  letterSpacing: '-0.035em',
                  lineHeight: 1.08,
                  color: '#0A0A0A',
                  margin: '0 0 16px 0',
                }}
              >
                CET Designer &amp; Catalogue Creator build the foundation—but at scale, they break down.
              </h2>
              <p style={{ fontSize: '15px', lineHeight: 1.65, color: '#52525B', margin: '0 0 16px 0' }}>
                Across the contract furniture industry, every catalog update still runs through
                legacy desktop interfaces designed for single-item creation—not high-volume quarterly
                pricebooks. When urgent manufacturer updates land simultaneously, manual tools hit a
                hard operational ceiling.
              </p>
              <p style={{ fontSize: '14.5px', lineHeight: 1.65, color: '#0A0A0A', fontWeight: 500, margin: 0 }}>
                SERVEXCOPILOT × ALYSA was engineered to cure this exact bottleneck at the root—replacing
                fragile, UI-blocking manual work with deterministic AI execution.
              </p>
            </div>
            <FrameStage
              frame={{
                src: '/SERVEX/frames/frame-05-el-cet-gap.jpg',
                label: '05 · Where CET Tools Fall Short',
                caption: '100% Manual · No Automation — manual operational capacity hits its limit when scale arrives.',
                timestamp: '01:07',
              }}
              theme="light"
              onZoom={setLightboxFrame}
            />
          </div>

          {/* Part B: Inside the Inefficient CET Catalogue Creator Interface (All 4 Frames Visible) */}
          <div
            className="svx-cet-box"
            style={{
              backgroundColor: '#F4F5F7',
              border: '1px solid #E5E7EB',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                flexWrap: 'wrap',
                gap: '14px',
                marginBottom: '24px',
              }}
            >
              <div style={{ maxWidth: '720px' }}>
                <div
                  style={{
                    fontFamily: MONO,
                    fontSize: '10.5px',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#737373',
                    marginBottom: '8px',
                  }}
                >
                  REAL LEGACY INTERFACE · CET CATALOGUE CREATOR (WBD.DB3)
                </div>
                <h3
                  style={{
                    fontSize: 'clamp(22px, 3vw, 36px)',
                    fontWeight: 400,
                    letterSpacing: '-0.03em',
                    lineHeight: 1.12,
                    color: '#0A0A0A',
                    margin: 0,
                  }}
                >
                  How a single option price change turns into hours of UI freezes and downtime.
                </h3>
              </div>
              <div
                className="svx-telemetry-pill"
                style={{
                  fontFamily: MONO,
                  fontSize: '10.5px',
                  color: '#52525B',
                  padding: '8px 14px',
                  borderRadius: '999px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                }}
              >
                4,218 PRODUCTS · 1,194 FEATURES · 1,842 MB RAM · 98% CPU
              </div>
            </div>

            <div className="svx-grid-2" style={{ alignItems: 'start', gap: '20px' }}>
              {CET_LEGACY_STAGES.map((stage) => (
                <div
                  key={stage.step}
                  className="svx-cet-card"
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '8px',
                      flexWrap: 'wrap',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: MONO,
                        fontSize: '10px',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        backgroundColor: '#0A0A0A',
                        color: '#FFFFFF',
                      }}
                    >
                      {stage.step} · {stage.badge}
                    </span>
                    <span
                      style={{
                        fontFamily: MONO,
                        fontSize: '10px',
                        color: '#DC2626',
                        fontWeight: 600,
                      }}
                    >
                      {stage.telemetry}
                    </span>
                  </div>

                  <FrameStage frame={stage.frame} theme="light" onZoom={setLightboxFrame} />

                  <div>
                    <h4
                      style={{
                        fontSize: '16px',
                        fontWeight: 500,
                        letterSpacing: '-0.02em',
                        color: '#0A0A0A',
                        margin: '0 0 6px 0',
                      }}
                    >
                      {stage.title}
                    </h4>
                    <p
                      style={{
                        fontSize: '13.5px',
                        lineHeight: 1.55,
                        color: '#52525B',
                        margin: 0,
                      }}
                    >
                      {stage.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Part C: The Operational Wall & The Endless Industry Scale Race */}
          <div>
            <div style={{ maxWidth: '780px', marginBottom: '24px' }}>
              <div
                style={{
                  fontFamily: MONO,
                  fontSize: '10.5px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#737373',
                  marginBottom: '8px',
                }}
              >
                THE MACRO CONSEQUENCE · WHY HIRING MORE STAFF NEVER SOLVES IT
              </div>
              <h3
                style={{
                  fontSize: 'clamp(22px, 3vw, 36px)',
                  fontWeight: 400,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.12,
                  color: '#0A0A0A',
                  margin: 0,
                }}
              >
                More catalogues meant linear headcount—until the entire model hits a wall.
              </h3>
            </div>

            <div className="svx-grid-2" style={{ alignItems: 'start' }}>
              <FrameStage
                frame={{
                  src: '/SERVEX/frames/frame-07-el-scale-wall.jpg',
                  label: '07 · The Operational Wall',
                  caption: 'Efficient at small scale, blocked when clients, lines, and catalogues multiply.',
                  timestamp: '01:37',
                }}
                theme="light"
                onZoom={setLightboxFrame}
              />
              <FrameStage
                frame={{
                  src: '/SERVEX/frames/frame-08-el-industry-race.jpg',
                  label: '08 · The Endless Industry Race',
                  caption: 'Scaling by hiring more people multiplies costs linearly, but never removes the bottleneck.',
                  timestamp: '01:47',
                }}
                theme="light"
                onZoom={setLightboxFrame}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* DRAMATIC CUT — "UNTIL TODAY!" (Transition from Light to Pure Dark)    */}
      {/* ===================================================================== */}
      <section
        className="svx-section-pad"
        style={{
          width: '100%',
          backgroundColor: '#070709',
          color: '#FFFFFF',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div className="svx-container" style={{ textAlign: 'center' }}>
          <div
            style={{
              fontFamily: MONO,
              fontSize: '10.5px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#71717A',
              marginBottom: '20px',
            }}
          >
            01:57 · THE INFLECTION POINT
          </div>
          <div style={{ maxWidth: '920px', margin: '0 auto' }}>
            <FrameStage
              frame={{
                src: '/SERVEX/frames/frame-09-el-hasta-hoy.jpg',
                label: '09 · Until Today!',
                caption: 'The shift from manual linear headcount to deterministic AI engineering.',
                timestamp: '01:59',
              }}
              theme="dark"
              onZoom={setLightboxFrame}
            />
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ACT II · DARK MODE — MEET ALYSA & DETERMINISTIC MCP ARCHITECTURE      */}
      {/* ===================================================================== */}
      <section
        className="svx-section-pad"
        style={{
          width: '100%',
          backgroundColor: '#070709',
          color: '#FFFFFF',
        }}
      >
        <div className="svx-container svx-stack-lg">
          {ALYSA_CORE_PILLARS.map((pillar, idx) => {
            const isSwapped = idx % 2 === 1;
            return (
              <div
                key={pillar.title}
                className="svx-grid-2"
                style={{
                  paddingTop: idx === 0 ? '0' : '48px',
                  borderTop: idx === 0 ? 'none' : '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <div className={isSwapped ? 'svx-desktop-swap-text' : undefined}>
                  <div
                    style={{
                      fontFamily: MONO,
                      fontSize: '10.5px',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: '#A1A1AA',
                      marginBottom: '12px',
                    }}
                  >
                    {pillar.tag}
                  </div>
                  <h2
                    style={{
                      fontSize: 'clamp(26px, 3.5vw, 46px)',
                      fontWeight: 400,
                      letterSpacing: '-0.03em',
                      lineHeight: 1.08,
                      color: '#FFFFFF',
                      margin: '0 0 16px 0',
                    }}
                  >
                    {pillar.title}
                  </h2>
                  <p style={{ fontSize: '15px', lineHeight: 1.65, color: '#A1A1AA', margin: 0 }}>
                    {pillar.description}
                  </p>
                </div>
                <div className={isSwapped ? 'svx-desktop-swap-media' : undefined}>
                  <FrameStage frame={pillar.frame} theme="dark" onZoom={setLightboxFrame} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ACT III · LIGHT INTERLUDE — WELCOME TO SERVEXCOPILOT & ENTERPRISE SSO */}
      {/* ===================================================================== */}
      <section
        className="svx-section-pad"
        style={{
          width: '100%',
          backgroundColor: '#F4F5F7',
          color: '#0A0A0A',
          borderTop: '1px solid #E5E7EB',
          borderBottom: '1px solid #E5E7EB',
        }}
      >
        <div className="svx-container">
          <div style={{ maxWidth: '820px', marginBottom: '36px' }}>
            <div
              style={{
                fontFamily: MONO,
                fontSize: '10.5px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#737373',
                marginBottom: '10px',
              }}
            >
              PLATFORM ACCESS · SERVEXCOPILOT.COM
            </div>
            <h2
              style={{
                fontSize: 'clamp(26px, 3.8vw, 48px)',
                fontWeight: 400,
                letterSpacing: '-0.03em',
                lineHeight: 1.08,
                color: '#0A0A0A',
                margin: '0 0 14px 0',
              }}
            >
              Next-Gen Orchestration &amp; Enterprise Microsoft SSO.
            </h2>
            <p style={{ fontSize: '15px', lineHeight: 1.6, color: '#52525B', margin: 0 }}>
              Every catalog tool lives inside one unified workspace. Collaborators sign straight in
              with their authorized <code style={{ fontFamily: MONO, fontSize: '12.5px', color: '#0A0A0A' }}>@servex-us.com</code>{' '}
              Microsoft identity—zero extra passwords, with every catalog isolated inside an
              enterprise Row-Level Security environment.
            </p>
          </div>

          <div className="svx-grid-2" style={{ alignItems: 'start' }}>
            <FrameStage
              frame={{
                src: '/SERVEX/frames/frame-13-el-copilot-hero.jpg',
                label: '13 · Servex Copilot Landing',
                caption: 'Next-Gen Orchestration: Servex Copilot & Command Engine — automated XML schema validation and PIM orchestration.',
                timestamp: '03:07',
              }}
              theme="light"
              onZoom={setLightboxFrame}
            />
            <FrameStage
              frame={{
                src: '/SERVEX/frames/frame-14-el-servex-login.jpg',
                label: '14 · Corporate SSO Portal',
                caption: 'Access SERVEX AI Platform via Microsoft SSO (@servex-us.com) with enterprise domain isolation.',
                timestamp: '03:22',
              }}
              theme="light"
              onZoom={setLightboxFrame}
            />
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ACT IV · DARK MODE — COMPLETE 10-STEP CATALOG UPDATE WALKTHROUGH      */}
      {/* ===================================================================== */}
      <section
        id="step-by-step-walkthrough"
        className="svx-section-walkthrough"
        style={{
          width: '100%',
          backgroundColor: '#060608',
          color: '#FFFFFF',
          scrollMarginTop: '64px',
        }}
      >
        <div className="svx-container">
          {/* Walkthrough Header */}
          <div style={{ maxWidth: '860px', marginBottom: '32px' }}>
            <div
              style={{
                fontFamily: MONO,
                fontSize: '10.5px',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: '#A1A1AA',
                marginBottom: '12px',
              }}
            >
              COMPLETE STEP-BY-STEP PROCESS · FROM RAW XML TO CET DELIVERY
            </div>
            <h2
              style={{
                fontSize: 'clamp(28px, 4.4vw, 56px)',
                fontWeight: 400,
                letterSpacing: '-0.035em',
                lineHeight: 1.06,
                color: '#FFFFFF',
                margin: '0 0 16px 0',
              }}
            >
              Every step of the catalog update workflow, frame by frame.
            </h2>
            <p style={{ fontSize: '15px', lineHeight: 1.65, color: '#A1A1AA', margin: 0 }}>
              Below is the complete end-to-end production workflow captured directly from the live
              SERVEXCOPILOT interface—covering XML ingestion, automated multi-file pricebook
              reconciliation, live natural-language editing, pre-audits, surgical XML injection,
              four certified deliverables, and persistent RLS history.
            </p>
          </div>

          {/* Sticky Jump Rail with Active Step Tracking */}
          <div className="svx-sticky-rail">
            <div ref={navContainerRef} className="svx-step-nav">
              {WORKFLOW_STEPS.map((s) => {
                const isActive = activeStepId === s.id;
                return (
                  <button
                    key={s.id}
                    ref={(el) => {
                      navBtnRefs.current[s.id] = el;
                    }}
                    type="button"
                    onClick={() => scrollToId(s.id)}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '999px',
                      border: isActive
                        ? '1px solid #FFFFFF'
                        : '1px solid rgba(255, 255, 255, 0.14)',
                      backgroundColor: isActive ? '#FFFFFF' : 'rgba(255, 255, 255, 0.04)',
                      color: isActive ? '#060608' : '#E4E4E7',
                      fontFamily: MONO,
                      fontSize: '11px',
                      fontWeight: isActive ? 700 : 500,
                      letterSpacing: '0.06em',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {s.number} · {s.phase.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* All 10 Production Steps */}
          <div className="svx-stack-steps">
            {WORKFLOW_STEPS.map((step, index) => {
              const activeIdx = stepFrameIdx[step.id] ?? 0;
              const currentFrame = step.frames[activeIdx] ?? step.frames[0];

              return (
                <article
                  key={step.id}
                  id={step.id}
                  className="svx-step-article"
                  style={{
                    paddingTop: index === 0 ? '0' : '64px',
                    borderTop: index === 0 ? 'none' : '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <div className="svx-step-layout">
                    {/* Left Column: Step Spec, Data & Highlights */}
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '8px 10px',
                          marginBottom: '14px',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: MONO,
                            fontSize: '11px',
                            fontWeight: 700,
                            padding: '4px 10px',
                            borderRadius: '999px',
                            backgroundColor: '#FFFFFF',
                            color: '#060608',
                            letterSpacing: '0.08em',
                          }}
                        >
                          STEP {step.number}
                        </span>
                        <span
                          style={{
                            fontFamily: MONO,
                            fontSize: '10.5px',
                            letterSpacing: '0.12em',
                            color: '#71717A',
                            textTransform: 'uppercase',
                          }}
                        >
                          {step.phase}
                        </span>
                      </div>

                      <h3
                        style={{
                          fontSize: 'clamp(22px, 2.8vw, 34px)',
                          fontWeight: 400,
                          letterSpacing: '-0.025em',
                          lineHeight: 1.15,
                          color: '#FFFFFF',
                          margin: '0 0 10px 0',
                        }}
                      >
                        {step.title}
                      </h3>

                      <p
                        style={{
                          fontSize: '14.5px',
                          lineHeight: 1.55,
                          color: '#E4E4E7',
                          fontWeight: 400,
                          margin: '0 0 12px 0',
                        }}
                      >
                        {step.headline}
                      </p>

                      <p
                        style={{
                          fontSize: '14px',
                          lineHeight: 1.65,
                          color: '#A1A1AA',
                          fontWeight: 300,
                          margin: '0 0 18px 0',
                        }}
                      >
                        {step.description}
                      </p>

                      {step.command && (
                        <div
                          className="svx-code-line"
                          style={{
                            fontFamily: MONO,
                            fontSize: '11.5px',
                            color: '#E4E4E7',
                            backgroundColor: '#0F1014',
                            border: '1px solid rgba(255, 255, 255, 0.10)',
                            borderRadius: '10px',
                            padding: '10px 12px',
                            marginBottom: '18px',
                          }}
                        >
                          <span style={{ color: '#71717A', marginRight: '8px' }}>$</span>
                          {step.command}
                        </div>
                      )}

                      {/* Highlights List */}
                      <ul
                        style={{
                          listStyle: 'none',
                          padding: 0,
                          margin: '0 0 20px 0',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '9px',
                        }}
                      >
                        {step.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            style={{
                              display: 'flex',
                              alignItems: 'flex-start',
                              gap: '10px',
                              fontSize: '13.5px',
                              lineHeight: 1.55,
                              color: '#D4D4D8',
                            }}
                          >
                            <span
                              style={{
                                marginTop: '7px',
                                width: '4px',
                                height: '4px',
                                borderRadius: '50%',
                                backgroundColor: '#FFFFFF',
                                flexShrink: 0,
                              }}
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Metrics Strip */}
                      <div className="svx-metrics-grid">
                        {step.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            style={{
                              padding: '11px 12px',
                              borderRadius: '12px',
                              backgroundColor: '#0D0E12',
                              border: '1px solid rgba(255, 255, 255, 0.08)',
                              minWidth: 0,
                            }}
                          >
                            <div
                              style={{
                                fontFamily: MONO,
                                fontSize: '9.5px',
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                color: '#71717A',
                                marginBottom: '4px',
                              }}
                            >
                              {metric.label}
                            </div>
                            <div
                              style={{
                                fontFamily: MONO,
                                fontSize: '13px',
                                fontWeight: 600,
                                color: metric.positive ? '#4ADE80' : '#FFFFFF',
                                wordBreak: 'break-word',
                              }}
                            >
                              {metric.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Right Column: Live Video Frame Stage + Touch-Friendly Sub-Frame Switcher */}
                    <div style={{ minWidth: 0 }}>
                      {step.frames.length > 1 && (
                        <div style={{ marginBottom: '12px' }}>
                          <div className="svx-subtabs">
                            {step.frames.map((fr, fIdx) => {
                              const isSelected = fIdx === activeIdx;
                              return (
                                <button
                                  key={fr.src}
                                  type="button"
                                  onClick={() =>
                                    setStepFrameIdx((prev) => ({ ...prev, [step.id]: fIdx }))
                                  }
                                  style={{
                                    padding: '7px 13px',
                                    borderRadius: '999px',
                                    border: isSelected
                                      ? '1px solid #FFFFFF'
                                      : '1px solid rgba(255, 255, 255, 0.14)',
                                    backgroundColor: isSelected ? '#FFFFFF' : 'rgba(255, 255, 255, 0.03)',
                                    color: isSelected ? '#060608' : '#A1A1AA',
                                    fontFamily: MONO,
                                    fontSize: '10.5px',
                                    fontWeight: isSelected ? 700 : 500,
                                    letterSpacing: '0.05em',
                                    cursor: 'pointer',
                                    whiteSpace: 'nowrap',
                                    transition: 'all 0.2s ease',
                                  }}
                                >
                                  {fr.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <FrameStage
                        frame={currentFrame}
                        theme="dark"
                        onZoom={setLightboxFrame}
                      />

                      {step.frames.length > 1 && (
                        <div
                          style={{
                            marginTop: '12px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '12px',
                          }}
                        >
                          <span
                            style={{
                              fontFamily: MONO,
                              fontSize: '10.5px',
                              color: '#71717A',
                              letterSpacing: '0.08em',
                            }}
                          >
                            FRAME {activeIdx + 1} / {step.frames.length}
                          </span>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button
                              type="button"
                              aria-label="Previous frame"
                              onClick={() =>
                                setStepFrameIdx((prev) => ({
                                  ...prev,
                                  [step.id]: (activeIdx - 1 + step.frames.length) % step.frames.length,
                                }))
                              }
                              style={{
                                minHeight: '36px',
                                padding: '0 14px',
                                borderRadius: '999px',
                                border: '1px solid rgba(255, 255, 255, 0.14)',
                                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                                color: '#E4E4E7',
                                fontFamily: MONO,
                                fontSize: '11px',
                                cursor: 'pointer',
                              }}
                            >
                              ← Prev
                            </button>
                            <button
                              type="button"
                              aria-label="Next frame"
                              onClick={() =>
                                setStepFrameIdx((prev) => ({
                                  ...prev,
                                  [step.id]: (activeIdx + 1) % step.frames.length,
                                }))
                              }
                              style={{
                                minHeight: '36px',
                                padding: '0 14px',
                                borderRadius: '999px',
                                border: '1px solid rgba(255, 255, 255, 0.14)',
                                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                                color: '#E4E4E7',
                                fontFamily: MONO,
                                fontSize: '11px',
                                cursor: 'pointer',
                              }}
                            >
                              Next →
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ACT V · PHILOSOPHY & OFFICIAL GLYNNE CLOSING                          */}
      {/* ===================================================================== */}
      <section
        className="svx-section-pad"
        style={{
          width: '100%',
          backgroundColor: '#070709',
          color: '#FFFFFF',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div className="svx-container">
          <div className="svx-grid-2" style={{ marginBottom: '56px' }}>
            <div className="svx-desktop-swap-media">
              <FrameStage
                frame={{
                  src: '/SERVEX/frames/frame-33-el-copilot-philosophy.jpg',
                  label: '33 · Exclusive Copilot Philosophy',
                  caption: 'Not a replacement. The machine absorbs operational noise; your team keeps judgment, calm, and vision.',
                  timestamp: '08:38',
                }}
                theme="dark"
                onZoom={setLightboxFrame}
              />
            </div>
            <div className="svx-desktop-swap-text">
              <div
                style={{
                  fontFamily: MONO,
                  fontSize: '10.5px',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: '#71717A',
                  marginBottom: '12px',
                }}
              >
                ENGINEERING PHILOSOPHY · GLYNNE S.A.S.
              </div>
              <h2
                style={{
                  fontSize: 'clamp(26px, 3.8vw, 48px)',
                  fontWeight: 400,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.08,
                  color: '#FFFFFF',
                  margin: '0 0 16px 0',
                }}
              >
                Not a replacement. Your team’s exclusive copilot.
              </h2>
              <p style={{ fontSize: '15px', lineHeight: 1.65, color: '#A1A1AA', margin: '0 0 24px 0' }}>
                At GLYNNE S.A.S., we engineer deterministic AI systems to amplify domain experts.
                ALYSA absorbs the repetitive XML parsing, price reconciliation, and audit
                reporting—so Servex engineers stay focused on speed, accuracy, and architectural
                judgment.
              </p>
              <div className="svx-cta-row">
                <a
                  href="https://servexcopilot.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="svx-pill-btn"
                  style={{
                    padding: '13px 24px',
                    borderRadius: '999px',
                    backgroundColor: '#FFFFFF',
                    color: '#070709',
                    border: '1px solid #FFFFFF',
                    fontSize: '14px',
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  Open SERVEXCOPILOT ↗
                </a>
                <a
                  href="https://servex-us.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="svx-pill-btn"
                  style={{
                    padding: '13px 24px',
                    borderRadius: '999px',
                    backgroundColor: 'transparent',
                    color: '#FFFFFF',
                    border: '1px solid rgba(255, 255, 255, 0.22)',
                    fontSize: '14px',
                    fontWeight: 500,
                    textDecoration: 'none',
                  }}
                >
                  Visit SERVEX US ↗
                </a>
                <button
                  type="button"
                  className="svx-pill-btn"
                  onClick={() => router.push('/AX_chat')}
                  style={{
                    padding: '13px 24px',
                    borderRadius: '999px',
                    backgroundColor: 'transparent',
                    color: '#A1A1AA',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    fontSize: '14px',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  Build with GLYNNE →
                </button>
              </div>
            </div>
          </div>

          {/* Closing Signature Frame */}
          <div style={{ maxWidth: '760px', margin: '0 auto', textAlign: 'center' }}>
            <FrameStage
              frame={{
                src: '/SERVEX/frames/frame-34-el-outro.jpg',
                label: '34 · GLYNNE S.A.S.',
                caption: 'Servex Copilot powered by ALYSA — engineered by GLYNNE S.A.S.',
                timestamp: '08:50',
              }}
              theme="dark"
              onZoom={setLightboxFrame}
            />
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* FULL-SCREEN MOBILE-FRIENDLY HD FRAME LIGHTBOX                         */}
      {/* ===================================================================== */}
      {lightboxFrame && (
        <div
          role="dialog"
          aria-modal="true"
          className="svx-lightbox-backdrop"
          onClick={() => setLightboxFrame(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            backgroundColor: 'rgba(5, 5, 7, 0.94)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            cursor: 'zoom-out',
            overscrollBehavior: 'contain',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '1360px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              cursor: 'default',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
              }}
            >
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: '11px',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: '#E4E4E7',
                  lineHeight: 1.4,
                }}
              >
                {lightboxFrame.label} · {lightboxFrame.timestamp}
              </span>
              <button
                type="button"
                onClick={() => setLightboxFrame(null)}
                style={{
                  minHeight: '40px',
                  padding: '0 16px',
                  borderRadius: '999px',
                  border: '1px solid rgba(255, 255, 255, 0.24)',
                  backgroundColor: 'rgba(255, 255, 255, 0.10)',
                  color: '#FFFFFF',
                  fontFamily: MONO,
                  fontSize: '11px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                Close ✕
              </button>
            </div>
            <img
              src={lightboxFrame.src}
              alt={lightboxFrame.label}
              style={{
                width: '100%',
                maxHeight: '76vh',
                objectFit: 'contain',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                backgroundColor: '#000000',
              }}
            />
            <p
              style={{
                margin: 0,
                fontSize: '13.5px',
                lineHeight: 1.5,
                color: '#A1A1AA',
                textAlign: 'center',
              }}
            >
              {lightboxFrame.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
