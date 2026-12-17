'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getCurrentUser } from '@/lib/supabaseClient';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import LinPromptSection from '@/components/LinPromptSection';
import { getBackendUrl } from '@/lib/backendFetch';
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

const CLI_COMMANDS = [
  {
    cmd: 'glynne-ax-fit',
    desc: 'Audits your CPU, free RAM, GPU/VRAM, and bandwidth; evaluates 30 open-source models with their memory % and displays the full diagnostic.',
  },
  {
    cmd: 'glynne-ax-fit recommend --use-case coding',
    desc: 'Filters recommendations by specialty (--use-case coding | reasoning | chat).',
  },
  {
    cmd: 'glynne-ax-fit search deepseek',
    desc: 'Searches GGUF repositories in real time through the GLYNNE Bridge.',
  },
  {
    cmd: 'glynne-ax-fit download qwen2.5-coder-7b-instruct-q8_0.gguf',
    desc: 'Downloads the optimal .gguf file directly from the high-speed GLYNNE proxy.',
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
    cmd: 'glynne-ax-fit --json',
    desc: 'Exports hardware profile, model scores, and diagnostics in JSON format.',
  },
];

export default function AXFitHardwareEvaluatorPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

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

  const backendUrl = (getBackendUrl() || 'https://ax-zyxe.onrender.com').replace(/\/$/, '');
  const pkgUrl = `${backendUrl}/api/fit/glynne-ax-fit.tar.gz`;

  const macSteps: SetupStep[] = [
    {
      id: 'mac-1',
      stepNum: '01',
      title: 'Install pipx (isolated CLI tool manager)',
      command: 'brew install pipx',
      why: 'pipx creates an isolated environment for glynne-ax-fit so its libraries never conflict with or clutter your Mac Python installation or other projects.',
      extraNote: 'No Homebrew? Run: python3 -m pip install --user pipx',
    },
    {
      id: 'mac-2',
      stepNum: '02',
      title: 'Register the command in your system and reload the terminal',
      command: 'pipx ensurepath && source ~/.zshrc',
      why: 'pipx ensurepath adds ~/.local/bin (where glynne-ax-fit is installed) to your ~/.zshrc file so macOS recognizes the command from any folder. source ~/.zshrc reloads that configuration immediately without restarting your terminal.',
    },
    {
      id: 'mac-3',
      stepNum: '03',
      title: 'Install glynne-ax-fit from GLYNNE Core',
      command: `pipx install ${pkgUrl}`,
      why: 'Downloads the lightweight GLYNNE package (~12 KB) directly from our server to your Mac so it can inspect your physical hardware locally.',
    },
    {
      id: 'mac-4',
      stepNum: '04',
      title: 'Run the hardware and model evaluator',
      command: 'glynne-ax-fit',
      why: 'Scans your Apple Silicon / CPU chip, free RAM, Metal unified memory, and bandwidth, and tells you exactly which /Librarymodel models run and in which .gguf quantization.',
    },
  ];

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
              <span className="axfit-pill-btn">
                <FiShield size={12} />
                <span>CLI Utility · GLYNNE Panel</span>
              </span>
            </div>

            <Link href="/Librarymodel" className="axfit-cta-primary">
              <FiDownloadCloud size={14} />
              <span>Open-Weights Library</span>
              <FiArrowUpRight size={13} />
            </Link>
          </div>

          {/* Hero estilo Servex Specification */}
          <LinPromptSection
            hideCard={true}
            hideOrbCard={true}
            customTitle="AX-FIT Hardware Evaluator"
            customDescription="Command-line utility (CLI) built with GLYNNE's proprietary technology to audit your physical machine—CPU, free RAM, GPU/VRAM, and real bandwidth—and determine exactly which models from /Librarymodel work on your system, how much memory percentage they use, and in which .gguf quantization."
            primaryButtonText="Explore Open-Weights Library"
            primaryButtonUrl="/Librarymodel"
          />

          {/* How it works (Servex-style Frosted Glass Card) */}
          <section className="axfit-card">
            <div className="axfit-status-row">
              <div className="axfit-status-dot" />
              <p className="axfit-eyebrow">GLYNNE Autonomous Hardware Audit</p>
            </div>
            <h2 className="axfit-section-title">What it is & how it works</h2>
            <p className="axfit-subtitle">
              Before downloading gigabytes of weights or hitting out-of-memory (OOM) errors,{' '}
              <code style={{ fontFamily: 'monospace' }}>glynne-ax-fit</code> analyzes your hardware locally and benchmarks your
              real capacity against 30 open-source models on the market (from 1B to 123B, dense and MoE).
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
                  Evaluates your hardware against 30 open-source models (1B to 123B, dense and MoE) and their actual{' '}
                  <code style={{ fontFamily: 'monospace' }}>.gguf</code> files from{' '}
                  <Link href="/Librarymodel" style={{ textDecoration: 'underline' }}>/Librarymodel</Link>.
                </p>
              </div>
              <div className="axfit-subcard">
                <div className="axfit-subcard-head">
                  <FiActivity size={16} />
                  <span>3. % & Bit Calculation</span>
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
                  Allows direct <code style={{ fontFamily: 'monospace' }}>.gguf</code> downloads, integration with
                  our free API, or fine-tuning with <strong>GLYNNE QLoRA</strong>.
                </p>
              </div>
            </div>
          </section>

          {/* Step-by-Step exclusive for macOS */}
          <section className="axfit-card">
            <div className="axfit-os-header">
              <div>
                <p className="axfit-eyebrow">STEP-BY-STEP INSTALLATION · MACOS</p>
                <h2 className="axfit-section-title">How to install and run on your Mac</h2>
                <p className="axfit-subcard-text">
                  Designed for macOS (Apple Silicon M1–M5 and Intel). Each step explains what the command does and why it is needed:
                </p>
              </div>

              <span className="axfit-pill-btn">
                <FiTerminal size={12} />
                <span>macOS · Terminal / Zsh</span>
              </span>
            </div>

            <div className="axfit-steps">
              {macSteps.map((step) => (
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

          {/* Subcomandos + Salida Real */}
          <div className="axfit-grid-2">
            <section className="axfit-card">
              <div className="axfit-subcard-head" style={{ fontSize: '18px' }}>
                <FiHardDrive size={18} />
                <span>Available commands</span>
              </div>
              <p className="axfit-subcard-text" style={{ marginTop: '6px' }}>
                Once <code style={{ fontFamily: 'monospace' }}>glynne-ax-fit</code> is installed, you can use any of
                these commands:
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

            <section className="axfit-card">
              <div className="axfit-subcard-head" style={{ fontSize: '18px', marginBottom: '16px' }}>
                <FiTerminal size={18} />
                <span>Sample terminal output</span>
              </div>

              <pre className="axfit-terminal-pre">
{`╭─────────── GLYNNE AX-FIT v0.1.0 · HARDWARE INSPECTOR ──────────────╮
│ System: Darwin arm64 | CPU: Apple M5 Pro (18C/18T · NEON)          │
│ RAM: 24.0 GB total (5.5 GB free) | RAM BW: ~25.3 GB/s              │
│ GPU: Apple M5 Pro (Unified Metal) · 18.0 GB (~100 GB/s)            │
│ Local runtimes: ollama                                             │
╰────────────────────────────────────────────────────────────────────╯
Open-Weights Evaluation (30 models · 8 Optimal · 19 Tight · 3 OOM)
Model                Quant.  Size   Mem%  Mode  Ctx  tok/s Score Status
─────────────────────────────────────────────────────────────────────────
DeepSeek V2 Lite MoE Q8_0    16.7G   100%  VRAM  8K    21.5   84  OPTIMAL
Qwen 2.5 Coder 7B    Q8_0     8.1G    49%  VRAM  8K     6.8   77  TIGHT
Llama 3.2 3B         Q8_0     3.4G    23%  VRAM  8K    16.1   76  OPTIMAL
Phi-4 14B Reasoning  Q8_0    15.6G    91%  VRAM  8K     3.5   74  TIGHT
Qwen 2.5 Coder 32B   Q3_K_M  15.9G    96%  VRAM  8K     3.5   69  TIGHT
Llama 3.3 70B        IQ1_M   15.6G    97%  VRAM  8K     3.5   59  TIGHT
Qwen 2.5 72B         Q3_K_M  35.1G   202%  OOM   4K      -     -  NO FIT

╭────────────────── GLYNNE SMART DIAGNOSTICS ────────────────────────╮
│ Your best balanced option today is DeepSeek V2 Lite (16B MoE) in   │
│ Q8_0 (16.70 GB), achieving ~21.5 tok/s with an 8192-token context. │
│ 1. glynne-ax-fit download DeepSeek-V2-Lite-Chat-Q8_0.gguf          │
│ 2. ollama create glynne-local -f Modelfile && ollama run ...       │
╰────────────────────────────────────────────────────────────────────╯
╭─────── GLYNNE ECOSYSTEM · FREE API & QLORA FINE-TUNING ────────────╮
│ • Free API: https://axglynne.com/models_provider                   │
│ • QLoRA GLYNNE: https://axglynne.com/Create_you_GLYNNE_model       │
╰────────────────────────────────────────────────────────────────────╯
╭────────────────── GLYNNE OPEN-WEIGHTS LIBRARY ─────────────────────╮
│ https://axglynne.com/Librarymodel    [  ↗ OPEN LIBRARYMODEL  ]     │
│ Cmd+Click / Click the button or run: glynne-ax-fit open            │
╰────────────────────────────────────────────────────────────────────╯`}
              </pre>
            </section>
          </div>
        </main>

        <Footer />
      </div>
    </BackgroundWrapper>
  );
}
