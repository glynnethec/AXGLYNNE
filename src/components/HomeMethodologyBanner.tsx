'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AbsoluteFill } from 'remotion';
import { Player } from '@remotion/player';
import { FiArrowUpRight, FiMessageSquare, FiCompass, FiShield, FiCpu, FiServer } from 'react-icons/fi';
import { HairlineIndustryRevolutionScene } from '@/app/Methodology/components/harness_ai_video/compositions/elevenlabs/HairlineMapScenes';

const DarkBackdropFrame: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: '#FFFFFF',
      filter: 'invert(1)',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
    }}
  >
    <div style={{ width: 1920, height: 1080, position: 'relative', overflow: 'hidden' }}>
      <HairlineIndustryRevolutionScene />
    </div>
  </AbsoluteFill>
);

export default function HomeMethodologyBanner() {
  const sectionRef = useRef<HTMLElement>(null);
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
    const el = sectionRef.current;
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

  const monoFont = "'SF Mono', Monaco, 'Courier New', monospace";

  return (
    <section
      ref={sectionRef}
      id="glynne-methodology-banner"
      style={{
        width: '100%',
        maxWidth: '100%',
        margin: '0',
        position: 'relative',
        minHeight: '78vh',
        backgroundColor: '#000000',
        color: '#f5f5f7',
        borderRadius: '0',
        borderTop: '1px solid rgba(255, 255, 255, 0.14)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
        padding: '0 clamp(20px, 4.5vw, 64px)',
        boxSizing: 'border-box',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Subtle Live Methodology Video Texture (Desktop >= 800px only) */}
      {isDesktop && hasEntered && (
        <div
          translate="no"
          className="notranslate"
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.08,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          <Player
            ref={playerRef}
            component={DarkBackdropFrame}
            durationInFrames={798}
            fps={30}
            compositionWidth={1920}
            compositionHeight={1080}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            autoPlay
            loop
            initiallyMuted
            controls={false}
            acknowledgeRemotionLicense
          />
        </div>
      )}

      {/* Atmospheric Diagonal Diffused Light Form (Poster centerpiece) */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '14%',
          left: '16%',
          width: '68%',
          height: '58%',
          background:
            'radial-gradient(ellipse 65% 24% at 50% 50%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.08) 45%, rgba(0,0,0,0) 78%)',
          transform: 'rotate(-36deg)',
          filter: 'blur(38px)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Editorial Hairline Grid: Vertical Line + Horizontal Line + Crosshair */}
      <div
        aria-hidden="true"
        className="hmb-desktop-axis"
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: '33%',
          width: '1px',
          backgroundColor: 'rgba(255, 255, 255, 0.16)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: '16%',
          height: '1px',
          backgroundColor: 'rgba(255, 255, 255, 0.14)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />
      {/* Crosshair (+) at intersection */}
      <div
        aria-hidden="true"
        className="hmb-desktop-axis"
        style={{
          position: 'absolute',
          left: 'calc(33% - 14px)',
          bottom: 'calc(16% - 14px)',
          width: '28px',
          height: '28px',
          pointerEvents: 'none',
          zIndex: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'rgba(255, 255, 255, 0.45)',
          fontFamily: monoFont,
          fontSize: '20px',
          fontWeight: 200,
        }}
      >
        +
      </div>

      {/* Top Editorial Bar */}
      <div
        className="hmb-topbar"
        style={{
          position: 'relative',
          zIndex: 4,
          display: 'grid',
          gridTemplateColumns: '33% 1fr auto',
          alignItems: 'start',
          padding: '28px clamp(20px, 3.5vw, 44px)',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '8px',
              border: '1px solid rgba(255, 255, 255, 0.28)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(255,255,255,0.04)',
            }}
          >
            <Image
              src="/GLYNNE.svg"
              alt="GLYNNE"
              width={24}
              height={24}
              style={{ width: '24px', height: '24px', filter: 'brightness(0) invert(1)' }}
            />
          </div>
          <span
            style={{
              fontFamily: monoFont,
              fontSize: '10px',
              letterSpacing: '0.16em',
              color: 'rgba(255,255,255,0.55)',
              textTransform: 'uppercase',
            }}
          >
            ENTERPRISE AI
          </span>
        </div>

        <div
          style={{
            fontFamily: monoFont,
            fontSize: '11px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'rgba(255, 255, 255, 0.72)',
            paddingLeft: '16px',
          }}
        >
          GLYNNE HARNESS — AUDIT BEFORE AI
        </div>

        <div
          style={{
            fontFamily: monoFont,
            fontSize: '11px',
            letterSpacing: '0.14em',
            color: 'rgba(255, 255, 255, 0.72)',
          }}
        >
          ©2026
        </div>
      </div>

      {/* Vertical Rotated Telemetry Label along the vertical axis */}
      <div
        aria-hidden="true"
        className="hmb-desktop-axis"
        style={{
          position: 'absolute',
          left: 'calc(33% - 16px)',
          top: '36px',
          transform: 'rotate(-90deg) translateX(-100%)',
          transformOrigin: 'top left',
          fontFamily: monoFont,
          fontSize: '10px',
          letterSpacing: '0.16em',
          color: 'rgba(255, 255, 255, 0.45)',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          zIndex: 4,
        }}
      >
        AUDIT → HARNESS → EXECUTION
      </div>

      {/* Centerpiece Editorial Headline + Commercial Statement */}
      <div
        className="hmb-center-grid"
        style={{
          position: 'relative',
          zIndex: 4,
          display: 'grid',
          gridTemplateColumns: '33% 1fr',
          alignItems: 'end',
          padding: '32px clamp(20px, 3.5vw, 44px) 48px',
          gap: '24px',
        }}
      >
        {/* Left column small credit/annotation */}
        <div className="hmb-left-col" style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingRight: '16px' }}>
          <span
            style={{
              fontFamily: monoFont,
              fontSize: '11px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'rgba(255, 255, 255, 0.75)',
            }}
          >
            BY GLYNNE S.A.S.
          </span>
          <p
            style={{
              fontSize: '13px',
              lineHeight: 1.55,
              color: 'rgba(255, 255, 255, 0.62)',
              margin: 0,
              maxWidth: '280px',
            }}
          >
            We audit your real-world processes, connect software and deterministic AI to your systems, and deliver end-to-end automation with deterministic guardrails and schema validation.
          </p>
        </div>

        {/* Right column bold poster headline */}
        <div className="hmb-right-col" style={{ paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h2
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 'clamp(28px, 4.1vw, 56px)',
              fontWeight: 400,
              lineHeight: 1.02,
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
              margin: 0,
              color: '#ffffff',
            }}
          >
            WHY MOST
            <br />
            COMPANIES
            <br />
            FAIL WITH
            <br />
            GENERIC AI.
          </h2>

          <p
            style={{
              fontSize: '15px',
              lineHeight: 1.6,
              color: 'rgba(255, 255, 255, 0.78)',
              maxWidth: '560px',
              margin: 0,
              fontWeight: 300,
            }}
          >
            <strong style={{ color: '#ffffff' }}>GLYNNE HARNESS</strong> is our proprietary engineering approach to building controlled AI execution environments. It connects models, business data, software tools, and operational rules through structured workflows, validation mechanisms, and permission-based execution—an internal architecture engineered for your enterprise rather than a generic off-the-shelf tool.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <Link
              href="/Methodology"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '11px 22px',
                borderRadius: '999px',
                backgroundColor: '#ffffff',
                color: '#0b0b0d',
                fontFamily: monoFont,
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              <span>View Methodology</span>
              <FiArrowUpRight size={14} />
            </Link>

            <Link
              href="/AX_chat_public"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '11px 20px',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.28)',
                backgroundColor: 'rgba(255,255,255,0.04)',
                color: '#ffffff',
                fontFamily: monoFont,
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              <FiMessageSquare size={13} />
              <span>Talk to AX Advisor</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 4-Card Editorial Architecture Grid (Servex / AX-FIT Style) */}
      <div
        style={{
          position: 'relative',
          zIndex: 4,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.25rem',
          padding: '0 clamp(20px, 3.5vw, 44px) 32px',
        }}
      >
        {[
          {
            icon: <FiCompass size={16} color="#ffffff" />,
            title: '01. Process Intelligence',
            desc: 'We audit your real-world ERP, database, and operational workflows before writing a single prompt—mapping deterministic boundaries and human-in-the-loop checkpoints.',
          },
          {
            icon: <FiCpu size={16} color="#ffffff" />,
            title: '02. Tool Orchestration',
            desc: 'Connects models, enterprise software tools, and business data through structured Model Context Protocol (MCP) pipelines engineered for each operational domain.',
          },
          {
            icon: <FiShield size={16} color="#ffffff" />,
            title: '03. Deterministic Validation',
            desc: 'Every action passes strict schema verification, comparative pre-audits, and programmatic guardrails before any mutation touches production systems.',
          },
          {
            icon: <FiServer size={16} color="#ffffff" />,
            title: '04. Governed Execution',
            desc: 'Permission-based execution with full auditability, role isolation, and flexible deployment across private cloud or on-premise infrastructure.',
          },
        ].map((item, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: 'rgba(12, 12, 14, 0.78)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              padding: '1.25rem',
              borderRadius: '4px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.38)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.14)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {item.icon}
              <h3 style={{ margin: 0, fontSize: '13px', fontWeight: 600, letterSpacing: '0.01em', color: '#ffffff' }}>
                {item.title}
              </h3>
            </div>
            <p style={{ margin: 0, fontSize: '12px', lineHeight: 1.55, color: 'rgba(255, 255, 255, 0.68)', fontWeight: 300 }}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom Editorial Footer Bar */}
      <div
        className="hmb-bottombar"
        style={{
          position: 'relative',
          zIndex: 4,
          display: 'grid',
          gridTemplateColumns: '33% 1fr auto',
          alignItems: 'center',
          padding: '22px clamp(20px, 3.5vw, 44px)',
          gap: '16px',
        }}
      >
        <span
          style={{
            fontFamily: monoFont,
            fontSize: '10px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'rgba(255, 255, 255, 0.55)',
          }}
        >
          GLYNNE ENGINEERING
        </span>

        <span
          style={{
            fontFamily: monoFont,
            fontSize: '10px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'rgba(255, 255, 255, 0.55)',
            paddingLeft: '16px',
          }}
        >
          PHASE II — AI HARNESS ARCHITECTURE
        </span>

        <Link
          href="/contact"
          style={{
            fontFamily: monoFont,
            fontSize: '10px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: '#ffffff',
            textDecoration: 'none',
          }}
        >
          SCHEDULE AUDIT ↗
        </Link>
      </div>

      <style>{`
        @media (max-width: 820px) {
          .hmb-desktop-axis {
            display: none !important;
          }
          .hmb-topbar,
          .hmb-bottombar {
            grid-template-columns: 1fr auto !important;
          }
          .hmb-topbar > div:nth-child(2),
          .hmb-bottombar > span:nth-child(2) {
            display: none !important;
          }
          .hmb-center-grid {
            grid-template-columns: 1fr !important;
            padding-top: 16px !important;
            padding-bottom: 36px !important;
          }
          .hmb-left-col {
            padding-right: 0 !important;
          }
          .hmb-right-col {
            padding-left: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
