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
  FiWifiOff,
  FiPackage,
  FiCheckCircle,
  FiSliders,
  FiTrash2,
} from 'react-icons/fi';
import './AXOffline.css';

type PreviewTab = 'chat' | 'map' | 'purge';

const USEFUL_COMMANDS = [
  {
    cmd: 'glynne-ai',
    desc: 'Main command: runs guided setup on first launch and opens your 100% offline AI chat every time after.',
  },
  {
    cmd: 'glynne-ai --setup',
    desc: 'Re-scans your hardware and lets you pick or switch to a different open-weights model.',
  },
  {
    cmd: 'glynne-ai --mem-map',
    desc: 'Displays graph memory statistics and the auto-generated Mermaid diagram (MEMORY_MAP.md).',
  },
  {
    cmd: 'glynne-ai --mcp',
    desc: 'Starts the offline stdio MCP server exposing the Code Mode sandbox (`run_memory_code`).',
  },
  {
    cmd: 'glynne-ai --purge -y',
    desc: 'Deletes downloaded .gguf models, binaries, and Ollama layers (~/.glynne) to free disk space.',
  },
  {
    cmd: 'glynne-ai --uninstall -y',
    desc: 'Purges all downloaded files and cleanly uninstalls glynne-ai-offline from your PC.',
  },
];

