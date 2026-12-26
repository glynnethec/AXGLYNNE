'use client';

import React from 'react';
import Link from 'next/link';
import { FiShield, FiArrowRight, FiArrowUpRight, FiCheck, FiLock, FiCpu } from 'react-icons/fi';
import { HairlineAiMcpScene } from '@/app/Methodology/components/harness_ai_video/compositions/elevenlabs/HairlineMapScenes';
import { MONO_FONT, SecurityRemotionPreview, useSecurityThemeTokens } from './SecurityThemePrimitives';

const METRICS = [
  { label: 'TRAINING RETENTION', value: 'ZERO', note: 'Never trains external public weights' },
  { label: 'ENCRYPTION STANDARD', value: 'AES-256', note: 'TLS 1.2/1.3 in transit · encrypted at rest' },
  { label: 'EXECUTION AUTHORITY', value: 'MCP GATE', note: 'AI reasons; verified code executes' },
  { label: 'SOVEREIGN RUNTIME', value: 'AIR-GAP', note: 'Local offline GGUF deployment ready' },
];

const HARNESS_GUARANTEES = [
  'Context Scoped & Scrubbed',
  'SSO Identity & Role Verification',
  'Hard-Coded Policy Guardrails',
  'Bounded Deterministic Tools',
  'Human Pre-Audit Sign-Off',
  'SHA-256 Cryptographic Trail',
];

export default function SecurityHero() {
  const { textColor, subtextColor, borderLine, borderStrong, cardBg, surfaceElevated, accentBg, accentFg } =
    useSecurityThemeTokens();

  return (
    <section
      id="security-overview"
      className="security-section-pad"
      style={{
        width: '100%',
        boxSizing: 'border-box',
        padding: '4rem clamp(20px, 4.5vw, 64px) 5rem clamp(20px, 4.5vw, 64px)',
        borderBottom: `1px solid ${borderLine}`,
        position: 'relative',
        zIndex: 10,
      }}
    >
      <style>{`
        .security-hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
          gap: 3rem;
          align-items: center;
        }
        .security-metrics-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1rem;
        }
        @media (max-width: 980px) {
          .security-hero-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .security-metrics-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 640px) {
          .security-section-pad {
            padding: 2.75rem 1.15rem 3.25rem 1.15rem !important;
          }
          .security-metrics-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '3.25rem' }}>
        <div className="security-hero-grid">
          {/* Left Narrative */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: '10.5px',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: textColor,
                  padding: '5px 11px',
                  borderRadius: '4px',
                  border: `1px solid ${borderStrong}`,
                  backgroundColor: surfaceElevated,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                }}
              >
                <FiShield size={12} />
                GLYNNE HARNESS // SECURITY ARCHITECTURE
              </span>
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: 'clamp(30px, 4vw, 52px)',
                fontWeight: 500,
                letterSpacing: '-0.035em',
                lineHeight: 1.08,
                color: textColor,
              }}
            >
              AI shouldn&apos;t have unrestricted access to your enterprise.
            </h1>

            <p
              style={{
                margin: 0,
                fontSize: 'clamp(14.5px, 1.3vw, 17px)',
                lineHeight: 1.65,
                fontWeight: 300,
                color: subtextColor,
                maxWidth: '640px',
              }}
            >
              Deploying artificial intelligence in mission-critical environments requires an engineering boundary between{' '}
              <strong style={{ color: textColor, fontWeight: 500 }}>probabilistic model reasoning</strong> and{' '}
              <strong style={{ color: textColor, fontWeight: 500 }}>deterministic system execution</strong>. AXGLYNNE
              enforces strict context firewalls, cryptographic tenant isolation, and verifiable audit trails across every workflow.
            </p>

            {/* Guarantees compact grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '8px 16px',
                padding: '14px 16px',
                borderRadius: '10px',
                border: `1px solid ${borderLine}`,
                backgroundColor: cardBg,
              }}
            >
              {HARNESS_GUARANTEES.map((item) => (
                <div
                  key={item}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '12.5px',
                    color: textColor,
                    fontWeight: 400,
                  }}
                >
                  <FiCheck size={13} color={textColor} style={{ flexShrink: 0 }} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', paddingTop: '4px' }}>
              <Link
                href="/contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 22px',
                  borderRadius: '999px',
                  backgroundColor: accentBg,
                  color: accentFg,
                  fontSize: '13px',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                <span>Request Security Assessment</span>
                <FiArrowRight size={14} />
              </Link>

              <Link
                href="/Methodology"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 20px',
                  borderRadius: '999px',
                  border: `1px solid ${borderStrong}`,
                  backgroundColor: 'transparent',
                  color: textColor,
                  fontSize: '13px',
                  fontWeight: 500,
                  textDecoration: 'none',
                }}
              >
                <span>Inspect HARNESS Methodology</span>
                <FiArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right: Live Remotion MCP Harness Control Plane Animation + Diagram */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <SecurityRemotionPreview
              SceneComponent={HairlineAiMcpScene}
              durationInFrames={360}
              badge="LIVE MCP CONTROL PLANE"
              caption="REASONING ≠ EXECUTION"
            />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr auto 1fr auto 1fr',
                gap: '8px',
                alignItems: 'center',
                padding: '14px 16px',
                borderRadius: '10px',
                border: `1px solid ${borderLine}`,
                backgroundColor: cardBg,
                fontFamily: MONO_FONT,
                fontSize: '10px',
              }}
            >
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: subtextColor, marginBottom: '3px' }}>01 // MODEL</div>
                <div style={{ color: textColor, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <FiCpu size={12} /> LLM ENGINE
                </div>
              </div>
              <span style={{ color: subtextColor }}>→</span>
              <div
                style={{
                  textAlign: 'center',
                  padding: '7px 8px',
                  borderRadius: '6px',
                  backgroundColor: accentBg,
                  color: accentFg,
                  fontWeight: 700,
                }}
              >
                GLYNNE GATE
              </div>
              <span style={{ color: subtextColor }}>→</span>
              <div style={{ textAlign: 'center' }}>
                <div style={{ color: subtextColor, marginBottom: '3px' }}>03 // TARGET</div>
                <div style={{ color: textColor, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <FiLock size={12} /> ENTERPRISE
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Posture Metric Strip */}
        <div className="security-metrics-grid">
          {METRICS.map((m) => (
            <div
              key={m.label}
              style={{
                padding: '18px 20px',
                borderRadius: '12px',
                border: `1px solid ${borderLine}`,
                backgroundColor: cardBg,
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              <span
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: '10px',
                  fontWeight: 700,
                  letterSpacing: '0.09em',
                  color: subtextColor,
                }}
              >
                {m.label}
              </span>
              <span
                style={{
                  fontSize: '24px',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: textColor,
                }}
              >
                {m.value}
              </span>
              <span style={{ fontSize: '12px', color: subtextColor, lineHeight: 1.4 }}>{m.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
