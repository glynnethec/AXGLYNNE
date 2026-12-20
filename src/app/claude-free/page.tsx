'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import LinPromptSection from '@/components/LinPromptSection';
import {
  FiTerminal,
  FiCpu,
  FiCopy,
  FiCheck,
  FiArrowLeft,
  FiArrowUpRight,
  FiShield,
  FiZap,
  FiPackage,
  FiCheckCircle,
  FiSliders,
  FiActivity,
  FiLayers,
} from 'react-icons/fi';
import '../AX_ai_offline/AXOffline.css';

type PreviewTab = 'run' | 'monitor' | 'doctor';

const CLI_COMMANDS = [
  {
    cmd: 'glynne-claude-free',
    desc: 'All-in-one launcher: runs guided API setup on first launch, installs Claude Code if missing, starts the local gateway, and opens Claude Code.',
  },
  {
    cmd: 'glynne-claude-free setup',
    desc: 'Interactive wizard that validates your free Google Gemini and NVIDIA NIM keys live and stores them with 0600 permissions.',
  },
  {
    cmd: 'glynne-claude-free monitor',
    desc: 'Live 1s-refresh terminal dashboard showing Gemini daily requests, input/output tokens, RPM, TPM, and tokens saved.',
  },
  {
    cmd: 'glynne-claude-free doctor',
    desc: 'Diagnostics across OS, Python, Node/npm, Claude Code CLI, and live HTTP 200 verification for every configured API key.',
  },
  {
    cmd: 'glynne-claude-free status',
    desc: 'Quick summary table of enabled providers, failover priority order, active keys, and default models.',
  },
  {
    cmd: 'glynne-claude-free start',
    desc: 'Runs the dual gateway server only (/v1/messages + /v1/chat/completions + web monitor at http://127.0.0.1:20129/).',
  },
  {
    cmd: 'glynne-claude-free claude',
    desc: 'Connects Claude Code CLI to an already-running gateway instance (use --print-only to inspect env exports).',
  },
  {
    cmd: 'glynne-claude-free reset -y',
    desc: 'Cleanly deletes saved API keys and local configuration (~/.glynne-claude-free) to start fresh.',
  },
];

const PROVIDERS = [
  {
    priority: '1',
    name: 'Google Gemini',
    models: 'gemini-3.5-flash-lite · gemini-flash-latest · gemini-3-flash-preview',
    highlight: '1M context window · zero 413 payload errors · daily free quota reset',
  },
  {
    priority: '2',
    name: 'NVIDIA NIM',
    models: 'nvidia/nemotron-3.5-super-vl-120b-a12b · moonshotai/kimi-k3.1-pro · qwen2.5-coder-32b',
    highlight: '128K context · open-source Nemotron 3.5 & Kimi coding power',
  },
  {
    priority: '3',
    name: 'OpenRouter :free',
    models: 'qwen/qwen3-coder:free · deepseek/deepseek-r1-0528:free · llama-3.3-70b:free',
    highlight: 'Zero-cost open-weights coding & reasoning fallback pool',
  },
  {
    priority: '4',
    name: 'Zhipu BigModel',
    models: 'glm-4-flash · glm-4.5-flash',
    highlight: 'No monthly token cap · concurrency-based free access',
  },
  {
    priority: '5',
    name: 'Groq',
    models: 'openai/gpt-oss-120b · qwen/qwen3.8-27b · openai/gpt-oss-20b',
    highlight: 'Ultra-low latency fast fallback with 8K TPM prompt diet',
  },
];

