'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTheme } from '@/lib/ThemeContext';
import {
  FiArrowUpRight,
  FiCopy,
  FiCheck,
  FiTerminal,
  FiCpu,
  FiActivity,
  FiDownloadCloud,
  FiPackage,
} from 'react-icons/fi';

const PILLARS = [
  {
    num: '01',
    icon: <FiCpu size={16} />,
    title: 'Real Hardware & Bandwidth Audit',
    desc: 'Scans CPU cores, SIMD extensions (NEON/AVX2), actual free RAM, Apple Metal / NVIDIA CUDA / AMD ROCm VRAM, and measures sustained memory bandwidth in GB/s.',
  },
  {
    num: '02',
    icon: <FiActivity size={16} />,
    title: 'Exact Mem% & Zero-OOM Fit Math',
    desc: 'Calculates Weights + KV Cache + Runtime Overhead across 30+ open-weights models (1B to 123B) and recommends the exact .gguf quantization (Q8_0 to IQ1_M) before downloading.',
  },
  {
    num: '03',
    icon: <FiDownloadCloud size={16} />,
    title: 'Direct PyPI CLI & GGUF Bridge',
    desc: 'Install globally in one command from PyPI, inspect local runtimes (Ollama / llama.cpp), export --json telemetry for CI/CD, or download weights directly from /Librarymodel.',
  },
];

