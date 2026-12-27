'use client';

import React from 'react';
import Link from 'next/link';
import { useTheme } from '@/lib/ThemeContext';
import {
  FiCpu,
  FiDatabase,
  FiShield,
  FiFileText,
  FiArrowRight,
  FiTerminal,
} from 'react-icons/fi';

export default function ServexAlysaBanner() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const textColor = isDark ? '#ffffff' : '#111111';
  const subtextColor = isDark ? '#a1a1aa' : '#555555';
  const borderLine = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.12)';
  const cardBg = isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)';
  const monoFont = "'SF Mono', Monaco, 'Courier New', monospace";

  const pillars = [
    {
      icon: <FiCpu style={{ color: textColor }} size={18} />,
      title: 'Deterministic MCP Tool Harness',
      desc: 'Instead of letting an LLM guess raw code, GLYNNE built a Model Context Protocol harness where ALYSA executes real XML parsing, pricing math, and deterministic schema validation.',
    },
    {
      icon: <FiDatabase style={{ color: textColor }} size={18} />,
      title: 'Vectorized Matrix & Bulk Operations',
      desc: 'Replaces slow row-by-row .db3 and OFDA XML editing with an in-memory vectorized matrix—enabling mass SKU filtering, suffix rules, and pricing updates in seconds via natural language or Excel.',
    },
    {
      icon: <FiShield style={{ color: textColor }} size={18} />,
      title: 'Validated Catalog Pre-Audit',
      desc: 'Every modification passes a comparative structural pre-audit before deterministic XML injection, enforcing strict tag integrity and pre-compilation checks for Configura CET Designer.',
    },
    {
      icon: <FiFileText style={{ color: textColor }} size={18} />,
      title: '4 Automated Deliverables & RLS Vault',
      desc: 'Generates production-ready .XML, .XLSX, .CSV, and an 8-page executive .PDF audit report in one run—protected by Microsoft SSO and strict Row-Level Security.',
    },
  ];

  return (
    <section
      id="servex-alysa-case"
      className="servex-banner-section"
      style={{
        width: '100vw',
        maxWidth: '100vw',
        position: 'relative',
        left: '50%',
        right: '50%',
        marginLeft: '-50vw',
        marginRight: '-50vw',
        boxSizing: 'border-box',
        borderTop: `1px solid ${borderLine}`,
        borderBottom: `1px solid ${borderLine}`,
        padding: '5rem clamp(20px, 4.5vw, 64px) 5.5rem clamp(20px, 4.5vw, 64px)',
        backgroundColor: 'transparent',
        overflow: 'hidden',
      }}
    >
      <div
        className="servex-banner-inner"
        style={{
          width: '100%',
          maxWidth: '100%',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '3rem',
          boxSizing: 'border-box',
        }}
      >
        {/* 01. SERVEX × ALYSA BRANDING HEADER */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px',
            paddingBottom: '2rem',
            borderBottom: `1px solid ${borderLine}`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <Link
              href="/case-studies/servex"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '16px',
                textDecoration: 'none',
              }}
            >
              <img
                src="/servex_logo.svg"
                alt="Servex US"
                style={{
                  height: '24px',
                  width: 'auto',
                  objectFit: 'contain',
                  filter: isDark ? 'brightness(0) invert(1)' : 'none',
                }}
              />
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: '12px',
                  color: subtextColor,
                }}
              >
                ×
              </span>
              <img
                src="/alysa_wordmark_white.svg"
                alt="ALYSA"
                style={{
                  height: '32px',
                  width: 'auto',
                  objectFit: 'contain',
                  filter: isDark ? 'none' : 'invert(1)',
                }}
              />
            </Link>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div
                style={{
                  fontFamily: monoFont,
                  fontSize: '11px',
                  letterSpacing: '0.14em',
                  color: subtextColor,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                }}
              >
                FLAGSHIP ENTERPRISE DEPLOYMENT
              </div>
              <div
                style={{
                  fontSize: '14px',
                  color: textColor,
                  fontWeight: 500,
                  letterSpacing: '-0.01em',
                }}
              >
                AI Autonomous &amp; Yield System Architect — Built by GLYNNE
              </div>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 16px',
              borderRadius: '999px',
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.03)',
              border: `1px solid ${borderLine}`,
              fontFamily: monoFont,
              fontSize: '11px',
              color: subtextColor,
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.7)' : 'rgba(0, 0, 0, 0.6)',
              }}
            />
            <span>SERVEXCOPILOT × ALYSA // ENTERPRISE CATALOG AUTOMATION</span>
          </div>
        </div>

        {/* 02. EDITORIAL HEADLINE & HARNESS STORY + LARGE SERVEX LOGO ON RIGHT */}
        <div
          className="servex-editorial-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.35fr) minmax(280px, 0.75fr)',
            gap: 'clamp(24px, 4vw, 56px)',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: monoFont,
                fontSize: '11px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: subtextColor,
                fontWeight: 600,
              }}
            >
              <FiTerminal size={13} />
              <span>CUSTOM AI HARNESS // INDUSTRY BREAKTHROUGH</span>
            </div>

            <h2
              className="servex-editorial-title"
              style={{
                margin: 0,
                fontSize: 'clamp(28px, 3.4vw, 44px)',
                fontWeight: 400,
                lineHeight: 1.12,
                letterSpacing: '-0.03em',
                color: textColor,
              }}
            >
              Real Engineering. Measurable Business Impact.
            </h2>

            <p
              className="servex-editorial-desc"
              style={{
                margin: 0,
                fontSize: 'clamp(14.5px, 1.2vw, 16px)',
                lineHeight: 1.65,
                color: subtextColor,
                fontWeight: 300,
                maxWidth: '820px',
              }}
            >
              <strong style={{ color: textColor, fontWeight: 500 }}>SERVEXCOPILOT × ALYSA</strong> demonstrates how GLYNNE transforms complex catalog management operations through specialized AI agents, custom software architecture, and controlled automation workflows—replacing manual{' '}
              <code style={{ fontSize: '0.9em', color: textColor }}>.db3</code> and OFDA XML edits with governed execution.
            </p>
          </div>

          {/* Right Column: Large, Professional Servex Brand Showcase (Sin fondo) */}
          <Link
            href="/case-studies/servex"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
              padding: '16px 0',
              backgroundColor: 'transparent',
              border: 'none',
              textDecoration: 'none',
              transition: 'transform 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.03)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <img
              src="/servex_logo.svg"
              alt="Servex US"
              style={{
                width: 'min(360px, 90%)',
                height: 'auto',
                objectFit: 'contain',
                filter: isDark ? 'brightness(0) invert(1)' : 'none',
                opacity: 0.95,
              }}
            />
            <span
              style={{
                fontFamily: monoFont,
                fontSize: '10.5px',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: subtextColor,
                textAlign: 'center',
              }}
            >
              SERVEX US // 3 WEEKS → MINUTES
            </span>
          </Link>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .servex-editorial-grid {
              grid-template-columns: 1fr !important;
            }
          }
          @media (max-width: 700px) {
            .servex-banner-section {
              padding: 3rem 1.15rem 3.25rem 1.15rem !important;
            }
            .servex-banner-inner {
              gap: 1.75rem !important;
            }
            .servex-editorial-title {
              font-size: clamp(22px, 6.2vw, 28px) !important;
              line-height: 1.18 !important;
            }
            .servex-editorial-desc {
              font-size: 13.5px !important;
              line-height: 1.55 !important;
            }
            .servex-banner-section img[alt="Servex US"] {
              max-width: 210px !important;
            }
            .servex-banner-section img[alt="ALYSA"] {
              height: 24px !important;
            }
          }
        `}</style>

        {/* 02.5 MEASURABLE BUSINESS IMPACT INDICATORS */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
          }}
        >
          {[
            { metric: '3 weeks → minutes', label: 'Documented Workflow Turnaround' },
            { metric: '44+ SKUs', label: 'Published Test Case' },
            { metric: '4 deliverables', label: 'XML, XLSX, CSV & PDF' },
            { metric: '90%+ automation', label: 'Documented Pipeline Coverage' },
          ].map((stat) => (
            <div
              key={stat.metric}
              style={{
                backgroundColor: cardBg,
                border: `1px solid ${borderLine}`,
                borderRadius: '4px',
                padding: '1rem 1.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: 'clamp(16px, 1.8vw, 22px)',
                  fontWeight: 600,
                  color: textColor,
                  letterSpacing: '-0.02em',
                }}
              >
                {stat.metric}
              </span>
              <span
                style={{
                  fontSize: '12px',
                  color: subtextColor,
                  fontWeight: 300,
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* 03. 4-CARD ARCHITECTURE GRID */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {pillars.map((item, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: cardBg,
                border: `1px solid ${borderLine}`,
                padding: '1.25rem',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = isDark
                  ? 'rgba(255, 255, 255, 0.35)'
                  : 'rgba(0, 0, 0, 0.3)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = borderLine;
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {item.icon}
                <h3
                  style={{
                    margin: 0,
                    fontSize: '13px',
                    fontWeight: 600,
                    letterSpacing: '0.01em',
                    color: textColor,
                  }}
                >
                  {item.title}
                </h3>
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: '12px',
                  lineHeight: 1.55,
                  color: subtextColor,
                  fontWeight: 300,
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* 04. ACTION LINKS */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '14px',
            paddingTop: '0.5rem',
          }}
        >
          <Link
            href="/case-studies/servex"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '11px 20px',
              fontSize: '13px',
              fontWeight: 600,
              color: isDark ? '#000000' : '#ffffff',
              backgroundColor: isDark ? '#ffffff' : '#111111',
              border: `1px solid ${textColor}`,
              borderRadius: '999px',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
            }}
          >
            <span>Explore Servex × Alysa Case Study</span>
            <FiArrowRight size={14} />
          </Link>

          <Link
            href="/Methodology"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '11px 20px',
              fontSize: '13px',
              fontWeight: 500,
              color: textColor,
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)',
              border: `1px solid ${borderLine}`,
              borderRadius: '999px',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
            }}
          >
            <span>Our Harness Methodology</span>
            <FiArrowRight size={14} />
          </Link>

          <Link
            href="/contact"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '11px 20px',
              fontSize: '13px',
              fontWeight: 500,
              color: textColor,
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.03)',
              border: `1px solid ${borderLine}`,
              borderRadius: '999px',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
            }}
          >
            <span>Schedule Architecture Session</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
