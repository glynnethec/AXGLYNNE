'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import GsapCanvasSection from '@/components/GsapCanvasSection';
import PcCardSection from '@/components/PcCardSection';
import { useTheme } from '@/lib/ThemeContext';

export default function AboutManifesto() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: 'transparent', color: isDark ? '#ffffff' : '#111111' }}>
      <style>{`
        .glynne-section {
          width: 100%;
          max-width: 900px;
          margin: 0 auto;
          padding: 120px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .glynne-label {
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: ${isDark ? '#ffffff' : '#1d1d1f'};
          margin-bottom: 24px;
        }
        .glynne-title {
          font-size: clamp(32px, 5vw, 56px);
          font-weight: 400;
          letter-spacing: -0.02em;
          color: ${isDark ? '#ffffff' : '#111111'};
          line-height: 1.1;
          margin: 0 0 40px 0;
        }
        .glynne-text {
          font-size: clamp(14px, 1.5vw, 16px);
          color: ${isDark ? '#a1a1aa' : '#86868b'};
          font-weight: 300;
          line-height: 1.6;
          letter-spacing: 0.01em;
          max-width: 700px;
          margin: 0 auto 24px auto;
        }
        .glynne-arrow {
          font-size: 24px;
          color: ${isDark ? '#52525b' : '#d2d2d7'};
          margin: 60px 0;
          font-weight: 300;
        }
        .tech-monospace {
          font-family: monospace;
          font-size: 14px;
          color: ${isDark ? '#a1a1aa' : '#86868b'};
          line-height: 2;
          max-width: 800px;
          margin: 40px auto;
          word-spacing: 4px;
        }
        .work-process {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 16px;
          font-family: monospace;
          font-size: 14px;
          color: ${isDark ? '#ffffff' : '#111111'};
          margin-top: 40px;
        }
        .work-process-item {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .process-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 32px;
          max-width: 600px;
          margin: 60px auto 0 auto;
          text-align: left;
        }
        .process-row {
          display: flex;
          gap: 24px;
        }
        .process-num {
          font-family: monospace;
          color: ${isDark ? '#a1a1aa' : '#86868b'};
          font-size: 14px;
          padding-top: 4px;
        }
        .photo-placeholder {
          width: 100%;
          max-width: 600px;
          aspect-ratio: 16/9;
          background-color: ${isDark ? 'rgba(255,255,255,0.05)' : '#f5f5f7'};
          border-radius: 24px;
          margin: 40px 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: ${isDark ? '#a1a1aa' : '#86868b'};
          font-size: 14px;
          letter-spacing: 0.05em;
        }
        .portrait-placeholder {
          width: 240px;
          height: 320px;
          background-color: ${isDark ? 'rgba(255,255,255,0.05)' : '#f5f5f7'};
          border-radius: 24px;
          margin: 0 auto 40px auto;
          display: flex;
          align-items: center;
          justify-content: center;
          color: ${isDark ? '#a1a1aa' : '#86868b'};
          font-size: 12px;
          letter-spacing: 0.05em;
        }
        .dual-engine-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 24px;
          width: 100%;
          max-width: 900px;
          margin: 48px auto 0 auto;
          text-align: left;
        }
        .dual-engine-card {
          padding: 36px 32px;
          border-radius: 20px;
          border: 1px solid ${isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)'};
          background-color: ${isDark ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.015)'};
          backdrop-filter: blur(10px);
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .metric-banner {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 48px;
          margin: 48px auto 24px auto;
          text-align: center;
        }
        .metric-item {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .metric-val {
          font-family: monospace;
          font-size: clamp(32px, 4vw, 48px);
          font-weight: 500;
          letter-spacing: -0.02em;
          color: ${isDark ? '#ffffff' : '#111111'};
        }
        .metric-label {
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: ${isDark ? '#a1a1aa' : '#86868b'};
        }
        @media (max-width: 768px) {
          .work-process { flex-direction: column; gap: 24px; }
          .work-process-item { flex-direction: column; gap: 24px; }
          .work-process-item span.arrow { transform: rotate(90deg); }
          .dual-engine-grid { grid-template-columns: 1fr; }
          .metric-banner { gap: 28px; }
        }
        @media (max-width: 700px) {
          .glynne-section {
            padding-left: 16px !important;
            padding-right: 16px !important;
          }
          .mobile-founder-container {
            width: 92vw !important;
            padding: 40px 24px !important;
            flex-direction: column !important;
            text-align: center !important;
          }
          .mobile-founder-text {
            text-align: center !important;
          }
          .mobile-founder-img-wrapper {
            width: 100% !important;
            max-width: 300px !important;
            margin: 0 auto !important;
          }
        }
      `}</style>

      {/* 1. Header */}
      <section className="glynne-section" style={{ paddingTop: '160px', paddingBottom: '40px' }}>
        <div className="glynne-label">About Glynne</div>
        <h1 className="glynne-title" style={{ maxWidth: '880px', fontSize: 'clamp(40px, 6vw, 72px)' }}>
          Engineering Intelligence.<br />Built for a Changing World.
        </h1>
        <p className="glynne-text" style={{ maxWidth: '760px' }}>
          GLYNNE is a Colombian technology company focused on engineering intelligent software systems, enterprise automation, and AI-powered infrastructure for businesses operating in an increasingly complex digital environment.
        </p>

        <div className="glynne-arrow">↓</div>
      </section>

      {/* PC Container matching Home page style */}
      <PcCardSection />

      <section className="glynne-section" style={{ paddingTop: '40px' }}>
        <div className="glynne-label">Who We Are</div>

        <p className="glynne-text">
          <strong style={{ color: isDark ? '#ffffff' : '#111111', fontWeight: 400 }}>GLYNNE S.A.S.</strong> is a Colombian technology company specializing in enterprise software engineering, intelligent automation, and AI-driven systems.
        </p>
        <p className="glynne-text">
          We design and develop technology that helps organizations simplify complex operations, connect existing systems, and transform specialized business knowledge into reliable digital workflows.
        </p>
        <p className="glynne-text">
          Our work combines software architecture, applied artificial intelligence, automation engineering, and controlled system integration.
        </p>

        {/* The Two Symmetrical Engines */}
        <div className="dual-engine-grid">
          <div className="dual-engine-card">
            <span style={{ fontFamily: 'monospace', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: isDark ? '#ffffff' : '#111111', opacity: 0.7 }}>
              {"// 01 · CORE BUSINESS MODEL"}
            </span>
            <h3 style={{ fontSize: '20px', fontWeight: 400, color: isDark ? '#ffffff' : '#111111', margin: 0, letterSpacing: '-0.01em' }}>
              GLYNNE S.A.S. — AI Harness &amp; Enterprise AI Processes
            </h3>
            <p style={{ fontSize: '14px', lineHeight: 1.6, color: isDark ? '#a1a1aa' : '#86868b', margin: 0, fontWeight: 300 }}>
              Our primary business: designing deterministic AI Harness software environments and engineering every custom AI process enterprises need—proven in production with SERVEXCOPILOT (servexcopilot.com) for SERVEX US (servex-us.com).
            </p>
          </div>

          <div className="dual-engine-card">
            <span style={{ fontFamily: 'monospace', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: isDark ? '#ffffff' : '#111111', opacity: 0.7 }}>
              {"// 02 · COMPLEMENTARY OPEN-SOURCE R&D"}
            </span>
            <h3 style={{ fontSize: '20px', fontWeight: 400, color: isDark ? '#ffffff' : '#111111', margin: 0, letterSpacing: '-0.01em' }}>
              AX GLYNNE — Open-Source Contribution &amp; Developer Stack
            </h3>
            <p style={{ fontSize: '14px', lineHeight: 1.6, color: isDark ? '#a1a1aa' : '#86868b', margin: 0, fontWeight: 300 }}>
              Our contribution to AI R&amp;D and technological sovereignty: open-weights GGUF repositories, 4-bit QLoRA fine-tuning studio, OpenAI-compatible Sub-API gateway, and MIT-licensed PyPI tools (glynne-claude-free, glynne-ai-offline, glynne-ax-fit).
            </p>
          </div>
        </div>
      </section>

      <div className="glynne-arrow">↓</div>

      {/* 1.5 The Origins of GLYNNE & AI-Native Engineering Model */}
      <section className="glynne-section" style={{ paddingTop: '40px' }}>
        <div className="glynne-label">Company Story</div>
        <h2 className="glynne-title" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
          The Origins of GLYNNE
        </h2>
        <p className="glynne-text">
          GLYNNE was founded with a clear vision: to build intelligent software systems that solve real operational problems rather than simply add another layer of technology.
        </p>
        <p className="glynne-text">
          From its beginnings in Colombia, the company has focused on software architecture, applied AI research, and enterprise automation.
        </p>
        <p className="glynne-text">
          Its development has been driven by a human-led engineering approach, combining technical expertise with AI-powered execution to accelerate research, development, and the creation of specialized solutions.
        </p>

        <div className="dual-engine-grid" style={{ gridTemplateColumns: '1fr', marginTop: '40px' }}>
          <div className="dual-engine-card">
            <span style={{ fontFamily: 'monospace', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: isDark ? '#ffffff' : '#111111', opacity: 0.7 }}>
              {"// OPERATING MODEL"}
            </span>
            <h3 style={{ fontSize: '22px', fontWeight: 400, color: isDark ? '#ffffff' : '#111111', margin: 0, letterSpacing: '-0.01em' }}>
              Our AI-Native Engineering Model
            </h3>
            <p style={{ fontSize: '14.5px', lineHeight: 1.65, color: isDark ? '#a1a1aa' : '#86868b', margin: 0, fontWeight: 300 }}>
              GLYNNE operates through a human-led, AI-powered engineering model.
            </p>
            <p style={{ fontSize: '14.5px', lineHeight: 1.65, color: isDark ? '#a1a1aa' : '#86868b', margin: 0, fontWeight: 300 }}>
              Technical leadership defines architecture, system requirements, and quality standards. AI-powered tools and specialized workflows accelerate development, research, testing, and execution.
            </p>
            <p style={{ fontSize: '14.5px', lineHeight: 1.65, color: isDark ? '#a1a1aa' : '#86868b', margin: 0, fontWeight: 300 }}>
              As the company grows, specialized developers and collaborators will progressively expand its engineering capacity.
            </p>
          </div>
        </div>
      </section>

      <div className="glynne-arrow">↓</div>

      {/* 2. Cómo entendemos la tecnología */}
      <section className="glynne-section" style={{ paddingTop: '40px' }}>
        <div className="glynne-label">How We Think</div>
        <h2 className="glynne-title">
          Technology is not a layer.<br />It is an architecture.
        </h2>

        <p className="glynne-text">
          Injecting generative AI into a broken operational process only automates inefficiency. At Glynne, we believe that real technological sovereignty doesn't depend solely on an isolated LLM, a framework, or a trendy tool.
        </p>
        <p className="glynne-text" style={{ color: isDark ? '#ffffff' : '#111111', fontWeight: 400, fontSize: '20px', margin: '16px auto 32px auto' }}>
          Software is the fortress. Artificial intelligence is the engine inside.
        </p>
        <p className="glynne-text">
          Language models hallucinate by design when left unconstrained. That is why our architecture enforces strict deterministic sandboxing: strict schema validation, constrained tool calls, role-based memory buffers, and Human-in-the-Loop checkpoints for high-risk decisions.
        </p>
        <p className="glynne-text">
          Our execution sequence is immutable: <span style={{ fontFamily: 'monospace', color: isDark ? '#ffffff' : '#111111' }}>Business Context → Software Architecture → Sandboxed Tools → AI Engine → Deterministic Action → Complete Auditability.</span>
        </p>
      </section>

      <div className="glynne-arrow">↓</div>

      {/* 3. Tecnología */}
      <section className="glynne-section" style={{ paddingTop: '40px' }}>
        <div className="glynne-label">Technology</div>
        <h2 className="glynne-title" style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}>
          Built with the technologies<br />shaping modern software.
        </h2>

        <p className="glynne-text">
          We work with a modern and constantly evolving technological ecosystem. Our stack combines frontend and backend development technologies, cloud infrastructure, databases, machine learning, language models, intelligent agents, automation, and distributed architectures.
        </p>

        <div className="dual-engine-grid" style={{ marginTop: '36px' }}>
          {[
            { cat: 'Software Engineering', items: 'Python, TypeScript, React, Next.js, FastAPI' },
            { cat: 'Data & Infrastructure', items: 'PostgreSQL, SQL, AWS, GCP' },
            { cat: 'AI & Orchestration', items: 'LangGraph, AI Agents, MCP' },
            { cat: 'Model Engineering', items: 'OpenAI, Gemini, Groq, Open-Weights' },
            { cat: 'Systems Integration', items: 'APIs, Microservices, Enterprise Systems' },
          ].map((tech) => (
            <div key={tech.cat} className="dual-engine-card" style={{ padding: '24px' }}>
              <span style={{ fontFamily: 'monospace', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: isDark ? '#ffffff' : '#111111', opacity: 0.7 }}>
                {tech.cat}
              </span>
              <span style={{ fontFamily: 'monospace', fontSize: '13.5px', lineHeight: 1.6, color: isDark ? '#e4e4e7' : '#27272a' }}>
                {tech.items}
              </span>
            </div>
          ))}
        </div>

        <p className="glynne-text" style={{ marginTop: '24px' }}>
          More than accumulating technologies, we seek to understand them deeply and use them when they truly add value to the system.
        </p>

        <p className="glynne-text" style={{ color: isDark ? '#ffffff' : '#111111', fontWeight: 400, fontSize: '20px', marginTop: '32px' }}>
          Tools change. Engineering remains.
        </p>
      </section>

      <div className="glynne-arrow">↓</div>

      {/* 4. Nuestra forma de trabajar */}
      <section className="glynne-section" style={{ paddingTop: '40px' }}>
        <div className="glynne-label">How We Work</div>

        <div className="work-process">
          <div className="work-process-item">
            <span>Understand</span>
            <span className="arrow" style={{ color: isDark ? '#52525b' : '#d2d2d7' }}>→</span>
          </div>
          <div className="work-process-item">
            <span>Investigate</span>
            <span className="arrow" style={{ color: isDark ? '#52525b' : '#d2d2d7' }}>→</span>
          </div>
          <div className="work-process-item">
            <span>Architect</span>
            <span className="arrow" style={{ color: isDark ? '#52525b' : '#d2d2d7' }}>→</span>
          </div>
          <div className="work-process-item">
            <span>Build</span>
            <span className="arrow" style={{ color: isDark ? '#52525b' : '#d2d2d7' }}>→</span>
          </div>
          <div className="work-process-item">
            <span>Evolve</span>
          </div>
        </div>

        <p className="glynne-text" style={{ marginTop: '60px' }}>
          Each stage combines engineering judgment, structured development workflows, and AI-assisted execution under defined technical and quality controls.
        </p>

        <div className="process-grid">
          {[
            { num: '01', title: 'Understand', desc: 'We study the context and understand how the system or business truly works.' },
            { num: '02', title: 'Investigate', desc: 'We analyze processes, information, constraints, and technological opportunities.' },
            { num: '03', title: 'Architect', desc: 'We design the architecture for software, data, artificial intelligence, and infrastructure.' },
            { num: '04', title: 'Build', desc: 'We develop, integrate, and test each component.' },
            { num: '05', title: 'Evolve', desc: 'We measure, optimize, and continue developing on top of the existing architecture.' }
          ].map(step => (
            <div key={step.num} className="process-row">
              <div className="process-num">{step.num}</div>
              <div>
                <strong style={{ color: isDark ? '#ffffff' : '#111111', fontWeight: 400, display: 'block', marginBottom: '4px', fontSize: '16px' }}>{step.title}</strong>
                <span style={{ color: isDark ? '#a1a1aa' : '#86868b', fontWeight: 300, fontSize: '16px' }}>{step.desc}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="glynne-text" style={{ marginTop: '40px', color: isDark ? '#ffffff' : '#111111' }}>
          This ensures that every project has a solid technical foundation and doesn't rely on improvised solutions.
        </p>
      </section>

      <div className="glynne-arrow">↓</div>

      {/* 5. Tecnología que evoluciona */}
      <section className="glynne-section" style={{ paddingTop: '40px' }}>
        <h2 className="glynne-title" style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}>
          We believe the best systems<br />are never finished.
        </h2>

        <p className="glynne-text">
          Technology changes constantly. New models, frameworks, architectures, and processing methods appear every day. That's why at Glynne, we maintain a culture of continuous research and learning.
        </p>
        <p className="glynne-text">
          We experiment with new technologies, evaluate their behavior, and seek to understand how they can be responsibly incorporated into real systems. Our goal is not always to use the newest thing.
        </p>
        <p className="glynne-text" style={{ color: isDark ? '#ffffff' : '#111111', fontWeight: 400, fontSize: '20px', marginTop: '32px' }}>
          It's about building with what works best today<br />and designing for what will be needed tomorrow.
        </p>
      </section>

      <div className="glynne-arrow">↓</div>

      {/* 5.4 Caso de Estudio e Impacto Real */}
      <section className="glynne-section" style={{ paddingTop: '40px' }}>
        <div className="glynne-label">Engineering in Action</div>
        <h2 className="glynne-title" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
          Compressing weeks into minutes.<br />Autonomous systems in production.
        </h2>

        <p className="glynne-text">
          Enterprise transformation is measured in operational reality, not theoretical benchmarks. In contract furniture modeling and CET extensions for US manufacturers, validating and synchronizing complex technical catalogs and multi-layered XML matrices historically took three weeks of tedious manual human auditing.
        </p>
        <p className="glynne-text">
          GLYNNE engineered an automated backend ecosystem where artificial intelligence operates inside controlled software rails: extracting matrix structures, comparing delta catalogs, and generating audit traces with reduced manual work.
        </p>

        {/* Impact Metrics Banner */}
        <div className="metric-banner">
          <div className="metric-item">
            <span className="metric-val">90%+</span>
            <span className="metric-label">Workflow Coverage</span>
          </div>
          <div className="metric-item">
            <span className="metric-val">3 Wks → Min</span>
            <span className="metric-label">Cycle Compression</span>
          </div>
          <div className="metric-item">
            <span className="metric-val">Schema-Checked</span>
            <span className="metric-label">Rule-Based Validation</span>
          </div>
        </div>

        <p className="glynne-text" style={{ color: isDark ? '#ffffff' : '#111111', fontWeight: 400, fontSize: '18px', marginTop: '16px' }}>
          This is the core of GLYNNE S.A.S.: building software so robust that artificial intelligence can run enterprise operations autonomously.
        </p>
      </section>

      <div className="glynne-arrow">↓</div>

      {/* 5.5 Inserted GSAP Component */}
      <GsapCanvasSection />

      {/* 6. Headquarters & Origins */}
      <section className="glynne-section" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
        <div className="glynne-label">Headquarters &amp; Origins</div>
        <h2 className="glynne-title" style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}>
          Registered in Colombia.<br />Engineered for the World.
        </h2>

        <p className="glynne-text">
          GLYNNE S.A.S. (NIT 901966512) is legally domiciled at Carrera 2 A 1 24 Sur in Madrid, Cundinamarca (Bogotá metropolitan area, Colombia), operating within Colombia&apos;s enterprise engineering ecosystem.
        </p>
        <p className="glynne-text">
          Our headquarters defines our legal origin, not our reach. We deliver deterministic AI Harness systems and enterprise automation remotely for organizations in the United States, Latin America, and globally.
        </p>

        <div style={{ marginTop: '60px', fontFamily: 'monospace', fontSize: '18px', color: isDark ? '#ffffff' : '#111111', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <span>Madrid, Cundinamarca (Bogotá Metro Area), Colombia</span>
          <span style={{ color: isDark ? '#52525b' : '#d2d2d7' }}>↓</span>
          <span>US · LATAM · GLOBAL</span>
        </div>
      </section>

      <div className="glynne-arrow">↓</div>

      {/* 6.5 Verifiable Milestones */}
      <section className="glynne-section" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
        <div className="glynne-label">Milestones</div>
        <h2 className="glynne-title" style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}>
          Verifiable Engineering Milestones
        </h2>
        <div className="dual-engine-grid" style={{ marginTop: '24px' }}>
          {[
            { num: '01', title: 'Company established in Colombia', desc: 'Formal incorporation of GLYNNE S.A.S. focused on software architecture and applied AI.' },
            { num: '02', title: 'First international enterprise engagement', desc: 'Delivered remote enterprise AI automation engineering for US operations.' },
            { num: '03', title: 'SERVEXCOPILOT × ALYSA development', desc: 'Built an end-to-end catalog automation platform for contract furniture workflows.' },
            { num: '04', title: 'GLYNNE HARNESS engineering', desc: 'Structured our proprietary methodology for governed, tool-based AI execution.' },
            { num: '05', title: 'Publication of AX-FIT', desc: 'Released glynne-ax-fit on PyPI as an open-source hardware & GGUF quantization evaluator.' },
            { num: '06', title: 'Publication of GLYNNE AI-Offline', desc: 'Released glynne-ai-offline on PyPI for local, air-gapped LLM execution.' },
            { num: '07', title: 'Publication of GLYNNE Claude Free', desc: 'Released glynne-claude-free on PyPI (MIT) as a dual Anthropic/OpenAI local gateway connecting Claude Code CLI to free-tier models.' },
          ].map((m) => (
            <div key={m.num} className="dual-engine-card" style={{ padding: '24px' }}>
              <span style={{ fontFamily: 'monospace', fontSize: '11px', letterSpacing: '0.12em', color: isDark ? '#ffffff' : '#111111', opacity: 0.65 }}>
                {m.num} // MILESTONE
              </span>
              <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 500, color: isDark ? '#ffffff' : '#111111' }}>
                {m.title}
              </h3>
              <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.55, color: isDark ? '#a1a1aa' : '#86868b', fontWeight: 300 }}>
                {m.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Corporate Verification & Independent Proof */}
        <div style={{ marginTop: '36px', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
          {[
            { label: 'Legal Registry · NIT 901966512', href: 'https://www.informacolombia.com/directorio-empresas/informacion-empresa/glynne-sas' },
            { label: 'Production Proof · servexcopilot.com', href: 'https://www.servexcopilot.com/' },
            { label: 'Clutch Profile', href: 'https://clutch.co/profile/axglynne' },
            { label: 'Crunchbase', href: 'https://www.crunchbase.com/organization/axglynne' },
            { label: 'GitHub Organization', href: 'https://github.com/AXGLYNNE' },
          ].map((v) => (
            <a
              key={v.href}
              href={v.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: 'monospace',
                fontSize: '12px',
                padding: '9px 14px',
                borderRadius: '999px',
                border: isDark ? '1px solid rgba(255,255,255,0.16)' : '1px solid rgba(0,0,0,0.14)',
                color: isDark ? '#ffffff' : '#111111',
                textDecoration: 'none',
              }}
            >
              {v.label} ↗
            </a>
          ))}
        </div>
      </section>

      <div className="glynne-arrow">↓</div>

      {/* 7. El Fundador Container */}
      <div className="mobile-founder-container" style={{ position: 'relative', zIndex: 10, width: '70vw', boxSizing: 'border-box', margin: '0 auto 80px auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '40px', padding: '80px 60px', border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)', borderRadius: '32px', backgroundColor: 'transparent', backdropFilter: 'blur(10px)' }}>

        {/* Left: Bio Text */}
        <div className="mobile-founder-text" style={{ flex: '1 1 300px', textAlign: 'left', position: 'relative', zIndex: 11 }}>
          <div className="glynne-label mobile-founder-text" style={{ marginBottom: '24px', textAlign: 'left', color: isDark ? '#ffffff' : '#111111' }}>The Founder</div>

          <p style={{ fontSize: 'clamp(14px, 1.5vw, 16px)', color: isDark ? '#a1a1aa' : '#86868b', fontWeight: 300, letterSpacing: '0.01em', lineHeight: 1.6, marginBottom: '24px' }}>
            <strong style={{ color: isDark ? '#ffffff' : '#111111', fontWeight: 400 }}>Software architect, researcher, and developer</strong> specialized in artificial intelligence and automation systems.
          </p>
          <p style={{ fontSize: 'clamp(14px, 1.5vw, 16px)', color: isDark ? '#a1a1aa' : '#86868b', fontWeight: 300, letterSpacing: '0.01em', lineHeight: 1.6, marginBottom: '24px' }}>
            His work focuses on designing architectures capable of integrating software, data, and artificial intelligence to solve complex operational problems and transform processes into technological systems.
          </p>
          <p style={{ fontSize: 'clamp(14px, 1.5vw, 16px)', color: isDark ? '#a1a1aa' : '#86868b', fontWeight: 300, letterSpacing: '0.01em', lineHeight: 1.6, marginBottom: '24px' }}>
            From software development to researching new AI applications, his approach combines engineering, experimentation, and a vision oriented towards building technology that can grow alongside the organizations that use it.
          </p>
          <p style={{ fontSize: 'clamp(14px, 1.5vw, 16px)', color: isDark ? '#a1a1aa' : '#86868b', fontWeight: 300, letterSpacing: '0.01em', lineHeight: 1.6, margin: 0 }}>
            As founder and CEO of Glynne, he leads the technological direction of the company and participates directly in the design and development of its architectures and solutions.
          </p>
        </div>

        {/* Right: CEO Image with Logo Background and Gradient Name */}
        <div className="mobile-founder-img-wrapper" style={{ flex: '1.5 1 400px', display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
            {/* Subtle Logo Background */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '110%', height: '110%', backgroundImage: 'url(/logos/GLYNNE.svg)', backgroundSize: 'contain', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', opacity: 0.08, filter: isDark ? 'brightness(0) invert(1)' : 'brightness(0)', zIndex: 0 }} />

            <Image
              src="/AlexanderCEO.png"
              alt="Alexander Quiroga - Founder & CEO"
              width={400}
              height={400}
              sizes="(max-width: 768px) 100vw, 400px"
              style={{ width: '100%', height: 'auto', display: 'block', filter: isDark ? 'grayscale(100%) brightness(0.9) contrast(1.1)' : 'grayscale(100%) brightness(1.15) contrast(0.95)', position: 'relative', zIndex: 1 }}
            />

            {/* Name Overlay acting as a masking frame */}
            <div style={{ position: 'absolute', bottom: '-25px', left: '-10%', right: '-10%', zIndex: 2, textAlign: 'center', background: isDark ? 'linear-gradient(to bottom, transparent 0%, rgba(10,10,12,0.8) 60%, #0a0a0c 90%, #0a0a0c 100%)' : 'linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.8) 60%, #ffffff 90%, #ffffff 100%)', paddingTop: '40px', paddingBottom: '20px' }}>
              <h3 style={{ fontSize: 'clamp(24px, 5vw, 36px)', fontWeight: 400, color: isDark ? '#ffffff' : '#86868b', margin: '0', letterSpacing: '-0.01em', textTransform: 'uppercase' }}>
                ALEXANDER QUIROGA
              </h3>
              <p style={{ fontSize: '13px', color: isDark ? '#a1a1aa' : '#111111', fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', margin: '8px 0 0 0' }}>
                Founder & CEO
              </p>
              <div style={{ marginTop: '16px' }}>
                <a href="/CEO_GLYNNE" style={{
                  fontSize: '13px',
                  color: isDark ? '#a1a1aa' : '#86868b',
                  textDecoration: 'none',
                  fontWeight: 500,
                  transition: 'color 0.2s ease'
                }}
                  onMouseOver={(e) => e.currentTarget.style.color = isDark ? '#ffffff' : '#111111'}
                  onMouseOut={(e) => e.currentTarget.style.color = isDark ? '#a1a1aa' : '#86868b'}
                >
                  View Full Profile →
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="glynne-arrow">↓</div>

      {/* 8. Cierre & Quote */}
      <section className="glynne-section" style={{ paddingTop: '40px', paddingBottom: '160px' }}>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 300, color: isDark ? '#ffffff' : '#111111', fontStyle: 'italic', lineHeight: 1.4, maxWidth: '800px', margin: '0 auto 120px auto' }}>
          “Technology shouldn't limit what a company can do.<br />It should expand what it is capable of imagining.”
        </h2>

        <div className="glynne-arrow" style={{ margin: '0 0 120px 0' }}>↓</div>

        <div className="glynne-label" style={{ fontSize: '16px', letterSpacing: '0.2em' }}>GLYNNE</div>
        <h2 style={{ fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 400, color: isDark ? '#ffffff' : '#111111', letterSpacing: '-0.02em', lineHeight: 1.1, margin: '24px 0 32px 0' }}>
          Let&apos;s Build Intelligent<br />Systems Together.
        </h2>
        <Link
          href="/contact"
          style={{
            padding: '15px 30px',
            borderRadius: '999px',
            backgroundColor: isDark ? '#ffffff' : '#111111',
            color: isDark ? '#111111' : '#ffffff',
            fontSize: '14px',
            fontWeight: 600,
            textDecoration: 'none',
          }}
        >
          Discuss an Enterprise Project →
        </Link>
      </section>

    </div>
  );
}
