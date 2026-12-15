'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import { useTheme } from '@/lib/ThemeContext';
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
} from 'react-icons/fi';

type OsTab = 'macos' | 'windows' | 'linux';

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
    desc: 'Audits your local CPU, RAM, GPU/VRAM, and memory bandwidth, and prints the GLYNNE diagnostic report with compatible GGUF models.',
  },
  {
    cmd: 'glynne-ax-fit recommend --use-case coding',
    desc: 'Filters recommendations by workload specialization (--use-case coding | reasoning | chat).',
  },
  {
    cmd: 'glynne-ax-fit search deepseek',
    desc: 'Searches live GGUF repositories through the GLYNNE Open-Weights Bridge.',
  },
  {
    cmd: 'glynne-ax-fit download qwen2.5-coder-7b-instruct-q8_0.gguf',
    desc: 'Downloads the recommended .gguf weight directly via GLYNNE high-speed proxy.',
  },
  {
    cmd: 'glynne-ax-fit open',
    desc: 'Opens https://axglynne.com/Librarymodel directly in your browser to inspect all repositories and weights.',
  },
  {
    cmd: 'glynne-ax-fit doctor',
    desc: 'Displays a focused hardware, SIMD instruction, memory bandwidth, and local runtime (Ollama / llama.cpp) report.',
  },
  {
    cmd: 'glynne-ax-fit --json',
    desc: 'Exports hardware profile, model scores, and diagnostic recommendations in structured JSON.',
  },
];

