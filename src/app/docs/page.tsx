'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import { useTheme } from '@/lib/ThemeContext';
import {
  FiBookOpen,
  FiZap,
  FiMic,
  FiCpu,
  FiDatabase,
  FiShield,
  FiChevronRight,
  FiArrowRight,
  FiCopy,
  FiCheck,
  FiTerminal,
} from 'react-icons/fi';

interface DocSection {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  ctaLabel: string;
  ctaHref: string;
  highlights: { label: string; value: string }[];
  steps: { title: string; body: string }[];
  codeTitle?: string;
  codeSnippet?: string;
}

const DOC_SECTIONS: DocSection[] = [
  {
    id: 'quickstart',
    tag: '01 // PLATFORM ARCHITECTURE',
    title: 'Quickstart & Ecosystem Overview',
    subtitle:
      'Understand how GLYNNE S.A.S. B2B harness engineering and the open AX GLYNNE developer platform work together.',
    icon: <FiBookOpen size={16} />,
    ctaLabel: 'Open Models Provider',
    ctaHref: '/models_provider',
    highlights: [
      { label: 'Architecture', value: 'Router → Context → Memory' },
      { label: 'API Standard', value: 'OpenAI SDK Compatible' },
      { label: 'Governance', value: 'Deterministic Harness + HITL' },
    ],
    steps: [
      {
        title: '1. Choose your entry point',
        body: 'Use AX Chat (/AX_chat_public) or AX Voice (/AX_voice) without signing in to explore GLYNNE capabilities, or sign in to unlock the full Panel with persistent history and developer tools.',
      },
      {
        title: '2. Generate a Sub-API Key',
        body: 'Navigate to /models_provider in the Panel, select a model from the catalog, and generate your personal Sub-API key in one click.',
      },
      {
        title: '3. Connect via OpenAI-compatible SDK',
        body: 'Point your existing Python, Node.js, or cURL client to the AX GLYNNE gateway base URL using Bearer token authentication.',
      },
    ],
    codeTitle: 'HTTP Authorization Header',
    codeSnippet: `Authorization: Bearer ax_sub_xxxxxxxxxxxxxxxxxxxxxxxx
Content-Type: application/json`,
  },
  {
    id: 'api-gateway',
    tag: '02 // UNIFIED API GATEWAY',
    title: 'Sub-API Keys & Low-Latency Inference',
    subtitle:
      'Integrate open-weights LLMs into your own backends, web apps, and automation pipelines with an OpenAI-compatible interface.',
    icon: <FiZap size={16} />,
    ctaLabel: 'Launch API Gateway',
    ctaHref: '/models_provider',
    highlights: [
      { label: 'Endpoint Format', value: '/v1/chat/completions' },
      { label: 'Streaming', value: 'Server-Sent Events (SSE)' },
      { label: 'Compatibility', value: 'Python / Node / cURL' },
    ],
    steps: [
      {
        title: 'Model Selection & Routing',
        body: 'Compare latency, context window, and reasoning capabilities in /ai-available before binding a model ID to your Sub-API integration.',
      },
      {
        title: 'Streaming Responses',
        body: 'Enable stream=True for real-time token delivery in conversational interfaces and low-latency agent pipelines.',
      },
    ],
    codeTitle: 'Python (OpenAI SDK Compatible)',
    codeSnippet: `from openai import OpenAI

client = OpenAI(
    api_key="ax_sub_xxxxxxxxxxxxxxxx",
    base_url="https://axglynne.com/api/v1"
)

response = client.chat.completions.create(
    model="ax-reasoning-default",
    messages=[{"role": "user", "content": "Audit our XML workflow."}],
    stream=True
)`,
  },
  {
    id: 'ax-voice-chat',
    tag: '03 // CONVERSATIONAL CORES',
    title: 'AX Voice & AX Chat Architecture',
    subtitle:
      'Modular multi-agent orchestration combining dynamic Markdown context injection, long-term memory summarization, and real-time TTS.',
    icon: <FiMic size={16} />,
    ctaLabel: 'Launch AX Voice',
    ctaHref: '/AX_voice',
    highlights: [
      { label: 'Voice Stream', value: 'POST /api/voice_chat/stream' },
      { label: 'Chat Stream', value: 'POST /api/chat/stream' },
      { label: 'Mobile STT', value: 'Whisper Large v3 Turbo' },
    ],
    steps: [
      {
        title: 'Modular Context Pipeline',
        body: 'Every turn runs Router_Agent to inject only the required domain .md modules, while Memory_Agent compresses older turns beyond 14 messages to prevent repetition.',
      },
      {
        title: 'Continuous-Prosody Voice Streaming',
        body: 'AX Voice streams clause-buffered SSE audio chunks synthesized with ElevenLabs Turbo v2.5, backed by adaptive noise-floor calibration and Tap/Space interruption.',
      },
      {
        title: 'Public vs. Authenticated Modes',
        body: 'External visitors can test /AX_chat_public (20,000 chars per tab) and /AX_voice (10,000 chars per 48h window) without registration; signed-in users get persistent Supabase history.',
      },
    ],
    codeTitle: 'Voice SSE Stream Payload',
    codeSnippet: `POST /api/voice_chat/stream
{
  "messages": [{ "role": "user", "content": "How does Servexcopilot work?" }],
  "language": "es",
  "user_id": "guest_a1b2c3"
}`,
  },
  {
    id: 'qlora-trainer',
    tag: '04 // FINE-TUNING STUDIO',
    title: 'Custom QLoRA Model Training',
    subtitle:
      'Transform private corporate manuals, catalogs, and procedures into a 100% owned fine-tuned model using 4-bit QLoRA and Unsloth.',
    icon: <FiCpu size={16} />,
    ctaLabel: 'Open QLoRA Studio',
    ctaHref: '/studio/qlora-fine-tuning',
    highlights: [
      { label: 'Quantization', value: '4-bit QLoRA + Unsloth' },
      { label: 'Dataset Format', value: 'Automated JSONL' },
      { label: 'Output', value: 'Deployable / Exportable Weights' },
    ],
    steps: [
      {
        title: '1. Define Identity & Rules',
        body: 'Specify your model name, domain role, tone, and operational boundaries inside /Create_you_GLYNNE_model or /studio/qlora-fine-tuning.',
      },
      {
        title: '2. Upload Private Knowledge',
        body: 'Upload documents or raw text; AX_Dataset_Generator structures your content into clean instruction-tuning JSONL pairs automatically.',
      },
      {
        title: '3. Supported Base Models',
        body: 'Train efficiently on unsloth/Qwen2.5-0.5B-Instruct, unsloth/Qwen2.5-1.5B-Instruct, unsloth/Llama-3.2-1B-Instruct, or unsloth/Phi-3.5-mini-instruct.',
      },
    ],
    codeTitle: 'Training Dataset Format (JSONL)',
    codeSnippet: `{"instruction": "You are an internal SOP advisor.", "input": "How are XML tags validated?", "output": "Every node passes the comparative pre-audit before injection."}`,
  },
  {
    id: 'model-library',
    tag: '05 // OPEN-WEIGHTS LIBRARY',
    title: 'Local & Air-Gapped GGUF Deployment',
    subtitle:
      'Download curated quantized model weights directly for local execution on private servers or offline hardware with full data sovereignty.',
    icon: <FiDatabase size={16} />,
    ctaLabel: 'Browse Model Library',
    ctaHref: '/Librarymodel',
    highlights: [
      { label: 'Formats', value: 'GGUF · FP16 · EXL2' },
      { label: 'Runtimes', value: 'Ollama · LM Studio · llama.cpp' },
      { label: 'Network', value: '100% Offline / Air-Gapped' },
    ],
    steps: [
      {
        title: '1. Select by VRAM / RAM Budget',
        body: 'Browse the curated catalog in /Librarymodel and match quantization level (e.g. Q4_K_M, Q8_0) to your hardware.',
      },
      {
        title: '2. Pull & Run Locally',
        body: 'Download the .gguf artifact or generated Modelfile and run it immediately with Ollama or llama.cpp without external cloud calls.',
      },
    ],
    codeTitle: 'Run Downloaded GGUF with Ollama',
    codeSnippet: `ollama create ax-local -f ./Modelfile
ollama run ax-local`,
  },
  {
    id: 'security-mcp',
    tag: '06 // GOVERNANCE & SECURITY',
    title: 'Deterministic MCP Harnesses & Security',
    subtitle:
      'How GLYNNE prevents AI hallucinations in production systems—proven in SERVEXcopilot × ALYSA.',
    icon: <FiShield size={16} />,
    ctaLabel: 'View Servex Case Study',
    ctaHref: '/case-studies/servex',
    highlights: [
      { label: 'Control Layer', value: 'MCP Tool Harness' },
      { label: 'Access Control', value: 'Supabase RLS + SSO' },
      { label: 'Data Policy', value: 'Zero External Training' },
    ],
    steps: [
      {
        title: 'Audit Before Automation',
        body: 'We map business rules into deterministic software boundaries first. AI executes scoped tools via Model Context Protocol (MCP) rather than mutating raw databases blindly.',
      },
      {
        title: 'Strict Data Isolation',
        body: 'Enterprise deployments enforce Row-Level Security (RLS), Microsoft/OAuth SSO, TLS 1.3 in transit, and AES-256 at rest. Customer prompts are never used to train third-party public models.',
      },
    ],
  },
  {
    id: 'open-source-clis',
    tag: '07 // OPEN-SOURCE PYPI CLIS (R&D)',
    title: 'glynne-claude-free, glynne-ai-offline & glynne-ax-fit',
    subtitle:
      'MIT-licensed PyPI developer tools maintained by AXGLYNNE (GLYNNE S.A.S.) as our open-source contribution to sovereign AI.',
    icon: <FiTerminal size={16} />,
    ctaLabel: 'Explore glynne-claude-free',
    ctaHref: '/tools/glynne-claude-free',
    highlights: [
      { label: 'Free Claude Code CLI', value: 'pipx install glynne-claude-free' },
      { label: 'Offline Local CLI', value: 'pipx install glynne-ai-offline' },
      { label: 'Hardware Evaluator', value: 'pipx install glynne-ax-fit' },
    ],
    steps: [
      {
        title: 'glynne-claude-free (/tools/glynne-claude-free)',
        body: 'Dual Anthropic /v1/messages and OpenAI /v1/chat/completions local gateway (127.0.0.1:20129) connecting the official Claude Code CLI to free-tier APIs (Google Gemini 3.5, NVIDIA Nemotron 3.5, Kimi K3.1, OpenRouter :free, Zhipu, Groq) with zero MITM and token compression.',
      },
      {
        title: 'glynne-ai-offline (/tools/glynne-ai-offline)',
        body: '100% offline local AI CLI (<=30% RAM/VRAM) with Markdown graph memory and Code Mode sandbox for air-gapped execution.',
      },
      {
        title: 'glynne-ax-fit (/tools/glynne-ax-fit)',
        body: 'Cross-platform hardware evaluator auditing CPU, RAM, GPU VRAM, and GGUF quantizations across macOS, Windows, and Linux.',
      },
    ],
    codeTitle: 'Install AXGLYNNE Open-Source PyPI CLIs',
    codeSnippet: `pipx install glynne-claude-free
pipx install glynne-ai-offline
pipx install glynne-ax-fit`,
  },
];

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState('quickstart');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const textColor = isDark ? '#ffffff' : '#111111';
  const subtextColor = isDark ? '#a1a1aa' : '#555555';
  const borderLine = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(0, 0, 0, 0.12)';
  const cardBg = isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)';
  const monoFont = "'SF Mono', Monaco, 'Courier New', monospace";

  const currentDoc = DOC_SECTIONS.find((s) => s.id === activeSection) || DOC_SECTIONS[0];

  const handleCopy = (text: string, id: string) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {}
  };

  return (
    <>
      <Header />
      <BackgroundWrapper theme={theme}>
        <div
          className="docs-root-container"
          style={{
            minHeight: '100vh',
            padding: '132px clamp(18px, 4.5vw, 48px) 84px clamp(18px, 4.5vw, 48px)',
            maxWidth: '1220px',
            margin: '0 auto',
            position: 'relative',
            zIndex: 10,
            boxSizing: 'border-box',
          }}
        >
          {/* Editorial Header */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              paddingBottom: '28px',
              marginBottom: '36px',
              borderBottom: `1px solid ${borderLine}`,
            }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: monoFont,
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: subtextColor,
              }}
            >
              <FiTerminal size={13} />
              <span>AX GLYNNE // TECHNICAL DOCUMENTATION</span>
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: 'clamp(28px, 4.2vw, 46px)',
                fontWeight: 400,
                letterSpacing: '-0.03em',
                lineHeight: 1.12,
                color: textColor,
              }}
            >
              Developer &amp; Architecture Documentation
            </h1>

            <p
              style={{
                margin: 0,
                fontSize: 'clamp(14px, 1.15vw, 15.5px)',
                lineHeight: 1.6,
                color: subtextColor,
                fontWeight: 300,
                maxWidth: '720px',
              }}
            >
              Complete technical reference for AX GLYNNE Sub-APIs, real-time Voice &amp; Chat cores, QLoRA fine-tuning,
              local GGUF deployment, and deterministic MCP harnesses.
            </p>
          </div>

          {/* Two-Column Documentation Layout */}
          <div
            className="docs-layout-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '280px minmax(0, 1fr)',
              gap: '32px',
              alignItems: 'start',
            }}
          >
            {/* Sidebar Navigation */}
            <aside
              className="docs-sidebar"
              style={{
                backgroundColor: cardBg,
                border: `1px solid ${borderLine}`,
                borderRadius: '6px',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              {DOC_SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    className="docs-nav-btn"
                    onClick={() => setActiveSection(sec.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '4px',
                      border: isActive ? `1px solid ${borderLine}` : '1px solid transparent',
                      backgroundColor: isActive
                        ? isDark
                          ? '#ffffff'
                          : '#111111'
                        : 'transparent',
                      color: isActive
                        ? isDark
                          ? '#000000'
                          : '#ffffff'
                        : subtextColor,
                      fontSize: '13px',
                      fontWeight: isActive ? 600 : 400,
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                      <span style={{ flexShrink: 0, display: 'flex' }}>{sec.icon}</span>
                      <span
                        style={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {sec.title}
                      </span>
                    </div>
                    <FiChevronRight size={13} style={{ flexShrink: 0, opacity: isActive ? 1 : 0.4 }} />
                  </button>
                );
              })}
            </aside>

            {/* Active Documentation Panel */}
            <main
              className="docs-content-panel"
              style={{
                backgroundColor: cardBg,
                border: `1px solid ${borderLine}`,
                borderRadius: '6px',
                padding: 'clamp(20px, 3.5vw, 36px)',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
              }}
            >
              {/* Section Tag & Title */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <span
                  style={{
                    fontFamily: monoFont,
                    fontSize: '11px',
                    letterSpacing: '0.14em',
                    color: subtextColor,
                    textTransform: 'uppercase',
                    fontWeight: 600,
                  }}
                >
                  {currentDoc.tag}
                </span>

                <h2
                  style={{
                    margin: 0,
                    fontSize: 'clamp(22px, 2.5vw, 30px)',
                    fontWeight: 500,
                    color: textColor,
                    letterSpacing: '-0.02em',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  {currentDoc.title}
                </h2>

                <p
                  style={{
                    margin: 0,
                    fontSize: '14.5px',
                    lineHeight: 1.6,
                    color: subtextColor,
                    fontWeight: 300,
                  }}
                >
                  {currentDoc.subtitle}
                </p>
              </div>

              {/* Technical Spec Highlights */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '12px',
                }}
              >
                {currentDoc.highlights.map((h) => (
                  <div
                    key={h.label}
                    style={{
                      padding: '12px 14px',
                      borderRadius: '4px',
                      border: `1px solid ${borderLine}`,
                      backgroundColor: isDark ? 'rgba(255, 255, 255, 0.015)' : 'rgba(0, 0, 0, 0.015)',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: monoFont,
                        fontSize: '10px',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: subtextColor,
                        marginBottom: '4px',
                      }}
                    >
                      {h.label}
                    </div>
                    <div
                      style={{
                        fontSize: '13px',
                        fontWeight: 600,
                        color: textColor,
                      }}
                    >
                      {h.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Structured Steps */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {currentDoc.steps.map((step) => (
                  <div
                    key={step.title}
                    style={{
                      paddingBottom: '14px',
                      borderBottom: `1px solid ${borderLine}`,
                    }}
                  >
                    <h3
                      style={{
                        margin: '0 0 6px 0',
                        fontSize: '14px',
                        fontWeight: 600,
                        color: textColor,
                      }}
                    >
                      {step.title}
                    </h3>
                    <p
                      style={{
                        margin: 0,
                        fontSize: '13.5px',
                        lineHeight: 1.6,
                        color: subtextColor,
                        fontWeight: 300,
                      }}
                    >
                      {step.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Code Snippet Block */}
              {currentDoc.codeSnippet && (
                <div
                  style={{
                    borderRadius: '6px',
                    border: `1px solid ${borderLine}`,
                    overflow: 'hidden',
                    backgroundColor: isDark ? '#09090b' : '#f4f4f5',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '9px 14px',
                      borderBottom: `1px solid ${borderLine}`,
                      fontFamily: monoFont,
                      fontSize: '11px',
                      color: subtextColor,
                    }}
                  >
                    <span>{currentDoc.codeTitle || 'Example'}</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(currentDoc.codeSnippet!, currentDoc.id)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        background: 'transparent',
                        border: 'none',
                        color: subtextColor,
                        cursor: 'pointer',
                        fontFamily: monoFont,
                        fontSize: '11px',
                        padding: 0,
                      }}
                    >
                      {copiedId === currentDoc.id ? <FiCheck size={13} /> : <FiCopy size={13} />}
                      <span>{copiedId === currentDoc.id ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre
                    style={{
                      margin: 0,
                      padding: '14px 16px',
                      fontFamily: monoFont,
                      fontSize: '12.5px',
                      lineHeight: 1.6,
                      color: textColor,
                      overflowX: 'auto',
                    }}
                  >
                    <code>{currentDoc.codeSnippet}</code>
                  </pre>
                </div>
              )}

              {/* Direct Tool CTA */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', paddingTop: '4px' }}>
                <Link
                  href={currentDoc.ctaHref}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 18px',
                    borderRadius: '999px',
                    backgroundColor: isDark ? '#ffffff' : '#111111',
                    color: isDark ? '#000000' : '#ffffff',
                    fontSize: '13px',
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  <span>{currentDoc.ctaLabel}</span>
                  <FiArrowRight size={14} />
                </Link>

                <Link
                  href="/contact"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 18px',
                    borderRadius: '999px',
                    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)',
                    border: `1px solid ${borderLine}`,
                    color: textColor,
                    fontSize: '13px',
                    fontWeight: 500,
                    textDecoration: 'none',
                  }}
                >
                  <span>Contact Engineering</span>
                </Link>
              </div>
            </main>
          </div>
        </div>
      </BackgroundWrapper>
      <Footer />

      <style>{`
        @media (max-width: 900px) {
          .docs-layout-grid {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
          }
          .docs-sidebar {
            flex-direction: row !important;
            overflow-x: auto !important;
            padding: 8px !important;
            gap: 6px !important;
          }
          .docs-nav-btn {
            width: auto !important;
            flex-shrink: 0 !important;
            padding: 9px 12px !important;
            font-size: 12px !important;
          }
        }
        @media (max-width: 700px) {
          .docs-root-container {
            padding: 96px 14px 56px 14px !important;
          }
        }
      `}</style>
    </>
  );
}
