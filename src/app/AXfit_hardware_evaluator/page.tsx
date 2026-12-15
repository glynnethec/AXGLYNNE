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
    desc: 'Audita tu CPU, RAM libre, GPU/VRAM y ancho de banda; evalúa 30 modelos open-source con su % de memoria y muestra el diagnóstico completo.',
  },
  {
    cmd: 'glynne-ax-fit recommend --use-case coding',
    desc: 'Filtra recomendaciones por especialidad (--use-case coding | reasoning | chat).',
  },
  {
    cmd: 'glynne-ax-fit search deepseek',
    desc: 'Busca repositorios GGUF en tiempo real a través del puente GLYNNE Bridge.',
  },
  {
    cmd: 'glynne-ax-fit download qwen2.5-coder-7b-instruct-q8_0.gguf',
    desc: 'Descarga el archivo .gguf óptimo directamente desde el proxy de alta velocidad de GLYNNE.',
  },
  {
    cmd: 'glynne-ax-fit open',
    desc: 'Abre https://axglynne.com/Librarymodel directamente en tu navegador.',
  },
  {
    cmd: 'glynne-ax-fit doctor',
    desc: 'Muestra el reporte técnico de hardware, instrucciones SIMD, ancho de banda y runtimes detectados (Ollama / llama.cpp).',
  },
  {
    cmd: 'glynne-ax-fit --json',
    desc: 'Exporta perfil de hardware, puntajes de modelos y diagnóstico en formato JSON.',
  },
];

export default function AXFitHardwareEvaluatorPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [osTab, setOsTab] = useState<OsTab>('macos');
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

  const stepsByOs: Record<OsTab, SetupStep[]> = {
    macos: [
      {
        id: 'mac-1',
        stepNum: '01',
        title: 'Instalar pipx (gestor aislado de herramientas CLI)',
        command: 'brew install pipx',
        why: 'pipx crea una burbuja aislada para glynne-ax-fit para que sus librerías nunca choquen ni ensucien el Python de tu Mac ni otros proyectos.',
        extraNote: '¿Sin Homebrew? Ejecuta: python3 -m pip install --user pipx',
      },
      {
        id: 'mac-2',
        stepNum: '02',
        title: 'Registrar el comando en tu sistema y recargar la terminal',
        command: 'pipx ensurepath && source ~/.zshrc',
        why: 'pipx ensurepath guarda la ruta ~/.local/bin (donde se guarda glynne-ax-fit) dentro de tu archivo ~/.zshrc para que macOS reconozca el comando desde cualquier carpeta. source ~/.zshrc recarga esa configuración al instante sin tener que cerrar y abrir la terminal.',
      },
      {
        id: 'mac-3',
        stepNum: '03',
        title: 'Instalar glynne-ax-fit desde GLYNNE Core',
        command: `pipx install ${pkgUrl}`,
        why: 'Descarga el paquete ligero de GLYNNE (~12 KB) directamente desde nuestro servidor hacia tu Mac para que pueda inspeccionar tu hardware físico localmente.',
      },
      {
        id: 'mac-4',
        stepNum: '04',
        title: 'Ejecutar el evaluador de hardware y modelos',
        command: 'glynne-ax-fit',
        why: 'Escanea tu chip Apple Silicon / CPU, RAM libre, memoria unificada Metal y ancho de banda, y te dice exactamente qué modelos de /Librarymodel corren y en qué cuantización .gguf.',
      },
    ],
    windows: [
      {
        id: 'win-1',
        stepNum: '01',
        title: 'Instalar pipx usando Python pip (PowerShell)',
        command: 'py -m pip install --user pipx',
        why: 'Instala pipx usando pip de Python para que glynne-ax-fit viva en su propio entorno aislado sin afectar el resto de tu sistema.',
        extraNote: 'Requiere Python 3.9+ instalado desde python.org (marcando "Add Python to PATH").',
      },
      {
        id: 'win-2',
        stepNum: '02',
        title: 'Registrar el comando en PATH y reiniciar PowerShell',
        command: 'py -m pipx ensurepath',
        why: 'Agrega la carpeta Scripts de pipx al PATH de Windows para que reconozca glynne-ax-fit en cualquier terminal. Cierra y vuelve a abrir PowerShell después de ejecutarlo para que tome efecto.',
      },
      {
        id: 'win-3',
        stepNum: '03',
        title: 'Instalar glynne-ax-fit desde GLYNNE Core',
        command: `pipx install ${pkgUrl}`,
        why: 'Descarga el paquete ligero de GLYNNE (~12 KB) desde nuestro servidor a tu PC para auditar localmente tu GPU NVIDIA/AMD, VRAM y RAM.',
      },
      {
        id: 'win-4',
        stepNum: '04',
        title: 'Ejecutar el evaluador de hardware y modelos',
        command: 'glynne-ax-fit',
        why: 'Inspecciona tu GPU (nvidia-smi / ROCm), RAM libre y ancho de banda, y calcula qué .gguf caben, cuánto porcentaje de memoria ocupan y su velocidad estimada.',
      },
    ],
    linux: [
      {
        id: 'lin-1',
        stepNum: '01',
        title: 'Instalar pipx (gestor aislado de herramientas CLI)',
        command: 'python3 -m pip install --user pipx',
        why: 'Instala pipx para mantener glynne-ax-fit y sus dependencias completamente aisladas del Python de tu distribución Linux.',
        extraNote: 'En Ubuntu/Debian también puedes usar: sudo apt update && sudo apt install -y pipx',
      },
      {
        id: 'lin-2',
        stepNum: '02',
        title: 'Registrar el comando en PATH y recargar la sesión',
        command: 'pipx ensurepath && source ~/.bashrc',
        why: 'pipx ensurepath agrega ~/.local/bin a tu perfil de terminal para que glynne-ax-fit sea global. source ~/.bashrc recarga la configuración al instante sin cerrar la terminal (usa ~/.zshrc si usas Zsh).',
      },
      {
        id: 'lin-3',
        stepNum: '03',
        title: 'Instalar glynne-ax-fit desde GLYNNE Core',
        command: `pipx install ${pkgUrl}`,
        why: 'Descarga el paquete ligero de GLYNNE (~12 KB) desde nuestro backend hacia tu workstation o servidor Linux.',
      },
      {
        id: 'lin-4',
        stepNum: '04',
        title: 'Ejecutar el evaluador de hardware y modelos',
        command: 'glynne-ax-fit',
        why: 'Audita instrucciones CPU (AVX2/AVX-512), RAM libre, VRAM NVIDIA/AMD y ancho de banda, devolviendo los modelos compatibles de /Librarymodel.',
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
              <span className="axfit-pill-btn">
                <FiShield size={12} />
                <span>Utilidad CLI · Panel GLYNNE</span>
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
            customDescription="Herramienta de respaldo por línea de comandos (CLI) desarrollada con tecnología propia de GLYNNE para auditar tu computadora física—CPU, RAM libre, GPU/VRAM y ancho de banda real—y determinar exactamente qué modelos de /Librarymodel funcionan en tu sistema, cuánto porcentaje de memoria ocupan y en qué cuantización .gguf."
            primaryButtonText="Explorar Open-Weights Library"
            primaryButtonUrl="/Librarymodel"
          />

          {/* Cómo funciona (Frosted Glass Card estilo Servex) */}
          <section className="axfit-card">
            <div className="axfit-status-row">
              <div className="axfit-status-dot" />
              <p className="axfit-eyebrow">GLYNNE Autonomous Hardware Audit</p>
            </div>
            <h2 className="axfit-section-title">Qué es y cómo funciona</h2>
            <p className="axfit-subtitle">
              Antes de descargar gigabytes de pesos o sufrir errores de memoria (OOM),{' '}
              <code style={{ fontFamily: 'monospace' }}>glynne-ax-fit</code> analiza tu hardware localmente y cruza tu
              capacidad real contra 30 modelos open-source del mercado (de 1B a 123B, densos y MoE).
            </p>

            <div className="axfit-grid-4">
              <div className="axfit-subcard">
                <div className="axfit-subcard-head">
                  <FiCpu size={16} />
                  <span>1. Escaneo Local</span>
                </div>
                <p className="axfit-subcard-text">
                  Inspecciona CPU, extensiones SIMD, RAM libre real, GPU/VRAM (NVIDIA, AMD, Apple Silicon) y mide el
                  ancho de banda efectivo de memoria en GB/s.
                </p>
              </div>
              <div className="axfit-subcard">
                <div className="axfit-subcard-head">
                  <FiLayers size={16} />
                  <span>2. 30+ Modelos</span>
                </div>
                <p className="axfit-subcard-text">
                  Cruza tu hardware contra 30 modelos open-source (1B a 123B, densos y MoE) y sus archivos{' '}
                  <code style={{ fontFamily: 'monospace' }}>.gguf</code> reales de{' '}
                  <Link href="/Librarymodel" style={{ textDecoration: 'underline' }}>/Librarymodel</Link>.
                </p>
              </div>
              <div className="axfit-subcard">
                <div className="axfit-subcard-head">
                  <FiActivity size={16} />
                  <span>3. Cálculo de % y Bits</span>
                </div>
                <p className="axfit-subcard-text">
                  Calcula <code style={{ fontFamily: 'monospace' }}>Peso + KV Cache + Overhead</code>, muestra el{' '}
                  <strong>Mem%</strong> exacto y selecciona la cuantización óptima sin causar OOM.
                </p>
              </div>
              <div className="axfit-subcard">
                <div className="axfit-subcard-head">
                  <FiZap size={16} />
                  <span>4. Ecosistema GLYNNE</span>
                </div>
                <p className="axfit-subcard-text">
                  Permite descargar el <code style={{ fontFamily: 'monospace' }}>.gguf</code> directo, integrarlo con
                  nuestra API gratuita o reentrenarlo con <strong>QLoRA GLYNNE</strong>.
                </p>
              </div>
            </div>
          </section>

          {/* Paso a Paso por Sistema Operativo */}
          <section className="axfit-card">
            <div className="axfit-os-header">
              <div>
                <p className="axfit-eyebrow">INSTALACIÓN PASO A PASO</p>
                <h2 className="axfit-section-title">Cómo instalar y ejecutar en tu sistema</h2>
                <p className="axfit-subcard-text">
                  Funciona exactamente igual en macOS, Windows y Linux. Selecciona tu sistema operativo:
                </p>
              </div>

              <div className="axfit-os-tabs" role="tablist" aria-label="Sistema operativo">
                {(['macos', 'windows', 'linux'] as OsTab[]).map((tab) => {
                  const labels: Record<OsTab, string> = {
                    macos: 'macOS',
                    windows: 'Windows',
                    linux: 'Linux',
                  };
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={osTab === tab}
                      onClick={() => setOsTab(tab)}
                      className={`axfit-os-tab ${osTab === tab ? 'is-active' : ''}`}
                    >
                      {labels[tab]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="axfit-steps">
              {stepsByOs[osTab].map((step) => (
                <div key={step.id} className="axfit-step-card">
                  <div className="axfit-step-head">
                    <span className="axfit-step-badge">PASO {step.stepNum}</span>
                    <h3 className="axfit-step-title">{step.title}</h3>
                  </div>

                  <div className="axfit-code-bar">
                    <code>{step.command}</code>
                    <button
                      type="button"
                      onClick={() => handleCopy(step.id, step.command)}
                      className="axfit-copy-btn"
                      title="Copiar comando"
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
                <span>Comandos disponibles</span>
              </div>
              <p className="axfit-subcard-text" style={{ marginTop: '6px' }}>
                Una vez instalado <code style={{ fontFamily: 'monospace' }}>glynne-ax-fit</code>, puedes usar cualquiera de
                estos comandos:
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
                        title="Copiar comando"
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
                <span>Ejemplo de salida en terminal</span>
              </div>

              <pre className="axfit-terminal-pre">
{`╭─────────── GLYNNE AX-FIT v0.1.0 · INSPECTOR DE HARDWARE ───────────╮
│ Sistema: Darwin arm64 | CPU: Apple M5 Pro (18C/18T · NEON)         │
│ RAM: 24.0 GB total (5.5 GB libres) | BW RAM: ~25.3 GB/s            │
│ GPU: Apple M5 Pro (Unified Metal) · 18.0 GB (~100 GB/s)            │
│ Runtimes locales: ollama                                           │
╰────────────────────────────────────────────────────────────────────╯
Evaluación Open-Weights (30 modelos · 8 Óptimos · 19 Ajustados · 3 OOM)
Modelo               Cuant.   Peso   Mem%  Modo  Ctx  tok/s Score Estado
─────────────────────────────────────────────────────────────────────────
DeepSeek V2 Lite MoE Q8_0    16.7G   100%  VRAM  8K    21.5   84  ÓPTIMO
Qwen 2.5 Coder 7B    Q8_0     8.1G    49%  VRAM  8K     6.8   77  AJUSTADO
Llama 3.2 3B         Q8_0     3.4G    23%  VRAM  8K    16.1   76  ÓPTIMO
Phi-4 14B Reasoning  Q8_0    15.6G    91%  VRAM  8K     3.5   74  AJUSTADO
Qwen 2.5 Coder 32B   Q3_K_M  15.9G    96%  VRAM  8K     3.5   69  AJUSTADO
Llama 3.3 70B        IQ1_M   15.6G    97%  VRAM  8K     3.5   59  AJUSTADO
Qwen 2.5 72B         Q3_K_M  35.1G   202%  OOM   4K      -     -  NO CABE

╭────────────────── DIAGNÓSTICO INTELIGENTE GLYNNE ──────────────────╮
│ Tu mejor opción equilibrada hoy es DeepSeek V2 Lite (16B MoE) en   │
│ Q8_0 (16.70 GB), logrando ~21.5 tok/s con contexto de 8192 tokens. │
│ 1. glynne-ax-fit download DeepSeek-V2-Lite-Chat-Q8_0.gguf          │
│ 2. ollama create glynne-local -f Modelfile && ollama run ...       │
╰────────────────────────────────────────────────────────────────────╯
╭─────── ECOSISTEMA GLYNNE · API GRATUITA & REENTRENAMIENTO QLORA ───╮
│ • API Gratuita: https://axglynne.com/models_provider               │
│ • QLoRA GLYNNE: https://axglynne.com/Create_you_GLYNNE_model       │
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
