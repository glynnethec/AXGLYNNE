'use client';

import React from 'react';
import Link from 'next/link';
import { useTheme } from '@/lib/ThemeContext';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCompass,
  FiCpu,
  FiUsers,
  FiCheckCircle,
  FiCode,
  FiDownload,
  FiBookOpen,
  FiLayers,
  FiMail,
} from 'react-icons/fi';

export default function HomeEngineeringTrustSection() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const textColor = isDark ? '#ffffff' : '#111111';
  const subtextColor = isDark ? '#a1a1aa' : '#52525b';
  const borderLine = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.12)';
  const cardBg = isDark ? 'rgba(18, 18, 22, 0.55)' : 'rgba(255, 255, 255, 0.65)';
  const monoFont = "'SF Mono', Monaco, 'Courier New', monospace";

  const modelColumns = [
    {
      icon: <FiCompass size={17} color={textColor} />,
      tag: '01 // HUMAN LEADERSHIP',
      title: 'Engineering Leadership',
      desc: 'Architecture, technical decisions, system design and quality control.',
    },
    {
      icon: <FiCpu size={17} color={textColor} />,
      tag: '02 // AI AMPLIFICATION',
      title: 'AI-Powered Execution',
      desc: 'Research, coding assistance, automation, testing and operational workflows.',
    },
    {
      icon: <FiUsers size={17} color={textColor} />,
      tag: '03 // ELASTIC DELIVERY',
      title: 'Scalable Collaboration',
      desc: 'Specialized human expertise and engineering partnerships incorporated as projects grow.',
    },
  ];

  const trustItems = [
    {
      icon: <FiCheckCircle size={15} color={textColor} />,
      title: 'SERVEX-US Production Case (servexcopilot.com)',
      desc: 'Live deterministic AI Harness engineered for SERVEX US (servex-us.com), compressing multi-week CET/XML catalog workflows into minutes.',
      href: '/case-studies/servex',
      external: false,
      cta: 'View Case Study',
    },
    {
      icon: <FiCode size={15} color={textColor} />,
      title: 'Verified Corporate Entity (NIT 901966512)',
      desc: 'GLYNNE S.A.S. is legally incorporated in Colombia with public corporate registry on Informa Colombia, Crunchbase, and Clutch.',
      href: 'https://www.informacolombia.com/directorio-empresas/informacion-empresa/glynne-sas',
      external: true,
      cta: 'Verify Registration',
    },
    {
      icon: <FiDownload size={15} color={textColor} />,
      title: 'Open-Source PyPI & GitHub Repositories',
      desc: 'Auditable MIT-licensed codebases on GitHub and PyPI: glynne-claude-free, glynne-ai-offline, and glynne-ax-fit.',
      href: 'https://github.com/AXGLYNNE',
      external: true,
      cta: 'Inspect GitHub',
    },
    {
      icon: <FiBookOpen size={15} color={textColor} />,
      title: 'Independent B2B Profiles (Clutch & Crunchbase)',
      desc: 'Verified B2B engineering company listings and leadership identity (Alexander Quiroga, 9+ years systems architecture).',
      href: 'https://clutch.co/profile/axglynne',
      external: true,
      cta: 'View Clutch Profile',
    },
    {
      icon: <FiLayers size={15} color={textColor} />,
      title: 'GLYNNE HARNESS Methodology & Security',
      desc: 'Audit-first deterministic execution, MCP tool gating, Ley 1581 compliance, and enterprise DPA governance.',
      href: '/Methodology',
      external: false,
      cta: 'View Methodology',
    },
    {
      icon: <FiMail size={15} color={textColor} />,
      title: 'Direct CEO & Engineering Channel',
      desc: 'Direct architecture assessment with founder Alexander Quiroga and engineering leadership for US and LATAM enterprises.',
      href: '/CEO_GLYNNE',
      external: false,
      cta: 'Meet Leadership & Contact',
    },
  ];

  return (
    <section
      id="engineering-model"
      className="engineering-trust-section"
      style={{
        width: '100%',
        boxSizing: 'border-box',
        borderTop: `1px solid ${borderLine}`,
        borderBottom: `1px solid ${borderLine}`,
        padding: '5rem clamp(20px, 4.5vw, 64px) 5.5rem clamp(20px, 4.5vw, 64px)',
        backgroundColor: 'transparent',
        overflow: 'hidden',
      }}
    >
      <style>{`
        @media (max-width: 700px) {
          .engineering-trust-section {
            padding: 3rem 1.15rem 3.25rem 1.15rem !important;
          }
          .engineering-trust-inner {
            gap: 2.25rem !important;
          }
        }
      `}</style>

      <div
        className="engineering-trust-inner"
        style={{
          width: '100%',
          maxWidth: '100%',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '4rem',
        }}
      >
        {/* PART 1: OUR ENGINEERING MODEL */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '860px' }}>
            <div
              style={{
                fontFamily: monoFont,
                fontSize: '11px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: subtextColor,
                fontWeight: 600,
              }}
            >
              OUR ENGINEERING MODEL
            </div>

            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(28px, 3.4vw, 44px)',
                fontWeight: 400,
                lineHeight: 1.12,
                letterSpacing: '-0.03em',
                color: textColor,
              }}
            >
              Human-Led Engineering. AI-Powered Execution.
            </h2>

            <p
              style={{
                margin: 0,
                fontSize: 'clamp(14.5px, 1.2vw, 16px)',
                lineHeight: 1.65,
                color: subtextColor,
                fontWeight: 300,
                maxWidth: '780px',
              }}
            >
              GLYNNE combines specialized engineering leadership with AI-powered development and execution systems.
              Our approach allows us to research, design, build, test, and evolve complex technological solutions
              through a controlled and scalable engineering workflow.
            </p>
          </div>

          {/* 3 Columns */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.25rem',
            }}
          >
            {modelColumns.map((col) => (
              <div
                key={col.title}
                style={{
                  backgroundColor: cardBg,
                  border: `1px solid ${borderLine}`,
                  borderRadius: '4px',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    fontFamily: monoFont,
                    fontSize: '10.5px',
                    letterSpacing: '0.12em',
                    color: subtextColor,
                  }}
                >
                  {col.tag}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {col.icon}
                  <h3
                    style={{
                      margin: 0,
                      fontSize: '15px',
                      fontWeight: 600,
                      color: textColor,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {col.title}
                  </h3>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: '13px',
                    lineHeight: 1.6,
                    color: subtextColor,
                    fontWeight: 300,
                  }}
                >
                  {col.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* PART 2: ENTERPRISE TRUST */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem',
            paddingTop: '3rem',
            borderTop: `1px solid ${borderLine}`,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '820px' }}>
            <div
              style={{
                fontFamily: monoFont,
                fontSize: '11px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: subtextColor,
                fontWeight: 600,
              }}
            >
              ENTERPRISE VERIFICATION &amp; PROOF
            </div>

            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(26px, 3vw, 38px)',
                fontWeight: 400,
                lineHeight: 1.15,
                letterSpacing: '-0.03em',
                color: textColor,
              }}
            >
              Built on Engineering. Proven Through Real Projects.
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1rem',
            }}
          >
            {trustItems.map((item) => {
              const cardStyle: React.CSSProperties = {
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
                border: `1px solid ${borderLine}`,
                borderRadius: '4px',
                padding: '1.25rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              };

              const inner = (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {item.icon}
                      <span style={{ fontSize: '13.5px', fontWeight: 600, color: textColor }}>
                        {item.title}
                      </span>
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', lineHeight: 1.55, color: subtextColor, fontWeight: 300 }}>
                      {item.desc}
                    </p>
                  </div>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontFamily: monoFont,
                      fontSize: '11px',
                      color: textColor,
                    }}
                  >
                    <span>{item.cta}</span>
                    {item.external ? <FiArrowUpRight size={12} /> : <FiArrowRight size={12} />}
                  </span>
                </>
              );

              return item.external ? (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  style={cardStyle}
                >
                  {inner}
                </a>
              ) : (
                <Link key={item.title} href={item.href} style={cardStyle}>
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