const ENV_VARS = [
  { key: 'GEMINI_API_KEY / GEMINI_API_KEYS', defaultVal: '(required or NVIDIA)', desc: 'One or multiple comma-separated Google AI Studio keys for round-robin rotation.' },
  { key: 'NVIDIA_API_KEY / NVIDIA_API_KEYS', defaultVal: '(optional)', desc: 'NVIDIA NIM key(s) for Nemotron 3.5 Super, Kimi K3.1 Pro, Qwen Coder, and DeepSeek R1.' },
  { key: 'OPENROUTER_API_KEY', defaultVal: '(optional)', desc: 'Fallback pool for :free models (qwen3-coder:free, deepseek-r1-0528:free).' },
  { key: 'ZHIPU_API_KEY / GROQ_API_KEY', defaultVal: '(optional)', desc: 'Additional free-tier fallbacks (glm-4-flash, openai/gpt-oss-120b).' },
  { key: 'GLYNNE_GATEWAY_PORT', defaultVal: '20129', desc: 'Local port for /v1/messages, /v1/chat/completions, and the web monitor.' },
  { key: 'GLYNNE_COMPRESS_CONTEXT', defaultVal: 'true', desc: 'Enables SHA-256 history deduplication, sliding-window compaction, and schema diet.' },
  { key: 'GLYNNE_MAX_TOOL_OUTPUT_CHARS', defaultVal: '12000', desc: 'Max chars retained per recent tool output while preserving error/traceback lines.' },
  { key: 'GLYNNE_GATEWAY_API_KEY', defaultVal: '(none)', desc: 'Optional bearer/x-api-key secret to lock down the local gateway endpoints.' },
];

