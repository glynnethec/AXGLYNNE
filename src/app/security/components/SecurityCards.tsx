'use client';

import React from 'react';
import Link from 'next/link';
import { FiLock, FiShield, FiTerminal, FiActivity, FiArrowUpRight } from 'react-icons/fi';
import { MONO_FONT, useSecurityThemeTokens } from './SecurityThemePrimitives';

const PILLARS = [
  {
    code: '01',
    title: 'Tenant & Data Isolation',
    desc: 'Strict separation between proprietary company catalogs, ERP records, and external inference APIs. Zero cross-tenant state and zero external public weight training.',
    icon: <FiLock size={17} />,
  },
  {
    code: '02',
    title: 'Least-Privilege Enforcement',
    desc: 'Every autonomous agent is scoped to strictly whitelisted capabilities. Read, transform, and destructive write privileges are isolated at the MCP tool boundary.',
    icon: <FiShield size={17} />,
  },
  {
    code: '03',
    title: 'Controlled Deterministic Execution',
    desc: 'Language models never mutate state directly. All numeric calculations, XML diffs, and batch pricing shifts execute through deterministic software validators.',
    icon: <FiTerminal size={17} />,
  },
  {
    code: '04',
    title: 'Immutable Audit Observability',
    desc: 'Every operation generates timestamped diff logs, heuristic pass verdicts, and SHA-256 verification reports ready for enterprise security compliance.',
    icon: <FiActivity size={17} />,
  },
];

const COMPLIANCE_ITEMS = [
  {
    label: 'ENCRYPTION IN TRANSIT & AT REST',
    value: 'TLS 1.2 / 1.3 · AES-256',
    detail: 'All gateway payloads, tenant keys, and catalog artifacts are encrypted in transit and stored inside tenant-isolated environments.',
  },
  {
    label: 'COLOMBIAN DATA PROTECTION',
    value: 'Ley 1581 de 2012 · Decree 1074',
    detail: 'Documented data governance, habeas data controls, and explicit purpose limitation enforced by GLYNNE S.A.S. (NIT: 901966512).',
  },
  {
    label: 'INCIDENT & RETENTION GOVERNANCE',
    value: 'DPA · Configurable Retention',
    detail: 'Zero-retention inference modes alongside configurable enterprise log retention windows and dedicated incident response SLAs.',
  },
];

export default function SecurityCards() {
  const { textColor, subtextColor, borderLine, borderStrong, cardBg, surfaceElevated } =
    useSecurityThemeTokens();

  return (
    <section
      id="security-pillars"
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
        .sec-pillars-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1rem;
        }
        .sec-compliance-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1rem;
        }
        @media (max-width: 1024px) {
          .sec-pillars-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .sec-compliance-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 620px) {
          .sec-pillars-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        <div style={{ maxWidth: '820px', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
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
            06 // SECURITY BY DESIGN &amp; REGULATORY ALIGNMENT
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
            Security isn&apos;t bolted on later. It governs every layer from day one.
          </h2>
        </div>

        {/* 4 Core Pillars */}
        <div className="sec-pillars-grid">
          {PILLARS.map((card) => (
            <div
              key={card.code}
              style={{
                padding: '24px',
                borderRadius: '14px',
                border: `1px solid ${borderLine}`,
                backgroundColor: cardBg,
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: textColor }}>
                <span style={{ fontFamily: MONO_FONT, fontSize: '10.5px', fontWeight: 700, color: subtextColor }}>
                  PILLAR {card.code}
                </span>
                {card.icon}
              </div>
              <h3 style={{ margin: 0, fontSize: '17px', fontWeight: 600, color: textColor }}>{card.title}</h3>
              <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.6, color: subtextColor, fontWeight: 300 }}>
                {card.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Regulatory & Encryption Matrix */}
        <div className="sec-compliance-grid">
          {COMPLIANCE_ITEMS.map((item) => (
            <div
              key={item.label}
              style={{
                padding: '20px 22px',
                borderRadius: '12px',
                border: `1px solid ${borderStrong}`,
                backgroundColor: surfaceElevated,
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <span style={{ fontFamily: MONO_FONT, fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.09em', color: subtextColor }}>
                {item.label}
              </span>
              <div style={{ fontSize: '16px', fontWeight: 700, color: textColor }}>{item.value}</div>
              <p style={{ margin: 0, fontSize: '12.5px', lineHeight: 1.55, color: subtextColor }}>{item.detail}</p>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', fontFamily: MONO_FONT, fontSize: '11.5px' }}>
          <Link href="/privacy-policy" style={{ color: textColor, textDecoration: 'underline', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            Read Privacy &amp; Ley 1581 Governance <FiArrowUpRight size={12} />
          </Link>
          <Link href="/cookie-policy" style={{ color: subtextColor, textDecoration: 'underline', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            Inspect Storage &amp; Session Token Inventory <FiArrowUpRight size={12} />
          </Link>
        </div>
      </div>
    </section>
  );
}
