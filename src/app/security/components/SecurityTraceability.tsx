'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiActivity, FiFileText, FiArrowUpRight } from 'react-icons/fi';
import { MONO_FONT, useSecurityThemeTokens } from './SecurityThemePrimitives';

const FLIGHT_EVENTS = [
  { key: 'TIMESTAMP', val: '2026-12-26T18:14:09.412Z' },
  { key: 'TENANT', val: 'SERVEX-US (@servex-us.com · Microsoft SSO)' },
  { key: 'AGENT', val: 'ALYSA-XML-COMPILER-04' },
  { key: 'MODEL', val: 'Sovereign Router (Verified Deterministic Path)' },
  { key: 'CONTEXT', val: 'DWD.XML (7,771 lines · 68 SKUs · 95 FeatureRefs)' },
  { key: 'MCP TOOL', val: 'injectXML({ approvedChanges: 108, dryRun: true })' },
  { key: 'HEURISTICS', val: '100% Safe Catalog · 0 DOM Errors · 0 Negative Prices' },
  { key: 'SHA-256', val: '8646280E5C6B9375F4A2019C8D77E112' },
];

export default function SecurityTraceability() {
  const { textColor, subtextColor, borderLine, borderStrong, cardBg, surfaceElevated, terminalBg } =
    useSecurityThemeTokens();

  return (
    <section
      id="security-traceability"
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
        .sec-trace-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
          gap: 2.5rem;
          align-items: start;
        }
        .sec-audit-thumbs {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        @media (max-width: 960px) {
          .sec-trace-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        <div className="sec-trace-grid">
          {/* Left: Flight Recorder Cryptographic Log */}
          <div
            style={{
              borderRadius: '14px',
              border: `1px solid ${borderStrong}`,
              backgroundColor: terminalBg,
              color: '#e4e4e7',
              overflow: 'hidden',
              boxShadow: '0 24px 50px rgba(0, 0, 0, 0.25)',
            }}
          >
            <div
              style={{
                padding: '12px 18px',
                borderBottom: '1px solid rgba(255,255,255,0.12)',
                backgroundColor: 'rgba(255,255,255,0.03)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontFamily: MONO_FONT,
                fontSize: '10px',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', color: '#ffffff', fontWeight: 700 }}>
                <FiActivity size={13} color="#4ade80" /> IMMUTABLE FLIGHT RECORDER // PROC #8
              </span>
              <span style={{ color: '#4ade80' }}>STATUS: CERTIFIED</span>
            </div>

            <div
              style={{
                padding: '20px',
                fontFamily: MONO_FONT,
                fontSize: '11.5px',
                lineHeight: 1.75,
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              {FLIGHT_EVENTS.map((ev) => (
                <div
                  key={ev.key}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '110px 1fr',
                    gap: '12px',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    paddingBottom: '5px',
                  }}
                >
                  <span style={{ color: '#a1a1aa', fontSize: '10px' }}>{ev.key}</span>
                  <span style={{ color: ev.key === 'HEURISTICS' ? '#4ade80' : '#ffffff', wordBreak: 'break-word' }}>
                    {ev.val}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Explanation + Real Audit Report Artifacts from public/audit-report-pages */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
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
              05 // FULL CRYPTOGRAPHIC TRACEABILITY &amp; DELIVERABLE PROOF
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
              If an AI agent acts, every single cell change is provable.
            </h2>
            <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.65, fontWeight: 300, color: subtextColor }}>
              Every production execution emits an immutable telemetry trace alongside client-ready deliverables: signed XML output, diff CSV log, and an 8-page executive audit PDF stamped with a SHA-256 fingerprint—as deployed in production for Servex US Partners.
            </p>

            {/* Real Audit PDF Page Previews */}
            <div className="sec-audit-thumbs">
              {[
                { src: '/audit-report-pages/page-1.png', label: 'PAGE 01 // EXECUTIVE COVER' },
                { src: '/audit-report-pages/page-7.png', label: 'PAGE 07 // SHA-256 AUDIT & QR' },
              ].map((doc) => (
                <div
                  key={doc.src}
                  style={{
                    borderRadius: '10px',
                    border: `1px solid ${borderLine}`,
                    backgroundColor: cardBg,
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ position: 'relative', width: '100%', aspectRatio: '4 / 3', backgroundColor: '#ffffff' }}>
                    <Image
                      src={doc.src}
                      alt={doc.label}
                      fill
                      sizes="(max-width: 960px) 50vw, 240px"
                      style={{ objectFit: 'cover', objectPosition: 'top center' }}
                    />
                  </div>
                  <div
                    style={{
                      padding: '8px 10px',
                      borderTop: `1px solid ${borderLine}`,
                      backgroundColor: surfaceElevated,
                      fontFamily: MONO_FONT,
                      fontSize: '9.5px',
                      fontWeight: 700,
                      color: textColor,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <FiFileText size={11} />
                    <span>{doc.label}</span>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/case-studies/servex"
              style={{
                alignSelf: 'flex-start',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontFamily: MONO_FONT,
                fontSize: '11.5px',
                fontWeight: 700,
                color: textColor,
                textDecoration: 'underline',
              }}
            >
              <span>Inspect Production SERVEX Case Study</span>
              <FiArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
