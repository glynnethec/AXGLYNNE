'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTheme } from '@/lib/ThemeContext';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiTerminal,
  FiCpu,
  FiLayers,
  FiActivity,
  FiDownloadCloud,
  FiCopy,
  FiCheck,
} from 'react-icons/fi';

export default function HomeAxFitBanner() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [copied, setCopied] = useState(false);

  const textColor = isDark ? '#ffffff' : '#111111';
  const subtextColor = isDark ? '#a1a1aa' : '#52525b';
  const borderLine = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.12)';
  const cardBg = isDark ? 'rgba(18, 18, 22, 0.55)' : 'rgba(255, 255, 255, 0.65)';
  const consoleBg = isDark ? 'rgba(10, 10, 14, 0.72)' : 'rgba(248, 249, 252, 0.85)';
  const monoFont = "'SF Mono', Monaco, 'Courier New', monospace";

  const installCmd = 'pipx install glynne-ax-fit';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(installCmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const pillars = [
    {
      icon: <FiCpu size={16} color={textColor} />,
      title: 'Deterministic Hardware & Bandwidth Audit',
      desc: 'Inspects CPU cores, SIMD extensions (NEON / AVX2), actual free RAM, Apple Metal / NVIDIA CUDA / AMD ROCm VRAM, and sustained memory bandwidth in GB/s.',
    },
    {
      icon: <FiLayers size={16} color={textColor} />,
      title: '30+ Open-Weights GGUF Evaluation',
      desc: 'Benchmarks your local machine against 30+ open-weights architectures (1B to 123B, dense and MoE) mapped to real .gguf files in /Librarymodel.',
    },
    {
      icon: <FiActivity size={16} color={textColor} />,
      title: 'Exact Mem% & Zero-OOM Fit Math',
      desc: 'Calculates Weights + KV Cache + Runtime Overhead across 4K–16K context windows, selecting optimal quantizations (Q8_0 to IQ1_M) without OOM crashes.',
    },
    {
      icon: <FiDownloadCloud size={16} color={textColor} />,
      title: '4. Official PyPI CLI & Ecosystem Bridge',
      desc: 'Install globally via pip or pipx, inspect local runtimes (Ollama / llama.cpp), export --json telemetry for CI/CD, or pull weights directly to disk.',
    },
  ];

  return (
    <section
      className="axfit-banner-section"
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
      <div
        className="axfit-banner-inner"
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
        {/* 01. GLYNNE × AX-FIT BRANDING HEADER */}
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
              href="/AXfit_hardware_evaluator"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '14px',
                textDecoration: 'none',
              }}
            >
              <img
                src="/logos/GLYNNE.svg"
                alt="GLYNNE"
                style={{
                  height: '28px',
                  width: 'auto',
                  objectFit: 'contain',
                  filter: isDark ? 'invert(1)' : 'none',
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
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: '14px',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  color: textColor,
                }}
              >
                AX-FIT
              </span>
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
                OPEN-SOURCE PYPI HARDWARE EVALUATOR
              </div>
              <div
                style={{
                  fontSize: '14px',
                  color: textColor,
                  fontWeight: 500,
                  letterSpacing: '-0.01em',
                }}
              >
                Local AI Capacity &amp; GGUF Quantization Auditor — Built by GLYNNE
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
            <span>GLYNNE-AX-FIT // PYPI v0.1.0 · MIT</span>
          </div>
        </div>

        {/* 02. EDITORIAL HEADLINE & STORY + MONOCHROME CONSOLE ON RIGHT */}
        <div
          className="axfit-editorial-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.25fr) minmax(300px, 0.95fr)',
            gap: 'clamp(24px, 4vw, 56px)',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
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
              <span>LOCAL INFERENCE ENGINEERING // ZERO-OOM WORKFLOW</span>
            </div>

            <h2
              className="axfit-editorial-title"
              style={{
                margin: 0,
                fontSize: 'clamp(28px, 3.4vw, 44px)',
                fontWeight: 400,
                lineHeight: 1.12,
                letterSpacing: '-0.03em',
                color: textColor,
              }}
            >
              Audit Your Hardware Capacity Before Deploying Open-Weights Models Locally
            </h2>

            <p
              className="axfit-editorial-desc"
              style={{
                margin: 0,
                fontSize: 'clamp(14.5px, 1.2vw, 16px)',
                lineHeight: 1.65,
                color: subtextColor,
                fontWeight: 300,
                maxWidth: '820px',
              }}
            >
              Engineering teams waste hours downloading multi-gigabyte model weights only to hit Out-Of-Memory crashes
              or unusable token speeds. <strong style={{ color: textColor, fontWeight: 500 }}>glynne-ax-fit</strong>{' '}
              is our official <strong style={{ color: textColor, fontWeight: 500 }}>PyPI</strong> command-line package (
              <code style={{ fontFamily: monoFont, fontSize: '0.9em', color: textColor }}>pip install glynne-ax-fit</code>
              ) that inspects your physical CPU, free RAM, GPU/Metal VRAM, and memory bandwidth—calculating exact{' '}
              <code style={{ fontFamily: monoFont, fontSize: '0.9em', color: textColor }}>.gguf</code> quantization fit
              and throughput before a single model is pulled.
            </p>

            {/* Monochrome Install Bar + Official Repo QR */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '14px',
                marginTop: '4px',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '10px 14px',
                  borderRadius: '4px',
                  border: `1px solid ${borderLine}`,
                  backgroundColor: consoleBg,
                  fontFamily: monoFont,
                  fontSize: '12.5px',
                  color: textColor,
                  minWidth: '270px',
                }}
              >
                <code>{installCmd}</code>
                <button
                  type="button"
                  onClick={handleCopy}
                  title="Copy install command"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: subtextColor,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    padding: '2px',
                  }}
                >
                  {copied ? <FiCheck size={14} color={textColor} /> : <FiCopy size={14} />}
                </button>
              </div>

              <a
                href="https://github.com/AXGLYNNE/AX-fit-aimodels"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '7px 12px 7px 7px',
                  borderRadius: '4px',
                  border: `1px solid ${borderLine}`,
                  backgroundColor: consoleBg,
                  textDecoration: 'none',
                  transition: 'border-color 0.2s ease',
                }}
              >
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    padding: '4px',
                    borderRadius: '3px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src="/qr_axfit_github.png"
                    alt="QR Code to AXGLYNNE/AX-fit-aimodels GitHub Repository"
                    style={{ width: '48px', height: '48px', display: 'block' }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', fontFamily: monoFont }}>
                  <span style={{ fontSize: '9.5px', letterSpacing: '0.12em', color: subtextColor, textTransform: 'uppercase' }}>
                    SCAN OFFICIAL REPO
                  </span>
                  <span style={{ fontSize: '11px', fontWeight: 600, color: textColor }}>
                    AXGLYNNE/AX-fit-aimodels ↗
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Monochrome Terminal Console (Exact Interface Style, No Colors) */}
          <div
            style={{
              backgroundColor: consoleBg,
              border: `1px solid ${borderLine}`,
              borderRadius: '4px',
              padding: '18px 20px',
              fontFamily: monoFont,
              fontSize: '11px',
              lineHeight: 1.55,
              color: textColor,
              overflowX: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingBottom: '8px',
                borderBottom: `1px solid ${borderLine}`,
                fontSize: '10.5px',
                color: subtextColor,
                letterSpacing: '0.08em',
              }}
            >
              <span>$ glynne-ax-fit</span>
              <span>CLI v0.1.0</span>
            </div>

            <div style={{ border: `1px solid ${borderLine}`, padding: '10px 12px', borderRadius: '4px' }}>
              <div style={{ fontWeight: 600, marginBottom: '4px', letterSpacing: '0.04em' }}>
                GLYNNE AX-FIT v0.1.0 · HARDWARE INSPECTOR
              </div>
              <div style={{ color: subtextColor }}>
                System: Darwin arm64 | CPU: Apple M3 Pro (12C · NEON)
              </div>
              <div style={{ color: subtextColor }}>
                RAM: 36.0 GB (24.8 GB free) | GPU: Metal 27.0 GB (~150 GB/s)
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.6fr 0.7fr 0.6fr 0.6fr 0.8fr',
                  borderBottom: `1px solid ${borderLine}`,
                  paddingBottom: '4px',
                  fontWeight: 600,
                  color: subtextColor,
                }}
              >
                <span>Model</span>
                <span>Quant</span>
                <span>Mem%</span>
                <span>tok/s</span>
                <span>Status</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 0.7fr 0.6fr 0.6fr 0.8fr' }}>
                <span style={{ fontWeight: 500 }}>DeepSeek V2 Lite</span>
                <span style={{ color: subtextColor }}>Q8_0</span>
                <span>92%</span>
                <span>21.5</span>
                <span style={{ fontWeight: 600 }}>OPTIMAL</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 0.7fr 0.6fr 0.6fr 0.8fr' }}>
                <span style={{ fontWeight: 500 }}>Qwen 2.5 Coder 7B</span>
                <span style={{ color: subtextColor }}>Q8_0</span>
                <span>49%</span>
                <span>34.2</span>
                <span style={{ fontWeight: 600 }}>OPTIMAL</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 0.7fr 0.6fr 0.6fr 0.8fr' }}>
                <span style={{ fontWeight: 500 }}>Phi-4 14B</span>
                <span style={{ color: subtextColor }}>Q8_0</span>
                <span>91%</span>
                <span>14.5</span>
                <span style={{ color: subtextColor }}>TIGHT</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 0.7fr 0.6fr 0.6fr 0.8fr', color: subtextColor }}>
                <span>Qwen 2.5 72B</span>
                <span>Q3_K_M</span>
                <span>202%</span>
                <span>-</span>
                <span>NO FIT</span>
              </div>
            </div>

            <div style={{ border: `1px solid ${borderLine}`, padding: '8px 12px', borderRadius: '4px', color: subtextColor }}>
              <strong style={{ color: textColor }}>SMART DIAGNOSTICS:</strong> Run{' '}
              <span style={{ color: textColor }}>glynne-ax-fit download DeepSeek-V2-Lite-Chat-Q8_0.gguf</span>
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .axfit-editorial-grid {
              grid-template-columns: 1fr !important;
            }
          }
          @media (max-width: 700px) {
            .axfit-banner-section {
              padding: 3rem 1.15rem 3.25rem 1.15rem !important;
            }
            .axfit-banner-inner {
              gap: 1.75rem !important;
            }
            .axfit-editorial-title {
              font-size: clamp(22px, 6.2vw, 28px) !important;
              line-height: 1.18 !important;
            }
            .axfit-editorial-desc {
              font-size: 13.5px !important;
              line-height: 1.55 !important;
            }
          }
        `}</style>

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
            href="/AXfit_hardware_evaluator"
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
            <span>Explore AX-FIT Official Documentation</span>
            <FiArrowRight size={14} />
          </Link>

          <a
            href="https://github.com/AXGLYNNE/AX-fit-aimodels"
            target="_blank"
            rel="noreferrer"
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
            <span>GitHub Repository (AX-fit-aimodels)</span>
            <FiArrowUpRight size={14} />
          </a>

          <a
            href="https://pypi.org/project/glynne-ax-fit/"
            target="_blank"
            rel="noreferrer"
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
            <span>PyPI Package (v0.1.0)</span>
            <FiArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
