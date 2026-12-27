'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTheme } from '@/lib/ThemeContext';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiTerminal,
  FiCpu,
  FiWifiOff,
  FiShield,
  FiTrash2,
  FiCopy,
  FiCheck,
} from 'react-icons/fi';

export default function HomeAiOfflineBanner() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [copied, setCopied] = useState(false);

  const textColor = isDark ? '#ffffff' : '#111111';
  const subtextColor = isDark ? '#a1a1aa' : '#52525b';
  const borderLine = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.12)';
  const cardBg = isDark ? 'rgba(18, 18, 22, 0.55)' : 'rgba(255, 255, 255, 0.65)';
  const consoleBg = isDark ? 'rgba(10, 10, 14, 0.72)' : 'rgba(248, 249, 252, 0.85)';
  const monoFont = "'SF Mono', Monaco, 'Courier New', monospace";

  const installCmd = 'pip install glynne-ai-offline';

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
      title: '1. Auto-Sized <= 30% Memory Budget',
      desc: 'Uses glynne-ax-fit under the hood to audit your CPU, RAM, and GPU/VRAM, letting you pick the fastest model that leaves 70%+ of your machine free.',
    },
    {
      icon: <FiWifiOff size={16} color={textColor} />,
      title: '2. Zero Weird Setups, 100% Offline',
      desc: 'Automatically sets up Ollama or precompiled llama.cpp plus verified .gguf weights. Once installed, disconnect Wi-Fi and chat privately forever.',
    },
    {
      icon: <FiShield size={16} color={textColor} />,
      title: '3. Graph Memory & Code Mode Sandbox',
      desc: 'Organizes durable facts into Markdown nodes (graph.json + MEMORY_MAP.md) with an AST-sandboxed Python Code Mode and offline --mcp server.',
    },
    {
      icon: <FiTrash2 size={16} color={textColor} />,
      title: '4. Native Device Actions & Clean Uninstall',
      desc: 'Supports safe local file/app actions and includes glynne-ai --uninstall -y to wipe every downloaded gigabyte cleanly whenever you want.',
    },
  ];

  return (
    <section
      className="axfit-banner-section"
      style={{
        width: '100%',
        boxSizing: 'border-box',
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
        {/* 01. BRANDING HEADER */}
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
              href="/tools/glynne-ai-offline"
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
              <span style={{ fontFamily: monoFont, fontSize: '12px', color: subtextColor }}>×</span>
              <span
                style={{
                  fontFamily: monoFont,
                  fontSize: '15px',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  color: textColor,
                }}
              >
                AI-OFFLINE
              </span>
            </Link>

            <span
              style={{
                fontFamily: monoFont,
                fontSize: '11px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                padding: '4px 10px',
                borderRadius: '999px',
                border: `1px solid ${borderLine}`,
                color: subtextColor,
              }}
            >
              PYPI · v0.1.0 · MIT
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '8px 14px',
                borderRadius: '6px',
                border: `1px solid ${borderLine}`,
                backgroundColor: cardBg,
                fontFamily: monoFont,
                fontSize: '12.5px',
                color: textColor,
              }}
            >
              <span>{installCmd}</span>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy pip install command"
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: subtextColor,
                  display: 'inline-flex',
                  padding: 0,
                }}
              >
                {copied ? <FiCheck size={14} color="#22c55e" /> : <FiCopy size={14} />}
              </button>
            </div>
          </div>
        </div>

        {/* 02. TWO-COLUMN HERO + TERMINAL PREVIEW (NO QR) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            alignItems: 'center',
          }}
        >
          {/* Left Copy */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <span
              style={{
                fontFamily: monoFont,
                fontSize: '11px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: subtextColor,
              }}
            >
              ZERO-INTERNET LOCAL AI // ONE-COMMAND SETUP
            </span>

            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)',
                fontWeight: 500,
                letterSpacing: '-0.025em',
                lineHeight: 1.15,
                color: textColor,
              }}
            >
              Run your own private AI locally with zero internet.
            </h2>

            <p
              style={{
                margin: 0,
                fontSize: '15px',
                lineHeight: 1.65,
                color: subtextColor,
              }}
            >
              All you need is Python (<code style={{ fontFamily: monoFont, color: textColor }}>pip</code> or{' '}
              <code style={{ fontFamily: monoFont, color: textColor }}>pipx</code>). Install{' '}
              <code style={{ fontFamily: monoFont, color: textColor }}>glynne-ai-offline</code> and run{' '}
              <code style={{ fontFamily: monoFont, color: textColor }}>glynne-ai</code>: it inspects your hardware,
              lets you pick the optimal open-weights model (&le;30% memory), installs everything automatically, and
              stays ready to chat 100% offline.
            </p>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
              <Link
                href="/tools/glynne-ai-offline"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '11px 20px',
                  borderRadius: '999px',
                  backgroundColor: textColor,
                  color: isDark ? '#000000' : '#ffffff',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                }}
              >
                <span>Explore AI-Offline Docs</span>
                <FiArrowRight size={14} />
              </Link>

              <a
                href="https://github.com/AXGLYNNE/glynne-ai-offline"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '11px 18px',
                  borderRadius: '999px',
                  border: `1px solid ${borderLine}`,
                  color: textColor,
                  fontSize: '12.5px',
                  fontWeight: 500,
                  textDecoration: 'none',
                }}
              >
                <span>GitHub (glynne-ai-offline)</span>
                <FiArrowUpRight size={14} />
              </a>

              <a
                href="https://pypi.org/project/glynne-ai-offline/"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '11px 18px',
                  borderRadius: '999px',
                  border: `1px solid ${borderLine}`,
                  color: textColor,
                  fontSize: '12.5px',
                  fontWeight: 500,
                  textDecoration: 'none',
                }}
              >
                <span>PyPI Package (v0.1.0)</span>
                <FiArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Right Terminal Preview */}
          <div
            style={{
              backgroundColor: consoleBg,
              border: `1px solid ${borderLine}`,
              borderRadius: '10px',
              padding: '20px',
              fontFamily: monoFont,
              fontSize: '11.5px',
              lineHeight: 1.55,
              color: textColor,
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingBottom: '8px',
                borderBottom: `1px solid ${borderLine}`,
                color: subtextColor,
                fontSize: '11px',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <FiTerminal size={12} /> $ glynne-ai
              </span>
              <span>CLI v0.1.0</span>
            </div>

            <div
              style={{
                border: `1px solid ${borderLine}`,
                borderRadius: '6px',
                padding: '10px 12px',
                display: 'flex',
                gap: '16px',
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              <pre style={{ margin: 0, fontWeight: 700, lineHeight: 1.2 }}>
{`┏━━━━━━━━━┓
┃  G L Y  ┃
┃  N N E  ┃
┗━━━━━━━━━┛`}
              </pre>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <div>
                  <strong>GLYNNE</strong> <span style={{ color: subtextColor }}>AI-OFFLINE v0.1.0</span>
                </div>
                <div>
                  <span style={{ color: '#22c55e' }}>●</span> Qwen 2.5 Coder 3B{' '}
                  <span style={{ color: subtextColor }}>(Q8_0 · 21.7% mem · VRAM)</span>
                </div>
                <div style={{ color: subtextColor }}>100% Offline · Grafo: 3 nodos / 2 enlaces</div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <div
                style={{
                  border: `1px solid ${borderLine}`,
                  borderRadius: '6px',
                  padding: '6px 10px',
                  maxWidth: '80%',
                }}
              >
                <div style={{ fontSize: '10px', color: subtextColor, textAlign: 'right' }}>Tú</div>
                <div>Hola, ¿estás corriendo sin internet?</div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
              <div
                style={{
                  border: `1px solid ${borderLine}`,
                  borderRadius: '6px',
                  padding: '6px 10px',
                  maxWidth: '88%',
                }}
              >
                <div style={{ fontSize: '10px' }}>
                  <span style={{ color: '#22c55e' }}>●</span> <strong>GLYNNE</strong>
                </div>
                <div style={{ color: subtextColor }}>
                  Sí, 100% local en tu equipo usando solo 21.7% de memoria.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 03. FOUR PILLARS GRID */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '16px',
          }}
        >
          {pillars.map((p) => (
            <div
              key={p.title}
              style={{
                backgroundColor: cardBg,
                border: `1px solid ${borderLine}`,
                borderRadius: '8px',
                padding: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '14px', color: textColor }}>
                {p.icon}
                <span>{p.title}</span>
              </div>
              <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.55, color: subtextColor }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
