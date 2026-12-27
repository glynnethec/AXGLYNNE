'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTheme } from '@/lib/ThemeContext';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiTerminal,
  FiZap,
  FiShield,
  FiActivity,
  FiLayers,
  FiCopy,
  FiCheck,
} from 'react-icons/fi';

export default function HomeClaudeFreeBanner() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const textColor = isDark ? '#ffffff' : '#111111';
  const subtextColor = isDark ? '#a1a1aa' : '#52525b';
  const borderLine = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.12)';
  const cardBg = isDark ? 'rgba(18, 18, 22, 0.55)' : 'rgba(255, 255, 255, 0.65)';
  const consoleBg = isDark ? '#14161d' : '#181a20';
  const monoFont = "'SF Mono', Monaco, 'Courier New', monospace";

  const handleCopy = async (id: string, cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const pillars = [
    {
      icon: <FiZap size={16} color={textColor} />,
      title: '100% Free & Open AI Access',
      desc: 'Unlocks the official Claude Code CLI without Anthropic subscriptions by routing directly to free tiers on Google Gemini 3.5, NVIDIA Nemotron 3.5, Kimi K3.1, and OpenRouter.',
    },
    {
      icon: <FiLayers size={16} color={textColor} />,
      title: 'Native Protocol & Gemini 3.x Bridge',
      desc: 'Translates /v1/messages, streaming SSE, tool_use, and preserves Gemini 3.x thought_signature across multi-turn edits so every agent tool works reliably.',
    },
    {
      icon: <FiActivity size={16} color={textColor} />,
      title: 'Token Diet & Live RPM/TPM Monitor',
      desc: 'SHA-256 deduplication of repeated file reads, sliding-window compaction, and a real-time 1s monitor showing daily usage and tokens saved.',
    },
    {
      icon: <FiShield size={16} color={textColor} />,
      title: 'Zero MITM · Cross-Platform PyPI CLI',
      desc: 'No root CA certificates or /etc/hosts spoofing. Installs via pipx/pip on Windows, macOS, and Linux, auto-configures Claude Code, and supports clean reset.',
    },
  ];

  return (
    <section
      id="glynne-claude-free"
      className="claudefree-banner-section"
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
        @media (max-width: 980px) {
          .claudefree-split {
            grid-template-columns: 1fr !important;
          }
          .claudefree-pillars {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 640px) {
          .claudefree-pillars {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      <div
        style={{
          width: '100%',
          maxWidth: '100%',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '2.75rem',
          boxSizing: 'border-box',
        }}
      >
        {/* Top Split: Left = Dark Console Preview | Right = Claude Mascot + Free AI Pitch */}
        <div
          className="claudefree-split"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.05fr) minmax(0, 1fr)',
            gap: '2.5rem',
            alignItems: 'center',
          }}
        >
          {/* LEFT: Dark-Theme Claude Code Console + Failover Cascade */}
          <div
            style={{
              background: consoleBg,
              border: '1px solid rgba(206, 122, 88, 0.45)',
              borderRadius: '12px',
              padding: '18px 20px',
              fontFamily: monoFont,
              fontSize: '12px',
              color: '#e4e4e7',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.35)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                paddingBottom: '10px',
                marginBottom: '14px',
              }}
            >
              <span style={{ color: '#CE7A58', fontWeight: 700 }}>$ glynne-claude-free</span>
              <span style={{ fontSize: '11px', color: '#22c55e' }}>● PyPI v0.1.0 · MIT</span>
            </div>

            <div
              style={{
                border: '1px solid #CE7A58',
                borderRadius: '6px',
                padding: '12px 14px',
                background: '#1b1d26',
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 120 90"
                  width="42"
                  height="32"
                  shapeRendering="crispEdges"
                  aria-label="Claude Code Mascot"
                >
                  <rect x="20" y="10" width="80" height="50" fill="#CE7A58" />
                  <rect x="5" y="35" width="15" height="15" fill="#CE7A58" />
                  <rect x="100" y="35" width="15" height="15" fill="#CE7A58" />
                  <rect x="27" y="60" width="7" height="15" fill="#CE7A58" />
                  <rect x="40" y="60" width="7" height="15" fill="#CE7A58" />
                  <rect x="73" y="60" width="7" height="15" fill="#CE7A58" />
                  <rect x="86" y="60" width="7" height="15" fill="#CE7A58" />
                  <rect x="32" y="22" width="8" height="14" fill="#000000" />
                  <rect x="80" y="22" width="8" height="14" fill="#000000" />
                </svg>
                <div>
                  <div style={{ color: '#ffffff', fontWeight: 700 }}>Welcome back!</div>
                  <div style={{ color: '#a1a1aa', fontSize: '11px' }}>gemini/gemini-3.5-flash-lite · Free Tier</div>
                </div>
              </div>
              <span style={{ fontSize: '11px', color: '#38bdf8' }}>127.0.0.1:20129</span>
            </div>

            <div style={{ color: '#eab308', fontSize: '11px', marginBottom: '10px' }}>
              ⚠ ANTHROPIC_API_KEY routed locally · Zero Anthropic billing
            </div>

            <div style={{ background: '#262936', padding: '4px 8px', borderRadius: '4px', color: '#ffffff', marginBottom: '6px' }}>
              &gt; hello claude — what can you help with in this repo?
            </div>
            <div style={{ color: '#d4d4d8', lineHeight: 1.5, marginBottom: '8px' }}>
              1. Write &amp; edit code · 2. Review diffs · 3. Run Bash &amp; tests
            </div>
            <div style={{ color: '#71717a', fontSize: '11px', marginBottom: '12px' }}>✻ Baked for 1s</div>

            {/* Failover Strip */}
            <div
              style={{
                borderTop: '1px solid rgba(255,255,255,0.1)',
                paddingTop: '10px',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '8px',
                fontSize: '11px',
                color: '#a1a1aa',
              }}
            >
              <span>Failover: <strong style={{ color: '#22c55e' }}>Gemini 3.5</strong> → <strong style={{ color: '#ffffff' }}>Nemotron 3.5</strong> → <strong style={{ color: '#ffffff' }}>Kimi / OpenRouter</strong></span>
              <span style={{ color: '#38bdf8' }}>Monitor: 1s Live</span>
            </div>
          </div>

          {/* RIGHT: Branding, Headline, Copy Bars & CTAs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 120 90"
                width="52"
                height="39"
                shapeRendering="crispEdges"
                aria-label="Claude Code Logo"
              >
                <rect x="20" y="10" width="80" height="50" fill="#CE7A58" />
                <rect x="5" y="35" width="15" height="15" fill="#CE7A58" />
                <rect x="100" y="35" width="15" height="15" fill="#CE7A58" />
                <rect x="27" y="60" width="7" height="15" fill="#CE7A58" />
                <rect x="40" y="60" width="7" height="15" fill="#CE7A58" />
                <rect x="73" y="60" width="7" height="15" fill="#CE7A58" />
                <rect x="86" y="60" width="7" height="15" fill="#CE7A58" />
                <rect x="32" y="22" width="8" height="14" fill="#000000" />
                <rect x="80" y="22" width="8" height="14" fill="#000000" />
              </svg>
              <div>
                <div style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: subtextColor, fontWeight: 600 }}>
                  OPEN-SOURCE AI GATEWAY // ZERO SUBSCRIPTION
                </div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: textColor }}>
                  AXGLYNNE × Claude Code
                </div>
              </div>
            </div>

            <h2
              style={{
                margin: 0,
                fontSize: 'clamp(26px, 3vw, 38px)',
                fontWeight: 500,
                lineHeight: 1.15,
                letterSpacing: '-0.025em',
                color: textColor,
              }}
            >
              Use Claude Code 100% Free with Open &amp; Free-Tier AI Models.
            </h2>

            <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.6, color: subtextColor }}>
              <strong style={{ color: textColor }}>glynne-claude-free</strong> democratizes agentic coding: install our
              official PyPI package and run one command to connect Claude Code&apos;s full file-editing and Bash engine to
              free APIs from <strong style={{ color: textColor }}>Google Gemini 3.5</strong>,{' '}
              <strong style={{ color: textColor }}>NVIDIA Nemotron 3.5</strong>,{' '}
              <strong style={{ color: textColor }}>Kimi K3.1</strong>, and <strong style={{ color: textColor }}>OpenRouter :free</strong>.
            </p>

            {/* Copyable Install Commands */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {[
                { id: 'home-pipx', cmd: 'pipx install glynne-claude-free' },
                { id: 'home-run', cmd: 'glynne-claude-free' },
              ].map((item) => (
                <div
                  key={item.id}
                  style={{
                    flex: '1 1 220px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    background: cardBg,
                    border: `1px solid ${borderLine}`,
                    fontFamily: monoFont,
                    fontSize: '13px',
                    color: textColor,
                  }}
                >
                  <code>{item.cmd}</code>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.cmd)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: subtextColor,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                    }}
                    title="Copy command"
                  >
                    {copiedId === item.id ? <FiCheck size={15} color="#22c55e" /> : <FiCopy size={15} />}
                  </button>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <Link
                href="/tools/glynne-claude-free"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 20px',
                  borderRadius: '999px',
                  background: textColor,
                  color: isDark ? '#000000' : '#ffffff',
                  fontSize: '13px',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                <FiTerminal size={14} />
                <span>Explore Full Documentation</span>
                <FiArrowRight size={14} />
              </Link>

              <a
                href="https://pypi.org/project/glynne-claude-free/"
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 18px',
                  borderRadius: '999px',
                  border: `1px solid ${borderLine}`,
                  background: cardBg,
                  color: textColor,
                  fontSize: '13px',
                  fontWeight: 500,
                  textDecoration: 'none',
                }}
              >
                <span>PyPI Package</span>
                <FiArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom 4 Pillars */}
        <div
          className="claudefree-pillars"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px',
          }}
        >
          {pillars.map((p) => (
            <div
              key={p.title}
              style={{
                background: cardBg,
                border: `1px solid ${borderLine}`,
                borderRadius: '10px',
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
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
