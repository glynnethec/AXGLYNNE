'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getCurrentUser } from '@/lib/supabaseClient';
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
  FiDownloadCloud,
  FiSliders,
  FiPackage,
  FiCheckCircle,
} from 'react-icons/fi';
import './AXfit.css';

type TerminalTab = 'scan' | 'doctor' | 'json';

const OPTIONAL_COMMANDS = [
  {
    cmd: 'glynne-ax-fit --lang en',
    desc: 'Switch output to English (adapts automatically to narrow or mobile terminals).',
  },
  {
    cmd: 'glynne-ax-fit recommend --use-case coding',
    desc: 'Filter recommendations by specialty: coding, reasoning, or chat.',
  },
  {
    cmd: 'glynne-ax-fit --vram 24 --ram 64',
    desc: 'What-If simulator: test which models fit on target hardware before upgrading.',
  },
  {
    cmd: 'glynne-ax-fit download qwen2.5-coder-7b-instruct-q8_0.gguf',
    desc: 'Download the recommended .gguf weight with disk check and auto-resume.',
  },
  {
    cmd: 'glynne-ax-fit export "DeepSeek V2 Lite" --format modelfile',
    desc: 'Generate a ready-to-run Ollama Modelfile or llama-server command.',
  },
];

const SAMPLE_MODELS = [
  { name: 'DeepSeek V2 Lite MoE', quant: 'Q8_0', size: '16.7G', mem: '92%', mode: 'VRAM', tok: '21.5', status: 'OPTIMAL' },
  { name: 'Qwen 2.5 Coder 7B', quant: 'Q8_0', size: '8.1G', mem: '49%', mode: 'VRAM', tok: '34.2', status: 'OPTIMAL' },
  { name: 'Llama 3.2 3B', quant: 'Q8_0', size: '3.4G', mem: '23%', mode: 'VRAM', tok: '56.1', status: 'OPTIMAL' },
  { name: 'Phi-4 14B Reasoning', quant: 'Q8_0', size: '15.6G', mem: '91%', mode: 'VRAM', tok: '14.5', status: 'TIGHT' },
  { name: 'Qwen 2.5 Coder 32B', quant: 'Q3_K_M', size: '15.9G', mem: '96%', mode: 'VRAM', tok: '9.2', status: 'TIGHT' },
  { name: 'Qwen 2.5 72B', quant: 'Q3_K_M', size: '35.1G', mem: '202%', mode: 'OOM', tok: '-', status: 'NO FIT' },
];

export default function AXFitHardwareEvaluatorPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [terminalTab, setTerminalTab] = useState<TerminalTab>('scan');

  useEffect(() => {
    const checkUser = async () => {
      const user = await getCurrentUser();
      if (!user) {
        router.replace('/login');
      } else {
        setIsAuthenticated(true);
      }
    };
    checkUser();
  }, [router]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  if (!isAuthenticated) return null;

  return (
    <BackgroundWrapper>
      <div className="axfit-shell">
        <Header />

        <main className="axfit-main">
          {/* Top Navigation */}
          <div className="axfit-topbar">
            <div className="axfit-topbar-left">
              <Link href="/Panel" className="axfit-pill-btn">
                <FiArrowLeft size={13} />
                <span>Panel</span>
              </Link>
              <a
                href="https://pypi.org/project/glynne-ax-fit/"
                target="_blank"
                rel="noreferrer"
                className="axfit-pill-btn"
              >
                <FiPackage size={12} />
                <span>PyPI · v0.2.0</span>
                <FiArrowUpRight size={12} />
              </a>
              <a
                href="https://github.com/AXGLYNNE/AX-fit-aimodels"
                target="_blank"
                rel="noreferrer"
                className="axfit-pill-btn"
              >
                <FiShield size={12} />
                <span>GitHub · MIT</span>
                <FiArrowUpRight size={12} />
              </a>
            </div>

            <Link href="/Librarymodel" className="axfit-cta-primary">
              <FiDownloadCloud size={14} />
              <span>Open-Weights Library</span>
              <FiArrowUpRight size={13} />
            </Link>
          </div>

          {/* Hero */}
          <LinPromptSection
            hideCard={true}
            hideOrbCard={true}
            customTitle="AX-FIT Hardware Evaluator"
            customDescription="Stop guessing which AI model runs on your machine. One single command inspects your hardware across Windows, macOS, and Linux—and tells you the exact open-weights models, quantization, and speed (tok/s) your device can run without crashing."
            primaryButtonText="Explore Open-Weights Library"
            primaryButtonUrl="/Librarymodel"
          />

          {/* One-Command Solution Banner + QR */}
          <section className="axfit-hero-banner">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="axfit-status-row">
                <div className="axfit-status-dot" />
                <p className="axfit-eyebrow">ONE COMMAND · WORKS THE SAME ON EVERY DEVICE</p>
              </div>

              <h2 className="axfit-section-title">
                Run it once. It detects everything automatically.
              </h2>

              <p className="axfit-subtitle">
                No config files, no manual GPU flags. Whether you are on a Mac (Intel or Apple Silicon), Windows PC,
                Linux server, Docker container, or WSL2, this single command audits your device and recommends your best
                local AI setup in seconds:
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
                <div className="axfit-code-bar" style={{ flex: '1 1 280px' }}>
                  <code>pipx run glynne-ax-fit</code>
                  <button
                    type="button"
                    onClick={() => handleCopy('hero-pipx-run', 'pipx run glynne-ax-fit')}
                    className="axfit-copy-btn"
                    title="Copy command"
                  >
                    {copiedId === 'hero-pipx-run' ? <FiCheck size={15} /> : <FiCopy size={15} />}
                  </button>
                </div>

                <div className="axfit-code-bar" style={{ flex: '1 1 260px', borderColor: 'rgba(255,255,255,0.12)', fontWeight: 500 }}>
                  <code>pip install glynne-ax-fit</code>
                  <button
                    type="button"
                    onClick={() => handleCopy('hero-pip', 'pip install glynne-ax-fit')}
                    className="axfit-copy-btn"
                    title="Copy pip install command"
                  >
                    {copiedId === 'hero-pip' ? <FiCheck size={15} /> : <FiCopy size={15} />}
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
                {[
                  'macOS (Intel & M1–M5)',
                  'Windows 10/11',
                  'Linux & Docker',
                  'NVIDIA · AMD · Metal · Vulkan',
                ].map((label) => (
                  <span key={label} className="axfit-os-badge">
                    <FiCheckCircle size={11} style={{ color: '#22c55e' }} />
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Official QR & Repo Card */}
            <a
              href="https://github.com/AXGLYNNE/AX-fit-aimodels"
              target="_blank"
              rel="noreferrer"
              className="axfit-qr-box"
            >
              <span style={{ background: '#ffffff', padding: '8px', borderRadius: '6px', display: 'inline-flex', flexShrink: 0 }}>
                <img src="/qr_axfit_github.png" alt="QR Code to AX-FIT GitHub" style={{ width: '92px', height: '92px', display: 'block' }} />
              </span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: '6px', textAlign: 'left' }}>
                <span className="axfit-eyebrow">OPEN-SOURCE · MIT</span>
                <span style={{ fontSize: '14px', fontWeight: 600 }}>AXGLYNNE / AX-fit-aimodels</span>
                <span style={{ fontSize: '12px', color: '#a1a1aa' }}>Scan QR or click to inspect source &amp; releases ↗</span>
              </span>
            </a>
          </section>

          {/* Value Proposition (Solution-First, Non-Technical) */}
          <section className="axfit-card">
            <div>
              <p className="axfit-eyebrow" style={{ marginBottom: '6px' }}>WHY TEAMS &amp; DEVELOPERS USE AX-FIT</p>
              <h2 className="axfit-section-title">Zero guesswork before downloading 20 GB+ AI models</h2>
            </div>

            <div className="axfit-grid-3">
              <div className="axfit-subcard">
                <div className="axfit-subcard-head">
                  <FiCpu size={17} />
                  <span>1. Universal Hardware Audit</span>
                </div>
                <p className="axfit-subcard-text">
                  Automatically reads your CPU, real free RAM, GPU VRAM, container limits, and already-downloaded{' '}
                  <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>[LOCAL]</code> models across every OS.
                </p>
              </div>

              <div className="axfit-subcard">
                <div className="axfit-subcard-head">
                  <FiShield size={17} />
                  <span>2. Exact Fit Without OOM Crashes</span>
                </div>
                <p className="axfit-subcard-text">
                  Benchmarks 30+ open-weights models (1B to 123B) and tells you the exact quantization, memory %, and
                  expected <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>tok/s</code> speed.
                </p>
              </div>

              <div className="axfit-subcard">
                <div className="axfit-subcard-head">
                  <FiZap size={17} />
                  <span>3. Ready to Run or Scale</span>
                </div>
                <p className="axfit-subcard-text">
                  Download safely with auto-resume, export a ready-to-run{' '}
                  <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>Modelfile</code>, or scale via{' '}
                  <Link href="/models_provider" style={{ color: '#ffffff', textDecoration: 'underline' }}>Unified API</Link>{' '}
                  and <Link href="/TrainModel" style={{ color: '#ffffff', textDecoration: 'underline' }}>QLoRA Studio</Link>.
                </p>
              </div>
            </div>
          </section>

          {/* Live Preview + Optional Power Commands */}
          <div className="axfit-grid-2">
            <section className="axfit-card">
              <div className="axfit-subcard-head" style={{ fontSize: '17px' }}>
                <FiSliders size={17} />
                <span>Optional Power Commands</span>
              </div>
              <p className="axfit-subcard-text">
                The default command does everything automatically. If you want extra control, these optional flags are
                available:
              </p>

              <div className="axfit-cmd-list">
                {OPTIONAL_COMMANDS.map((item) => (
                  <div key={item.cmd} className="axfit-cmd-item">
                    <div className="axfit-cmd-top">
                      <code>{item.cmd}</code>
                      <button
                        type="button"
                        onClick={() => handleCopy(item.cmd, item.cmd)}
                        className="axfit-copy-btn"
                        title="Copy command"
                      >
                        {copiedId === item.cmd ? <FiCheck size={13} /> : <FiCopy size={13} />}
                      </button>
                    </div>
                    <p className="axfit-subcard-text" style={{ fontSize: '12.5px' }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Pure Black Console Preview */}
            <section className="axfit-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div className="axfit-subcard-head" style={{ fontSize: '17px' }}>
                  <FiTerminal size={17} />
                  <span>What You See in Your Terminal</span>
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {([
                    { id: 'scan', label: 'glynne-ax-fit' },
                    { id: 'doctor', label: 'doctor' },
                    { id: 'json', label: '--json' },
                  ] as { id: TerminalTab; label: string }[]).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTerminalTab(t.id)}
                      className={terminalTab === t.id ? 'axfit-cta-primary' : 'axfit-pill-btn'}
                      style={{
                        padding: '5px 12px',
                        fontSize: '11px',
                        fontFamily: 'monospace',
                        textTransform: 'none',
                      }}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="axfit-terminal-pre" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingBottom: '8px',
                    borderBottom: '1px solid rgba(255,255,255,0.12)',
                    fontSize: '11px',
                    color: '#a1a1aa',
                  }}
                >
                  <span>$ {terminalTab === 'scan' ? 'pipx run glynne-ax-fit --lang en' : terminalTab === 'doctor' ? 'glynne-ax-fit doctor' : 'glynne-ax-fit --offline --json'}</span>
                  <span>v0.2.0</span>
                </div>

                {terminalTab === 'scan' && (
                  <>
                    <div style={{ border: '1px solid rgba(255,255,255,0.16)', borderRadius: '6px', padding: '10px 12px' }}>
                      <div style={{ fontWeight: 700, marginBottom: '4px', color: '#ffffff' }}>
                        GLYNNE AX-FIT v0.2.0 · HARDWARE INSPECTOR
                      </div>
                      <div style={{ color: '#d4d4d8' }}>System: Darwin arm64 | CPU: Apple M3 Pro (12C/12T · NEON)</div>
                      <div style={{ color: '#d4d4d8' }}>RAM: 36.0 GB total (24.8 GB free) | Bandwidth: ~150.0 GB/s</div>
                      <div style={{ color: '#d4d4d8' }}>GPU: Apple Metal Unified · 27.0 GB allocatable | Runtimes: ollama, llama.cpp</div>
                    </div>

                    <div style={{ overflowX: 'auto' }}>
                      <div style={{ marginBottom: '6px', color: '#e4e4e7' }}>
                        Open-Weights Evaluation (30 models · 8 Optimal · 19 Tight · 3 No Fit)
                      </div>
                      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px', textAlign: 'left' }}>
                        <thead>
                          <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.18)', color: '#a1a1aa' }}>
                            <th style={{ padding: '4px 6px 4px 0' }}>Model</th>
                            <th style={{ padding: '4px 6px' }}>Quant</th>
                            <th style={{ padding: '4px 6px' }}>Size</th>
                            <th style={{ padding: '4px 6px' }}>Mem%</th>
                            <th style={{ padding: '4px 6px' }}>Mode</th>
                            <th style={{ padding: '4px 6px' }}>tok/s</th>
                            <th style={{ padding: '4px 0 4px 6px' }}>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {SAMPLE_MODELS.map((m) => (
                            <tr key={m.name} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                              <td style={{ padding: '5px 6px 5px 0', fontWeight: 600, color: '#ffffff' }}>{m.name}</td>
                              <td style={{ padding: '5px 6px', color: '#d4d4d8' }}>{m.quant}</td>
                              <td style={{ padding: '5px 6px', color: '#d4d4d8' }}>{m.size}</td>
                              <td style={{ padding: '5px 6px', fontWeight: 600, color: '#ffffff' }}>{m.mem}</td>
                              <td style={{ padding: '5px 6px', color: '#a1a1aa' }}>{m.mode}</td>
                              <td style={{ padding: '5px 6px', color: '#ffffff' }}>{m.tok}</td>
                              <td style={{ padding: '5px 0 5px 6px', fontWeight: 700, color: m.status === 'OPTIMAL' ? '#22c55e' : m.status === 'TIGHT' ? '#facc15' : '#ef4444' }}>
                                {m.status}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div style={{ border: '1px solid rgba(255,255,255,0.16)', borderRadius: '6px', padding: '10px 12px' }}>
                      <div style={{ fontWeight: 700, marginBottom: '4px', color: '#22c55e' }}>GLYNNE SMART DIAGNOSTICS</div>
                      <div style={{ color: '#e4e4e7' }}>
                        Best balanced pick: DeepSeek V2 Lite (16B MoE) in Q8_0 (16.7 GB) at ~21.5 tok/s (8K ctx).
                      </div>
                      <div style={{ color: '#a1a1aa', marginTop: '4px' }}>
                        Next step: glynne-ax-fit download DeepSeek-V2-Lite-Chat-Q8_0.gguf
                      </div>
                    </div>
                  </>
                )}

                {terminalTab === 'doctor' && (
                  <div style={{ border: '1px solid rgba(255,255,255,0.16)', borderRadius: '6px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ fontWeight: 700, color: '#ffffff' }}>GLYNNE AX-FIT v0.2.0 · HARDWARE INSPECTOR</div>
                    <div>System: Darwin arm64 | CPU: Apple M3 Pro (12C/12T · NEON)</div>
                    <div>RAM: 36.0 GB total (24.8 GB free) | RAM BW: ~150.0 GB/s</div>
                    <div>GPU / Backend: Apple M3 Pro (Unified Metal) · 27.0 GB Unified (22.3 GB free) | ~150 GB/s (METAL)</div>
                    <div>Local runtimes: ollama, llama.cpp (llama-cli)</div>
                  </div>
                )}

                {terminalTab === 'json' && (
                  <pre style={{ margin: 0, fontSize: '11px', overflowX: 'auto', color: '#e4e4e7' }}>
{`{
  "hardware": {
    "os_name": "Darwin",
    "arch": "arm64",
    "cpu_name": "Apple M3 Pro",
    "primary_backend": "metal",
    "total_vram_gb": 27.0,
    "vram_bandwidth_gbs": 150.0,
    "runtimes_installed": ["ollama", "llama.cpp (llama-cli)"]
  },
  "recommendations": [
    {
      "name": "DeepSeek V2 Lite (16B MoE)",
      "best_quant": "Q8_0",
      "mem_usage_pct": 92.0,
      "run_mode": "VRAM",
      "est_tok_s": 21.5,
      "fit_status": "ÓPTIMO"
    }
  ]
}`}
                  </pre>
                )}
              </div>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </BackgroundWrapper>
  );
}
