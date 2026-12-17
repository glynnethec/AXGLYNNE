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
    cmd: 'pipx run glynne-ax-fit',
    desc: 'Zero-install one-liner: audits CPU, RAM, GPU/VRAM, Docker/WSL2 limits, and ranks 30+ open-weights models instantly.',
  },
  {
    cmd: 'glynne-ax-fit --lang en',
    desc: 'Runs the full audit in English (or --lang es) with responsive tables that adapt automatically to narrow/mobile terminals.',
  },
  {
    cmd: 'glynne-ax-fit recommend --use-case coding --kv-quant q8_0',
    desc: 'Filters by workload (all | coding | reasoning | chat) and simulates KV-cache quantization (f16 | q8_0 | q4_0).',
  },
  {
    cmd: 'glynne-ax-fit --vram 24 --ram 64',
    desc: 'What-If hardware simulator: test which models and quantizations fit on target hardware before upgrading or deploying.',
  },
  {
    cmd: 'glynne-ax-fit download qwen2.5-coder-7b-instruct-q8_0.gguf',
    desc: 'Downloads the optimal .gguf file with free disk-space checks and automatic resume (.part) on interrupted connections.',
  },
  {
    cmd: 'glynne-ax-fit export "DeepSeek V2 Lite" --format modelfile',
    desc: 'Generates a ready-to-use Ollama Modelfile or llama-server command with calculated GPU layers (-ngl) and context.',
  },
  {
    cmd: 'glynne-ax-fit search deepseek',
    desc: 'Searches GGUF repositories in real time through the GLYNNE Bridge.',
  },
  {
    cmd: 'glynne-ax-fit doctor',
    desc: 'Displays the hardware inspector: SIMD flags, RAM/VRAM bandwidth, and detected runtimes (Ollama, llama.cpp, LM Studio, vLLM).',
  },
  {
    cmd: 'glynne-ax-fit --offline --json',
    desc: 'Exports hardware profile, diagnostic, and model recommendations in JSON format without network access.',
  },
  {
    cmd: 'glynne-ax-fit open',
    desc: 'Opens https://axglynne.com/Librarymodel directly in your browser.',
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
        title: 'Run instantly with one command (no permanent install)',
        command: 'pipx run glynne-ax-fit',
        why: 'Runs glynne-ax-fit in an isolated temporary environment directly from PyPI—zero setup, zero conflicts with your system Python.',
        extraNote: 'Need pipx on macOS? Run: brew install pipx && pipx ensurepath && source ~/.zshrc',
      },
      {
        id: 'pipx-2',
        stepNum: '02',
        title: 'Or install globally from PyPI',
        command: 'pipx install glynne-ax-fit',
        why: 'Installs the official PyPI release (https://pypi.org/project/glynne-ax-fit/) globally. To update later, run: pipx upgrade glynne-ax-fit.',
      },
      {
        id: 'pipx-3',
        stepNum: '03',
        title: 'Audit hardware, simulate GPUs, or export Modelfiles',
        command: 'glynne-ax-fit --lang en',
        why: 'Scans CPU, free RAM, Metal/CUDA/ROCm/Vulkan VRAM, and already-downloaded local models ([LOCAL]), then prints exact Mem%, hybrid -ngl layers, and tok/s.',
      },
    ],
    pip: [
      {
        id: 'pip-1',
        stepNum: '01',
        title: 'Install or upgrade with pip (Python 3.9+)',
        command: 'pip install --upgrade glynne-ax-fit',
        why: 'Installs glynne-ax-fit and its 3 lightweight dependencies (rich, psutil, requests) directly from PyPI into your active Python environment or virtualenv.',
      },
      {
        id: 'pip-2',
        stepNum: '02',
        title: 'Verify hardware, containers & runtimes',
        command: 'glynne-ax-fit doctor',
        why: 'Confirms SIMD instructions, detected GPU/VRAM, Docker cgroup memory limits, bandwidth, and local runtimes (Ollama, llama.cpp, LM Studio, vLLM).',
      },
      {
        id: 'pip-3',
        stepNum: '03',
        title: 'Filter by workload or simulate KV quantization',
        command: 'glynne-ax-fit recommend --use-case coding --kv-quant q8_0 --lang en',
        why: 'Evaluates your hardware against 30+ open-weights models and outputs optimal .gguf quantizations without OOM risk.',
      },
    ],
    'linux-win': [
      {
        id: 'lw-1',
        stepNum: '01',
        title: 'Ensure pipx is available on Linux, WSL2, or Windows',
        command: 'python3 -m pip install --user pipx && python3 -m pipx ensurepath',
        why: 'Works on Ubuntu/Debian (or sudo apt install -y pipx), WSL2, and Windows PowerShell (use python instead of python3 on Windows).',
      },
      {
        id: 'lw-2',
        stepNum: '02',
        title: 'Run or install the official PyPI package',
        command: 'pipx run glynne-ax-fit --lang en',
        why: 'Executes v0.2.0 in one command. For permanent global access, run: pipx install glynne-ax-fit.',
      },
      {
        id: 'lw-3',
        stepNum: '03',
        title: 'Inspect CUDA, ROCm, Vulkan, Jetson, or cgroup RAM',
        command: 'glynne-ax-fit',
        why: 'Automatically detects NVIDIA CUDA (including WSL2 & Jetson), AMD ROCm, Windows/Linux Vulkan GPUs, and Docker cgroup RAM limits.',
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
            customDescription="Official PyPI CLI package (pip install glynne-ax-fit) engineered by GLYNNE S.A.S. to audit your physical machine—CPU, free RAM, GPU/VRAM, and memory bandwidth—and determine exactly which open-weights models run locally, their memory footprint %, and optimal .gguf quantization without OOM errors."
            primaryButtonText="Explore Open-Weights Library"
            primaryButtonUrl="/Librarymodel"
          />

          {/* Quick Install Banner */}
          <section className="axfit-card" style={{ padding: '24px 32px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
              <div>
                <p className="axfit-eyebrow" style={{ marginBottom: '4px' }}>OFFICIAL PYPI PACKAGE · ZERO CONFIGURATION</p>
                <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 600 }}>Run in one command on macOS, Linux, or Windows</h2>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                <div className="axfit-code-bar" style={{ padding: '10px 14px', minWidth: '250px' }}>
                  <code>pipx run glynne-ax-fit</code>
                  <button
                    type="button"
                    onClick={() => handleCopy('hero-pipx-run', 'pipx run glynne-ax-fit')}
                    className="axfit-copy-btn"
                    title="Copy ephemeral run command"
                  >
                    {copiedId === 'hero-pipx-run' ? <FiCheck size={14} /> : <FiCopy size={14} />}
                  </button>
                </div>
                <div className="axfit-code-bar" style={{ padding: '10px 14px', minWidth: '250px' }}>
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
                <div className="axfit-code-bar" style={{ padding: '10px 14px', minWidth: '250px' }}>
                  <code>pip install --upgrade glynne-ax-fit</code>
                  <button
                    type="button"
                    onClick={() => handleCopy('hero-pip', 'pip install --upgrade glynne-ax-fit')}
                    className="axfit-copy-btn"
                    title="Copy pip command"
                  >
                    {copiedId === 'hero-pip' ? <FiCheck size={14} /> : <FiCopy size={14} />}
                  </button>
                </div>
                <a
                  href="https://github.com/AXGLYNNE/AX-fit-aimodels"
                  target="_blank"
                  rel="noreferrer"
                  className="axfit-pill-btn"
                  style={{ padding: '10px 16px 10px 10px', borderRadius: '4px', textTransform: 'none', gap: '14px' }}
                >
                  <span style={{ background: '#ffffff', padding: '6px', borderRadius: '4px', display: 'inline-flex', flexShrink: 0 }}>
                    <img src="/qr_axfit_github.png" alt="QR Code to GitHub Repo" style={{ width: '76px', height: '76px', display: 'block' }} />
                  </span>
                  <span style={{ display: 'flex', flexDirection: 'column', gap: '3px', textAlign: 'left' }}>
                    <span style={{ fontFamily: 'monospace', fontSize: '10px', opacity: 0.7, letterSpacing: '0.1em' }}>SCAN OFFICIAL REPO</span>
                    <span style={{ fontFamily: 'monospace', fontSize: '12px', fontWeight: 600 }}>AXGLYNNE/AX-fit-aimodels ↗</span>
                  </span>
                </a>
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
                  Inspects CPU, SIMD flags, Docker cgroup RAM limits, GPU/VRAM (CUDA, ROCm, Metal, Vulkan, Jetson),
                  local runtimes, and already-downloaded <code style={{ fontFamily: 'monospace' }}>[LOCAL]</code> models.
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
                  Calculates <code style={{ fontFamily: 'monospace' }}>Weights + KV Cache + Overhead</code> (including{' '}
                  <code style={{ fontFamily: 'monospace' }}>--kv-quant</code>), exact hybrid <code style={{ fontFamily: 'monospace' }}>-ngl</code> layers, and{' '}
                  <strong>Mem%</strong> without OOM.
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

            {/* Monochrome Editorial Console (Matches Home Style, No Colors) */}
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
                      className={terminalTab === t.id ? 'axfit-cta-primary' : 'axfit-pill-btn'}
                      style={{
                        padding: '5px 12px',
                        borderRadius: '4px',
                        fontSize: '11px',
                        fontFamily: 'monospace',
                        textTransform: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="axfit-terminal-pre" style={{ borderRadius: '4px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingBottom: '8px',
                    borderBottom: '1px solid rgba(255,255,255,0.12)',
                    fontSize: '11px',
                    opacity: 0.7,
                  }}
                >
                  <span>$ {terminalTab === 'scan' ? 'glynne-ax-fit --lang en' : terminalTab === 'doctor' ? 'glynne-ax-fit doctor' : 'glynne-ax-fit --offline --json'}</span>
                  <span>CLI v0.2.0</span>
                </div>

                {terminalTab === 'scan' && (
                  <>
                    <div style={{ border: '1px solid rgba(255,255,255,0.14)', borderRadius: '4px', padding: '10px 12px' }}>
                      <div style={{ fontWeight: 700, marginBottom: '4px', letterSpacing: '0.04em' }}>
                        GLYNNE AX-FIT v0.2.0 · INSPECTOR DE HARDWARE
                      </div>
                      <div style={{ opacity: 0.75 }}>System: Darwin arm64 | CPU: Apple M3 Pro (12C · NEON)</div>
                      <div style={{ opacity: 0.75 }}>RAM: 36.0 GB total (24.8 GB free) | Bandwidth: ~150.0 GB/s</div>
                      <div style={{ opacity: 0.75 }}>GPU: Apple Silicon Metal · 27.0 GB allocatable | Runtimes: ollama, llama.cpp</div>
                    </div>

                    <div style={{ overflowX: 'auto' }}>
                      <div style={{ marginBottom: '6px', opacity: 0.85 }}>
                        Open-Weights Evaluation (30 models · 3 Optimal · 3 Tight · 1 OOM)
                      </div>
                      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px', textAlign: 'left' }}>
                        <thead>
                          <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.16)', opacity: 0.7 }}>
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
                              <td style={{ padding: '4px 6px 4px 0', fontWeight: 600 }}>{m.name}</td>
                              <td style={{ padding: '4px 6px', opacity: 0.75 }}>{m.quant}</td>
                              <td style={{ padding: '4px 6px', opacity: 0.75 }}>{m.size}</td>
                              <td style={{ padding: '4px 6px', fontWeight: 600 }}>{m.mem}</td>
                              <td style={{ padding: '4px 6px', opacity: 0.7 }}>{m.mode}</td>
                              <td style={{ padding: '4px 6px' }}>{m.tok}</td>
                              <td style={{ padding: '4px 0 4px 6px', fontWeight: 600, opacity: m.status === 'NO FIT' ? 0.55 : 1 }}>{m.status}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div style={{ border: '1px solid rgba(255,255,255,0.14)', borderRadius: '4px', padding: '10px 12px', opacity: 0.85 }}>
                      <div style={{ fontWeight: 700, marginBottom: '4px' }}>GLYNNE SMART DIAGNOSTICS</div>
                      <div>Best balanced model: DeepSeek V2 Lite (16B MoE) in Q8_0 (16.7 GB) at ~21.5 tok/s (8K ctx).</div>
                      <div style={{ opacity: 0.75, marginTop: '4px' }}>1. glynne-ax-fit download DeepSeek-V2-Lite-Chat-Q8_0.gguf</div>
                    </div>

                    <div style={{ border: '1px solid rgba(255,255,255,0.14)', borderRadius: '4px', padding: '10px 12px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                      <div>
                        <div style={{ fontWeight: 700 }}>GLYNNE OPEN-WEIGHTS LIBRARY</div>
                        <div style={{ opacity: 0.7, fontSize: '10.5px' }}>https://axglynne.com/Librarymodel · Run: glynne-ax-fit open</div>
                      </div>
                      <Link href="/Librarymodel" className="axfit-cta-primary" style={{ padding: '6px 12px', fontSize: '10.5px' }}>
                        <span>↗ OPEN LIBRARYMODEL</span>
                      </Link>
                    </div>
                  </>
                )}

                {terminalTab === 'doctor' && (
                  <div style={{ border: '1px solid rgba(255,255,255,0.14)', borderRadius: '4px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ fontWeight: 700 }}>GLYNNE AX-FIT v0.2.0 · INSPECTOR DE HARDWARE</div>
                    <div>Sistema: Darwin arm64  |  CPU: Apple M3 Pro (12C/12T · NEON)</div>
                    <div>RAM: 36.0 GB total (24.8 GB libres)  |  Ancho de banda RAM: ~150.0 GB/s</div>
                    <div>GPU / Backend: Apple M3 Pro (Unified Metal) · 27.0 GB Unificada (22.3 GB libres)  |  BW efectivo: ~150 GB/s (METAL)</div>
                    <div>Runtimes locales: ollama, llama.cpp (llama-cli)</div>
                  </div>
                )}

                {terminalTab === 'json' && (
                  <pre style={{ margin: 0, fontSize: '11px', overflowX: 'auto', opacity: 0.9 }}>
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
