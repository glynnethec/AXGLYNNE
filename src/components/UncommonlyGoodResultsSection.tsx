'use client';

import React from 'react';
import Link from 'next/link';
import { useTheme } from '@/lib/ThemeContext';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiDatabase,
  FiCpu,
  FiActivity,
  FiDownloadCloud,
  FiTerminal,
} from 'react-icons/fi';

export default function UncommonlyGoodResultsSection() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const textColor = isDark ? '#ffffff' : '#111111';
  const subtextColor = isDark ? '#a1a1aa' : '#52525b';
  const borderLine = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.12)';
  const cardBg = isDark ? 'rgba(18, 18, 22, 0.55)' : 'rgba(255, 255, 255, 0.65)';
  const consoleBg = isDark ? 'rgba(10, 10, 14, 0.72)' : 'rgba(248, 249, 252, 0.85)';
  const monoFont = "'SF Mono', Monaco, 'Courier New', monospace";

  const pillars = [
    {
      num: '001',
      icon: <FiDatabase size={16} color={textColor} />,
      title: 'Extraction & Synthetic Dataset (SFT)',
      desc: 'Upload PDF, TXT, CSV, or JSON files and generate high-diversity instruction-response pairs to prevent hallucinations and repetitive phrasing.',
    },
    {
      num: '002',
      icon: <FiCpu size={16} color={textColor} />,
      title: '4-Bit QLoRA Training on H100',
      desc: 'Inject LoRA neural adapters (r=16) into Llama 3.2, Qwen 2.5, and Phi 3.5 quantized to 4-bit on dedicated high-speed GPU clusters.',
    },
    {
      num: '003',
      icon: <FiActivity size={16} color={textColor} />,
      title: 'Anti-Overfitting & Live Telemetry',
      desc: 'Monitor loss and training metrics in real time with optimized learning rates and ChatML formatting aligned to your governance rules.',
    },
    {
      num: '004',
      icon: <FiDownloadCloud size={16} color={textColor} />,
      title: 'Live Testing & GGUF Weight Export',
      desc: 'Test your custom-trained model immediately in the control panel or export GGUF / Safetensors weights to run on your own infrastructure.',
    },
  ];

  return (
    <section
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
              href="/TrainModel"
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
                QLORA STUDIO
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
              4-BIT QLORA · SFT · GGUF EXPORT
            </span>
          </div>

          <span
            style={{
              fontFamily: monoFont,
              fontSize: '11.5px',
              color: subtextColor,
              padding: '6px 12px',
              borderRadius: '6px',
              border: `1px solid ${borderLine}`,
              backgroundColor: cardBg,
            }}
          >
            FULL DATASET &amp; ADAPTER OWNERSHIP
          </span>
        </div>

        {/* 02. TWO-COLUMN HERO + PIPELINE PREVIEW */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            alignItems: 'center',
          }}
        >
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
              PROPRIETARY FINE-TUNING // PRIVATE WEIGHTS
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
              Adapt open-weights models on your enterprise data.
            </h2>

            <p
              style={{
                margin: 0,
                fontSize: '15px',
                lineHeight: 1.65,
                color: subtextColor,
              }}
            >
              Don&apos;t rely on generic responses. Our proprietary data-curation and QLoRA orchestration studio adapts
              open-weights LLMs using your own manuals, databases, and operational processes. Test your model in our
              control panel or export your custom adapters and weights (subject to base model licenses) to run on your
              own infrastructure.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
              <Link
                href="/TrainModel"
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
                <span>Create &amp; Train My GLYNNE Model</span>
                <FiArrowRight size={14} />
              </Link>

              <Link
                href="/Create_you_GLYNNE_model"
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
                <span>Open Model Studio</span>
                <FiArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right Console / Telemetry Preview */}
          <div
            style={{
              backgroundColor: consoleBg,
              border: `1px solid ${borderLine}`,
              borderRadius: '10px',
              padding: '20px',
              fontFamily: monoFont,
              fontSize: '11.5px',
              lineHeight: 1.6,
              color: textColor,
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
                color: subtextColor,
                fontSize: '11px',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <FiTerminal size={12} /> QLORA ORCHESTRATION PIPELINE
              </span>
              <span style={{ color: '#22c55e' }}>● READY</span>
            </div>

            <div style={{ border: `1px solid ${borderLine}`, borderRadius: '6px', padding: '10px 12px' }}>
              <div style={{ color: subtextColor }}>01 // BASE MODEL &amp; QUANTIZATION</div>
              <div>Llama-3.2 / Qwen-2.5 / Phi-3.5 · 4-bit NF4 (r=16, alpha=32)</div>
            </div>

            <div style={{ border: `1px solid ${borderLine}`, borderRadius: '6px', padding: '10px 12px' }}>
              <div style={{ color: subtextColor }}>02 // DATASET CURATION</div>
              <div>PDF · CSV · JSON → Synthetic SFT ChatML pairs (Zero PII Leakage)</div>
            </div>

            <div style={{ border: `1px solid ${borderLine}`, borderRadius: '6px', padding: '10px 12px' }}>
              <div style={{ color: subtextColor }}>03 // EXPORT &amp; DEPLOY</div>
              <div>GGUF / Safetensors → Run on H100 Cloud, Ollama, or glynne-ai-offline</div>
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
              key={p.num}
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
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: monoFont, fontSize: '11px', color: subtextColor }}>{p.num}</span>
                {p.icon}
              </div>
              <div style={{ fontWeight: 600, fontSize: '14px', color: textColor }}>{p.title}</div>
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
