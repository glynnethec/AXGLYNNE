'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiCpu, FiHardDrive, FiGlobe, FiShield, FiArrowUpRight } from 'react-icons/fi';
import { ApiGatewayScene } from '@/app/Methodology/components/harness_ai_video/compositions/elevenlabs/ApiGatewayScene';
import { MONO_FONT, SecurityRemotionPreview, useSecurityThemeTokens } from './SecurityThemePrimitives';

const PROVIDERS = [
  { name: 'OpenAI', role: 'Cloud Reasoning' },
  { name: 'Google Gemini', role: 'Multimodal & Long Context' },
  { name: 'Anthropic Claude', role: 'Code & Synthesis' },
  { name: 'Local GGUF (Air-Gap)', role: 'Qwen · Llama · DeepSeek' },
];

export default function SecurityHardwareSovereignty() {
  const { textColor, subtextColor, borderLine, borderStrong, cardBg, surfaceElevated } =
    useSecurityThemeTokens();

  return (
    <section
      id="security-sovereignty"
      className="security-section-pad"
      style={{
        width: '100%',
        boxSizing: 'border-box',
        padding: '5rem clamp(20px, 4.5vw, 64px)',
        borderBottom: `1px solid ${borderLine}`,
        position: 'relative',
        zIndex: 10,
      }}
    >
      <style>{`
        .sec-sov-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.5rem;
        }
        .sec-providers-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 10px;
        }
        @media (max-width: 920px) {
          .sec-sov-grid {
            grid-template-columns: 1fr;
          }
          .sec-providers-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>

      <div style={{ maxWidth: '1320px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        <div style={{ maxWidth: '820px', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <span
            style={{
              fontFamily: MONO_FONT,
              fontSize: '10.5px',
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: subtextColor,
              textTransform: 'uppercase',
            }}
          >
            04 // INFRASTRUCTURE SOVEREIGNTY &amp; MODEL INDEPENDENCE
          </span>
          <h2
            style={{
              margin: 0,
              fontSize: 'clamp(24px, 3.2vw, 38px)',
              fontWeight: 500,
              letterSpacing: '-0.03em',
              lineHeight: 1.15,
              color: textColor,
            }}
          >
            Swap any model engine. Keep the cryptographic perimeter intact.
          </h2>
          <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.65, fontWeight: 300, color: subtextColor }}>
            Whether routing workloads across dedicated NVIDIA H100 SXM5 GPU partitions or running completely disconnected on local hardware via{' '}
            <strong style={{ color: textColor, fontWeight: 500 }}>glynne-ai-offline</strong> and{' '}
            <strong style={{ color: textColor, fontWeight: 500 }}>glynne-ax-fit</strong>, enterprise data sovereignty and MCP policy enforcement never change.
          </p>
        </div>

        {/* Two Hardware & Gateway Cards using Real Project Assets */}
        <div className="sec-sov-grid">
          {/* Card 1: NVIDIA H100 Cryptographic Partitioning */}
          <div
            style={{
              borderRadius: '14px',
              border: `1px solid ${borderLine}`,
              backgroundColor: cardBg,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', backgroundColor: '#050507', overflow: 'hidden' }}>
              <Image
                src="/images/nvidia_h100_exploded.jpg"
                alt="NVIDIA H100 SXM5 Dedicated Compute Enclave"
                fill
                sizes="(max-width: 920px) 100vw, 50vw"
                style={{ objectFit: 'cover', opacity: 0.92 }}
              />
            </div>
            <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: MONO_FONT, fontSize: '10px', color: subtextColor }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: textColor, fontWeight: 700 }}>
                  <FiCpu size={13} /> HARDWARE ENCLAVE · H100 SXM5
                </span>
                <span>ZERO AT-REST PROMPT RETENTION</span>
              </div>
              <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: textColor }}>
                Dedicated GPU Memory &amp; Tenant Isolation
              </h3>
              <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.6, color: subtextColor, fontWeight: 300 }}>
                Custom QLoRA 4-bit NF4 fine-tuning and FP8 inference run over isolated 80GB HBM3 partitions. Your weights, proprietary XML schemas, and training JSONL files never leak into shared public model weights.
              </p>
              <div style={{ display: 'flex', gap: '14px', paddingTop: '6px', fontFamily: MONO_FONT, fontSize: '11px' }}>
                <Link href="/tools/glynne-ai-offline" style={{ color: textColor, textDecoration: 'underline', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  Air-Gap CLI (glynne-ai-offline) <FiArrowUpRight size={12} />
                </Link>
                <Link href="/tools/glynne-ax-fit" style={{ color: subtextColor, textDecoration: 'underline', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  AX-FIT Hardware Eval <FiArrowUpRight size={12} />
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2: Unified Model-Agnostic API Gateway */}
          <div
            style={{
              borderRadius: '14px',
              border: `1px solid ${borderLine}`,
              backgroundColor: cardBg,
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '18px',
            }}
          >
            <SecurityRemotionPreview
              SceneComponent={ApiGatewayScene}
              durationInFrames={360}
              badge="UNIFIED API GATEWAY // ZERO LOCK-IN"
              caption="SWAPPABLE ENGINES"
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: MONO_FONT, fontSize: '10px', color: subtextColor }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: textColor, fontWeight: 700 }}>
                  <FiGlobe size={13} /> OPENAI-COMPATIBLE GATEWAY
                </span>
                <span>SUB-API KEY ROUTING</span>
              </div>
              <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: textColor }}>
                Model Independence Without Re-Architecting Security
              </h3>
              <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.6, color: subtextColor, fontWeight: 300 }}>
                Swap between OpenAI, Google Gemini, Anthropic Claude, or air-gapped GGUF open-weights models cleanly based on cost, compliance zone, or latency—without changing downstream MCP guardrails.
              </p>
            </div>
          </div>
        </div>

        {/* Swappable Model Bar */}
        <div className="sec-providers-grid">
          {PROVIDERS.map((p) => (
            <div
              key={p.name}
              style={{
                padding: '14px 16px',
                borderRadius: '10px',
                border: `1px solid ${borderStrong}`,
                backgroundColor: surfaceElevated,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
              }}
            >
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: textColor }}>{p.name}</div>
                <div style={{ fontFamily: MONO_FONT, fontSize: '10px', color: subtextColor }}>{p.role}</div>
              </div>
              <FiHardDrive size={14} color={subtextColor} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
