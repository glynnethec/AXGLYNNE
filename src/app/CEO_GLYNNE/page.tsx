'use client';

import React from 'react';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import Footer from '@/app/components/Footer';
import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from '@/lib/ThemeContext';
import {
  FiCpu,
  FiLayers,
  FiShield,
  FiTerminal,
  FiArrowRight,
  FiArrowLeft,
} from 'react-icons/fi';

export default function AlexanderQuirogaProfile() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const textColor = isDark ? '#ffffff' : '#111111';
  const subtextColor = isDark ? '#a1a1aa' : '#555555';
  const borderLine = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.12)';
  const cardBg = isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)';
  const monoFont = "'SF Mono', Monaco, 'Courier New', monospace";

  const competencies = [
    {
      icon: <FiTerminal style={{ color: textColor }} size={18} />,
      title: 'Deterministic AI Harnesses (MCP)',
      desc: 'Architecting strict software guardrails and Model Context Protocol tool harnesses so LLMs execute real operations with zero hallucinations.',
    },
    {
      icon: <FiLayers style={{ color: textColor }} size={18} />,
      title: 'B2B Process Audit & Automation',
      desc: 'Following the "Audit Before AI" methodology—transforming mission-critical ERP, XML, and back-office bottlenecks as proven in SERVEXcopilot × ALYSA.',
    },
    {
      icon: <FiCpu style={{ color: textColor }} size={18} />,
      title: 'Private QLoRA & Sovereign Weights',
      desc: 'Enabling enterprises and developers to fine-tune open-weights models on private data or deploy quantized GGUF weights air-gapped.',
    },
    {
      icon: <FiShield style={{ color: textColor }} size={18} />,
      title: 'Enterprise Software Infrastructure',
      desc: 'Over 9 years building scalable full-stack platforms, real-time voice/chat cores, and isolated GPU pipelines (Next.js, Python, FastAPI, NVIDIA NIM).',
    },
  ];

  const socialLinks = [
    {
      href: 'https://www.linkedin.com/in/alexander-quiroga-a992452b4/',
      label: 'LinkedIn (CEO)',
      primary: true,
    },
    {
      href: 'https://www.linkedin.com/company/glynne/posts/',
      label: 'GLYNNE LinkedIn',
      primary: false,
    },
    {
      href: 'https://www.instagram.com/axglynne/',
      label: 'Instagram (@axglynne)',
      primary: false,
    },
    {
      href: 'https://www.youtube.com/@AXGLYNNE',
      label: 'YouTube (@AXGLYNNE)',
      primary: false,
    },
  ];

  return (
    <BackgroundWrapper theme={theme}>
      <div
        className="ceo-page-root"
        style={{
          minHeight: '100vh',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          overflowX: 'hidden',
        }}
      >
        <div
          className="ceo-content-container"
          style={{
            flex: '1',
            maxWidth: '1120px',
            margin: '0 auto',
            padding: '132px clamp(20px, 4.5vw, 48px) 84px clamp(20px, 4.5vw, 48px)',
            width: '100%',
            position: 'relative',
            zIndex: 10,
            boxSizing: 'border-box',
          }}
        >
          {/* Top Bar: Back Link + Role Tag */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
              paddingBottom: '24px',
              marginBottom: '40px',
              borderBottom: `1px solid ${borderLine}`,
            }}
          >
            <Link
              href="/About"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: monoFont,
                fontSize: '12px',
                color: subtextColor,
                textDecoration: 'none',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                transition: 'color 0.2s ease',
              }}
              onMouseOver={(e) => (e.currentTarget.style.color = textColor)}
              onMouseOut={(e) => (e.currentTarget.style.color = subtextColor)}
            >
              <FiArrowLeft size={14} />
              <span>Back to About</span>
            </Link>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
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
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: isDark ? '#ffffff' : '#111111',
                }}
              />
              <span>FOUNDER &amp; CEO // +9 YEARS ENGINEERING</span>
            </div>
          </div>

          {/* Hero Profile Header */}
          <div
            className="ceo-hero-grid"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(24px, 4vw, 48px)',
              marginBottom: '48px',
              flexWrap: 'wrap',
            }}
          >
            <div
              className="ceo-avatar-wrap"
              style={{
                flex: '0 0 180px',
                width: '180px',
                height: '180px',
                borderRadius: '50%',
                overflow: 'hidden',
                border: `1px solid ${borderLine}`,
                boxShadow: isDark
                  ? '0 20px 50px rgba(0, 0, 0, 0.6)'
                  : '0 16px 40px rgba(0, 0, 0, 0.08)',
              }}
            >
              <Image
                src="/AlexanderCEO.png"
                alt="Alexander Quiroga"
                width={200}
                height={200}
                priority
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'grayscale(100%)',
                }}
              />
            </div>

            <div className="ceo-hero-info" style={{ flex: '1', minWidth: '280px' }}>
              <div
                style={{
                  fontFamily: monoFont,
                  fontSize: '11px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: subtextColor,
                  marginBottom: '10px',
                }}
              >
                GLYNNE S.A.S. × AX GLYNNE
              </div>
              <h1
                style={{
                  fontSize: 'clamp(32px, 4.5vw, 52px)',
                  fontWeight: 400,
                  color: textColor,
                  margin: '0 0 10px 0',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.08,
                }}
              >
                Alexander Quiroga
              </h1>
              <h2
                style={{
                  fontFamily: monoFont,
                  fontSize: '13px',
                  fontWeight: 500,
                  color: subtextColor,
                  margin: '0 0 24px 0',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                CEO, Software Architect &amp; Lead AI Researcher
              </h2>

              <div className="ceo-social-row" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {socialLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '9px 16px',
                      backgroundColor: item.primary
                        ? isDark
                          ? '#ffffff'
                          : '#111111'
                        : isDark
                          ? 'rgba(255, 255, 255, 0.04)'
                          : 'rgba(0, 0, 0, 0.03)',
                      color: item.primary
                        ? isDark
                          ? '#000000'
                          : '#ffffff'
                        : textColor,
                      border: item.primary ? 'none' : `1px solid ${borderLine}`,
                      fontSize: '12.5px',
                      fontWeight: item.primary ? 600 : 500,
                      borderRadius: '999px',
                      textDecoration: 'none',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Executive Narrative */}
          <div
            style={{
              borderTop: `1px solid ${borderLine}`,
              paddingTop: '40px',
              marginBottom: '44px',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '28px',
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: '15.5px',
                lineHeight: 1.7,
                color: subtextColor,
                fontWeight: 300,
              }}
            >
              <strong style={{ color: textColor, fontWeight: 500 }}>Alexander Quiroga</strong> is the Founder, CEO, and
              Lead AI Researcher behind <strong style={{ color: textColor, fontWeight: 500 }}>GLYNNE S.A.S.</strong> and{' '}
              <strong style={{ color: textColor, fontWeight: 500 }}>AX GLYNNE</strong>. With over 9 years leading
              high-stakes software engineering across North America and Latin America, his work focuses on replacing
              fragile AI wrappers with deterministic software architecture.
            </p>

            <p
              style={{
                margin: 0,
                fontSize: '15.5px',
                lineHeight: 1.7,
                color: subtextColor,
                fontWeight: 300,
              }}
            >
              Under his leadership, GLYNNE operates a dual model: custom B2B harness engineering—highlighted by the{' '}
              <strong style={{ color: textColor, fontWeight: 500 }}>SERVEXcopilot × ALYSA</strong> deployment that cut
              3-week catalog updates down to minutes—and an open R&amp;D ecosystem offering{' '}
              <strong style={{ color: textColor, fontWeight: 500 }}>Sub-API Gateways</strong>,{' '}
              <strong style={{ color: textColor, fontWeight: 500 }}>QLoRA Fine-Tuning</strong>, and local{' '}
              <strong style={{ color: textColor, fontWeight: 500 }}>GGUF</strong> weights.
            </p>
          </div>

          {/* 4-Card Architectural Competencies */}
          <div style={{ marginBottom: '48px' }}>
            <div
              style={{
                fontFamily: monoFont,
                fontSize: '11px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: subtextColor,
                marginBottom: '16px',
                fontWeight: 600,
              }}
            >
              CORE COMPETENCIES // ARCHITECTURAL FOCUS
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.25rem',
              }}
            >
              {competencies.map((item, idx) => (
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
                    transition: 'border-color 0.25s ease, transform 0.25s ease',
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
                        color: textColor,
                      }}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '12.5px',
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
          </div>

          {/* Thesis Quote */}
          <blockquote
            style={{
              borderLeft: `2px solid ${textColor}`,
              paddingLeft: '22px',
              margin: '0 0 44px 0',
              color: textColor,
              fontSize: 'clamp(16px, 1.5vw, 19px)',
              lineHeight: 1.6,
              fontWeight: 300,
              fontStyle: 'italic',
            }}
          >
            &ldquo;Technology is not a layer—it is an architecture. The software is the fortress; AI operates inside
            under strict deterministic control.&rdquo;
            <span
              style={{
                display: 'block',
                marginTop: '10px',
                fontSize: '13px',
                fontStyle: 'normal',
                fontFamily: monoFont,
                color: subtextColor,
                letterSpacing: '0.06em',
              }}
            >
              — ALEXANDER QUIROGA, CEO OF GLYNNE S.A.S.
            </span>
          </blockquote>

          {/* Action Links to Platform & Case Study */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <Link
              href="/Servex_solution"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '11px 20px',
                fontSize: '13px',
                fontWeight: 600,
                color: isDark ? '#000000' : '#ffffff',
                backgroundColor: isDark ? '#ffffff' : '#111111',
                borderRadius: '999px',
                textDecoration: 'none',
              }}
            >
              <span>Explore Servex × Alysa Case</span>
              <FiArrowRight size={14} />
            </Link>

            <Link
              href="/AX_voice"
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
              }}
            >
              <span>Talk to AX Voice</span>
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
              }}
            >
              <span>Schedule Architecture Session</span>
            </Link>
          </div>
        </div>

        <Footer />

        <style>{`
          @media (max-width: 700px) {
            .ceo-content-container {
              padding: 96px 18px 56px 18px !important;
            }
            .ceo-hero-grid {
              flex-direction: column !important;
              align-items: center !important;
              text-align: center !important;
              margin-bottom: 32px !important;
            }
            .ceo-avatar-wrap {
              flex: 0 0 140px !important;
              width: 140px !important;
              height: 140px !important;
            }
            .ceo-hero-info {
              min-width: 0 !important;
              width: 100% !important;
            }
            .ceo-social-row {
              justify-content: center !important;
            }
          }
        `}</style>
      </div>
    </BackgroundWrapper>
  );
}