export default function ClaudeFreePage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewTab, setPreviewTab] = useState<PreviewTab>('run');

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API may be unavailable
    }
  };

  return (
    <BackgroundWrapper>
      <div className="axoff-shell">
        <Header />

        <main className="axoff-main">
          {/* Top Navigation */}
          <div className="axoff-topbar">
            <div className="axoff-topbar-left">
              <Link href="/Panel" className="axoff-pill-btn">
                <FiArrowLeft size={13} />
                <span>Panel</span>
              </Link>
              <a
                href="https://pypi.org/project/glynne-claude-free/"
                target="_blank"
                rel="noreferrer"
                className="axoff-pill-btn"
              >
                <FiPackage size={12} />
                <span>PyPI · v0.1.0</span>
                <FiArrowUpRight size={12} />
              </a>
              <span className="axoff-pill-btn" style={{ cursor: 'default' }}>
                <FiShield size={12} />
                <span>MIT · Zero MITM</span>
              </span>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Link href="/AX_ai_offline" className="axoff-pill-btn">
                <span>glynne-ai-offline</span>
                <FiArrowUpRight size={12} />
              </Link>
              <Link href="/AXfit_hardware_evaluator" className="axoff-cta-primary">
                <FiCpu size={14} />
                <span>AX-FIT Evaluator</span>
                <FiArrowUpRight size={13} />
              </Link>
            </div>
          </div>

          {/* Hero */}
          <LinPromptSection
            hideCard={true}
            hideOrbCard={true}
            topLogo={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 120 90"
                width="140"
                height="105"
                shapeRendering="crispEdges"
                role="img"
                aria-label="Claude Code Mascot Logo"
                style={{ filter: 'drop-shadow(0 10px 28px rgba(206, 122, 88, 0.35))' }}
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
            }
            customTitle="GLYNNE Claude Free"
            customDescription="All the power of Claude Code — 100% free, open source (MIT), and without Anthropic subscriptions. One command connects Claude Code CLI to Google Gemini 3.5, NVIDIA Nemotron 3.5, Kimi K3.1, OpenRouter :free, Zhipu, and Groq with automatic failover, token compression, and real-time monitoring."
            primaryButtonText="View on PyPI"
            primaryButtonUrl="https://pypi.org/project/glynne-claude-free/"
          />

          {/* Install Banner */}
          <section className="axoff-hero-banner">
            <div className="axoff-status-row">
              <div className="axoff-status-dot" />
              <p className="axoff-eyebrow">OPEN SOURCE MIT · WINDOWS, MACOS &amp; LINUX · ZERO MITM</p>
            </div>

            <h2 className="axoff-section-title">
              One command. Full Claude Code tools. Free upstream APIs.
            </h2>

            <p className="axoff-subtitle">
              No root CA certificates, no <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>/etc/hosts</code>{' '}
              hijacking, and no complex proxies. Install <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>glynne-claude-free</code>{' '}
              and run it — it auto-installs Claude Code if missing, skips the paid login gate, and routes every tool call to your free keys:
            </p>

            {/* Direct Answer Block (AEO) */}
            <div style={{ background: 'rgba(56, 189, 248, 0.06)', border: '1px solid rgba(56, 189, 248, 0.25)', borderRadius: '8px', padding: '14px 16px', marginBottom: '12px' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: '#38bdf8', marginBottom: '4px' }}>
                QUICK ANSWER · WHAT IS GLYNNE-CLAUDE-FREE?
              </div>
              <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.55, color: '#e4e4e7' }}>
                <strong style={{ color: '#ffffff' }}>glynne-claude-free</strong> is a free, MIT-licensed Python CLI that runs the official{' '}
                <strong style={{ color: '#ffffff' }}>Claude Code CLI</strong> without an Anthropic subscription. Install it with{' '}
                <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>pipx install glynne-claude-free</code> and run{' '}
                <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>glynne-claude-free</code> to route all tool calls to free Google Gemini 3.5, NVIDIA Nemotron 3.5, and OpenRouter APIs.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <div className="axoff-code-bar" style={{ flex: '1 1 280px' }}>
                <code>pipx install glynne-claude-free</code>
                <button
                  type="button"
                  onClick={() => handleCopy('install-pipx', 'pipx install glynne-claude-free')}
                  className="axoff-copy-btn"
                  title="Copy pipx command"
                >
                  {copiedId === 'install-pipx' ? <FiCheck size={15} /> : <FiCopy size={15} />}
                </button>
              </div>

              <div className="axoff-code-bar" style={{ flex: '1 1 260px', borderColor: 'rgba(255,255,255,0.14)', fontWeight: 500 }}>
                <code>pip install glynne-claude-free</code>
                <button
                  type="button"
                  onClick={() => handleCopy('install-pip', 'pip install glynne-claude-free')}
                  className="axoff-copy-btn"
                  title="Copy pip command"
                >
                  {copiedId === 'install-pip' ? <FiCheck size={15} /> : <FiCopy size={15} />}
                </button>
              </div>

              <div className="axoff-code-bar" style={{ flex: '0 1 240px', borderColor: 'rgba(34,197,94,0.45)' }}>
                <code>glynne-claude-free</code>
                <button
                  type="button"
                  onClick={() => handleCopy('run-cmd', 'glynne-claude-free')}
                  className="axoff-copy-btn"
                  title="Copy run command"
                >
                  {copiedId === 'run-cmd' ? <FiCheck size={15} /> : <FiCopy size={15} />}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
              {[
                'Python 3.10+ · PyPI',
                'Windows 10/11 · macOS · Linux',
                'Gemini 3.5 + NVIDIA Nemotron 3.5',
                'Live RPM/TPM & Saved-Tokens Meter',
                'Anthropic + OpenAI Dual Endpoints',
              ].map((label) => (
                <span key={label} className="axoff-os-badge">
                  <FiCheckCircle size={11} style={{ color: '#22c55e' }} />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          </section>

          {/* Dark Theme Recreation of the Real Claude Code Console */}
          <section className="axoff-card" style={{ padding: '24px' }}>
            <div style={{ marginBottom: '12px' }}>
              <p className="axoff-eyebrow" style={{ marginBottom: '6px' }}>LIVE CONSOLE PREVIEW · DARK THEME</p>
              <h2 className="axoff-section-title">What you see when you run <code style={{ fontFamily: 'monospace', color: '#CE7A58' }}>glynne-claude-free</code></h2>
              <p className="axoff-subcard-text">
                The exact native Claude Code terminal interface opens automatically—connected to{' '}
                <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>gemini/gemini-3.5-flash-lite</code> in under 2 seconds,
                with full file-editing, Bash, code review, and agentic capabilities.
              </p>
            </div>

            <div
              style={{
                background: '#16181f',
                border: '1px solid rgba(255,255,255,0.14)',
                borderRadius: '10px',
                padding: '18px 20px',
                fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                fontSize: '12px',
                lineHeight: 1.55,
                color: '#e4e4e7',
                overflowX: 'auto',
              }}
            >
              {/* Terracotta Welcome Box */}
              <div
                style={{
                  border: '1px solid #CE7A58',
                  borderRadius: '6px',
                  display: 'grid',
                  gridTemplateColumns: 'minmax(220px, 1fr) minmax(280px, 1.5fr)',
                  gap: '16px',
                  padding: '14px 16px',
                  marginBottom: '14px',
                  background: '#1b1d26',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '8px' }}>
                  <div style={{ fontWeight: 700, color: '#ffffff' }}>Welcome back!</div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 120 90"
                    width="48"
                    height="36"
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
                  <div style={{ color: '#a1a1aa', fontSize: '11px' }}>
                    gemini/gemini-3.5-flash-lite · API Usage Billing<br />
                    ~/your-project
                  </div>
                </div>

                <div style={{ borderLeft: '1px solid rgba(206, 122, 88, 0.35)', paddingLeft: '14px', fontSize: '11.5px' }}>
                  <div style={{ color: '#CE7A58', fontWeight: 700 }}>Tips for getting started</div>
                  <div style={{ color: '#d4d4d8', marginBottom: '8px' }}>
                    Run /init to create a CLAUDE.md file with instructions for Claude
                  </div>
                  <div style={{ borderTop: '1px solid rgba(206, 122, 88, 0.25)', paddingTop: '8px', color: '#CE7A58', fontWeight: 700 }}>
                    What&apos;s new
                  </div>
                  <div style={{ color: '#a1a1aa' }}>
                    Native 1M-token context · Local gateway routing active · Multi-provider failover ready
                  </div>
                </div>
              </div>

              <div style={{ color: '#eab308', fontSize: '11px', marginBottom: '12px' }}>
                ⚠ ANTHROPIC_API_KEY overriding saved Console key · routed locally via glynne-claude-free
              </div>

              <div style={{ background: '#262936', padding: '4px 8px', borderRadius: '4px', color: '#ffffff', marginBottom: '8px' }}>
                &gt; hola claude
              </div>
              <div style={{ color: '#e4e4e7', marginBottom: '4px' }}>¡Hola! ¿En qué puedo ayudarte hoy?</div>
              <div style={{ color: '#71717a', fontSize: '11px', marginBottom: '12px' }}>✻ Crunched for 1s</div>

              <div style={{ background: '#262936', padding: '4px 8px', borderRadius: '4px', color: '#ffffff', marginBottom: '8px' }}>
                &gt; dime en que me puedes ayudar?
              </div>
              <div style={{ color: '#e4e4e7', marginBottom: '8px' }}>
                Puedo ayudarte en una gran variedad de tareas relacionadas con el desarrollo de software y la programación:
              </div>
              <div style={{ color: '#d4d4d8', paddingLeft: '6px' }}>
                <div>1. <strong style={{ color: '#ffffff' }}>Escribir y editar código:</strong> Crear funcionalidades, corregir bugs y refactorizar en cualquier lenguaje.</div>
                <div>2. <strong style={{ color: '#ffffff' }}>Revisar código:</strong> Analizar diffs para detectar errores de lógica o seguridad (<span style={{ color: '#38bdf8' }}>/code-review</span>).</div>
                <div>3. <strong style={{ color: '#ffffff' }}>Explicar y documentar:</strong> Generar guías e inicializar <span style={{ color: '#38bdf8' }}>/init</span> en tu repositorio.</div>
                <div>4. <strong style={{ color: '#ffffff' }}>Ejecutar comandos y pruebas:</strong> Correr tests locales e interactuar con Bash (<span style={{ color: '#38bdf8' }}>/run</span>, <span style={{ color: '#38bdf8' }}>/verify</span>).</div>
                <div>5. <strong style={{ color: '#ffffff' }}>Investigar y buscar:</strong> Rastrear patrones, dependencias y arquitectura en todo el proyecto.</div>
              </div>
              <div style={{ color: '#71717a', fontSize: '11px', marginTop: '10px' }}>✻ Baked for 1s</div>
            </div>
          </section>

          {/* 3 Value Pillars */}
          <section className="axoff-card">
            <div>
              <p className="axoff-eyebrow" style={{ marginBottom: '6px' }}>ENGINEERED FOR REAL CODING SESSIONS</p>
              <h2 className="axoff-section-title">How glynne-claude-free keeps Claude Code fast &amp; free</h2>
            </div>

            <div className="axoff-grid-3">
              <div className="axoff-subcard">
                <div className="axoff-subcard-head">
                  <FiLayers size={17} />
                  <span>1. Full Protocol &amp; Gemini 3.x Bridge</span>
                </div>
                <p className="axoff-subcard-text">
                  Translates Anthropic <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>/v1/messages</code>,
                  streaming SSE, <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>tool_use</code>, and
                  preserves Gemini 3.x <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>thought_signature</code>{' '}
                  across multi-turn edits so tools never break.
                </p>
              </div>

              <div className="axoff-subcard">
                <div className="axoff-subcard-head">
                  <FiZap size={17} />
                  <span>2. Token Diet &amp; History Dedup</span>
                </div>
                <p className="axoff-subcard-text">
                  Deduplicates repeated file reads, compacts stale tool outputs outside the active window, and trims
                  verbose tool descriptions — cutting token burn dramatically on free tiers.
                </p>
              </div>

              <div className="axoff-subcard">
                <div className="axoff-subcard-head">
                  <FiActivity size={17} />
                  <span>3. Multi-Key Failover &amp; Live Monitor</span>
                </div>
                <p className="axoff-subcard-text">
                  Rotates comma-separated keys round-robin and fails over automatically on{' '}
                  <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>429</code> / timeouts. Track real-time
                  RPM, TPM, and saved tokens at <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>127.0.0.1:20129</code>.
                </p>
              </div>
            </div>
          </section>

          {/* Providers Table */}
          <section className="axoff-card">
            <div>
              <p className="axoff-eyebrow" style={{ marginBottom: '6px' }}>AUTOMATIC FAILOVER CASCADE</p>
              <h2 className="axoff-section-title">Supported Free-Tier Providers &amp; Models</h2>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.16)', textAlign: 'left', color: '#a1a1aa' }}>
                    <th style={{ padding: '10px 12px' }}>Priority</th>
                    <th style={{ padding: '10px 12px' }}>Provider</th>
                    <th style={{ padding: '10px 12px' }}>Models</th>
                    <th style={{ padding: '10px 12px' }}>Why it&apos;s included</th>
                  </tr>
                </thead>
                <tbody>
                  {PROVIDERS.map((p) => (
                    <tr key={p.name} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                      <td style={{ padding: '12px', color: '#22c55e', fontWeight: 700 }}>#{p.priority}</td>
                      <td style={{ padding: '12px', fontWeight: 600, color: '#ffffff' }}>{p.name}</td>
                      <td style={{ padding: '12px', fontFamily: 'monospace', color: '#d4d4d8', fontSize: '12px' }}>{p.models}</td>
                      <td style={{ padding: '12px', color: '#a1a1aa' }}>{p.highlight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Commands + Terminal Preview */}
          <div className="axoff-grid-2">
            <section className="axoff-card">
              <div className="axoff-subcard-head" style={{ fontSize: '17px' }}>
                <FiSliders size={17} />
                <span>CLI Commands</span>
              </div>
              <p className="axoff-subcard-text">
                Run everything from <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>glynne-claude-free</code>,
                or use dedicated subcommands for setup, live monitoring, and diagnostics:
              </p>

              <div className="axoff-cmd-list">
                {CLI_COMMANDS.map((item) => (
                  <div key={item.cmd} className="axoff-cmd-item">
                    <div className="axoff-cmd-row">
                      <code className="axoff-cmd-code">{item.cmd}</code>
                      <button
                        type="button"
                        onClick={() => handleCopy(item.cmd, item.cmd)}
                        className="axoff-copy-btn"
                        style={{ padding: '4px 8px' }}
                        title="Copy command"
                      >
                        {copiedId === item.cmd ? <FiCheck size={13} /> : <FiCopy size={13} />}
                      </button>
                    </div>
                    <p className="axoff-cmd-desc">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Visual Architecture & Real-Time Flow Panel */}
            <section className="axoff-card" style={{ justifyContent: 'space-between' }}>
              <div>
                <p className="axoff-eyebrow" style={{ marginBottom: '6px' }}>VISUAL ARCHITECTURE &amp; TELEMETRY</p>
                <div className="axoff-subcard-head" style={{ fontSize: '17px' }}>
                  <FiActivity size={17} />
                  <span>Request Pipeline &amp; Live Savings</span>
                </div>
                <p className="axoff-subcard-text" style={{ marginTop: '6px' }}>
                  Every Claude Code request passes through three local stages before reaching your free upstream API:
                </p>
              </div>

              {/* Step-by-step Visual Flow */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', margin: '10px 0' }}>
                <div style={{ background: '#0b0d12', border: '1px solid rgba(206,122,88,0.45)', borderRadius: '8px', padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: '#CE7A58' }}>1. CLAUDE CODE CLI</div>
                    <div style={{ fontSize: '12px', color: '#d4d4d8' }}>Sends Anthropic <code style={{ fontFamily: 'monospace' }}>/v1/messages</code> + tools</div>
                  </div>
                  <span className="axoff-os-badge" style={{ borderColor: 'rgba(206,122,88,0.4)', color: '#CE7A58' }}>LOCAL</span>
                </div>

                <div style={{ textAlign: 'center', color: '#71717a', fontSize: '12px' }}>↓</div>

                <div style={{ background: '#0b0d12', border: '1px solid rgba(56,189,248,0.4)', borderRadius: '8px', padding: '12px 14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#38bdf8' }}>2. GLYNNE GATEWAY (127.0.0.1:20129)</span>
                    <span className="axoff-os-badge" style={{ borderColor: 'rgba(56,189,248,0.4)', color: '#38bdf8' }}>~1ms</span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {['SHA-256 Dedup', 'Schema Diet', 'thought_signature', 'SSE Bridge'].map((tag) => (
                      <span key={tag} style={{ fontSize: '11px', padding: '3px 8px', borderRadius: '999px', background: 'rgba(255,255,255,0.06)', color: '#e4e4e7' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ textAlign: 'center', color: '#71717a', fontSize: '12px' }}>↓</div>

                <div style={{ background: '#0b0d12', border: '1px solid rgba(34,197,94,0.4)', borderRadius: '8px', padding: '12px 14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#22c55e' }}>3. AUTO-FAILOVER CASCADE</span>
                    <span className="axoff-os-badge" style={{ borderColor: 'rgba(34,197,94,0.4)', color: '#22c55e' }}>200 OK</span>
                  </div>
                  <div style={{ fontSize: '12px', color: '#d4d4d8' }}>
                    Gemini 3.5 → NVIDIA Nemotron 3.5 / Kimi → OpenRouter :free
                  </div>
                </div>
              </div>

              {/* Compact Visual Metrics Strip */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                <div style={{ background: '#08080a', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '8px', padding: '10px 12px' }}>
                  <div style={{ fontSize: '11px', color: '#a1a1aa' }}>Context Window</div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#ffffff', marginTop: '2px' }}>1M Tokens</div>
                </div>
                <div style={{ background: '#08080a', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '8px', padding: '10px 12px' }}>
                  <div style={{ fontSize: '11px', color: '#a1a1aa' }}>429 Recovery</div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#22c55e', marginTop: '2px' }}>Instant</div>
                </div>
                <div style={{ background: '#08080a', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '8px', padding: '10px 12px' }}>
                  <div style={{ fontSize: '11px', color: '#a1a1aa' }}>MITM / Root CA</div>
                  <div style={{ fontSize: '18px', fontWeight: 700, color: '#38bdf8', marginTop: '2px' }}>0% Needed</div>
                </div>
              </div>
            </section>
          </div>

          {/* Complete Technical Reference: Architecture, Env Vars & Security */}
          <section className="axoff-card">
            <div>
              <p className="axoff-eyebrow" style={{ marginBottom: '6px' }}>COMPLETE TECHNICAL DOCUMENTATION</p>
              <h2 className="axoff-section-title">Environment Variables, Architecture &amp; Security</h2>
              <p className="axoff-subcard-text">
                All configuration is stored locally in <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>~/.glynne-claude-free/.env</code>{' '}
                with <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>0600</code> permissions on macOS/Linux.
                No root CA certificates, no DNS hijacking, and zero external telemetry.
              </p>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.16)', textAlign: 'left', color: '#a1a1aa' }}>
                    <th style={{ padding: '10px 12px' }}>Variable</th>
                    <th style={{ padding: '10px 12px' }}>Default</th>
                    <th style={{ padding: '10px 12px' }}>Purpose</th>
                  </tr>
                </thead>
                <tbody>
                  {ENV_VARS.map((ev) => (
                    <tr key={ev.key} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                      <td style={{ padding: '11px 12px', fontFamily: 'monospace', color: '#38bdf8', fontSize: '12px' }}>{ev.key}</td>
                      <td style={{ padding: '11px 12px', fontFamily: 'monospace', color: '#a1a1aa', fontSize: '12px' }}>{ev.defaultVal}</td>
                      <td style={{ padding: '11px 12px', color: '#d4d4d8' }}>{ev.desc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="axoff-grid-3" style={{ marginTop: '8px' }}>
              <div className="axoff-subcard">
                <div className="axoff-subcard-head">
                  <FiShield size={16} />
                  <span>Zero MITM Architecture</span>
                </div>
                <p className="axoff-subcard-text">
                  Uses official <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>ANTHROPIC_BASE_URL</code> routing
                  instead of installing root CA certificates or modifying <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>/etc/hosts</code>.
                </p>
              </div>
              <div className="axoff-subcard">
                <div className="axoff-subcard-head">
                  <FiTerminal size={16} />
                  <span>Dual API Endpoints</span>
                </div>
                <p className="axoff-subcard-text">
                  Exposes both <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>/v1/messages</code> (Claude Code)
                  and <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>/v1/chat/completions</code> (Cursor, Cline, Codex) simultaneously.
                </p>
              </div>
              <div className="axoff-subcard">
                <div className="axoff-subcard-head">
                  <FiPackage size={16} />
                  <span>Clean Onboarding &amp; Reset</span>
                </div>
                <p className="axoff-subcard-text">
                  Sets <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>hasCompletedOnboarding</code> automatically
                  and lets you wipe all keys anytime with <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>glynne-claude-free reset -y</code>.
                </p>
              </div>
            </div>
          </section>

          {/* Visible FAQ Section (matches FAQPage JSON-LD for GEO & AI Overviews) */}
          <section className="axoff-card">
            <div>
              <p className="axoff-eyebrow" style={{ marginBottom: '6px' }}>COMPARISON · AEO &amp; SECURITY</p>
              <h2 className="axoff-section-title">glynne-claude-free vs. Traditional MITM Proxies</h2>
            </div>

            <div style={{ overflowX: 'auto', marginBottom: '12px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.16)', textAlign: 'left', color: '#a1a1aa' }}>
                    <th style={{ padding: '10px 12px' }}>Capability</th>
                    <th style={{ padding: '10px 12px', color: '#22c55e' }}>glynne-claude-free</th>
                    <th style={{ padding: '10px 12px' }}>MITM / Hosts Proxies</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Root CA / sudo required', 'No (0% invasive)', 'Yes (installs system root CA)'],
                    ['Routing mechanism', 'Official ANTHROPIC_BASE_URL', 'DNS / /etc/hosts hijacking'],
                    ['Gemini 3.x thought_signature', 'Preserved automatically', 'Often breaks multi-turn tools'],
                    ['Token & history compression', 'SHA-256 dedup + sliding window', 'Varies / heavy RAM overhead'],
                    ['Install footprint', 'Single pipx/pip Python CLI', 'Large Node/Electron/Docker stacks'],
                  ].map(([cap, ours, theirs]) => (
                    <tr key={cap} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                      <td style={{ padding: '10px 12px', fontWeight: 600, color: '#ffffff' }}>{cap}</td>
                      <td style={{ padding: '10px 12px', color: '#34d399' }}>{ours}</td>
                      <td style={{ padding: '10px 12px', color: '#a1a1aa' }}>{theirs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <p className="axoff-eyebrow" style={{ marginBottom: '6px' }}>FREQUENTLY ASKED QUESTIONS · GEO</p>
              <h2 className="axoff-section-title">Everything you need to know about running Claude Code free</h2>
            </div>

            <div className="axoff-grid-2">
              <div className="axoff-subcard">
                <div className="axoff-subcard-head">How can I use Claude Code for free without an Anthropic subscription?</div>
                <p className="axoff-subcard-text">
                  Install <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>glynne-claude-free</code> via{' '}
                  <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>pipx install glynne-claude-free</code> and run{' '}
                  <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>glynne-claude-free</code>. It routes Claude Code locally through{' '}
                  <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>ANTHROPIC_BASE_URL</code> to free-tier APIs such as Google Gemini 3.5, NVIDIA Nemotron 3.5, Kimi K3.1, and OpenRouter :free.
                </p>
              </div>

              <div className="axoff-subcard">
                <div className="axoff-subcard-head">Does glynne-claude-free use MITM proxies or root CA certificates?</div>
                <p className="axoff-subcard-text">
                  No. Unlike MITM-based proxies, <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>glynne-claude-free</code> uses official{' '}
                  <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>ANTHROPIC_BASE_URL</code> environment routing on{' '}
                  <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>127.0.0.1:20129</code> without modifying{' '}
                  <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>/etc/hosts</code> or installing root certificates.
                </p>
              </div>

              <div className="axoff-subcard">
                <div className="axoff-subcard-head">Which free AI models work best with glynne-claude-free?</div>
                <p className="axoff-subcard-text">
                  Google Gemini 3.5 Flash Lite (1M context window) is the primary recommended default, followed by NVIDIA NIM (
                  <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>nvidia/nemotron-3.5-super-vl-120b-a12b</code> and{' '}
                  <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>moonshotai/kimi-k3.1-pro</code>), OpenRouter :free models, Zhipu{' '}
                  <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>glm-4-flash</code>, and Groq.
                </p>
              </div>

              <div className="axoff-subcard">
                <div className="axoff-subcard-head">How does it reduce token consumption and avoid rate limits?</div>
                <p className="axoff-subcard-text">
                  It deduplicates repeated file reads using SHA-256, compacts stale tool outputs outside the active window, trims verbose JSON schemas, rotates multiple comma-separated API keys round-robin, and fails over automatically on HTTP 429.
                </p>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </BackgroundWrapper>
  );
}
