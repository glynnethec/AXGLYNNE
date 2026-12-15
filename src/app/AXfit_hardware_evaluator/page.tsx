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
} from 'react-icons/fi';

type OsTab = 'unix' | 'windows';

const CLI_COMMANDS = [
  {
    cmd: 'glynne-ax-fit',
    desc: 'Runs the full local hardware audit (CPU, RAM, GPU/VRAM, bandwidth) and renders the AI diagnostic + recommended GGUF table.',
  },
  {
    cmd: 'glynne-ax-fit recommend --use-case coding',
    desc: 'Filters recommendations for coding, reasoning, or chat workloads (--use-case coding | reasoning | chat).',
  },
  {
    cmd: 'glynne-ax-fit search deepseek',
    desc: 'Queries Hugging Face GGUF repositories live through the GLYNNE Bridge.',
  },
  {
    cmd: 'glynne-ax-fit download qwen2.5-coder-7b-instruct-q8_0.gguf',
    desc: 'Streams the optimal quantized .gguf weight directly via /api/library/download_proxy.',
  },
  {
    cmd: 'glynne-ax-fit doctor',
    desc: 'Displays a focused hardware, SIMD flags, memory bandwidth, and local runtime (Ollama / llama.cpp) report.',
  },
  {
    cmd: 'glynne-ax-fit --json',
    desc: 'Outputs hardware specs, model scores, and diagnostic recommendations in structured JSON.',
  },
];