export default function AXAiOfflinePage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewTab, setPreviewTab] = useState<PreviewTab>('chat');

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
                href="https://pypi.org/project/glynne-ai-offline/"
                target="_blank"
                rel="noreferrer"
                className="axoff-pill-btn"
              >
                <FiPackage size={12} />
                <span>PyPI · v0.1.0</span>
                <FiArrowUpRight size={12} />
              </a>
              <a
                href="https://github.com/AXGLYNNE/glynne-ai-offline"
                target="_blank"
                rel="noreferrer"
                className="axoff-pill-btn"
              >
                <FiShield size={12} />
                <span>GitHub · MIT</span>
                <FiArrowUpRight size={12} />
              </a>
            </div>

            <Link href="/AXfit_hardware_evaluator" className="axoff-cta-primary">
              <FiCpu size={14} />
              <span>AX-FIT Hardware Evaluator</span>
              <FiArrowUpRight size={13} />
            </Link>
          </div>

          {/* Hero */}
          <LinPromptSection
            hideCard={true}
            hideOrbCard={true}
            customTitle="GLYNNE AI-Offline"
            customDescription="Your own private AI running locally on your computer with zero internet, zero subscriptions, and zero weird setups. Just have Python / pip installed, run one command, and the system inspects your hardware, installs the optimal model (<= 30% RAM/VRAM), and gets you chatting offline in minutes."
            primaryButtonText="Explore Open-Weights Library"
            primaryButtonUrl="/Librarymodel"
          />

          {/* One-Command Banner */}
          <section className="axoff-hero-banner">
            <div className="axoff-status-row">
              <div className="axoff-status-dot" />
              <p className="axoff-eyebrow">ONLY REQUIRES PYTHON / PIP · ZERO MANUAL SETUP</p>
            </div>

            <h2 className="axoff-section-title">
              Install once. Disconnect Wi-Fi. Chat privately forever.
            </h2>

            <p className="axoff-subtitle">
              No manual Ollama setup, no compiling <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>llama.cpp</code>,
              and no guessing <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>.gguf</code> files. Install the
              PyPI package with <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>pip</code> or{' '}
              <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>pipx</code>, then run{' '}
              <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>glynne-ai</code>:
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <div className="axoff-code-bar" style={{ flex: '1 1 280px' }}>
                <code>pip install glynne-ai-offline</code>
                <button
                  type="button"
                  onClick={() => handleCopy('install-pip', 'pip install glynne-ai-offline')}
                  className="axoff-copy-btn"
                  title="Copy pip command"
                >
                  {copiedId === 'install-pip' ? <FiCheck size={15} /> : <FiCopy size={15} />}
                </button>
              </div>

              <div className="axoff-code-bar" style={{ flex: '1 1 260px', borderColor: 'rgba(255,255,255,0.14)', fontWeight: 500 }}>
                <code>pipx install glynne-ai-offline</code>
                <button
                  type="button"
                  onClick={() => handleCopy('install-pipx', 'pipx install glynne-ai-offline')}
                  className="axoff-copy-btn"
                  title="Copy pipx command"
                >
                  {copiedId === 'install-pipx' ? <FiCheck size={15} /> : <FiCopy size={15} />}
                </button>
              </div>

              <div className="axoff-code-bar" style={{ flex: '0 1 210px', borderColor: 'rgba(34,197,94,0.45)' }}>
                <code>glynne-ai</code>
                <button
                  type="button"
                  onClick={() => handleCopy('run-cmd', 'glynne-ai')}
                  className="axoff-copy-btn"
                  title="Copy run command"
                >
                  {copiedId === 'run-cmd' ? <FiCheck size={15} /> : <FiCopy size={15} />}
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
              {[
                'Requires Python 3.9+ / pip',
                'macOS (Intel & M1–M5)',
                'Windows 10/11 & Linux',
                '<= 30% Memory Budget',
                '100% Offline After Setup',
              ].map((label) => (
                <span key={label} className="axoff-os-badge">
                  <FiCheckCircle size={11} style={{ color: '#22c55e' }} />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          </section>

          {/* 3 Value Pillars */}
          <section className="axoff-card">
            <div>
              <p className="axoff-eyebrow" style={{ marginBottom: '6px' }}>HOW IT WORKS AUTOMATICALLY</p>
              <h2 className="axoff-section-title">From zero to your own local AI in 3 steps</h2>
            </div>

            <div className="axoff-grid-3">
              <div className="axoff-subcard">
                <div className="axoff-subcard-head">
                  <FiCpu size={17} />
                  <span>1. Smart Hardware Selection</span>
                </div>
                <p className="axoff-subcard-text">
                  Powered by <Link href="/AXfit_hardware_evaluator" style={{ color: '#ffffff', textDecoration: 'underline' }}>glynne-ax-fit</Link>,
                  it inspects your CPU, RAM, and GPU, then lets you pick the best model using{' '}
                  <strong style={{ color: '#ffffff' }}>&le; 30% of your memory</strong> so your PC stays fast.
                </p>
              </div>

              <div className="axoff-subcard">
                <div className="axoff-subcard-head">
                  <FiWifiOff size={17} />
                  <span>2. Zero Weird Installations</span>
                </div>
                <p className="axoff-subcard-text">
                  If you don&apos;t have Ollama or <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>llama.cpp</code>,
                  it downloads the official runtime and verified <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>.gguf</code>{' '}
                  weights automatically. Turn off Wi-Fi afterwards—it runs 100% offline.
                </p>
              </div>

              <div className="axoff-subcard">
                <div className="axoff-subcard-head">
                  <FiTrash2 size={17} />
                  <span>3. Graph Memory &amp; Clean Exit</span>
                </div>
                <p className="axoff-subcard-text">
                  Organizes durable facts into Markdown nodes (<code style={{ fontFamily: 'monospace', color: '#ffffff' }}>graph.json</code> + Code Mode)
                  and includes <code style={{ fontFamily: 'monospace', color: '#ffffff' }}>--uninstall</code> to wipe every downloaded byte anytime.
                </p>
              </div>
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
                Everything runs from a single command (<code style={{ fontFamily: 'monospace', color: '#ffffff' }}>glynne-ai</code>),
                plus optional flags for switching models, inspecting memory, or uninstalling:
              </p>

              <div className="axoff-cmd-list">
                {USEFUL_COMMANDS.map((item) => (
                  <div key={item.cmd} className="axoff-cmd-item">
                    <div className="axoff-cmd-top">
                      <code>{item.cmd}</code>
                      <button
                        type="button"
                        onClick={() => handleCopy(item.cmd, item.cmd)}
                        className="axoff-copy-btn"
                        title="Copy command"
                      >
                        {copiedId === item.cmd ? <FiCheck size={13} /> : <FiCopy size={13} />}
                      </button>
                    </div>
                    <p className="axoff-subcard-text" style={{ fontSize: '12.5px' }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="axoff-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div className="axoff-subcard-head" style={{ fontSize: '17px' }}>
                  <FiTerminal size={17} />
                  <span>Terminal Experience</span>
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {([
                    { id: 'chat', label: 'glynne-ai' },
                    { id: 'map', label: '--mem-map' },
                    { id: 'purge', label: '--uninstall' },
                  ] as { id: PreviewTab; label: string }[]).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setPreviewTab(t.id)}
                      className={previewTab === t.id ? 'axoff-cta-primary' : 'axoff-pill-btn'}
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

              <div className="axoff-terminal-pre" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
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
                  <span>$ {previewTab === 'chat' ? 'glynne-ai' : previewTab === 'map' ? 'glynne-ai --mem-map' : 'glynne-ai --uninstall -y'}</span>
                  <span>v0.1.0</span>
                </div>

                {previewTab === 'chat' && (
                  <>
                    <div style={{ border: '1px solid rgba(255,255,255,0.18)', borderRadius: '6px', padding: '12px', display: 'flex', gap: '18px', alignItems: 'center', flexWrap: 'wrap' }}>
                      <pre style={{ margin: 0, fontWeight: 700, color: '#ffffff', lineHeight: 1.25 }}>
{`┏━━━━━━━━━┓
┃  G L Y  ┃
┃  N N E  ┃
┗━━━━━━━━━┛`}
                      </pre>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <div><strong style={{ color: '#ffffff' }}>GLYNNE</strong> <span style={{ color: '#a1a1aa' }}>AI-OFFLINE v0.1.0</span></div>
                        <div><span style={{ color: '#22c55e' }}>●</span> Qwen 2.5 Coder 3B <span style={{ color: '#a1a1aa' }}>(Q8_0 · 21.7% mem · VRAM)</span></div>
                        <div style={{ color: '#a1a1aa' }}>100% Offline · Grafo: 3 nodos / 2 enlaces</div>
                        <div style={{ color: '#71717a' }}>/mem · /prune · /code &lt;py&gt; · /reset · /exit</div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <div style={{ border: '1px solid rgba(255,255,255,0.2)', borderRadius: '6px', padding: '8px 12px', maxWidth: '75%' }}>
                        <div style={{ fontSize: '10px', color: '#a1a1aa', textAlign: 'right', marginBottom: '2px' }}>Tú</div>
                        <div>Hola, ¿estás corriendo sin internet?</div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                      <div style={{ border: '1px solid rgba(255,255,255,0.2)', borderRadius: '6px', padding: '8px 12px', maxWidth: '82%' }}>
                        <div style={{ fontSize: '10px', marginBottom: '2px' }}>
                          <span style={{ color: '#22c55e' }}>●</span> <strong style={{ color: '#ffffff' }}>GLYNNE</strong>
                        </div>
                        <div style={{ color: '#e4e4e7' }}>
                          Sí, 100% local en tu equipo usando solo 21.7% de memoria. Tus mensajes nunca salen de tu PC.
                        </div>
                      </div>
                    </div>

                    <div style={{ border: '1px solid rgba(255,255,255,0.16)', borderRadius: '6px', padding: '8px 12px', color: '#a1a1aa' }}>
                      <div>Mensaje (Enter para enviar · /mem · /reset · /exit)</div>
                      <div style={{ color: '#ffffff', marginTop: '4px' }}>
                        <span style={{ color: '#22c55e' }}>›</span> _
                      </div>
                    </div>
                  </>
                )}

                {previewTab === 'map' && (
                  <pre style={{ margin: 0, fontSize: '11px', overflowX: 'auto', color: '#e4e4e7' }}>
{`{
  "nodes": 3,
  "edges": 2,
  "memory_dir": "~/.glynne/memory",
  "map_path": "~/.glynne/memory/MEMORY_MAP.md"
}

# GLYNNE Local Memory Map
graph LR
  usuario_identidad["usuario-identidad (usuario)"]
  proyecto_web["proyecto-web (proyecto)"]
  proyecto_web -->|uses| qwen_coder`}
                  </pre>
                )}

                {previewTab === 'purge' && (
                  <div style={{ border: '1px solid rgba(255,255,255,0.16)', borderRadius: '6px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ color: '#22c55e' }}>✓ Eliminado: /Users/you/.glynne (3.29 GB liberados)</div>
                    <div style={{ color: '#22c55e' }}>✓ Modelo &apos;glynne-local&apos; eliminado de Ollama.</div>
                    <div style={{ color: '#ffffff', fontWeight: 600 }}>✓ PC limpia: glynne-ai-offline y todos sus archivos han sido eliminados.</div>
                  </div>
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
