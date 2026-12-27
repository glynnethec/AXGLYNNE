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
  FiDatabase,
  FiSliders,
  FiServer,
  FiCheckCircle,
  FiArrowRight,
  FiArrowUpRight,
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
      icon: <FiLayers style={{ color: textColor }} size={17} />,
      title: 'Software Architecture',
      desc: 'Designing modular, maintainable, and scalable software foundations for enterprise systems.',
    },
    {
      icon: <FiTerminal style={{ color: textColor }} size={17} />,
      title: 'Enterprise Automation',
      desc: 'Transforming complex manual workflows, legacy databases, and file operations into controlled pipelines.',
    },
    {
      icon: <FiCpu style={{ color: textColor }} size={17} />,
      title: 'AI Systems Engineering',
      desc: 'Integrating applied AI into production software with clear operational boundaries and measurable utility.',
    },
    {
      icon: <FiShield style={{ color: textColor }} size={17} />,
      title: 'MCP & Agent Orchestration',
      desc: 'Building Model Context Protocol tool harnesses where AI coordinates authorized software operations.',
    },
    {
      icon: <FiDatabase style={{ color: textColor }} size={17} />,
      title: 'Data Engineering',
      desc: 'Structuring SQL, PostgreSQL, XML, and vectorized catalog pipelines for reliable data transformation.',
    },
    {
      icon: <FiSliders style={{ color: textColor }} size={17} />,
      title: 'Model Integration & Fine-Tuning',
      desc: 'Working with OpenAI, Gemini, Groq, and Open-Weights models including QLoRA adaptation workflows.',
    },
    {
      icon: <FiServer style={{ color: textColor }} size={17} />,
      title: 'Infrastructure & Deployment',
      desc: 'Deploying cloud and local AI environments across AWS, GCP, Ollama, vLLM, and private servers.',
    },
    {
      icon: <FiCheckCircle style={{ color: textColor }} size={17} />,
      title: 'Software Quality & Validation',
      desc: 'Enforcing deterministic validation, schema checks, pre-audits, and human-led engineering review.',
    },
  ];

  const selectedProjects = [
    {
      title: 'SERVEXCOPILOT × ALYSA',
      desc: 'Enterprise catalog automation and AI harness engineering.',
      href: '/case-studies/servex',
      cta: 'View Case Study',
    },
    {
      title: 'GLYNNE HARNESS',
      desc: 'Controlled AI orchestration and execution architecture.',
      href: '/Methodology',
      cta: 'View Methodology',
    },
    {
      title: 'GLYNNE Claude Free',
      desc: 'Open-source MIT gateway (glynne-claude-free) connecting Claude Code CLI to free-tier AI models.',
      href: '/tools/glynne-claude-free',
      cta: 'View Documentation',
    },
    {
      title: 'AX-FIT',
      desc: 'Hardware evaluation for local AI and open-weights models.',
      href: '/tools/glynne-ax-fit',
      cta: 'View Documentation',
    },
    {
      title: 'GLYNNE AI-Offline',
      desc: 'Local AI execution and offline model deployment.',
      href: '/tools/glynne-ai-offline',
      cta: 'View Documentation',
    },
  ];

  const socialLinks = [
    {
      href: 'https://www.linkedin.com/in/alexander-quiroga-a992452b4/',
      label: 'LinkedIn (Alexander)',
      primary: true,
    },
    {
      href: 'https://www.linkedin.com/company/axglynne/',
      label: 'AXGLYNNE LinkedIn',
      primary: false,
    },
    {
      href: 'https://github.com/AXGLYNNE',
      label: 'GitHub (AXGLYNNE)',
      primary: false,
    },
    {
      href: 'https://www.crunchbase.com/organization/axglynne',
      label: 'Crunchbase',
      primary: false,
    },
    {
      href: 'https://clutch.co/profile/axglynne',
      label: 'Clutch',
      primary: false,
    },
    {
      href: 'https://www.youtube.com/@AXGLYNNE',
      label: 'YouTube (@AXGLYNNE)',
      primary: false,
    },
    {
      href: 'https://www.instagram.com/axglynne/',
      label: 'Instagram (@axglynne)',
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
                  margin: '0 0 12px 0',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                Founder &amp; CEO · Software Architect · AI Engineering Lead
              </h2>

              <p
                style={{
                  margin: '0 0 22px 0',
                  fontSize: '14.5px',
                  lineHeight: 1.6,
                  color: subtextColor,
                  fontWeight: 300,
                  maxWidth: '680px',
                }}
              >
                Founder &amp; CEO of <strong style={{ color: textColor, fontWeight: 500 }}>GLYNNE S.A.S. (AXGLYNNE · NIT 901966512)</strong>, leading deterministic AI Harness engineering, custom enterprise AI processes (proven in production with SERVEXCOPILOT for servex-us.com), and our complementary open-source AI R&amp;D ecosystem.
              </p>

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
              <strong style={{ color: textColor, fontWeight: 500 }}>Alexander Quiroga</strong> is the founder and technology leader behind <strong style={{ color: textColor, fontWeight: 500 }}>GLYNNE S.A.S. (NIT 901966512, Colombia)</strong>. With more than nine years of experience in software engineering, he leads the architecture of deterministic AI Harness systems and mission-critical enterprise automation—including <strong style={{ color: textColor, fontWeight: 500 }}>SERVEXCOPILOT × ALYSA</strong> in live production for US firm <strong style={{ color: textColor, fontWeight: 500 }}>SERVEX US (servex-us.com)</strong>.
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
              His engineering model separates probabilistic language reasoning from deterministic software execution via Model Context Protocol (MCP) boundaries, strict schema validation, and human-in-the-loop checkpoints. Alongside enterprise delivery, he directs AXGLYNNE&apos;s open-source R&amp;D contributions (<code style={{ color: textColor }}>glynne-claude-free</code>, <code style={{ color: textColor }}>glynne-ai-offline</code>, and <code style={{ color: textColor }}>glynne-ax-fit</code>).
            </p>
          </div>

          {/* Verifiable Corporate & Institutional Trust Strip */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '1rem',
              marginBottom: '44px',
            }}
          >
            {[
              {
                label: 'LEGAL ENTITY (COLOMBIA)',
                value: 'GLYNNE S.A.S. · NIT 901966512',
                href: 'https://www.informacolombia.com/directorio-empresas/informacion-empresa/glynne-sas',
                cta: 'Verify Registry',
              },
              {
                label: 'PRODUCTION ENTERPRISE PROOF',
                value: 'SERVEXCOPILOT (servex-us.com)',
                href: 'https://www.servexcopilot.com/',
                cta: 'Inspect Live System',
              },
              {
                label: 'INDEPENDENT DIRECTORIES',
                value: 'Clutch · Crunchbase · HuggingFace',
                href: 'https://clutch.co/profile/axglynne',
                cta: 'View Clutch Profile',
              },
              {
                label: 'VERIFIED OPEN-SOURCE CODE',
                value: 'GitHub & 3 MIT PyPI Packages',
                href: 'https://github.com/AXGLYNNE',
                cta: 'Inspect GitHub',
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  backgroundColor: cardBg,
                  border: `1px solid ${borderLine}`,
                  borderRadius: '4px',
                  padding: '16px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '8px',
                  textDecoration: 'none',
                }}
              >
                <span style={{ fontFamily: monoFont, fontSize: '10px', letterSpacing: '0.12em', color: subtextColor }}>
                  {item.label}
                </span>
                <span style={{ fontSize: '13.5px', fontWeight: 600, color: textColor }}>
                  {item.value}
                </span>
                <span style={{ fontFamily: monoFont, fontSize: '11px', color: subtextColor, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <span>{item.cta}</span>
                  <FiArrowUpRight size={11} />
                </span>
              </a>
            ))}
          </div>

          {/* Engineering Beyond Code (Philosophy) */}
          <div
            style={{
              backgroundColor: cardBg,
              border: `1px solid ${borderLine}`,
              borderRadius: '4px',
              padding: '28px',
              marginBottom: '44px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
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
              PHILOSOPHY // ENGINEERING BEYOND CODE
            </div>
            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(22px, 2.6vw, 30px)',
                fontWeight: 400,
                letterSpacing: '-0.02em',
                color: textColor,
              }}
            >
              Engineering Beyond Code
            </h2>
            <p style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.65, color: subtextColor, fontWeight: 300 }}>
              Alexander&apos;s vision is based on a simple principle: technology should not merely respond to instructions; it should help organizations operate more intelligently.
            </p>
            <p style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.65, color: subtextColor, fontWeight: 300 }}>
              By combining engineering expertise with AI-powered development and execution, he is building a model where human technical judgment directs increasingly capable automated systems.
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

          {/* Selected Engineering Projects */}
          <div style={{ marginBottom: '44px' }}>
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
              SELECTED ENGINEERING PROJECTS
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.25rem',
              }}
            >
              {selectedProjects.map((project) => (
                <Link
                  key={project.title}
                  href={project.href}
                  style={{
                    backgroundColor: cardBg,
                    border: `1px solid ${borderLine}`,
                    padding: '1.25rem',
                    borderRadius: '4px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '14px',
                    textDecoration: 'none',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 600, color: textColor }}>
                      {project.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: '12.5px', lineHeight: 1.55, color: subtextColor, fontWeight: 300 }}>
                      {project.desc}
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
                    <span>{project.cta}</span>
                    <FiArrowRight size={12} />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Building GLYNNE (Growth Vision) */}
          <div
            style={{
              backgroundColor: cardBg,
              border: `1px solid ${borderLine}`,
              borderRadius: '4px',
              padding: '28px',
              marginBottom: '44px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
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
              LONG-TERM VISION // SCALABLE ORGANIZATION
            </div>
            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(22px, 2.6vw, 30px)',
                fontWeight: 400,
                letterSpacing: '-0.02em',
                color: textColor,
              }}
            >
              Building GLYNNE
            </h2>
            <p style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.65, color: subtextColor, fontWeight: 300 }}>
              The long-term vision is to evolve GLYNNE into a scalable engineering organization where specialized human expertise and AI-powered systems work together to deliver multiple complex projects simultaneously.
            </p>
            <p style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.65, color: subtextColor, fontWeight: 300 }}>
              As the company expands, new engineering specialists and collaborators will strengthen its technical and operational capabilities.
            </p>
          </div>

          {/* Technical Links & Repositories */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '36px',
              paddingBottom: '28px',
              borderBottom: `1px solid ${borderLine}`,
            }}
          >
            {[
              { label: 'GitHub Repositories (AXGLYNNE)', href: 'https://github.com/AXGLYNNE' },
              { label: 'PyPI: glynne-claude-free', href: 'https://pypi.org/project/glynne-claude-free/' },
              { label: 'PyPI: glynne-ax-fit', href: 'https://pypi.org/project/glynne-ax-fit/' },
              { label: 'PyPI: glynne-ai-offline', href: 'https://pypi.org/project/glynne-ai-offline/' },
              { label: 'Hugging Face (AXGLYNNE-AI)', href: 'https://huggingface.co/AXGLYNNE-AI' },
              { label: 'Corporate Registry (NIT 901966512)', href: 'https://www.informacolombia.com/directorio-empresas/informacion-empresa/glynne-sas' },
              { label: 'Demo Videos (YouTube)', href: 'https://www.youtube.com/@AXGLYNNE' },
            ].map((ext) => (
              <a
                key={ext.href}
                href={ext.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 14px',
                  borderRadius: '4px',
                  border: `1px solid ${borderLine}`,
                  backgroundColor: cardBg,
                  fontFamily: monoFont,
                  fontSize: '11.5px',
                  color: textColor,
                  textDecoration: 'none',
                }}
              >
                <span>{ext.label}</span>
                <FiArrowUpRight size={12} />
              </a>
            ))}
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
