'use client';

import React from 'react';
import Link from 'next/link';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { MONO_FONT, useSecurityThemeTokens } from './SecurityThemePrimitives';

export default function SecurityClosing() {
  const { textColor, subtextColor, borderLine, borderStrong, cardBg, accentBg, accentFg } =
    useSecurityThemeTokens();

  return (
    <section
      id="security-closing"
      className="security-section-pad"
      style={{
        width: '100%',
        boxSizing: 'border-box',
        padding: '5.5rem clamp(20px, 4.5vw, 64px)',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div
        style={{
          maxWidth: '1120px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '2.5rem',
        }}
      >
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
          GLYNNE S.A.S. // AI SYSTEMS CONTROL ARCHITECTURE
        </span>

        <div style={{ maxWidth: '860px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2
            style={{
              margin: 0,
              fontSize: 'clamp(28px, 3.8vw, 46px)',
              fontWeight: 500,
              letterSpacing: '-0.035em',
              lineHeight: 1.1,
              color: textColor,
            }}
          >
            We don&apos;t build AI to take over your enterprise. We build the control plane that lets AI operate safely inside it.
          </h2>
          <p
            style={{
              margin: '0 auto',
              maxWidth: '720px',
              fontSize: 'clamp(14.5px, 1.4vw, 17px)',
              lineHeight: 1.65,
              fontWeight: 300,
              color: subtextColor,
            }}
          >
            Integrate reasoning, deterministic validation, and verifiable auditability under one unified architecture engineered by GLYNNE S.A.S.
          </p>
        </div>

        {/* Architectural Equation */}
        <div
          style={{
            width: '100%',
            padding: '22px',
            borderRadius: '14px',
            border: `1px solid ${borderLine}`,
            backgroundColor: cardBg,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            fontFamily: MONO_FONT,
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.06em',
          }}
        >
          <span style={{ padding: '10px 16px', borderRadius: '6px', border: `1px solid ${borderStrong}`, color: textColor }}>
            INTELLIGENCE
          </span>
          <span style={{ color: subtextColor }}>+</span>
          <span style={{ padding: '10px 16px', borderRadius: '6px', backgroundColor: accentBg, color: accentFg }}>
            MCP CONTROL
          </span>
          <span style={{ color: subtextColor }}>+</span>
          <span style={{ padding: '10px 16px', borderRadius: '6px', border: `1px solid ${borderLine}`, color: textColor }}>
            DETERMINISTIC SOFTWARE
          </span>
          <span style={{ color: subtextColor }}>+</span>
          <span style={{ padding: '10px 16px', borderRadius: '6px', border: `1px solid ${borderLine}`, color: textColor }}>
            SOVEREIGN DATA
          </span>
          <span style={{ color: subtextColor, fontSize: '16px' }}>=</span>
          <span style={{ padding: '10px 18px', borderRadius: '6px', border: '1px solid rgba(34,197,94,0.45)', backgroundColor: 'rgba(34,197,94,0.1)', color: '#22c55e' }}>
            TRUSTED AI SYSTEMS
          </span>
        </div>

        {/* Final Action Bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
          <Link
            href="/contact"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '13px 24px',
              borderRadius: '999px',
              backgroundColor: accentBg,
              color: accentFg,
              fontSize: '13.5px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            <span>Schedule Enterprise Architecture Review</span>
            <FiArrowRight size={14} />
          </Link>

          <Link
            href="/tools/glynne-ai-offline"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '13px 22px',
              borderRadius: '999px',
              border: `1px solid ${borderStrong}`,
              color: textColor,
              fontSize: '13.5px',
              fontWeight: 500,
              textDecoration: 'none',
            }}
          >
            <span>Explore Air-Gapped Local AI</span>
            <FiArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
