'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getCurrentUser, signOut } from '@/lib/supabaseClient';
import { FaSignOutAlt } from 'react-icons/fa';
import {
  FiMessageSquare,
  FiMic,
  FiZap,
  FiSliders,
  FiDatabase,
  FiHome,
  FiInfo,
  FiMail,
  FiArrowRight,
  FiArrowUpRight,
  FiMoreHorizontal,
  FiSun,
  FiMoon,
  FiX,
  FiTerminal
} from 'react-icons/fi';
import Topography from './Topography';
import DotGrid from './DotGrid';
import { useTheme } from '@/lib/ThemeContext';
import './AssemblyDashboard.css';

type MainTab = 'tools' | 'routes';
type ToolFilter = 'all' | 'engines';

interface PlatformTool {
  num: string;
  name: string;
  shortTitle: string;
  label: string;
  tag: string;
  category: 'engines' | 'conversational';
  badge: string;
  desc: string;
  model: string;
  details: string;
  metrics: {
    latency: string;
    security: string;
    status: string;
  };
  icon: React.ReactNode;
}

export default function AssemblyDashboard() {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();

  const [mainTab, setMainTab] = useState<MainTab>('tools');
  const [toolFilter, setToolFilter] = useState<ToolFilter>('all');
  const [activeTool, setActiveTool] = useState<string>('models_provider');

  const [userProfile, setUserProfile] = useState<any>(null);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [inspectedTool, setInspectedTool] = useState<PlatformTool | null>(null);

  const platformTools: PlatformTool[] = [
    {
      num: '001',
      name: 'models_provider',
      shortTitle: 'Free AI Models API',
      label: 'Free AI Models API · Gateway',
      tag: 'API Provider & Enterprise Gateway',
      category: 'engines',
      badge: 'FREE API',
      desc: 'Get your free API key to connect AI models directly into your projects, apps, or automations.',
      model: 'NVIDIA NIM',
      details: 'Sub-10ms latency streaming and dedicated API key management ready.',
      metrics: { latency: '<10ms / tok', security: 'Sub-API Key', status: 'Active' },
      icon: <FiZap size={14} />
    },
    {
      num: '002',
      name: 'Create_you_GLYNNE_model',
      shortTitle: 'Create Your Own Model',
      label: 'Create & Train Your Custom AI Model',
      tag: 'QLoRA Fine-Tuning & Private Data',
      category: 'engines',
      badge: 'TRAINING',
      desc: 'Train an AI on your own data, defining its name, personality, and criteria for your business or project.',
      model: 'QLoRA / Unsloth',
      details: 'Private model training protocols active for custom enterprise weights.',
      metrics: { latency: 'Batch FP16', security: 'Private VPC', status: 'Ready' },
      icon: <FiSliders size={14} />
    },
    {
      num: '003',
      name: 'Librarymodel',
      shortTitle: 'Model Library',
      label: 'Open-Source Model Library',
      tag: 'Mathematical Sovereignty & Offline Deployment',
      category: 'engines',
      badge: 'LOCAL DOWNLOAD',
      desc: 'Download open-source models ready to run on your own machine or server, with zero internet reliance.',
      model: 'Open-Weights',
      details: 'Full quantized model weights (GGUF, FP16, EXL2) ready for local inference.',
      metrics: { latency: '<10ms', security: 'Air-Gapped', status: 'Operational' },
      icon: <FiDatabase size={14} />
    },
    {
      num: '004',
      name: 'AXfit_hardware_evaluator',
      shortTitle: 'AX-FIT CLI Evaluator',
      label: 'AX-FIT · Hardware & LLM CLI Evaluator',
      tag: 'CLI Utility · Local Hardware & Quantization Sizing',
      category: 'engines',
      badge: 'CLI UTILITY',
      desc: 'Command-line utility to audit your local GPU, VRAM, RAM, and bandwidth, and match exact GGUF quantizations.',
      model: 'glynne-ax-fit',
      details: 'Pipx-isolated CLI utility for local hardware profiling, tok/s estimation, and GGUF sizing.',
      metrics: { latency: '<1s Scan', security: 'Local CLI', status: 'Operational' },
      icon: <FiTerminal size={14} />
    },
    {
      num: '005',
      name: 'AX_ai_offline',
      shortTitle: 'AI-Offline CLI',
      label: 'GLYNNE AI-Offline · Zero-Internet Local AI',
      tag: 'One-Command Local AI · <=30% RAM/VRAM & Graph Memory',
      category: 'engines',
      badge: 'OFFLINE CLI',
      desc: 'Install via pip/pipx and run one command to auto-select, download, and chat with a private AI model 100% offline.',
      model: 'glynne-ai-offline',
      details: 'Auto-installs optimal <=30% local model with Markdown graph memory, Code Mode sandbox, and clean uninstall.',
      metrics: { latency: '100% Local', security: 'Air-Gapped', status: 'Operational' },
      icon: <FiTerminal size={14} />
    },
    {
      num: '006',
      name: 'claude-free',
      shortTitle: 'Claude Free CLI',
      label: 'GLYNNE Claude Free · Free Claude Code Gateway',
      tag: 'One-Command Claude Code · Gemini 3.5, Nemotron 3.5 & Kimi',
      category: 'engines',
      badge: 'FREE CLI',
      desc: 'Run Claude Code CLI 100% free and open source using Google Gemini 3.5, NVIDIA Nemotron 3.5, and OpenRouter with automatic failover.',
      model: 'glynne-claude-free',
      details: 'Dual Anthropic/OpenAI local gateway with thought_signature bridge, token compression, and real-time monitor.',
      metrics: { latency: 'Zero MITM', security: 'Local Proxy', status: 'Operational' },
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 120 90"
          width={18}
          height={14}
          shapeRendering="crispEdges"
          aria-label="Claude Code Logo"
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
      )
    }
  ];

  const externalLinks = [
    {
      num: '006',
      title: 'Home · Main Portal',
      subtitle: 'Root Route',
      badge: 'PORTAL',
      href: '/',
      desc: 'Explore our core platform, homepage, and comprehensive overview of AX GLYNNE services.',
      icon: <FiHome size={14} />
    },
    {
      num: '007',
      title: 'About · Company',
      subtitle: 'Architecture',
      badge: 'COMPANY',
      href: '/About',
      desc: 'Discover our architecture, technological mission, and the visionary team engineering GLYNNE.',
      icon: <FiInfo size={14} />
    },
    {
      num: '008',
      title: 'Contact · Solutions',
      subtitle: 'Enterprise',
      badge: 'SOLUTIONS',
      href: '/contact',
      desc: 'Connect directly with our systems engineers and architects for deployments, custom quotes, and integrations.',
      icon: <FiMail size={14} />
    }
  ];

  useEffect(() => {
    const getSession = async () => {
      try {
        const user = await getCurrentUser();
        if (user && user.raw) {
          const meta = user.raw.user_metadata || {};
          setUserProfile({
            ...meta,
            email: user.email,
            avatar_url: meta.avatar_url || meta.picture || null,
            full_name: meta.full_name || meta.name || user.email?.split('@')[0] || 'AX_user'
          });
        }
      } catch (err) {
        console.warn('Error fetching user profile in AssemblyDashboard:', err);
      }
    };
    getSession();

    const originalBg = document.body.style.backgroundColor;
    document.body.style.backgroundColor = theme === 'light' ? '#f4f4f4' : '#000000';

    return () => {
      document.body.style.backgroundColor = originalBg;
    };
  }, [theme]);

  const currentToolData = platformTools.find(t => t.name === activeTool) || platformTools[0];

  const handleSelectTool = (toolName: string) => {
    setActiveTool(toolName);
  };

  const filteredTools = platformTools.filter(tool => {
    if (toolFilter === 'all') return true;
    return tool.category === toolFilter;
  });

  const userName = userProfile?.full_name || 'AX_user';

  return (
    <div className="hub-outer" data-theme={theme}>
      <div className="hub-dotgrid-bg" aria-hidden="true">
        <DotGrid
          baseColor={theme === 'dark' ? '#27272a' : '#d4d4d8'}
          activeColor={theme === 'dark' ? '#a1a1aa' : '#52525b'}
          shape="circle"
          dotSize={3}
          gap={15}
          proximity={80}
          strength={1}
          bounce={0.25}
          tension={0.4}
          returnDuration={0.8}
          shockRadius={320}
          shockStrength={5}
          swell={0.8}
          stretch={0.5}
          glow={0.35}
          fade={0}
          opacity={0.55}
          intro={true}
        />
      </div>
      <div className="hub-page">
        {/* ── TOP EDITORIAL BAR ── */}
        <header className="hub-topbar">
          <div className="hub-topbar-left">
            <Link href="/" className="hub-brand-link" title="AX GLYNNE · Home" style={{ display: 'inline-flex', alignItems: 'center' }}>
              <img
                src="/GLYNNE.svg"
                alt="AX GLYNNE"
                style={{
                  width: '28px',
                  height: '28px',
                  display: 'block',
                  filter: theme === 'dark' ? 'invert(1)' : 'none',
                }}
              />
            </Link>
            <button
              type="button"
              className="hub-user-trigger"
              onClick={() => setShowLogoutModal(true)}
              title={userProfile?.email || 'Account session'}
            >
              <span>/</span>
              <span>{userName}</span>
            </button>
          </div>

          <div className="hub-topbar-right">
            <nav className="hub-nav-links" aria-label="Primary navigation">
              <button
                type="button"
                className={`hub-nav-link ${mainTab === 'tools' ? 'is-active' : ''}`}
                onClick={() => setMainTab('tools')}
              >
                Tools
              </button>
              <button
                type="button"
                className={`hub-nav-link ${mainTab === 'routes' ? 'is-active' : ''}`}
                onClick={() => setMainTab('routes')}
              >
                Routes
              </button>
              <Link
                href="/AX_chat"
                className="hub-nav-link"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}
              >
                <FiMessageSquare size={13} />
                <span>AX Chat</span>
              </Link>
              <Link
                href="/AX_voice"
                className="hub-nav-link"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}
              >
                <FiMic size={13} />
                <span>AX Voice</span>
              </Link>
            </nav>

            <span className="hub-topbar-divider" aria-hidden="true" />

            <div className="hub-icon-actions">
              <button
                type="button"
                className="hub-icon-btn"
                onClick={() => setInspectedTool(currentToolData)}
                title="Active tool specifications"
                aria-label="Active tool specifications"
              >
                <FiInfo size={15} />
              </button>
              <button
                type="button"
                className="hub-icon-btn"
                onClick={toggleTheme}
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <FiSun size={15} /> : <FiMoon size={15} />}
              </button>
              <button
                type="button"
                className="hub-icon-btn"
                onClick={() => setShowLogoutModal(true)}
                title="Disconnect session"
                aria-label="Disconnect session"
              >
                <FaSignOutAlt size={14} />
              </button>
            </div>
          </div>
        </header>

        {/* ── CATEGORIES ROW ── */}
        <section className="hub-categories-bar">
          <span className="hub-categories-label">
            {mainTab === 'tools' ? 'Categories' : 'Platform Routes'}
          </span>

          {mainTab === 'tools' && (
            <div className="hub-category-pills">
              <button
                type="button"
                className={`hub-cat-pill ${toolFilter === 'all' ? 'is-active' : ''}`}
                onClick={() => setToolFilter('all')}
              >
                All
              </button>
              <button
                type="button"
                className={`hub-cat-pill ${toolFilter === 'engines' ? 'is-active' : ''}`}
                onClick={() => setToolFilter('engines')}
              >
                AI Engines
              </button>
            </div>
          )}

          {mainTab === 'routes' && (
            <div className="hub-category-pills">
              <span className="hub-cat-pill is-active">Directory</span>
            </div>
          )}
        </section>

        {/* ── MAIN CONTENT ── */}
        <main>
          {mainTab === 'tools' && (
            <div className="hub-editorial-grid">
              {filteredTools.map((tool, index) => {
                const isSelected = activeTool === tool.name;
                const spanPattern =
                  filteredTools.length === 2
                    ? ['hub-span-7', 'hub-span-5']
                    : filteredTools.length === 3
                      ? ['hub-span-4', 'hub-span-8', 'hub-span-12']
                      : ['hub-span-4', 'hub-span-8', 'hub-span-7', 'hub-span-5', 'hub-span-12'];
                const spanClass = spanPattern[index % spanPattern.length];
                return (
                  <article
                    key={tool.name}
                    className={`hub-cell ${spanClass} ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => handleSelectTool(tool.name)}
                  >
                    <div className="hub-cell-bg">
                      <Topography
                        color={theme === 'dark' ? '#ffffff' : '#0b0b0d'}
                        lightMode={theme === 'light'}
                        lineCount={18}
                        lineWidth={0.6}
                        elevation={0.35}
                        foreground={0.08}
                        tilt={90}
                        speed={0.12}
                        direction="right"
                        glow={0.15}
                        depthOfField={0}
                        fog={0.1}
                        hoverEffect="trace"
                        clickEffect="pulse"
                        scale={0.65}
                        detail={0.19}
                        morph={0.08}
                        brightness={0.4}
                        opacity={0.43}
                        mouseRadius={0.75}
                        mouseStrength={0.3}
                        trail={0.21}
                        parallax={0.26}
                        markers="plus"
                      />
                    </div>

                    <div className="hub-cell-meta">
                      <span className="hub-cell-date">
                        {`${tool.num} · ${tool.metrics.status}`}
                      </span>
                      <span className="hub-cell-tag-pill">{tool.badge}</span>
                    </div>

                    <div className="hub-cell-body" style={{ marginTop: 'auto' }}>
                      <h2 className="hub-cell-title">{tool.shortTitle}</h2>
                      <p className="hub-cell-desc">{tool.desc}</p>
                    </div>

                    <div className="hub-cell-footer">
                      <div className="hub-cell-specs">
                        <span className="hub-spec-pair">
                          <strong>Model</strong>
                          <span>{tool.model}</span>
                        </span>
                        <span className="hub-spec-pair">
                          <strong>Latency</strong>
                          <span>{tool.metrics.latency}</span>
                        </span>
                      </div>

                      <div className="hub-cell-actions">
                        <button
                          type="button"
                          className="hub-cell-btn"
                          title={`Inspect ${tool.shortTitle}`}
                          aria-label={`Inspect ${tool.shortTitle}`}
                          onClick={e => {
                            e.stopPropagation();
                            handleSelectTool(tool.name);
                            setInspectedTool(tool);
                          }}
                        >
                          <FiMoreHorizontal size={14} />
                        </button>
                        <Link
                          href={`/${tool.name}`}
                          className="hub-cell-btn is-primary"
                          title={`Launch ${tool.shortTitle}`}
                          aria-label={`Launch ${tool.shortTitle}`}
                          onClick={e => e.stopPropagation()}
                        >
                          <FiArrowUpRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {mainTab === 'routes' && (
            <div className="hub-editorial-grid">
              {externalLinks.map((item, index) => {
                const spanPattern = ['hub-span-4', 'hub-span-8', 'hub-span-12'];
                const spanClass = spanPattern[index % spanPattern.length];
                return (
                  <article
                    key={item.num}
                    className={`hub-cell ${spanClass}`}
                    onClick={() => router.push(item.href)}
                  >
                    <div className="hub-cell-bg">
                      <Topography
                        color={theme === 'dark' ? '#ffffff' : '#0b0b0d'}
                        lightMode={theme === 'light'}
                        lineCount={18}
                        lineWidth={0.6}
                        elevation={0.35}
                        foreground={0.08}
                        tilt={90}
                        speed={0.12}
                        direction="right"
                        glow={0.15}
                        depthOfField={0}
                        fog={0.1}
                        hoverEffect="trace"
                        clickEffect="pulse"
                        scale={0.65}
                        detail={0.19}
                        morph={0.08}
                        brightness={0.4}
                        opacity={0.43}
                        mouseRadius={0.75}
                        mouseStrength={0.3}
                        trail={0.21}
                        parallax={0.26}
                        markers="plus"
                      />
                    </div>

                    <div className="hub-cell-meta">
                      <span className="hub-cell-date">{`${item.num} · ${item.subtitle}`}</span>
                      <span className="hub-cell-tag-pill">{item.badge}</span>
                    </div>

                    <div className="hub-cell-body">
                      <h2 className="hub-cell-title">{item.title}</h2>
                      <p className="hub-cell-desc">{item.desc}</p>
                    </div>

                    <div className="hub-cell-footer">
                      <div className="hub-cell-specs">
                        <span className="hub-spec-pair">
                          <strong>Path</strong>
                          <span>{item.href}</span>
                        </span>
                      </div>
                      <Link
                        href={item.href}
                        className="hub-cell-btn is-primary"
                        title={`Open ${item.title}`}
                        onClick={e => e.stopPropagation()}
                      >
                        <FiArrowUpRight size={14} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* ── TOOL INSPECTOR MODAL ── */}
      {inspectedTool && (
        <div className="hub-modal-overlay" onClick={() => setInspectedTool(null)}>
          <div className="hub-modal-card" onClick={e => e.stopPropagation()}>
            <div className="hub-cell-meta" style={{ marginBottom: 14 }}>
              <span className="hub-cell-date">{`${inspectedTool.num} · ${inspectedTool.badge}`}</span>
              <button
                type="button"
                className="hub-cell-btn"
                onClick={() => setInspectedTool(null)}
                aria-label="Close modal"
              >
                <FiX size={14} />
              </button>
            </div>

            <h3 className="hub-cell-title" style={{ marginBottom: 8 }}>
              {inspectedTool.label}
            </h3>
            <p className="hub-cell-desc" style={{ WebkitLineClamp: 'unset' }}>
              {inspectedTool.desc}
            </p>

            <div className="hub-modal-metrics">
              <div className="hub-metric-box">
                <div style={{ opacity: 0.55, marginBottom: 2 }}>Latency</div>
                <strong>{inspectedTool.metrics.latency}</strong>
              </div>
              <div className="hub-metric-box">
                <div style={{ opacity: 0.55, marginBottom: 2 }}>Security</div>
                <strong>{inspectedTool.metrics.security}</strong>
              </div>
              <div className="hub-metric-box">
                <div style={{ opacity: 0.55, marginBottom: 2 }}>Status</div>
                <strong>{inspectedTool.metrics.status}</strong>
              </div>
            </div>

            <div className="hub-modal-actions">
              <button
                type="button"
                className="hub-btn-secondary"
                onClick={() => setInspectedTool(null)}
              >
                Close
              </button>
              <Link href={`/${inspectedTool.name}`} className="hub-cta-btn">
                <span>Launch Tool</span>
                <FiArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ── LOGOUT CONFIRMATION MODAL ── */}
      {showLogoutModal && (
        <div className="hub-modal-overlay" onClick={() => setShowLogoutModal(false)}>
          <div className="hub-modal-card" onClick={e => e.stopPropagation()}>
            <div className="hub-cell-meta" style={{ marginBottom: 12 }}>
              <span className="hub-cell-date">{'// SECURITY DISCONNECT PROTOCOL'}</span>
            </div>
            <h3 className="hub-cell-title" style={{ marginBottom: 8 }}>
              System Disconnect
            </h3>
            <p className="hub-cell-desc" style={{ WebkitLineClamp: 'unset' }}>
              Are you sure you want to log out and terminate this secure session?
            </p>
            <div className="hub-modal-actions">
              <button
                type="button"
                className="hub-btn-secondary"
                onClick={() => setShowLogoutModal(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="hub-cta-btn"
                onClick={async () => {
                  await signOut();
                  router.push('/');
                }}
              >
                Confirm Disconnect
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