export default function AXFitHardwareEvaluatorPage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [osTab, setOsTab] = useState<OsTab>('unix');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const backendUrl = (getBackendUrl() || 'https://ax-zyxe.onrender.com').replace(/\/$/, '');
  const pkgUrl = `${backendUrl}/api/fit/glynne-ax-fit.tar.gz`;
  const unixQuickCmd = `curl -fsSL ${backendUrl}/api/fit | sh`;
  const winQuickCmd = `irm ${backendUrl}/api/fit/win | iex`;
  const pipxInstallCmd = `pipx install ${pkgUrl}`;
  const pipxPrereqUnix = 'brew install pipx && pipx ensurepath';
  const pipxPrereqWin = 'py -m pip install --user pipx; py -m pipx ensurepath';

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const cardBg = isDark
    ? 'bg-zinc-950/80 border-zinc-800/80 text-zinc-100'
    : 'bg-white/90 border-zinc-200 text-zinc-900';
  const mutedText = isDark ? 'text-zinc-400' : 'text-zinc-600';
  const codeBg = isDark
    ? 'bg-black/80 border-zinc-800 text-emerald-300'
    : 'bg-zinc-900 border-zinc-800 text-emerald-300';

  return (
    <BackgroundWrapper>
      <div className={`min-h-screen flex flex-col ${isDark ? 'text-zinc-100' : 'text-zinc-900'}`}>
        <Header />

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-20 space-y-10">
          {/* Top navigation & public badge */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Link
                href="/Panel"
                className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider px-3 py-1.5 rounded-full border transition ${
                  isDark
                    ? 'border-zinc-800 bg-zinc-900/70 text-zinc-300 hover:border-zinc-600'
                    : 'border-zinc-300 bg-white text-zinc-700 hover:border-zinc-500'
                }`}
              >
                <FiArrowLeft size={13} />
                <span>Panel</span>
              </Link>
              <span
                className={`inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest px-3 py-1 rounded-full border ${
                  isDark
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                    : 'border-emerald-600/30 bg-emerald-50 text-emerald-700'
                }`}
              >
                <FiShield size={12} />
                <span>Public CLI Utility · No Login Required</span>
              </span>
            </div>

            <Link
              href="/Librarymodel"
              className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider px-4 py-2 rounded-full border transition ${
                isDark
                  ? 'border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800'
                  : 'border-zinc-900 bg-zinc-900 text-white hover:bg-zinc-800'
              }`}
            >
              <FiDownloadCloud size={14} />
              <span>Open-Weights Library</span>
              <FiArrowUpRight size={13} />
            </Link>
          </div>

          {/* Hero */}
          <section className={`rounded-2xl border p-6 sm:p-10 backdrop-blur-md ${cardBg}`}>
            <div className="flex items-center gap-3 mb-4">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                  isDark ? 'bg-zinc-900 border-zinc-700 text-emerald-400' : 'bg-zinc-100 border-zinc-300 text-emerald-700'
                }`}
              >
                <FiTerminal size={20} />
              </div>
              <div>
                <p className={`text-xs font-mono uppercase tracking-widest ${mutedText}`}>
                  GLYNNE CORE · CLI HARDWARE &amp; INFERENCE EVALUATOR
                </p>
                <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight">
                  AX-FIT Hardware Evaluator (<code className="font-mono text-emerald-400">glynne-ax-fit</code>)
                </h1>
              </div>
            </div>

            <p className={`max-w-3xl text-sm sm:text-base leading-relaxed ${mutedText}`}>
              Command-line utility inspired by <code className="font-mono">llmfit</code> that inspects your local
              machine—CPU, SIMD extensions, available RAM, GPU VRAM (NVIDIA, AMD, Apple Silicon unified memory),
              and effective memory bandwidth—to determine which open-weights models from{' '}
              <Link href="/Librarymodel" className="underline underline-offset-4 hover:opacity-80">
                /Librarymodel
              </Link>{' '}
              fit your hardware, at what GGUF quantization, and at what estimated <code className="font-mono">tok/s</code>.
            </p>

            {/* Key capabilities pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              <div className={`rounded-xl border p-4 ${isDark ? 'border-zinc-800 bg-zinc-900/50' : 'border-zinc-200 bg-zinc-50'}`}>
                <div className="flex items-center gap-2 font-medium text-sm mb-1">
                  <FiCpu size={15} className="text-emerald-400" />
                  <span>Local Hardware Profiling</span>
                </div>
                <p className={`text-xs ${mutedText}`}>
                  Runs locally via <code className="font-mono">pipx</code> in an isolated environment—reads real VRAM, RAM, and bandwidth without touching your system Python.
                </p>
              </div>
              <div className={`rounded-xl border p-4 ${isDark ? 'border-zinc-800 bg-zinc-900/50' : 'border-zinc-200 bg-zinc-50'}`}>
                <div className="flex items-center gap-2 font-medium text-sm mb-1">
                  <FiLayers size={15} className="text-emerald-400" />
                  <span>Dynamic Quantization Sizing</span>
                </div>
                <p className={`text-xs ${mutedText}`}>
                  Walks <code className="font-mono">Q8_0 → Q4_K_M → IQ4_XS → IQ2_M → IQ1_M</code> factoring KV cache and context length to prevent OOM crashes.
                </p>
              </div>
              <div className={`rounded-xl border p-4 ${isDark ? 'border-zinc-800 bg-zinc-900/50' : 'border-zinc-200 bg-zinc-50'}`}>
                <div className="flex items-center gap-2 font-medium text-sm mb-1">
                  <FiZap size={15} className="text-emerald-400" />
                  <span>Direct Bridge Download</span>
                </div>
                <p className={`text-xs ${mutedText}`}>
                  Streams your chosen <code className="font-mono">.gguf</code> directly through GLYNNE&apos;s download proxy and detects Ollama / llama.cpp.
                </p>
              </div>
            </div>
          </section>

          {/* Installation & Execution */}
          <section className={`rounded-2xl border p-6 sm:p-8 backdrop-blur-md space-y-6 ${cardBg}`}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold">Install &amp; Run in Your Terminal</h2>
                <p className={`text-xs sm:text-sm ${mutedText}`}>
                  Served directly from GLYNNE Backend—no external PyPI account required.
                </p>
              </div>

              <div className={`inline-flex rounded-lg p-1 border ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-zinc-100 border-zinc-200'}`}>
                <button
                  type="button"
                  onClick={() => setOsTab('unix')}
                  className={`px-3 py-1.5 text-xs font-mono rounded-md transition ${
                    osTab === 'unix'
                      ? isDark ? 'bg-zinc-800 text-white' : 'bg-white text-zinc-900 shadow-sm'
                      : mutedText
                  }`}
                >
                  macOS / Linux
                </button>
                <button
                  type="button"
                  onClick={() => setOsTab('windows')}
                  className={`px-3 py-1.5 text-xs font-mono rounded-md transition ${
                    osTab === 'windows'
                      ? isDark ? 'bg-zinc-800 text-white' : 'bg-white text-zinc-900 shadow-sm'
                      : mutedText
                  }`}
                >
                  Windows (PowerShell)
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {/* Step 1: pipx */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                    1. Prerequisite (once) — Install pipx if you don&apos;t have it
                  </span>
                </div>
                <div className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 font-mono text-xs sm:text-sm ${codeBg}`}>
                  <code className="overflow-x-auto whitespace-nowrap">
                    {osTab === 'unix' ? pipxPrereqUnix : pipxPrereqWin}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy('prereq', osTab === 'unix' ? pipxPrereqUnix : pipxPrereqWin)}
                    className="shrink-0 p-1.5 rounded-md hover:bg-zinc-800 text-zinc-300"
                    title="Copy command"
                  >
                    {copiedId === 'prereq' ? <FiCheck size={15} className="text-emerald-400" /> : <FiCopy size={15} />}
                  </button>
                </div>
              </div>

              {/* Step 2: install glynne-ax-fit */}
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                  2. Install glynne-ax-fit from GLYNNE Backend
                </span>
                <div className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 font-mono text-xs sm:text-sm ${codeBg}`}>
                  <code className="overflow-x-auto whitespace-nowrap">{pipxInstallCmd}</code>
                  <button
                    type="button"
                    onClick={() => handleCopy('install', pipxInstallCmd)}
                    className="shrink-0 p-1.5 rounded-md hover:bg-zinc-800 text-zinc-300"
                    title="Copy command"
                  >
                    {copiedId === 'install' ? <FiCheck size={15} className="text-emerald-400" /> : <FiCopy size={15} />}
                  </button>
                </div>
              </div>

              {/* Step 3: run */}
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                  3. Run the Hardware Evaluator
                </span>
                <div className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 font-mono text-xs sm:text-sm ${codeBg}`}>
                  <code>glynne-ax-fit</code>
                  <button
                    type="button"
                    onClick={() => handleCopy('run', 'glynne-ax-fit')}
                    className="shrink-0 p-1.5 rounded-md hover:bg-zinc-800 text-zinc-300"
                    title="Copy command"
                  >
                    {copiedId === 'run' ? <FiCheck size={15} className="text-emerald-400" /> : <FiCopy size={15} />}
                  </button>
                </div>
              </div>

              {/* Quick 1-liner */}
              <div className="pt-2 space-y-2">
                <span className={`text-xs font-mono uppercase tracking-wider ${mutedText}`}>
                  Or 1-step installer (installs &amp; launches automatically)
                </span>
                <div className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 font-mono text-xs sm:text-sm ${codeBg}`}>
                  <code className="overflow-x-auto whitespace-nowrap">
                    {osTab === 'unix' ? unixQuickCmd : winQuickCmd}
                  </code>
                  <button
                    type="button"
                    onClick={() => handleCopy('quick', osTab === 'unix' ? unixQuickCmd : winQuickCmd)}
                    className="shrink-0 p-1.5 rounded-md hover:bg-zinc-800 text-zinc-300"
                    title="Copy command"
                  >
                    {copiedId === 'quick' ? <FiCheck size={15} className="text-emerald-400" /> : <FiCopy size={15} />}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* CLI Subcommands & Sample Output */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className={`rounded-2xl border p-6 backdrop-blur-md space-y-4 ${cardBg}`}>
              <div className="flex items-center gap-2">
                <FiHardDrive size={17} className="text-emerald-400" />
                <h2 className="text-lg font-semibold">CLI Subcommands</h2>
              </div>
              <div className="space-y-3">
                {CLI_COMMANDS.map((item) => (
                  <div
                    key={item.cmd}
                    className={`rounded-xl border p-3.5 ${
                      isDark ? 'border-zinc-800 bg-zinc-900/40' : 'border-zinc-200 bg-zinc-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <code className="font-mono text-xs text-emerald-400 break-all">{item.cmd}</code>
                      <button
                        type="button"
                        onClick={() => handleCopy(item.cmd, item.cmd)}
                        className={`shrink-0 p-1 rounded ${isDark ? 'hover:bg-zinc-800 text-zinc-400' : 'hover:bg-zinc-200 text-zinc-600'}`}
                        title="Copy command"
                      >
                        {copiedId === item.cmd ? <FiCheck size={13} className="text-emerald-400" /> : <FiCopy size={13} />}
                      </button>
                    </div>
                    <p className={`text-xs ${mutedText}`}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className={`rounded-2xl border p-6 backdrop-blur-md space-y-4 ${cardBg}`}>
              <div className="flex items-center gap-2">
                <FiTerminal size={17} className="text-emerald-400" />
                <h2 className="text-lg font-semibold">Example Terminal Output</h2>
              </div>
              <pre className={`rounded-xl border p-4 font-mono text-[11px] leading-relaxed overflow-x-auto ${codeBg}`}>
{`╭─────────── GLYNNE AX-FIT v0.1.0 · INSPECTOR DE HARDWARE ───────────╮
│ Sistema: Darwin arm64 | CPU: Apple M5 Pro (18C/18T · NEON)         │
│ RAM: 24.0 GB total | GPU: Unified Metal · 18.0 GB (~100 GB/s)      │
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