export default function AXFitHardwareEvaluatorPage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [osTab, setOsTab] = useState<OsTab>('macos');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const backendUrl = (getBackendUrl() || 'https://ax-zyxe.onrender.com').replace(/\/$/, '');
  const pkgUrl = `${backendUrl}/api/fit/glynne-ax-fit.tar.gz`;

  const stepsByOs: Record<OsTab, SetupStep[]> = {
    macos: [
      {
        id: 'mac-1',
        stepNum: '01',
        title: 'Install pipx (isolated CLI manager)',
        command: 'brew install pipx',
        why: 'pipx creates an isolated sandbox for glynne-ax-fit so its dependencies never conflict with your system Python or other projects.',
        extraNote: 'No Homebrew? Run: python3 -m pip install --user pipx',
      },
      {
        id: 'mac-2',
        stepNum: '02',
        title: 'Register PATH & reload terminal',
        command: 'pipx ensurepath && source ~/.zshrc',
        why: 'pipx ensurepath adds ~/.local/bin (where glynne-ax-fit is saved) to your ~/.zshrc file so macOS recognizes the command anywhere. source ~/.zshrc reloads that configuration immediately without restarting your terminal.',
      },
      {
        id: 'mac-3',
        stepNum: '03',
        title: 'Install glynne-ax-fit from GLYNNE Core',
        command: `pipx install ${pkgUrl}`,
        why: 'Downloads the lightweight GLYNNE CLI package (~12 KB) from our server directly to your Mac so it can inspect your physical hardware locally.',
      },
      {
        id: 'mac-4',
        stepNum: '04',
        title: 'Run the hardware & LLM evaluator',
        command: 'glynne-ax-fit',
        why: 'Scans your Apple Silicon / CPU, RAM, unified Metal VRAM, and memory bandwidth, then matches the exact .gguf weights from /Librarymodel.',
      },
    ],
    windows: [
      {
        id: 'win-1',
        stepNum: '01',
        title: 'Install pipx via Python pip (PowerShell)',
        command: 'py -m pip install --user pipx',
        why: 'Installs pipx using Python’s package manager so glynne-ax-fit runs in its own isolated environment without touching your system Python.',
        extraNote: 'Requires Python 3.9+ from python.org (check "Add Python to PATH").',
      },
      {
        id: 'win-2',
        stepNum: '02',
        title: 'Register PATH & reload PowerShell',
        command: 'py -m pipx ensurepath',
        why: 'Adds the pipx Scripts folder to your Windows user PATH so PowerShell recognizes glynne-ax-fit globally. Close and reopen PowerShell after running this.',
      },
      {
        id: 'win-3',
        stepNum: '03',
        title: 'Install glynne-ax-fit from GLYNNE Core',
        command: `pipx install ${pkgUrl}`,
        why: 'Downloads the lightweight GLYNNE CLI package (~12 KB) from our server to your PC so it can audit your NVIDIA/AMD GPU, VRAM, and RAM locally.',
      },
      {
        id: 'win-4',
        stepNum: '04',
        title: 'Run the hardware & LLM evaluator',
        command: 'glynne-ax-fit',
        why: 'Inspects your local GPU (nvidia-smi / ROCm), free RAM, and bandwidth, and outputs the optimal .gguf quantizations and estimated tok/s.',
      },
    ],
    linux: [
      {
        id: 'lin-1',
        stepNum: '01',
        title: 'Install pipx (isolated CLI manager)',
        command: 'python3 -m pip install --user pipx',
        why: 'Installs pipx so glynne-ax-fit and its libraries stay isolated from your Linux distribution’s system Python.',
        extraNote: 'On Ubuntu/Debian you can also run: sudo apt update && sudo apt install -y pipx',
      },
      {
        id: 'lin-2',
        stepNum: '02',
        title: 'Register PATH & reload bash',
        command: 'pipx ensurepath && source ~/.bashrc',
        why: 'pipx ensurepath registers ~/.local/bin in your shell profile so glynne-ax-fit is globally available. source ~/.bashrc applies it immediately in the current terminal (use ~/.zshrc if using zsh).',
      },
      {
        id: 'lin-3',
        stepNum: '03',
        title: 'Install glynne-ax-fit from GLYNNE Core',
        command: `pipx install ${pkgUrl}`,
        why: 'Downloads the lightweight GLYNNE CLI package (~12 KB) from our backend to your Linux workstation or server.',
      },
      {
        id: 'lin-4',
        stepNum: '04',
        title: 'Run the hardware & LLM evaluator',
        command: 'glynne-ax-fit',
        why: 'Audits your CPU flags (AVX2/AVX-512), RAM, NVIDIA/AMD VRAM, and memory bandwidth, and recommends compatible GGUF models from /Librarymodel.',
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

  const surfaceStyle = isDark
    ? 'bg-black/75 border-white/10 text-[#f5f5f7]'
    : 'bg-white/90 border-black/10 text-[#1d1d1f]';
  const subSurfaceStyle = isDark
    ? 'bg-white/[0.03] border-white/10'
    : 'bg-black/[0.025] border-black/10';
  const mutedText = isDark ? 'text-[#86868b]' : 'text-[#6e6e73]';
  const terminalStyle = 'bg-[#09090b] border-white/15 text-zinc-100';

  return (
    <BackgroundWrapper>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 pt-28 pb-24 space-y-10">
          {/* Top Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/Panel"
                className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest px-3.5 py-2 rounded-full border transition ${
                  isDark
                    ? 'border-white/15 bg-black/60 text-zinc-300 hover:border-white/40 hover:text-white'
                    : 'border-black/15 bg-white text-zinc-700 hover:border-black/40 hover:text-black'
                }`}
              >
                <FiArrowLeft size={13} />
                <span>Panel</span>
              </Link>
              <span
                className={`inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest px-3.5 py-1.5 rounded-full border ${
                  isDark
                    ? 'border-white/15 bg-white/[0.04] text-zinc-300'
                    : 'border-black/15 bg-black/[0.04] text-zinc-700'
                }`}
              >
                <FiShield size={12} />
                <span>Public CLI Utility · No Login Required</span>
              </span>
            </div>

            <Link
              href="/Librarymodel"
              className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest px-5 py-2.5 rounded-full transition ${
                isDark
                  ? 'bg-[#f5f5f7] text-black hover:bg-white'
                  : 'bg-[#1d1d1f] text-white hover:bg-black'
              }`}
            >
              <FiDownloadCloud size={14} />
              <span>Open-Weights Library</span>
              <FiArrowUpRight size={13} />
            </Link>
          </div>

          {/* Editorial Hero */}
          <section className={`rounded-3xl border p-7 sm:p-12 backdrop-blur-xl ${surfaceStyle}`}>
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center border ${
                    isDark ? 'bg-white/[0.05] border-white/15 text-white' : 'bg-black/[0.04] border-black/10 text-black'
                  }`}
                >
                  <FiTerminal size={20} />
                </div>
                <div>
                  <p className={`text-[11px] font-mono uppercase tracking-[0.2em] ${mutedText}`}>
                    GLYNNE TECHNOLOGY · HARDWARE &amp; LOCAL INFERENCE ENGINE
                  </p>
                  <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mt-1">
                    AX-FIT Hardware Evaluator
                  </h1>
                </div>
              </div>

              <p className={`max-w-3xl text-sm sm:text-base leading-relaxed ${mutedText}`}>
                Proprietary GLYNNE command-line engine engineered to evaluate local compute capacity—CPU architecture,
                SIMD vector extensions, available RAM, dedicated or unified VRAM, and real memory bandwidth—to determine
                which open-weights models from{' '}
                <Link href="/Librarymodel" className="underline underline-offset-4 hover:opacity-80">
                  /Librarymodel
                </Link>{' '}
                run on your machine, at which exact GGUF quantization, and at what projected <code className="font-mono">tok/s</code>.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className={`rounded-2xl border p-5 ${subSurfaceStyle}`}>
                  <div className="flex items-center gap-2 font-semibold text-sm mb-2">
                    <FiCpu size={15} />
                    <span>Deep System Audit</span>
                  </div>
                  <p className={`text-xs leading-relaxed ${mutedText}`}>
                    Reads real free RAM, NVIDIA/AMD VRAM, Apple Silicon unified memory, and effective GB/s bandwidth directly on your machine.
                  </p>
                </div>
                <div className={`rounded-2xl border p-5 ${subSurfaceStyle}`}>
                  <div className="flex items-center gap-2 font-semibold text-sm mb-2">
                    <FiLayers size={15} />
                    <span>Exact GGUF Sizing</span>
                  </div>
                  <p className={`text-xs leading-relaxed ${mutedText}`}>
                    Evaluates <code className="font-mono">Q8_0 → Q4_K_M → IQ4_XS → IQ2_M → IQ1_M</code> factoring KV cache and context length before you download.
                  </p>
                </div>
                <div className={`rounded-2xl border p-5 ${subSurfaceStyle}`}>
                  <div className="flex items-center gap-2 font-semibold text-sm mb-2">
                    <FiZap size={15} />
                    <span>Cross-Platform Parity</span>
                  </div>
                  <p className={`text-xs leading-relaxed ${mutedText}`}>
                    Identical workflow and output across macOS, Windows, and Linux—isolated via <code className="font-mono">pipx</code> with zero system pollution.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Step-by-step OS Setup */}
          <section className={`rounded-3xl border p-7 sm:p-10 backdrop-blur-xl space-y-8 ${surfaceStyle}`}>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className={`text-[11px] font-mono uppercase tracking-[0.2em] ${mutedText}`}>
                  STEP-BY-STEP DEPLOYMENT
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-1">
                  Install &amp; Run on Your System
                </h2>
                <p className={`text-xs sm:text-sm mt-1 ${mutedText}`}>
                  Select your operating system. Every step explains what the command does and why it is required.
                </p>
              </div>

              <div className={`inline-flex rounded-full p-1 border ${subSurfaceStyle}`}>
                {(['macos', 'windows', 'linux'] as OsTab[]).map((tab) => {
                  const labels: Record<OsTab, string> = {
                    macos: 'macOS',
                    windows: 'Windows',
                    linux: 'Linux',
                  };
                  const active = osTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setOsTab(tab)}
                      className={`px-4 py-1.5 text-xs font-mono uppercase tracking-wider rounded-full transition ${
                        active
                          ? isDark
                            ? 'bg-[#f5f5f7] text-black font-semibold'
                            : 'bg-[#1d1d1f] text-white font-semibold'
                          : `${mutedText} hover:opacity-80`
                      }`}
                    >
                      {labels[tab]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-4">
              {stepsByOs[osTab].map((step) => (
                <div key={step.id} className={`rounded-2xl border p-5 sm:p-6 space-y-3 ${subSurfaceStyle}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-mono px-2.5 py-0.5 rounded-full border ${
                          isDark ? 'border-white/15 bg-white/[0.06] text-white' : 'border-black/15 bg-black/[0.06] text-black'
                        }`}
                      >
                        STEP {step.stepNum}
                      </span>
                      <h3 className="text-sm sm:text-base font-semibold">{step.title}</h3>
                    </div>
                  </div>

                  <div className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 font-mono text-xs sm:text-sm ${terminalStyle}`}>
                    <code className="overflow-x-auto whitespace-nowrap">{step.command}</code>
                    <button
                      type="button"
                      onClick={() => handleCopy(step.id, step.command)}
                      className="shrink-0 p-1.5 rounded-lg hover:bg-white/10 text-zinc-300 transition"
                      title="Copy command"
                    >
                      {copiedId === step.id ? <FiCheck size={15} className="text-white" /> : <FiCopy size={15} />}
                    </button>
                  </div>

                  <div className={`flex items-start gap-2 text-xs leading-relaxed ${mutedText}`}>
                    <FiInfo size={14} className="shrink-0 mt-0.5" />
                    <div>
                      <span>{step.why}</span>
                      {step.extraNote && (
                        <span className="block mt-1 font-mono opacity-85">{step.extraNote}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CLI Reference & Terminal Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <section className={`lg:col-span-5 rounded-3xl border p-6 sm:p-8 backdrop-blur-xl space-y-5 ${surfaceStyle}`}>
              <div className="flex items-center gap-2.5">
                <FiHardDrive size={17} />
                <h2 className="text-lg font-bold tracking-tight">CLI Subcommands</h2>
              </div>
              <div className="space-y-3">
                {CLI_COMMANDS.map((item) => (
                  <div key={item.cmd} className={`rounded-xl border p-3.5 ${subSurfaceStyle}`}>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <code className="font-mono text-xs font-medium break-all">{item.cmd}</code>
                      <button
                        type="button"
                        onClick={() => handleCopy(item.cmd, item.cmd)}
                        className={`shrink-0 p-1 rounded transition ${
                          isDark ? 'hover:bg-white/10 text-zinc-400' : 'hover:bg-black/10 text-zinc-600'
                        }`}
                        title="Copy command"
                      >
                        {copiedId === item.cmd ? <FiCheck size={13} /> : <FiCopy size={13} />}
                      </button>
                    </div>
                    <p className={`text-xs leading-relaxed ${mutedText}`}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className={`lg:col-span-7 rounded-3xl border p-6 sm:p-8 backdrop-blur-xl space-y-5 ${surfaceStyle}`}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <FiTerminal size={17} />
                  <h2 className="text-lg font-bold tracking-tight">Live Terminal Output</h2>
                </div>
                <span className={`text-[11px] font-mono uppercase tracking-widest ${mutedText}`}>
                  glynne-ax-fit v0.1.0
                </span>
              </div>

              <pre className={`rounded-2xl border p-5 font-mono text-[11px] leading-relaxed overflow-x-auto ${terminalStyle}`}>
{`╭─────────── GLYNNE AX-FIT v0.1.0 · INSPECTOR DE HARDWARE ───────────╮
│ Sistema: Darwin arm64 | CPU: Apple M5 Pro (18C/18T · NEON)         │
│ RAM: 24.0 GB total (5.5 GB libres) | Ancho de banda RAM: ~25 GB/s  │
│ GPU: Apple M5 Pro (Unified Metal) · 18.0 GB (~100 GB/s)            │
│ Runtimes locales: ollama                                           │
╰────────────────────────────────────────────────────────────────────╯
Modelo                        .gguf    Peso      Modo  Ctx  tok/s  Estado
─────────────────────────────────────────────────────────────────────────
Qwen 2.5 Coder 7B Instruct    Q8_0     8.10 GB   VRAM  8K    6.8   AJUSTADO
Llama 3.2 3B Instruct         Q8_0     3.42 GB   VRAM  8K   16.1   ÓPTIMO
Phi-4 14B Reasoning           Q8_0    15.60 GB   VRAM  8K    3.5   AJUSTADO
Qwen 2.5 Coder 32B Instruct   Q3_K_M  15.90 GB   VRAM  8K    3.5   AJUSTADO
Llama 3.3 70B Instruct        IQ1_M   15.60 GB   VRAM  8K    3.5   AJUSTADO
Qwen 2.5 72B Instruct         Q3_K_M  35.10 GB   OOM   4K     -    NO CABE

╭────────────────── DIAGNÓSTICO INTELIGENTE GLYNNE ──────────────────╮
│ Tu mejor opción equilibrada hoy es Qwen 2.5 Coder 7B Instruct en   │
│ cuantización Q8_0 (8.10 GB), logrando ~6.8 tok/s (8192 ctx).       │
│ 1. glynne-ax-fit download qwen2.5-coder-7b-instruct-q8_0.gguf      │
│ 2. ollama create glynne-local -f Modelfile && ollama run ...       │
╰────────────────────────────────────────────────────────────────────╯
╭────────────────── BIBLIOTECA OPEN-WEIGHTS GLYNNE ──────────────────╮
│ https://axglynne.com/Librarymodel    [  ↗ ABRIR LIBRARYMODEL  ]    │
│ Haz Cmd+Click / Click en el botón o ejecuta: glynne-ax-fit open    │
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
