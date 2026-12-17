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
  FiLayers,
  FiDownloadCloud,
  FiHardDrive,
  FiInfo,
  FiActivity,
  FiPackage,
} from 'react-icons/fi';
import './AXfit.css';

interface SetupStep {
  id: string;
  stepNum: string;
  title: string;
  command: string;
  why: string;
  extraNote?: string;
}

type InstallTab = 'pipx' | 'pip' | 'linux-win';
type TerminalTab = 'scan' | 'doctor' | 'json';

const CLI_COMMANDS = [
  {
    cmd: 'glynne-ax-fit',
    desc: 'Audits your CPU, free RAM, GPU/VRAM, and bandwidth; evaluates 30+ open-weights models with their memory % and displays the full diagnostic.',
  },
  {
    cmd: 'glynne-ax-fit recommend --use-case coding',
    desc: 'Filters recommendations by specialty (--use-case coding | reasoning | chat --context 8192).',
  },
  {
    cmd: 'glynne-ax-fit search deepseek',
    desc: 'Searches GGUF repositories in real time through the GLYNNE Bridge.',
  },
  {
    cmd: 'glynne-ax-fit download qwen2.5-coder-7b-instruct-q8_0.gguf',
    desc: 'Downloads the optimal .gguf file directly into your local directory.',
  },
  {
    cmd: 'glynne-ax-fit open',
    desc: 'Opens https://axglynne.com/Librarymodel directly in your browser.',
  },
  {
    cmd: 'glynne-ax-fit doctor',
    desc: 'Displays the technical hardware report, SIMD instructions, bandwidth, and detected runtimes (Ollama / llama.cpp).',
  },
  {
    cmd: 'glynne-ax-fit --offline --json',
    desc: 'Exports hardware profile, model scores, and diagnostics in JSON format without network access.',
  },
];

const SAMPLE_MODELS = [
  { name: 'DeepSeek V2 Lite MoE', quant: 'Q8_0', size: '16.7G', mem: '92%', memColor: '#facc15', mode: 'VRAM', ctx: '8K', tok: '21.5', score: '84', status: 'OPTIMAL', statusColor: '#22c55e' },
  { name: 'Qwen 2.5 Coder 7B', quant: 'Q8_0', size: '8.1G', mem: '49%', memColor: '#22c55e', mode: 'VRAM', ctx: '8K', tok: '34.2', score: '81', status: 'OPTIMAL', statusColor: '#22c55e' },
  { name: 'Llama 3.2 3B', quant: 'Q8_0', size: '3.4G', mem: '23%', memColor: '#22c55e', mode: 'VRAM', ctx: '8K', tok: '56.1', score: '76', status: 'OPTIMAL', statusColor: '#22c55e' },
  { name: 'Phi-4 14B Reasoning', quant: 'Q8_0', size: '15.6G', mem: '91%', memColor: '#facc15', mode: 'VRAM', ctx: '8K', tok: '14.5', score: '74', status: 'TIGHT', statusColor: '#facc15' },
  { name: 'Qwen 2.5 Coder 32B', quant: 'Q3_K_M', size: '15.9G', mem: '96%', memColor: '#facc15', mode: 'VRAM', ctx: '8K', tok: '9.2', score: '69', status: 'TIGHT', statusColor: '#facc15' },
  { name: 'Llama 3.3 70B', quant: 'IQ1_M', size: '15.6G', mem: '97%', memColor: '#facc15', mode: 'VRAM', ctx: '8K', tok: '5.5', score: '59', status: 'TIGHT', statusColor: '#facc15' },
  { name: 'Qwen 2.5 72B', quant: 'Q3_K_M', size: '35.1G', mem: '202%', memColor: '#ef4444', mode: 'OOM', ctx: '4K', tok: '-', score: '-', status: 'NO FIT', statusColor: '#ef4444' },
];

export default function AXFitHardwareEvaluatorPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [installTab, setInstallTab] = useState<InstallTab>('pipx');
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

  const installStepsByTab: Record<InstallTab, SetupStep[]> = {
    pipx: [
      {
        id: 'pipx-1',
        stepNum: '01',
        title: 'Install pipx (isolated CLI manager)',
        command: 'brew install pipx && pipx ensurepath && source ~/.zshrc',
        why: 'pipx creates an isolated virtual environment for glynne-ax-fit so its dependencies never conflict with your system Python on macOS.',
        extraNote: 'No Homebrew? Run: python3 -m pip install --user pipx',
      },
      {
        id: 'pipx-2',
        stepNum: '02',
        title: 'Install glynne-ax-fit from PyPI',
        command: 'pipx install glynne-ax-fit',
        why: 'Downloads the official signed wheel directly from PyPI (https://pypi.org/project/glynne-ax-fit/) and exposes the glynne-ax-fit binary globally.',
      },
      {
        id: 'pipx-3',
        stepNum: '03',
        title: 'Run the local hardware & GGUF evaluator',
        command: 'glynne-ax-fit',
        why: 'Scans your CPU, free RAM, GPU/Metal unified memory, and bandwidth locally, then ranks 30+ open-weights models with exact Mem% and quantization fit.',
      },
    ],
    pip: [
      {
        id: 'pip-1',
        stepNum: '01',
        title: 'Install directly with pip (Python 3.9+)',
        command: 'pip install glynne-ax-fit',
        why: 'Installs glynne-ax-fit and its lightweight dependencies (rich, psutil, requests) directly from PyPI into your active Python environment or virtualenv.',
      },
      {
        id: 'pip-2',
        stepNum: '02',
        title: 'Verify hardware & runtimes',
        command: 'glynne-ax-fit doctor',
        why: 'Confirms SIMD instructions, detected GPU/VRAM, memory bandwidth, and local runtimes (Ollama / llama.cpp).',
      },
      {
        id: 'pip-3',
        stepNum: '03',
        title: 'Run full model evaluation',
        command: 'glynne-ax-fit recommend --use-case coding --context 8192',
        why: 'Evaluates your hardware against 30+ open-weights models and outputs optimal .gguf quantizations without OOM risk.',
      },
    ],
    'linux-win': [
      {
        id: 'lw-1',
        stepNum: '01',
        title: 'Install pipx on Ubuntu/Debian or Windows',
        command: 'python3 -m pip install --user pipx && python3 -m pipx ensurepath',
        why: 'Works on any Linux distribution or Windows PowerShell (Python 3.9+). On Ubuntu/Debian you can also use: sudo apt install -y pipx.',
      },
      {
        id: 'lw-2',
        stepNum: '02',
        title: 'Install official PyPI package',
        command: 'pipx install glynne-ax-fit',
        why: 'Installs the official PyPI release cleanly. You can also run it ephemerally without installing via: pipx run glynne-ax-fit.',
      },
      {
        id: 'lw-3',
        stepNum: '03',
        title: 'Inspect NVIDIA / AMD / CPU capacity',
        command: 'glynne-ax-fit',
        why: 'Detects NVIDIA CUDA VRAM, AMD ROCm, or system RAM and benchmarks which GGUF models fit cleanly in memory.',
      },
    ],
  };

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
                <span>PyPI · v0.1.0</span>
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
            customDescription="Official PyPI CLI package (pip install glynne-ax-fit) engineered by GLYNNE S.A.S. to audit your physical machine—CPU, free RAM, GPU/VRAM, and memory bandwidth—and determine exactly which open-weights models run locally, their memory footprint %, and optimal .gguf quantization without OOM errors."
            primaryButtonText="Explore Open-Weights Library"
            primaryButtonUrl="/Librarymodel"
          />

          {/* Quick Install Banner */}
          <section className="axfit-card" style={{ padding: '24px 32px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
              <div>
                <p className="axfit-eyebrow" style={{ marginBottom: '4px' }}>OFFICIAL PYPI PACKAGE · ZERO CONFIGURATION</p>
                <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>Install in one command on macOS, Linux, or Windows</h2>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                <div className="axfit-code-bar" style={{ padding: '10px 14px', minWidth: '280px' }}>
                  <code>pipx install glynne-ax-fit</code>
                  <button
                    type="button"
                    onClick={() => handleCopy('hero-pipx', 'pipx install glynne-ax-fit')}
                    className="axfit-copy-btn"
                    title="Copy pipx command"
                  >
                    {copiedId === 'hero-pipx' ? <FiCheck size={14} /> : <FiCopy size={14} />}
                  </button>
                </div>
                <div className="axfit-code-bar" style={{ padding: '10px 14px', minWidth: '260px' }}>
                  <code>pip install glynne-ax-fit</code>
                  <button
                    type="button"
                    onClick={() => handleCopy('hero-pip', 'pip install glynne-ax-fit')}
                    className="axfit-copy-btn"
                    title="Copy pip command"
                  >
                    {copiedId === 'hero-pip' ? <FiCheck size={14} /> : <FiCopy size={14} />}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* How it works */}
          <section className="axfit-card">
            <div className="axfit-status-row">
              <div className="axfit-status-dot" />
              <p className="axfit-eyebrow">GLYNNE Autonomous Hardware Audit</p>
            </div>
            <h2 className="axfit-section-title">What it is &amp; how it works</h2>
            <p className="axfit-subtitle">
              Before downloading gigabytes of weights or hitting out-of-memory (OOM) errors,{' '}
              <code style={{ fontFamily: 'monospace' }}>glynne-ax-fit</code> analyzes your hardware locally and benchmarks your
              real capacity against 30+ open-weights models (from 1B to 123B, dense and MoE).
            </p>

            <div className="axfit-grid-4">
              <div className="axfit-subcard">
                <div className="axfit-subcard-head">
                  <FiCpu size={16} />
                  <span>1. Local Scan</span>
                </div>
                <p className="axfit-subcard-text">
                  Inspects CPU, SIMD extensions, actual free RAM, GPU/VRAM (NVIDIA, AMD, Apple Silicon), and measures
                  effective memory bandwidth in GB/s.
                </p>
              </div>
              <div className="axfit-subcard">
                <div className="axfit-subcard-head">
                  <FiLayers size={16} />
                  <span>2. 30+ Models</span>
                </div>
                <p className="axfit-subcard-text">
                  Evaluates your hardware against 30+ open-weights models (1B to 123B, dense and MoE) and their actual{' '}
                  <code style={{ fontFamily: 'monospace' }}>.gguf</code> files from{' '}
                  <Link href="/Librarymodel" style={{ textDecoration: 'underline' }}>/Librarymodel</Link>.
                </p>
              </div>
              <div className="axfit-subcard">
                <div className="axfit-subcard-head">
                  <FiActivity size={16} />
                  <span>3. % &amp; Bit Calculation</span>
                </div>
                <p className="axfit-subcard-text">
                  Calculates <code style={{ fontFamily: 'monospace' }}>Weights + KV Cache + Overhead</code>, displays exact{' '}
                  <strong>Mem%</strong>, and selects the optimal quantization without causing OOM.
                </p>
              </div>
              <div className="axfit-subcard">
                <div className="axfit-subcard-head">
                  <FiZap size={16} />
                  <span>4. GLYNNE Ecosystem</span>
                </div>
                <p className="axfit-subcard-text">
                  Supports direct <code style={{ fontFamily: 'monospace' }}>.gguf</code> downloads, integration with the{' '}
                  <Link href="/models_provider" style={{ textDecoration: 'underline' }}>Unified API Gateway</Link>, or fine-tuning via{' '}
                  <Link href="/TrainModel" style={{ textDecoration: 'underline' }}>QLoRA Studio</Link>.
                </p>
              </div>
            </div>
          </section>

          {/* Interactive Step-by-Step Installation */}
          <section className="axfit-card">
            <div className="axfit-os-header">
              <div>
                <p className="axfit-eyebrow">STEP-BY-STEP INSTALLATION · PYPI</p>
                <h2 className="axfit-section-title">How to install and run on any machine</h2>
                <p className="axfit-subcard-text">
                  Choose your package manager or OS below. Published natively on PyPI with MIT License:
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {([
                  { id: 'pipx', label: 'macOS (pipx)' },
                  { id: 'pip', label: 'pip (All OS)' },
                  { id: 'linux-win', label: 'Linux / Windows' },
                ] as { id: InstallTab; label: string }[]).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setInstallTab(tab.id)}
                    className={installTab === tab.id ? 'axfit-cta-primary' : 'axfit-pill-btn'}
                    style={{ cursor: 'pointer' }}
                  >
                    <FiTerminal size={12} />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="axfit-steps">
              {installStepsByTab[installTab].map((step) => (
                <div key={step.id} className="axfit-step-card">
                  <div className="axfit-step-head">
                    <span className="axfit-step-badge">STEP {step.stepNum}</span>
                    <h3 className="axfit-step-title">{step.title}</h3>
                  </div>

                  <div className="axfit-code-bar">
                    <code>{step.command}</code>
                    <button
                      type="button"
                      onClick={() => handleCopy(step.id, step.command)}
                      className="axfit-copy-btn"
                      title="Copy command"
                    >
                      {copiedId === step.id ? <FiCheck size={15} /> : <FiCopy size={15} />}
                    </button>
                  </div>

                  <div className="axfit-why">
                    <FiInfo size={15} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                      <span>{step.why}</span>
                      {step.extraNote && (
                        <span style={{ display: 'block', marginTop: '4px', fontFamily: 'monospace', opacity: 0.85 }}>
                          {step.extraNote}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Subcommands + Live Interactive Rich Terminal Representation */}
          <div className="axfit-grid-2">
            <section className="axfit-card">
              <div className="axfit-subcard-head" style={{ fontSize: '18px' }}>
                <FiHardDrive size={18} />
                <span>Available CLI commands</span>
              </div>
              <p className="axfit-subcard-text" style={{ marginTop: '6px' }}>
                Once <code style={{ fontFamily: 'monospace' }}>glynne-ax-fit</code> is installed via PyPI, you can run any of these commands:
              </p>

              <div className="axfit-cmd-list">
                {CLI_COMMANDS.map((item) => (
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
                    <p className="axfit-subcard-text">{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive Rich Terminal Window */}
            <section className="axfit-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div className="axfit-subcard-head" style={{ fontSize: '18px' }}>
                  <FiTerminal size={18} />
                  <span>Live Execution Preview</span>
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
                      style={{
                        padding: '5px 11px',
                        borderRadius: '8px',
                        fontSize: '11px',
                        fontFamily: 'monospace',
                        cursor: 'pointer',
                        border: '1px solid rgba(255,255,255,0.14)',
                        background: terminalTab === t.id ? '#22d3ee' : 'rgba(255,255,255,0.06)',
                        color: terminalTab === t.id ? '#09090b' : 'inherit',
                        fontWeight: terminalTab === t.id ? 700 : 500,
                      }}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* macOS Rich Terminal Frame */}
              <div
                style={{
                  background: '#0b0d12',
                  color: '#e4e4e7',
                  borderRadius: '14px',
                  border: '1px solid rgba(255,255,255,0.12)',
                  overflow: 'hidden',
                  fontFamily: "'SF Mono', Monaco, 'Courier New', monospace",
                  fontSize: '11.5px',
                  lineHeight: 1.55,
                  boxShadow: '0 20px 50px rgba(0,0,0,0.45)',
                }}
              >
                {/* Terminal Titlebar */}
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
                  <div style={{ display: 'flex', gap: '7px', alignItems: 'center' }}>
                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f56' }} />
                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ffbd2e' }} />
                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#27c93f' }} />
                  </div>
                  <span style={{ fontSize: '11px', color: '#9ca3af' }}>
                    glynne@macbook — zsh — {terminalTab === 'scan' ? 'glynne-ax-fit' : terminalTab === 'doctor' ? 'glynne-ax-fit doctor' : 'glynne-ax-fit --offline --json'}
                  </span>
                  <span style={{ fontSize: '10px', color: '#22d3ee' }}>v0.1.0</span>
                </div>

                {/* Terminal Body */}
                <div style={{ padding: '16px', overflowX: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ color: '#9ca3af' }}>
                    <span style={{ color: '#22c55e' }}>➜</span> ~ <span style={{ color: '#ffffff' }}>
                      {terminalTab === 'scan' ? 'glynne-ax-fit' : terminalTab === 'doctor' ? 'glynne-ax-fit doctor' : 'glynne-ax-fit --offline --json'}
                    </span>
                  </div>

                  {terminalTab === 'scan' && (
                    <>
                      {/* Hardware Inspector Rich Panel */}
                      <div style={{ border: '1px solid #06b6d4', borderRadius: '8px', padding: '10px 12px' }}>
                        <div style={{ color: '#22d3ee', fontWeight: 700, marginBottom: '6px' }}>
                          GLYNNE AX-FIT v0.1.0 · HARDWARE INSPECTOR
                        </div>
                        <div><span style={{ color: '#9ca3af' }}>System:</span> Darwin arm64 | <span style={{ color: '#9ca3af' }}>CPU:</span> Apple M3 Pro (12C · NEON)</div>
                        <div><span style={{ color: '#9ca3af' }}>RAM:</span> 36.0 GB total (24.8 GB free) | <span style={{ color: '#9ca3af' }}>RAM BW:</span> ~150.0 GB/s</div>
                        <div><span style={{ color: '#9ca3af' }}>GPU:</span> Apple Silicon Metal Unified · <span style={{ color: '#22c55e' }}>27.0 GB allocatable</span></div>
                        <div><span style={{ color: '#9ca3af' }}>Local runtimes:</span> <span style={{ color: '#22d3ee' }}>ollama, llama.cpp</span></div>
                      </div>

                      {/* Open-Weights Evaluation Table */}
                      <div>
                        <div style={{ marginBottom: '6px', color: '#e4e4e7' }}>
                          Open-Weights Evaluation (30 models · <span style={{ color: '#22c55e' }}>3 Optimal</span> · <span style={{ color: '#facc15' }}>3 Tight</span> · <span style={{ color: '#ef4444' }}>1 OOM</span>)
                        </div>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px' }}>
                          <thead>
                            <tr style={{ color: '#22d3ee', borderBottom: '1px solid rgba(255,255,255,0.14)', textAlign: 'left' }}>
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
                              <tr key={m.name} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                <td style={{ padding: '4px 6px 4px 0', color: '#ffffff', fontWeight: 600 }}>{m.name}</td>
                                <td style={{ padding: '4px 6px', color: '#e879f9' }}>{m.quant}</td>
                                <td style={{ padding: '4px 6px' }}>{m.size}</td>
                                <td style={{ padding: '4px 6px', color: m.memColor, fontWeight: 700 }}>{m.mem}</td>
                                <td style={{ padding: '4px 6px', color: '#9ca3af' }}>{m.mode}</td>
                                <td style={{ padding: '4px 6px' }}>{m.tok}</td>
                                <td style={{ padding: '4px 0 4px 6px', color: m.statusColor, fontWeight: 700 }}>{m.status}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Smart Diagnostics Rich Panel */}
                      <div style={{ border: '1px solid #22c55e', borderRadius: '8px', padding: '10px 12px' }}>
                        <div style={{ color: '#22c55e', fontWeight: 700, marginBottom: '4px' }}>
                          GLYNNE SMART DIAGNOSTICS
                        </div>
                        <div style={{ color: '#d4d4d8' }}>
                          Best balanced model: <strong>DeepSeek V2 Lite (16B MoE)</strong> in Q8_0 (16.7 GB) at ~21.5 tok/s (8K ctx).
                        </div>
                        <div style={{ color: '#9ca3af', marginTop: '4px' }}>
                          1. <span style={{ color: '#22d3ee' }}>glynne-ax-fit download DeepSeek-V2-Lite-Chat-Q8_0.gguf</span>
                        </div>
                      </div>

                      {/* Ecosystem & Library CTA */}
                      <div style={{ border: '1px solid #d946ef', borderRadius: '8px', padding: '10px 12px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                        <div>
                          <div style={{ color: '#e879f9', fontWeight: 700 }}>GLYNNE OPEN-WEIGHTS LIBRARY</div>
                          <div style={{ color: '#9ca3af', fontSize: '10.5px' }}>https://axglynne.com/Librarymodel · Run: glynne-ax-fit open</div>
                        </div>
                        <Link
                          href="/Librarymodel"
                          style={{
                            background: '#22d3ee',
                            color: '#09090b',
                            padding: '5px 10px',
                            borderRadius: '6px',
                            fontWeight: 700,
                            fontSize: '10.5px',
                            textDecoration: 'none',
                          }}
                        >
                          ↗ OPEN LIBRARYMODEL
                        </Link>
                      </div>
                    </>
                  )}

                  {terminalTab === 'doctor' && (
                    <div style={{ border: '1px solid #06b6d4', borderRadius: '8px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div style={{ color: '#22d3ee', fontWeight: 700 }}>AX-FIT DOCTOR · SYSTEM DIAGNOSTICS</div>
                      <div><span style={{ color: '#22c55e' }}>[PASS]</span> Architecture: arm64 (Apple Silicon NEON + AMX)</div>
                      <div><span style={{ color: '#22c55e' }}>[PASS]</span> Unified Memory: 36.0 GB total · 27.0 GB Metal allocatable</div>
                      <div><span style={{ color: '#22c55e' }}>[PASS]</span> Bandwidth Probe: 150.4 GB/s sustained read</div>
                      <div><span style={{ color: '#22c55e' }}>[PASS]</span> Local Runtimes: ollama v0.5.7 detected</div>
                      <div><span style={{ color: '#22c55e' }}>[PASS]</span> Catalog Source: Live Manifest + 30 embedded fallbacks</div>
                    </div>
                  )}

                  {terminalTab === 'json' && (
                    <pre style={{ margin: 0, color: '#a5f3fc', fontSize: '11px', overflowX: 'auto' }}>
{`{
  "tool": "glynne-ax-fit",
  "version": "0.1.0",
  "hardware": {
    "os": "Darwin arm64",
    "cpu": "Apple M3 Pro (12 cores)",
    "gpu": "Apple Silicon Metal",
    "allocatable_vram_gb": 27.0,
    "bandwidth_gb_s": 150.4
  },
  "top_recommendation": {
    "model": "DeepSeek V2 Lite MoE",
    "quant": "Q8_0",
    "mem_usage_pct": 92.0,
    "est_tok_s": 21.5,
    "status": "OPTIMAL"
  }
}`}
                    </pre>
                  )}
                </div>
              </div>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </BackgroundWrapper>
  );
}
