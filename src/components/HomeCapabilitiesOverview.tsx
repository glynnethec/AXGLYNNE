'use client';

import React from 'react';
import Link from 'next/link';
import { useTheme } from '@/lib/ThemeContext';
import {
  FiArrowRight,
  FiLayers,
  FiCpu,
  FiTerminal,
  FiServer,
  FiSliders,
  FiDatabase,
  FiBarChart2,
} from 'react-icons/fi';

export default function HomeCapabilitiesOverview() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const textColor = isDark ? '#ffffff' : '#111111';
  const subtextColor = isDark ? '#a1a1aa' : '#52525b';
  const borderLine = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.12)';
  const cardBg = isDark ? 'rgba(18, 18, 22, 0.55)' : 'rgba(255, 255, 255, 0.65)';
  const monoFont = "'SF Mono', Monaco, 'Courier New', monospace";

  const capabilityBlocks = [
    {
      index: '01',
      icon: <FiLayers size={16} color={textColor} />,
      title: 'Enterprise Engineering',
      items: [
        'Custom AI Systems',
        'Business Automation',
        'AI Harness Architecture',
        'Enterprise Integrations',
      ],
      href: '/case-studies/servex',
      cta: 'Explore Enterprise Systems',
    },
    {
      index: '02',
      icon: <FiCpu size={16} color={textColor} />,
      title: 'AI Infrastructure & Research',
      items: [
        'QLoRA',
        'Unified AI Gateway',
        'Open-Weights',
        'Private AI Infrastructure',
      ],
      href: '/studio/qlora-fine-tuning',
      cta: 'Explore AI Infrastructure',
    },
    {
      index: '03',
      icon: <FiTerminal size={16} color={textColor} />,
      title: 'Developer Tools & Open Source (R&D)',
      items: [
        'glynne-claude-free',
        'glynne-ai-offline',
        'glynne-ax-fit (AX-FIT)',
        'MIT PyPI Packages',
      ],
      href: '/tools/glynne-claude-free',
      cta: 'Explore Open-Source Tools',
    },
  ];

  const techPlatforms = [
    {
      icon: <FiServer size={15} color={textColor} />,
      title: 'Unified AI API Gateway',
      desc: 'Generate isolated OpenAI-compatible Sub-APIs to integrate open-weights LLMs into enterprise software.',
      href: '/models_provider',
    },
    {
      icon: <FiSliders size={15} color={textColor} />,
      title: 'Custom QLoRA Fine-Tuning Studio',
      desc: 'Adapt open-weights models on your enterprise manuals and data while retaining dataset and adapter ownership.',
      href: '/studio/qlora-fine-tuning',
    },
    {
      icon: <FiDatabase size={15} color={textColor} />,
      title: 'Open-Weights Model Library',
      desc: 'Download quantized GGUF and Safetensors architectures for private cloud or air-gapped deployment.',
      href: '/Librarymodel',
    },
    {
      icon: <FiBarChart2 size={15} color={textColor} />,
      title: 'Model Catalog & Benchmarks',
      desc: 'Compare open-weights reasoning, throughput, and hardware compatibility across verified enterprise benchmarks.',
      href: '/ai-available',
    },
    {
      icon: <FiTerminal size={15} color={textColor} />,
      title: 'glynne-claude-free (PyPI CLI)',
      desc: 'Use Claude Code CLI free with Gemini 3.5, Nemotron 3.5 & OpenRouter :free with zero MITM.',
      href: '/tools/glynne-claude-free',
    },
    {
      icon: <FiTerminal size={15} color={textColor} />,
      title: 'glynne-ai-offline (PyPI CLI)',
      desc: 'Run local LLMs 100% offline in Python with auto hardware sizing (<=30% RAM/VRAM).',
      href: '/tools/glynne-ai-offline',
    },
    {
      icon: <FiTerminal size={15} color={textColor} />,
      title: 'glynne-ax-fit (PyPI CLI)',
      desc: 'Calculate exact GGUF VRAM requirements and tokens/sec before downloading open-weights models.',
      href: '/tools/glynne-ax-fit',
    },
  ];

  return (
    <section
      id="technology-capabilities"
      className="capabilities-overview-section"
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
          .capabilities-overview-section {
            padding: 3rem 1.15rem 3.25rem 1.15rem !important;
          }
          .capabilities-overview-inner {
            gap: 2rem !important;
          }
        }
      `}</style>

      <div
        className="capabilities-overview-inner"
        style={{
          width: '100%',
          maxWidth: '100%',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '3rem',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '840px' }}>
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
            <span>ARCHITECTURE &amp; PLATFORM STACK</span>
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
            Core Enterprise AI Harness Business &amp; Open-Source R&amp;D Stack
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
            Our core business is engineering deterministic AI Harness systems and custom enterprise AI processes—like{' '}
            <strong style={{ color: textColor, fontWeight: 500 }}>SERVEXCOPILOT for SERVEX US (servex-us.com)</strong>.
            To advance sovereign AI research, we complement our B2B engineering with open-source developer tools and
            public model infrastructure.
          </p>
        </div>

        {/* 3 Organized Capability Blocks */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {capabilityBlocks.map((block) => (
            <div
              key={block.index}
              style={{
                backgroundColor: cardBg,
                border: `1px solid ${borderLine}`,
                borderRadius: '4px',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.25rem',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {block.icon}
                    <h3
                      style={{
                        margin: 0,
                        fontSize: '15px',
                        fontWeight: 600,
                        color: textColor,
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {block.title}
                    </h3>
                  </div>
                  <span
                    style={{
                      fontFamily: monoFont,
                      fontSize: '11px',
                      color: subtextColor,
                    }}
                  >
                    {block.index}
                  </span>
                </div>

                <div
                  style={{
                    fontFamily: monoFont,
                    fontSize: '12px',
                    lineHeight: 1.7,
                    color: subtextColor,
                  }}
                >
                  {block.items.join(' · ')}
                </div>
              </div>

              <Link
                href={block.href}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '12.5px',
                  fontWeight: 500,
                  color: textColor,
                  textDecoration: 'none',
                }}
              >
                <span>{block.cta}</span>
                <FiArrowRight size={13} />
              </Link>
            </div>
          ))}
        </div>

        {/* 4 Core Technology Modules */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1rem',
          }}
        >
          {techPlatforms.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              style={{
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
                border: `1px solid ${borderLine}`,
                borderRadius: '4px',
                padding: '1.15rem 1.25rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '10px',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {item.icon}
                  <span style={{ fontSize: '13px', fontWeight: 600, color: textColor }}>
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
                <span>Open Module</span>
                <FiArrowRight size={12} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