export default function HomeAxFitBanner() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const pipxCmd = 'pipx install glynne-ax-fit';
  const pipCmd = 'pip install glynne-ax-fit';

  const textColor = isDark ? '#ffffff' : '#111111';
  const subtextColor = isDark ? '#a1a1aa' : '#52525b';
  const borderLine = isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.1)';
  const cardBg = isDark ? 'rgba(14, 14, 18, 0.65)' : 'rgba(255, 255, 255, 0.72)';
  const pillBg = isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.03)';
  const monoFont = "'SF Mono', Monaco, 'Courier New', monospace";

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      style={{
        width: '80vw',
        maxWidth: '80vw',
        margin: '4.5rem auto',
        position: 'relative',
        zIndex: 10,
      }}
      className="home-section-container"
    >
      <div
        style={{
          width: '100%',
          background: cardBg,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: `1px solid ${borderLine}`,
          borderRadius: '24px',
          padding: 'clamp(24px, 3.5vw, 48px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        {/* 01. TOP STATUS HEADER */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 16px',
              borderRadius: '999px',
              backgroundColor: pillBg,
              border: `1px solid ${borderLine}`,
              fontFamily: monoFont,
              fontSize: '11px',
              color: subtextColor,
              letterSpacing: '0.06em',
            }}
          >
            <span
              style={{
                width: '7px',
                height: '7px',
                borderRadius: '50%',
                backgroundColor: '#22c55e',
              }}
            />
            <span>GLYNNE AX-FIT // OFFICIAL PYPI PACKAGE (v0.1.0)</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <a
              href="https://pypi.org/project/glynne-ax-fit/"
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 14px',
                borderRadius: '999px',
                border: `1px solid ${borderLine}`,
                backgroundColor: pillBg,
                color: textColor,
                fontFamily: monoFont,
                fontSize: '11px',
                textDecoration: 'none',
              }}
            >
              <FiPackage size={12} />
              <span>PyPI</span>
              <FiArrowUpRight size={12} />
            </a>
            <a
              href="https://github.com/AXGLYNNE/AX-fit-aimodels"
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '7px 14px',
                borderRadius: '999px',
                border: `1px solid ${borderLine}`,
                backgroundColor: pillBg,
                color: textColor,
                fontFamily: monoFont,
                fontSize: '11px',
                textDecoration: 'none',
              }}
            >
              <span>GitHub · MIT</span>
              <FiArrowUpRight size={12} />
            </a>
          </div>
        </div>

        {/* 02. EDITORIAL HEADLINE + MINI RICH TERMINAL */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'clamp(24px, 4vw, 48px)',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Marketing & Technical Narrative */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
              <span>LOCAL HARDWARE EVALUATOR // ZERO-OOM DEPLOYMENT</span>
            </div>

            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(26px, 3.2vw, 42px)',
                fontWeight: 400,
                lineHeight: 1.12,
                letterSpacing: '-0.03em',
                color: textColor,
              }}
            >
              Know Which Open-Weights Model Fits Your Machine Before Downloading a Single Gigabyte
            </h2>

            <p
              style={{
                margin: 0,
                fontSize: 'clamp(14px, 1.15vw, 15.5px)',
                lineHeight: 1.65,
                color: subtextColor,
                fontWeight: 300,
              }}
            >
              Stop guessing quantization sizes or crashing local servers with Out-Of-Memory errors.{' '}
              <strong style={{ color: textColor, fontWeight: 500 }}>glynne-ax-fit</strong> is our open-source Python CLI
              published on <strong style={{ color: textColor, fontWeight: 500 }}>PyPI</strong> that audits your CPU,
              free RAM, GPU/Metal VRAM, and memory bandwidth—recommending the exact{' '}
              <code style={{ fontFamily: monoFont, fontSize: '0.9em', color: textColor }}>.gguf</code> quantization and
              expected <code style={{ fontFamily: monoFont, fontSize: '0.9em', color: textColor }}>tok/s</code> for your
              hardware.
            </p>

            {/* Quick Copy Install Pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '4px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '9px 14px',
                  borderRadius: '10px',
                  border: `1px solid ${borderLine}`,
                  backgroundColor: isDark ? 'rgba(0,0,0,0.45)' : 'rgba(255,255,255,0.85)',
                  fontFamily: monoFont,
                  fontSize: '12px',
                  color: textColor,
                }}
              >
                <code>{pipxCmd}</code>
                <button
                  type="button"
                  onClick={() => handleCopy('pipx', pipxCmd)}
                  title="Copy pipx command"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: subtextColor,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    padding: 0,
                  }}
                >
                  {copiedId === 'pipx' ? <FiCheck size={14} color="#22c55e" /> : <FiCopy size={14} />}
                </button>
              </div>

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '9px 14px',
                  borderRadius: '10px',
                  border: `1px solid ${borderLine}`,
                  backgroundColor: isDark ? 'rgba(0,0,0,0.45)' : 'rgba(255,255,255,0.85)',
                  fontFamily: monoFont,
                  fontSize: '12px',
                  color: textColor,
                }}
              >
                <code>{pipCmd}</code>
                <button
                  type="button"
                  onClick={() => handleCopy('pip', pipCmd)}
                  title="Copy pip command"
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: subtextColor,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    padding: 0,
                  }}
                >
                  {copiedId === 'pip' ? <FiCheck size={14} color="#22c55e" /> : <FiCopy size={14} />}
                </button>
              </div>
            </div>

            {/* Primary CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '8px' }}>
              <Link
                href="/AXfit_hardware_evaluator"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 22px',
                  borderRadius: '999px',
                  backgroundColor: textColor,
                  color: isDark ? '#000000' : '#ffffff',
                  fontSize: '12px',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                <span>View AX-FIT Documentation &amp; Live Demo</span>
                <FiArrowUpRight size={14} />
              </Link>

              <Link
                href="/Librarymodel"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 20px',
                  borderRadius: '999px',
                  border: `1px solid ${borderLine}`,
                  backgroundColor: pillBg,
                  color: textColor,
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                <span>Explore GGUF Library</span>
                <FiArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right Column: Authentic Rich Terminal Output Preview */}
          <div
            style={{
              background: '#0b0d12',
              color: '#e4e4e7',
              borderRadius: '16px',
              border: '1px solid rgba(255,255,255,0.12)',
              overflow: 'hidden',
              fontFamily: monoFont,
              fontSize: '11px',
              lineHeight: 1.55,
              boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                background: '#161922',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div style={{ display: 'flex', gap: '6px' }}>
                <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#ff5f56' }} />
                <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#ffbd2e' }} />
                <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#27c93f' }} />
              </div>
              <span style={{ color: '#9ca3af', fontSize: '10.5px' }}>glynne-ax-fit · Rich CLI</span>
              <span style={{ color: '#22d3ee', fontSize: '10px' }}>PyPI v0.1.0</span>
            </div>

            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ color: '#9ca3af' }}>
                <span style={{ color: '#22c55e' }}>➜</span> ~ <span style={{ color: '#ffffff' }}>glynne-ax-fit</span>
              </div>

              <div style={{ border: '1px solid #06b6d4', borderRadius: '8px', padding: '8px 10px' }}>
                <div style={{ color: '#22d3ee', fontWeight: 700, marginBottom: '2px' }}>
                  GLYNNE AX-FIT v0.1.0 · HARDWARE INSPECTOR
                </div>
                <div style={{ color: '#d4d4d8' }}>
                  Apple M3 Pro (12C) · 24.8 GB Free · <span style={{ color: '#22c55e' }}>27.0 GB Metal</span> · ~150 GB/s
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '10.5px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 0.7fr 0.6fr 0.6fr 0.8fr', color: '#22d3ee', borderBottom: '1px solid rgba(255,255,255,0.12)', paddingBottom: '3px' }}>
                  <span>Model</span>
                  <span>Quant</span>
                  <span>Mem%</span>
                  <span>tok/s</span>
                  <span>Status</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 0.7fr 0.6fr 0.6fr 0.8fr' }}>
                  <span style={{ color: '#ffffff', fontWeight: 600 }}>DeepSeek V2 Lite</span>
                  <span style={{ color: '#e879f9' }}>Q8_0</span>
                  <span style={{ color: '#facc15' }}>92%</span>
                  <span>21.5</span>
                  <span style={{ color: '#22c55e', fontWeight: 700 }}>OPTIMAL</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 0.7fr 0.6fr 0.6fr 0.8fr' }}>
                  <span style={{ color: '#ffffff', fontWeight: 600 }}>Qwen 2.5 Coder 7B</span>
                  <span style={{ color: '#e879f9' }}>Q8_0</span>
                  <span style={{ color: '#22c55e' }}>49%</span>
                  <span>34.2</span>
                  <span style={{ color: '#22c55e', fontWeight: 700 }}>OPTIMAL</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 0.7fr 0.6fr 0.6fr 0.8fr' }}>
                  <span style={{ color: '#ffffff', fontWeight: 600 }}>Qwen 2.5 72B</span>
                  <span style={{ color: '#e879f9' }}>Q3_K_M</span>
                  <span style={{ color: '#ef4444' }}>202%</span>
                  <span>-</span>
                  <span style={{ color: '#ef4444', fontWeight: 700 }}>NO FIT</span>
                </div>
              </div>

              <div style={{ border: '1px solid #22c55e', borderRadius: '8px', padding: '8px 10px', fontSize: '10.5px' }}>
                <div style={{ color: '#22c55e', fontWeight: 700 }}>GLYNNE SMART DIAGNOSTICS</div>
                <div style={{ color: '#d4d4d8' }}>
                  Run: <span style={{ color: '#22d3ee' }}>glynne-ax-fit download DeepSeek-V2-Lite-Chat-Q8_0.gguf</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 03. THREE EDITORIAL PILLAR CARDS */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '16px',
            borderTop: `1px solid ${borderLine}`,
            paddingTop: '24px',
          }}
        >
          {PILLARS.map((pillar) => (
            <div
              key={pillar.num}
              style={{
                padding: '20px',
                borderRadius: '16px',
                border: `1px solid ${borderLine}`,
                backgroundColor: pillBg,
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  color: textColor,
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '14px' }}>
                  {pillar.icon}
                  {pillar.title}
                </span>
                <span style={{ fontFamily: monoFont, fontSize: '11px', color: subtextColor }}>{pillar.num}</span>
              </div>
              <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.6, color: subtextColor, fontWeight: 300 }}>
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
