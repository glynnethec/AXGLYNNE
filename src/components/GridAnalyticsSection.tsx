'use client';

import React from 'react';
import Link from 'next/link';
import { useTheme } from '@/lib/ThemeContext';
import { FiArrowRight, FiLayers } from 'react-icons/fi';

export default function GridAnalyticsSection() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const textColor = isDark ? '#ffffff' : '#111111';
  const subtextColor = isDark ? '#a1a1aa' : '#52525b';
  const borderLine = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.12)';
  const cardBg = isDark ? 'rgba(18, 18, 22, 0.55)' : 'rgba(255, 255, 255, 0.65)';
  const diagramBg = isDark ? 'rgba(10, 10, 14, 0.72)' : 'rgba(248, 249, 252, 0.85)';
  const diagramBorder = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)';
  const svgStroke = isDark ? '#e4e4e7' : '#27272a';
  const svgFaint = isDark ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.15)';
  const svgFill = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.04)';
  const monoFont = "'SF Mono', Monaco, 'Courier New', monospace";

  const cards = [
    {
      id: 'local-models',
      title: 'EDGE & LOCAL MODEL LIBRARY',
      desc: 'Download ultra-fast, quantized open-weights models (GGUF Q4_K_M / Q8_0) ready to run directly on consumer laptops, edge devices, or local hardware with zero token fees.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="4" width="18" height="12" rx="2" stroke={textColor} strokeWidth="1.5" />
          <path d="M7 20 H17 M12 16 V20" stroke={textColor} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      diagram: (
        <svg width="100%" height="170" viewBox="0 0 240 170" fill="none" style={{ display: 'block' }}>
          {/* Subtle Technical Grid & Crosshairs */}
          <path d="M12 12 H18 M15 9 V15" stroke={svgFaint} strokeWidth="1" strokeLinecap="round" />
          <path d="M222 12 H228 M225 9 V15" stroke={svgFaint} strokeWidth="1" strokeLinecap="round" />
          <path d="M24 24 L216 24 M24 148 L216 148" stroke={svgFaint} strokeDasharray="2 4" strokeWidth="0.8" />

          {/* Unified Isometric Baseline & Hardware Memory Bus */}
          <line x1="28" y1="128" x2="212" y2="128" stroke={svgFaint} strokeWidth="1" />
          <line x1="28" y1="128" x2="212" y2="128" stroke={svgStroke} strokeWidth="1" strokeDasharray="2 5" opacity="0.6" />
          <circle cx="56" cy="128" r="2.5" fill={textColor} />
          <circle cx="120" cy="128" r="2.5" fill={textColor} />
          <circle cx="184" cy="128" r="2.5" fill={textColor} />

          {/* BLOCK 1: 3B (Edge / Mobile Tier) - Centered at X=56 */}
          <line x1="56" y1="84" x2="56" y2="128" stroke={svgFaint} strokeDasharray="2 3" strokeWidth="0.8" />
          {/* Top Face */}
          <path d="M56 80 L74 89 L56 98 L38 89 Z" fill={svgFill} stroke={svgStroke} strokeWidth="1.2" />
          {/* Left Face */}
          <path d="M38 89 L56 98 L56 128 L38 119 Z" fill={svgFill} stroke={svgStroke} strokeWidth="1.2" />
          {/* Right Face */}
          <path d="M56 98 L74 89 L74 119 L56 128 Z" fill={svgFill} stroke={svgStroke} strokeWidth="1.2" />
          <text x="56" y="92.5" textAnchor="middle" fill={textColor} fontSize="9.5" fontFamily="'SF Mono', monospace" fontWeight="700">3B</text>
          <text x="56" y="140" textAnchor="middle" fill={subtextColor} fontSize="7" fontFamily="'SF Mono', monospace" letterSpacing="0.08em">EDGE</text>

          {/* BLOCK 2: 7B (Desktop Tier) - Centered at X=120 */}
          <line x1="120" y1="58" x2="120" y2="128" stroke={svgFaint} strokeDasharray="2 3" strokeWidth="0.8" />
          {/* Top Face */}
          <path d="M120 50 L142 61 L120 72 L98 61 Z" fill={svgFill} stroke={svgStroke} strokeWidth="1.2" />
          {/* Left Face */}
          <path d="M98 61 L120 72 L120 128 L98 117 Z" fill={svgFill} stroke={svgStroke} strokeWidth="1.2" />
          {/* Right Face */}
          <path d="M120 72 L142 61 L142 117 L120 128 Z" fill={svgFill} stroke={svgStroke} strokeWidth="1.2" />
          <text x="120" y="65" textAnchor="middle" fill={textColor} fontSize="10.5" fontFamily="'SF Mono', monospace" fontWeight="700">7B</text>
          <text x="120" y="140" textAnchor="middle" fill={subtextColor} fontSize="7" fontFamily="'SF Mono', monospace" letterSpacing="0.08em">DESKTOP</text>

          {/* BLOCK 3: 14B (Workstation Tier) - Centered at X=184 */}
          <line x1="184" y1="32" x2="184" y2="128" stroke={svgFaint} strokeDasharray="2 3" strokeWidth="0.8" />
          {/* Top Face */}
          <path d="M184 22 L210 35 L184 48 L158 35 Z" fill={svgFill} stroke={svgStroke} strokeWidth="1.2" />
          {/* Left Face */}
          <path d="M158 35 L184 48 L184 128 L158 115 Z" fill={svgFill} stroke={svgStroke} strokeWidth="1.2" />
          {/* Right Face */}
          <path d="M184 48 L210 35 L210 115 L184 128 Z" fill={svgFill} stroke={svgStroke} strokeWidth="1.2" />
          <text x="184" y="39" textAnchor="middle" fill={textColor} fontSize="11" fontFamily="'SF Mono', monospace" fontWeight="700">14B</text>
          <text x="184" y="140" textAnchor="middle" fill={subtextColor} fontSize="7" fontFamily="'SF Mono', monospace" letterSpacing="0.08em">STATION</text>

          {/* Centered Bottom Status Pill */}
          <rect x="46" y="152" width="148" height="15" rx="3" fill={diagramBg} stroke={diagramBorder} />
          <text x="120" y="162.5" textAnchor="middle" fill={subtextColor} fontSize="7.5" fontFamily="'SF Mono', monospace" letterSpacing="0.1em">
            GGUF Q4_K_M // ZERO-TOKEN COST
          </text>
        </svg>
      )
    },
    {
      id: 'heavy-architectures',
      title: 'COMPLEX FOUNDATION ENGINES',
      desc: 'Access state-of-the-art heavy reasoning architectures (Llama 3.2, Qwen 2.5, Phi 3.5) pre-aligned for enterprise workflows and internal infrastructure deployment.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke={textColor} strokeWidth="1.5" />
          <path d="M12 7 V12 L16 14" stroke={textColor} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      diagram: (
        <svg width="100%" height="170" viewBox="0 0 240 170" fill="none" style={{ display: 'block' }}>
          {/* Crosshairs & Alignment Marks */}
          <path d="M12 12 H18 M15 9 V15" stroke={svgFaint} strokeWidth="1" strokeLinecap="round" />
          <path d="M222 12 H228 M225 9 V15" stroke={svgFaint} strokeWidth="1" strokeLinecap="round" />
          <line x1="28" y1="74" x2="212" y2="74" stroke={svgFaint} strokeDasharray="2 4" strokeWidth="0.8" />
          <line x1="120" y1="14" x2="120" y2="134" stroke={svgFaint} strokeDasharray="2 4" strokeWidth="0.8" />

          {/* Outer Calibrated Reticle Ring (R=56) */}
          <circle cx="120" cy="74" r="56" stroke={svgFaint} strokeWidth="1" strokeDasharray="3 5" />
          
          {/* Precision Cardinal Ticks */}
          <line x1="120" y1="15" x2="120" y2="21" stroke={svgStroke} strokeWidth="1.2" />
          <line x1="120" y1="127" x2="120" y2="133" stroke={svgStroke} strokeWidth="1.2" />
          <line x1="61" y1="74" x2="67" y2="74" stroke={svgStroke} strokeWidth="1.2" />
          <line x1="173" y1="74" x2="179" y2="74" stroke={svgStroke} strokeWidth="1.2" />

          {/* Model Orbit Nodes */}
          <circle cx="78" cy="38" r="2.5" fill={textColor} />
          <text x="73" y="34" textAnchor="end" fill={subtextColor} fontSize="6.5" fontFamily="'SF Mono', monospace">LLAMA 3.2</text>
          
          <circle cx="162" cy="38" r="2.5" fill={textColor} />
          <text x="167" y="34" textAnchor="start" fill={subtextColor} fontSize="6.5" fontFamily="'SF Mono', monospace">QWEN 2.5</text>
          
          <circle cx="168" cy="104" r="2.5" fill={textColor} />
          <text x="173" y="108" textAnchor="start" fill={subtextColor} fontSize="6.5" fontFamily="'SF Mono', monospace">PHI 3.5</text>

          {/* Gauge Background Track (R=45) */}
          <circle cx="120" cy="74" r="45" stroke={svgFaint} strokeWidth="4" />
          
          {/* Active 94.8% Gauge Arc (Circumference ≈ 282.7, 94.8% ≈ 268) */}
          <circle
            cx="120"
            cy="74"
            r="45"
            stroke={textColor}
            strokeWidth="4"
            strokeDasharray="268 283"
            strokeLinecap="round"
            transform="rotate(-90 120 74)"
          />

          {/* Inner Decorative Dial Face (R=34) */}
          <circle cx="120" cy="74" r="34" fill={svgFill} stroke={diagramBorder} strokeWidth="1" />

          {/* Center Benchmark Telemetry */}
          <text x="120" y="63" textAnchor="middle" fill={subtextColor} fontSize="7" fontFamily="'SF Mono', monospace" letterSpacing="0.12em">
            OPEN BENCHMARK
          </text>
          <text x="120" y="83" textAnchor="middle" fill={textColor} fontSize="20" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" letterSpacing="-0.03em">
            94.8%
          </text>
          <text x="120" y="94" textAnchor="middle" fill={subtextColor} fontSize="6.5" fontFamily="'SF Mono', monospace" letterSpacing="0.08em">
            MMLU-PRO // MATH-500
          </text>

          {/* Bottom Telemetry Pill */}
          <rect x="44" y="152" width="152" height="15" rx="3" fill={diagramBg} stroke={diagramBorder} />
          <text x="120" y="162.5" textAnchor="middle" fill={subtextColor} fontSize="7.5" fontFamily="'SF Mono', monospace" letterSpacing="0.1em">
            FOUNDATION REASONING STACK
          </text>
        </svg>
      )
    },
    {
      id: 'weight-export',
      title: '1-CLICK WEIGHT FILE EXPORTS',
      desc: 'Export your complete functional model weights and custom LoRA adapters with a single click (subject to the base model\'s open-weights license). Deploy on your own private cloud or air-gapped systems.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 4 V16 M7 11 L12 16 L17 11" stroke={textColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 20 H20" stroke={textColor} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
      diagram: (
        <svg width="100%" height="170" viewBox="0 0 240 170" fill="none" style={{ display: 'block' }}>
          {/* Crosshairs & Alignment Marks */}
          <path d="M12 12 H18 M15 9 V15" stroke={svgFaint} strokeWidth="1" strokeLinecap="round" />
          <path d="M222 12 H228 M225 9 V15" stroke={svgFaint} strokeWidth="1" strokeLinecap="round" />

          {/* Coordinate Frame & Technical Grid */}
          <path d="M26 38 L214 38 M26 112 L214 112" stroke={svgFaint} strokeDasharray="2 4" strokeWidth="0.8" />
          
          {/* Floating Dimension Brackets */}
          <path d="M38 48 H32 V96 H38" stroke={svgFaint} strokeWidth="1.2" fill="none" />
          <text x="24" y="74" textAnchor="middle" fill={subtextColor} fontSize="6.5" fontFamily="'SF Mono', monospace" transform="rotate(-90 24 74)">
            100% WEIGHTS
          </text>

          <path d="M202 48 H208 V96 H202" stroke={svgFaint} strokeWidth="1.2" fill="none" />
          <text x="216" y="74" textAnchor="middle" fill={subtextColor} fontSize="6.5" fontFamily="'SF Mono', monospace" transform="rotate(90 216 74)">
            AIR-GAPPED
          </text>

          {/* Central Isometric Tensor Matrix Cube - Centered at X=120 */}
          {/* Top Face */}
          <path d="M120 34 L154 50 L120 66 L86 50 Z" fill={svgFill} stroke={svgStroke} strokeWidth="1.2" />
          {/* Internal Top Lattice */}
          <line x1="103" y1="42" x2="137" y2="58" stroke={svgFaint} strokeWidth="0.8" />
          <line x1="137" y1="42" x2="103" y2="58" stroke={svgFaint} strokeWidth="0.8" />
          
          {/* Left Face */}
          <path d="M86 50 L120 66 L120 104 L86 88 Z" fill={svgFill} stroke={svgStroke} strokeWidth="1.2" />
          <line x1="86" y1="63" x2="120" y2="79" stroke={svgFaint} strokeWidth="0.8" />
          <line x1="86" y1="76" x2="120" y2="92" stroke={svgFaint} strokeWidth="0.8" />

          {/* Right Face */}
          <path d="M120 66 L154 50 L154 88 L120 104 Z" fill={svgFill} stroke={svgStroke} strokeWidth="1.2" />
          <line x1="120" y1="79" x2="154" y2="63" stroke={svgFaint} strokeWidth="0.8" />
          <line x1="120" y1="92" x2="154" y2="76" stroke={svgFaint} strokeWidth="0.8" />

          {/* Export Stream / Downward Vector */}
          <line x1="120" y1="104" x2="120" y2="134" stroke={textColor} strokeWidth="1.6" />
          <path d="M115 127 L120 134 L125 127" stroke={textColor} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Telemetry Dots flanking stream */}
          <circle cx="104" cy="119" r="1.5" fill={svgStroke} />
          <circle cx="136" cy="119" r="1.5" fill={svgStroke} />

          {/* Centered Export File Format Badge */}
          <rect x="46" y="152" width="148" height="15" rx="3" fill={diagramBg} stroke={diagramBorder} />
          <text x="120" y="162.5" textAnchor="middle" fill={textColor} fontSize="7.5" fontFamily="'SF Mono', monospace" fontWeight="600" letterSpacing="0.1em">
            GGUF / SAFETENSORS
          </text>
        </svg>
      )
    },
    {
      id: 'retrain-sync',
      title: 'RETRAIN PANEL INTEGRATION',
      desc: 'Instantly connect any model from our open catalog directly into our QLoRA retraining panel to fine-tune parameters using your corporate operational data.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M4 12 A8 8 0 0 1 12 4 M20 12 A8 8 0 0 1 12 20" stroke={textColor} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M12 1 V7 L15 4 M12 23 V17 L9 20" stroke={textColor} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      diagram: (
        <svg width="100%" height="170" viewBox="0 0 240 170" fill="none" style={{ display: 'block' }}>
          {/* Crosshairs & Alignment Marks */}
          <path d="M12 12 H18 M15 9 V15" stroke={svgFaint} strokeWidth="1" strokeLinecap="round" />
          <path d="M222 12 H228 M225 9 V15" stroke={svgFaint} strokeWidth="1" strokeLinecap="round" />

          {/* Centered Studio HUD Console Frame (X=120) */}
          <rect x="22" y="22" width="196" height="116" rx="6" fill={svgFill} stroke={diagramBorder} strokeWidth="1" />
          
          {/* Console Header Bar */}
          <rect x="22" y="22" width="196" height="22" rx="6" fill={diagramBg} />
          <line x1="22" y1="44" x2="218" y2="44" stroke={diagramBorder} strokeWidth="1" />
          
          {/* Status Indicator Dot & Header Text */}
          <circle cx="35" cy="33" r="3" fill="#22c55e" />
          <text x="44" y="36" fill={textColor} fontSize="7.5" fontFamily="'SF Mono', monospace" fontWeight="700" letterSpacing="0.08em">
            RETRAIN STUDIO
          </text>
          <text x="206" y="36" textAnchor="end" fill={subtextColor} fontSize="7" fontFamily="'SF Mono', monospace">
            QLORA v2.4
          </text>

          {/* Left Pane: Training Loss Convergence Graph */}
          <line x1="34" y1="120" x2="114" y2="120" stroke={svgFaint} strokeWidth="0.8" />
          <line x1="34" y1="56" x2="34" y2="120" stroke={svgFaint} strokeWidth="0.8" />
          <line x1="34" y1="78" x2="114" y2="78" stroke={svgFaint} strokeDasharray="2 3" strokeWidth="0.6" />
          <line x1="34" y1="99" x2="114" y2="99" stroke={svgFaint} strokeDasharray="2 3" strokeWidth="0.6" />

          {/* Loss Convergence Curve */}
          <path
            d="M36 66 C48 70, 62 108, 112 114"
            stroke={textColor}
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="112" cy="114" r="2.5" fill={textColor} />
          
          <text x="36" y="53" fill={subtextColor} fontSize="6.5" fontFamily="'SF Mono', monospace">
            LOSS: 0.124
          </text>
          <text x="114" y="128" textAnchor="end" fill={subtextColor} fontSize="6" fontFamily="'SF Mono', monospace">
            EPOCH 3
          </text>

          {/* Pane Divider Line */}
          <line x1="122" y1="48" x2="122" y2="132" stroke={diagramBorder} strokeWidth="1" />

          {/* Right Pane: Adapter Telemetry & Parameters */}
          <text x="130" y="60" fill={subtextColor} fontSize="6.5" fontFamily="'SF Mono', monospace" letterSpacing="0.06em">
            TARGET:
          </text>
          <text x="130" y="71" fill={textColor} fontSize="7.5" fontFamily="'SF Mono', monospace" fontWeight="600">
            ALL-LINEAR
          </text>

          <text x="130" y="84" fill={subtextColor} fontSize="6.5" fontFamily="'SF Mono', monospace" letterSpacing="0.06em">
            LORA RANK:
          </text>
          <text x="130" y="95" fill={textColor} fontSize="7.5" fontFamily="'SF Mono', monospace" fontWeight="600">
            r = 64 / a = 128
          </text>

          <text x="130" y="108" fill={subtextColor} fontSize="6.5" fontFamily="'SF Mono', monospace" letterSpacing="0.06em">
            STATUS:
          </text>
          <text x="130" y="120" fill="#22c55e" fontSize="7.5" fontFamily="'SF Mono', monospace" fontWeight="600">
            ● CONVERGED
          </text>

          {/* Bottom Telemetry Badge */}
          <rect x="42" y="152" width="156" height="15" rx="3" fill={diagramBg} stroke={diagramBorder} />
          <text x="120" y="162.5" textAnchor="middle" fill={textColor} fontSize="7.5" fontFamily="'SF Mono', monospace" fontWeight="600" letterSpacing="0.1em">
            QLORA: READY // FINE-TUNED
          </text>
        </svg>
      )
    }
  ];

  return (
    <section
      className="open-weights-banner-section"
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
          .open-weights-banner-section {
            padding: 3rem 1.15rem 3.25rem 1.15rem !important;
          }
          .open-weights-banner-inner {
            gap: 1.75rem !important;
          }
          .open-weights-editorial-title {
            font-size: clamp(24px, 6.2vw, 32px) !important;
            line-height: 1.15 !important;
          }
          .open-weights-editorial-desc {
            font-size: 13.5px !important;
            line-height: 1.55 !important;
          }
        }
      `}</style>

      <div
        className="open-weights-banner-inner"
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
        {/* 01. GLYNNE × OPEN WEIGHTS BRANDING HEADER */}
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
              href="/Librarymodel"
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
                OPEN WEIGHTS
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
                CURATED GGUF &amp; FOUNDATION CATALOG
              </div>
              <div
                style={{
                  fontSize: '14px',
                  color: textColor,
                  fontWeight: 500,
                  letterSpacing: '-0.01em',
                }}
              >
                Zero-Token-Fee Local Weights &amp; Enterprise Retraining Stack — Built by GLYNNE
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
            <span>OPEN-WEIGHTS // GGUF · SAFETENSORS</span>
          </div>
        </div>

        {/* 02. EDITORIAL HEADLINE & STORY */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            maxWidth: '880px',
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
            <FiLayers size={13} />
            <span>OPEN-SOURCE LLM ARCHITECTURES // SOVEREIGNTY</span>
          </div>

          <h2
            className="open-weights-editorial-title"
            style={{
              margin: 0,
              fontSize: 'clamp(28px, 3.4vw, 44px)',
              fontWeight: 400,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              color: textColor,
            }}
          >
            Open Weights. Total Sovereignty.
          </h2>

          <p
            className="open-weights-editorial-desc"
            style={{
              margin: 0,
              fontSize: 'clamp(14.5px, 1.2vw, 16px)',
              lineHeight: 1.65,
              color: subtextColor,
              fontWeight: 300,
              maxWidth: '820px',
            }}
          >
            Explore and download our curated catalog of open-source LLM architectures. From ultra-lightweight models for local device execution to heavy foundation engines pre-configured for retraining.
          </p>
        </div>

        {/* 03. 4-CARD ARCHITECTURE GRID (WITH TECHNICAL DIAGRAMS) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {cards.map((card) => (
            <div
              key={card.id}
              style={{
                backgroundColor: cardBg,
                border: `1px solid ${borderLine}`,
                padding: '1.25rem',
                borderRadius: '4px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '18px',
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
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '10px',
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontSize: '12.5px',
                      fontFamily: monoFont,
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: textColor,
                      lineHeight: 1.35,
                    }}
                  >
                    {card.title}
                  </h3>
                  <div style={{ flexShrink: 0 }}>{card.icon}</div>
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
                  {card.desc}
                </p>
              </div>

              {/* Diagram Area */}
              <div
                style={{
                  width: '100%',
                  backgroundColor: diagramBg,
                  border: `1px solid ${diagramBorder}`,
                  borderRadius: '4px',
                  padding: '10px',
                  boxSizing: 'border-box',
                  overflow: 'hidden',
                }}
              >
                {card.diagram}
              </div>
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
            href="/ai-available"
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
            <span>Compare Model Benchmarks</span>
            <FiArrowRight size={14} />
          </Link>

          <Link
            href="/Librarymodel"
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
            <span>Download Open-Weights (.GGUF)</span>
            <FiArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
