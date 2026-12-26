'use client';

import React from 'react';
import { FiCpu, FiShield, FiCode, FiLock } from 'react-icons/fi';
import { HairlineMapScene2 } from '@/app/Methodology/components/harness_ai_video/compositions/elevenlabs/HairlineMapScenes';
import { MONO_FONT, SecurityRemotionPreview, useSecurityThemeTokens } from './SecurityThemePrimitives';

const TIERS = [
  {
    step: '01 // REASONING LAYER',
    title: 'Intelligence',
    verbs: 'Understand · Reason · Decide · Orchestrate',
    desc: 'LLMs interpret user intent, map disparate vendor schemas, and propose structured tool invocations—never modifying raw production databases directly.',
    icon: <FiCpu size={18} />,
    highlighted: false,
  },
  {
    step: '02 // GLYNNE HARNESS',
    title: 'Control Plane',
    verbs: 'Context · Permissions · Policies · Pre-Audit',
    desc: 'GLYNNE evaluates identity scope, filters outgoing context, enforces deterministic numeric thresholds, and gates high-risk actions on human sign-off.',
    icon: <FiShield size={18} />,
    highlighted: true,
  },
  {
    step: '03 // EXECUTION ENGINE',
    title: 'Deterministic Software',
    verbs: 'Calculate · Validate · Diff · Commit',
    desc: 'Typed parsers and algebraic engines perform exact arithmetic, validate OFDA/SQL schemas, and commit surgical diffs with zero hallucination drift.',
    icon: <FiCode size={18} />,
    highlighted: false,
  },
];

export default function SecurityArchitecture() {
  const { textColor, subtextColor, borderLine, borderStrong, cardBg, accentBg, accentFg, terminalBg } =
    useSecurityThemeTokens();

  return (
    <section
      id="security-architecture"
      className="security-section-pad"
      style={{
        width: '100%',
        boxSizing: 'border-box',
        padding: '5rem clamp(20px, 4.5vw, 64px)',
        borderBottom: `1px solid ${borderLine}`,
        position: 'relative',
        zIndex: 10,
      }}
    >
      <style>{`
        .sec-arch-split {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
          gap: 2.5rem;
          align-items: start;
        }
        @media (max-width: 960px) {
          .sec-arch-split {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        <div style={{ maxWidth: '780px', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: '10.5px',
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: subtextColor,
              textTransform: 'uppercase',
            }}
          >
            02 // SEPARATION OF CONCERNS &amp; CONTEXT FIREWALL
          </span>
          <h2
            style={{
              margin: 0,
              fontSize: 'clamp(24px, 3.2vw, 38px)',
              fontWeight: 500,
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
              color: textColor,
            }}
          >
            AI decides. Deterministic software executes.
          </h2>
          <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, fontWeight: 300, color: subtextColor }}>
            We decouple probabilistic language reasoning from deterministic runtime execution so models can orchestrate complex enterprise workflows without ever becoming unchecked system administrators.
          </p>
        </div>

        <div className="sec-arch-split">
          {/* Left: 3 Architectural Tiers */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {TIERS.map((tier) => (
              <div
                key={tier.step}
                style={{
                  padding: '24px',
                  borderRadius: '14px',
                  border: `1px solid ${tier.highlighted ? borderStrong : borderLine}`,
                  backgroundColor: tier.highlighted ? accentBg : cardBg,
                  color: tier.highlighted ? accentFg : textColor,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: '10px',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      opacity: tier.highlighted ? 0.8 : 0.65,
                    }}
                  >
                    {tier.step}
                  </span>
                  {tier.icon}
                </div>
                <div style={{ fontSize: '20px', fontWeight: 600, letterSpacing: '-0.02em' }}>{tier.title}</div>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: '10.5px',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    opacity: tier.highlighted ? 0.85 : 0.72,
                  }}
                >
                  {tier.verbs}
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: '13.5px',
                    lineHeight: 1.6,
                    fontWeight: 300,
                    opacity: tier.highlighted ? 0.92 : 0.8,
                  }}
                >
                  {tier.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Right: Remotion Live Architecture Visual + Context Firewall Inspector */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <SecurityRemotionPreview
              SceneComponent={HairlineMapScene2}
              durationInFrames={360}
              badge="ARCHITECTURAL TOPOLOGY"
              caption="CONTEXT FIREWALL"
            />

            <div
              style={{
                borderRadius: '14px',
                border: `1px solid ${borderStrong}`,
                backgroundColor: terminalBg,
                color: '#f4f4f5',
                padding: '20px',
                fontFamily: MONO_FONT,
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '10px', color: '#a1a1aa' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#ffffff', fontWeight: 700 }}>
                  <FiLock size={12} /> CONTEXT FIREWALL FILTERING
                </span>
                <span>ZERO RAW DUMP</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '11px' }}>
                <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <div style={{ color: '#f87171', fontSize: '9.5px', fontWeight: 700, marginBottom: '6px' }}>
                    BLOCKED AT BOUNDARY
                  </div>
                  <div style={{ color: '#a1a1aa', lineHeight: 1.55 }}>
                    ✕ Raw SQL credentials<br />
                    ✕ Unrelated ERP tables<br />
                    ✕ Unscoped PII records
                  </div>
                </div>

                <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.28)' }}>
                  <div style={{ color: '#4ade80', fontSize: '9.5px', fontWeight: 700, marginBottom: '6px' }}>
                    SCOPED CONTEXT PASSED
                  </div>
                  <div style={{ color: '#e4e4e7', lineHeight: 1.55 }}>
                    ✓ Order #4812 / SKU Node<br />
                    ✓ Policy Schema Rules<br />
                    ✓ Signed Session Role
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
