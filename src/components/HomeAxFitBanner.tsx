'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useTheme } from '@/lib/ThemeContext';
import { FiArrowUpRight, FiCopy, FiCheck, FiTerminal, FiDownloadCloud } from 'react-icons/fi';

const ORBIT_NODES = [
  { tag: 'VRAM', label: 'GPU & Metal', metric: 'REAL %' },
  { tag: 'GGUF', label: 'Quantization', metric: 'Q8→IQ1' },
  { tag: 'SPEED', label: 'Throughput', metric: 'TOK/S' },
  { tag: 'MODELS', label: 'Open-Weights', metric: '30+' },
  { tag: 'CLI', label: 'glynne-ax-fit', metric: 'NO OOM' },
];

export default function HomeAxFitBanner() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [spin, setSpin] = useState(0);
  const [copied, setCopied] = useState(false);

  const installCmd = 'pipx install https://ax-zyxe.onrender.com/api/fit/glynne-ax-fit.tar.gz';

  useEffect(() => {
    let rafId: number;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setSpin((prev) => (prev + dt * 0.35) % (Math.PI * 200));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(installCmd);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const center = 260;
  const orbitRadius = 175;

  return (
    <section
      aria-label="AX-FIT Hardware Evaluator Banner"
      style={{
        width: '90vw',
        maxWidth: '90vw',
        margin: '4.5rem auto',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div
        style={{
          width: '100%',
          borderRadius: '28px',
          border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(0,0,0,0.09)',
          background: isDark ? 'rgba(10, 10, 14, 0.78)' : 'rgba(255, 255, 255, 0.72)',
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          boxShadow: isDark
            ? '0 20px 60px rgba(0,0,0,0.55)'
            : '0 20px 50px rgba(0,0,0,0.05)',
          padding: 'clamp(28px, 4vw, 56px)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          alignItems: 'center',
          gap: '40px',
          overflow: 'hidden',
        }}
      >
        {/* Left: Editorial Copy & Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#34C759',
                display: 'inline-block',
              }}
            />
            <span
              style={{
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#86868b',
              }}
            >
              GLYNNE AX-FIT · HARDWARE &amp; QUANTIZATION CLI
            </span>
          </div>

          <h2
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 'clamp(28px, 3.6vw, 46px)',
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              margin: 0,
              color: isDark ? '#f5f5f7' : '#111111',
            }}
          >
            We give you the models.{' '}
            <span style={{ color: '#86868b', fontWeight: 400 }}>
              Run this and know exactly which one runs without guessing.
            </span>
          </h2>

          <p
            style={{
              fontSize: '15px',
              lineHeight: 1.65,
              fontWeight: 300,
              margin: 0,
              color: isDark ? '#a1a1aa' : '#6e6e73',
              maxWidth: '540px',
            }}
          >
            Install <code style={{ fontFamily: 'monospace' }}>glynne-ax-fit</code> in your terminal to audit your
            GPU, VRAM, available RAM, and real memory bandwidth. Instantly discover which model from our library fits on
            your machine, what percentage of memory it uses, and in which <code style={{ fontFamily: 'monospace' }}>.gguf</code> quantization.
          </p>

          {/* Copy Command Pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '14px',
              border: isDark ? '1px solid rgba(255,255,255,0.14)' : '1px solid rgba(0,0,0,0.1)',
              background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.9)',
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
              fontSize: '12px',
              color: isDark ? '#f4f4f5' : '#111111',
            }}
          >
            <code style={{ overflowX: 'auto', whiteSpace: 'nowrap' }}>{installCmd}</code>
            <button
              type="button"
              onClick={handleCopy}
              title="Copy command"
              style={{
                flexShrink: 0,
                border: isDark ? '1px solid rgba(255,255,255,0.16)' : '1px solid rgba(0,0,0,0.1)',
                background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
                color: isDark ? '#f5f5f7' : '#111111',
                borderRadius: '8px',
                padding: '6px 8px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
              }}
            >
              {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
            </button>
          </div>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', paddingTop: '4px' }}>
            <Link
              href="/AXfit_hardware_evaluator"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 22px',
                borderRadius: '999px',
                background: isDark ? '#f5f5f7' : '#1d1d1f',
                color: isDark ? '#000000' : '#ffffff',
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              <FiTerminal size={14} />
              <span>View guide &amp; install</span>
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
                border: isDark ? '1px solid rgba(255,255,255,0.16)' : '1px solid rgba(0,0,0,0.12)',
                background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.85)',
                color: isDark ? '#f5f5f7' : '#1d1d1f',
                fontSize: '12px',
                fontWeight: 500,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                textDecoration: 'none',
              }}
            >
              <FiDownloadCloud size={14} />
              <span>Explore Models</span>
            </Link>
          </div>
        </div>

        {/* Right: Orbital GLYNNE.svg + Concentric Circles + 5 Ecosystem Cards (Servex Intro style) */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '520px',
            height: '460px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            viewBox="0 0 520 520"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
            }}
          >
            {/* Outer dashed orbital ring */}
            <circle
              cx={center}
              cy={center}
              r={orbitRadius}
              fill="none"
              stroke={isDark ? '#E4E4E7' : '#111111'}
              strokeWidth="1.4"
              strokeDasharray="7 7"
              strokeDashoffset={-spin * 28}
              opacity={isDark ? 0.28 : 0.25}
            />
            {/* Middle segmented rotating ring */}
            <circle
              cx={center}
              cy={center}
              r={136}
              fill="none"
              stroke={isDark ? '#71717A' : '#9CA3AF'}
              strokeWidth="1.2"
              strokeDasharray="110 42 70 36"
              transform={`rotate(${(spin * 180) / Math.PI} ${center} ${center})`}
              opacity={isDark ? 0.42 : 0.4}
            />
            {/* Inner ring */}
            <circle
              cx={center}
              cy={center}
              r={96}
              fill="none"
              stroke={isDark ? '#3F3F46' : '#D1D5DB'}
              strokeWidth="1"
              opacity={isDark ? 0.5 : 0.55}
            />
          </svg>

          {/* Centered GLYNNE SVG Logo */}
          <div
            style={{
              position: 'relative',
              zIndex: 4,
              width: '112px',
              height: '112px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: isDark ? 'rgba(18, 18, 22, 0.92)' : 'rgba(255, 255, 255, 0.96)',
              border: isDark ? '1px solid rgba(255,255,255,0.16)' : '1px solid rgba(0,0,0,0.08)',
              boxShadow: isDark
                ? '0 16px 40px rgba(0, 0, 0, 0.65)'
                : '0 16px 36px rgba(0, 0, 0, 0.08)',
            }}
          >
            <img
              src="/GLYNNE.svg"
              alt="GLYNNE"
              style={{
                width: '62px',
                height: '62px',
                objectFit: 'contain',
                filter: isDark ? 'brightness(0) invert(1)' : 'none',
              }}
            />
          </div>

          {/* 5 Orbiting Ecosystem Cards */}
          {ORBIT_NODES.map((node, i) => {
            const angle = (i / ORBIT_NODES.length) * Math.PI * 2 - Math.PI / 2 + spin * 0.45;
            const xPct = 50 + (Math.cos(angle) * orbitRadius * 100) / 520;
            const yPct = 50 + (Math.sin(angle) * orbitRadius * 100) / 520;

            return (
              <div
                key={node.tag}
                style={{
                  position: 'absolute',
                  left: `${xPct}%`,
                  top: `${yPct}%`,
                  transform: 'translate(-50%, -50%)',
                  width: '126px',
                  padding: '9px 11px',
                  borderRadius: '12px',
                  backgroundColor: isDark ? 'rgba(18, 18, 22, 0.94)' : '#FFFFFF',
                  border: isDark ? '1px solid rgba(255,255,255,0.14)' : '1px solid #E5E7EB',
                  boxShadow: isDark
                    ? '0 12px 28px rgba(0, 0, 0, 0.55)'
                    : '0 10px 24px rgba(0, 0, 0, 0.07)',
                  zIndex: 5,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '3px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    style={{
                      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                      fontSize: '9px',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      color: '#86868b',
                    }}
                  >
                    {node.tag}
                  </span>
                  <span
                    style={{
                      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                      fontSize: '9px',
                      fontWeight: 700,
                      color: isDark ? '#f5f5f7' : '#111111',
                    }}
                  >
                    {node.metric}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 500,
                    color: isDark ? '#e4e4e7' : '#1d1d1f',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {node.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
