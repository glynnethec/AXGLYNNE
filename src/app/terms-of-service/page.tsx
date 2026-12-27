'use client';

import React, { useState } from 'react';
import Header from '@/app/components/Header';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import LinPromptSection from '@/components/LinPromptSection';
import PolicyBrandBanner from '@/components/PolicyBrandBanner';
import { useTheme } from '@/lib/ThemeContext';
import {
  FiFileText, FiLayers, FiShield, FiCpu, FiDatabase,
  FiLock, FiEyeOff, FiActivity, FiBriefcase, FiAlertCircle,
  FiGlobe, FiMail
} from 'react-icons/fi';

const SECTIONS = [
  { id: 'intro', title: 'Overview & Version Control', icon: <FiFileText /> },
  { id: 'scope', title: '1. Scope & Covered Platforms', icon: <FiLayers /> },
  { id: 'aup', title: '2. Accounts, Access & AUP', icon: <FiShield /> },
  { id: 'ai-governance', title: '3. AI Governance & Matrix', icon: <FiCpu /> },
  { id: 'qlora-training', title: '4. QLoRA Studio & Training', icon: <FiDatabase /> },
  { id: 'intellectual-property', title: '5. IP & Open-Weights Licensing', icon: <FiLock /> },
  { id: 'confidentiality', title: '6. Confidentiality & Subprocessors', icon: <FiEyeOff /> },
  { id: 'sla-continuity', title: '7. SLA, Continuity & Support', icon: <FiActivity /> },
  { id: 'commercial-terms', title: '8. Commercial Terms & Billing', icon: <FiBriefcase /> },
  { id: 'vulnerability-disclosure', title: '9. Vulnerability Disclosure', icon: <FiAlertCircle /> },
  { id: 'liability-law', title: '10. Liability & Governing Law', icon: <FiGlobe /> },
  { id: 'contact', title: 'Corporate Identification', icon: <FiMail /> }
];

export default function TermsOfService() {
  const [activeSection, setActiveSection] = useState('intro');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <style>{`
        @media (max-width: 700px) {
          .desktop-only-sidebar {
            display: none !important;
          }
        }
        .terms-content h2 {
          font-size: 20px;
          font-weight: 500;
          color: ${isDark ? '#ffffff' : '#111111'};
          margin-bottom: 16px;
          letter-spacing: -0.01em;
        }
        .terms-content h3 {
          font-size: 16px;
          font-weight: 500;
          color: ${isDark ? '#e4e4e7' : '#1d1d1f'};
          margin-top: 20px;
          margin-bottom: 10px;
        }
        .terms-content strong {
          font-weight: 600;
          color: ${isDark ? '#ffffff' : '#111111'};
        }
        .terms-content code {
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          font-size: 13px;
          padding: 2px 6px;
          border-radius: 6px;
          background: ${isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)'};
          color: ${isDark ? '#e4e4e7' : '#111111'};
        }
        .terms-content a {
          color: ${isDark ? '#ffffff' : '#111111'};
          text-decoration: underline;
        }
        .terms-table-wrap {
          width: 100%;
          overflow-x: auto;
          margin: 16px 0;
          border-radius: 12px;
          border: ${isDark ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid rgba(0, 0, 0, 0.08)'};
        }
        .terms-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13.5px;
          line-height: 1.5;
          text-align: left;
        }
        .terms-table th {
          padding: 12px 14px;
          font-weight: 600;
          color: ${isDark ? '#ffffff' : '#111111'};
          background: ${isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)'};
          border-bottom: ${isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.08)'};
        }
        .terms-table td {
          padding: 12px 14px;
          vertical-align: top;
          border-bottom: ${isDark ? '1px solid rgba(255, 255, 255, 0.06)' : '1px solid rgba(0, 0, 0, 0.05)'};
        }
        .terms-table tr:last-child td {
          border-bottom: none;
        }
      `}</style>
      <Header />
      <BackgroundWrapper>
        {/* Full Width Brand Guidelines Banner matching Privacy Policy */}
        <div style={{ width: '100%', position: 'relative', zIndex: 10, paddingTop: '80px' }}>
          <PolicyBrandBanner
            tagline="AXGLYNNE ENTERPRISE TERMS"
            desc1="Master Terms of Service, AI Governance, Intellectual Property, SLA, and Commercial Terms for the AXGLYNNE ecosystem operated by GLYNNE S.A.S."
            desc2="Governing GLYNNE Harness, SERVEXcopilot, Unified AI Gateway, QLoRA Studio, AX Advisor, Open-Weights Library, Model Benchmarks, and MIT Open-Source PyPI CLIs (glynne-claude-free, glynne-ai-offline, glynne-ax-fit)."
            desc3="Aligned with Colombian Law (Law 527 of 1999, Ley 1581 de 2012), ISO/IEC 27001, 27701, 42001, NIST AI RMF, and OWASP Top 10 for LLM Applications."
            titleLine1="Terms of"
            titleLine2="Service"
            subTitle="Enterprise governance, AI responsibility, SLA & commercial terms"
            brandLogoText="AXGLYNNE"
            badgeText="AX"
            section1Label="ELEMENTS OF GOVERNANCE & ARCHITECTURE"
            footerLeftLabel="LEGAL CONTRACTING & ENTERPRISE TERMS"
            footerRightLabel="AI GOVERNANCE, SLA & INTELLECTUAL PROPERTY"
          />
        </div>

        {/* Full Width 100vw Input Section */}
        <div style={{ width: '100%', position: 'relative', zIndex: 10 }}>
          <LinPromptSection lang="en" hideCard={true} hideOrbCard={true} />
        </div>

        <div style={{
          minHeight: '100vh',
          padding: '40px 40px 80px 40px',
          display: 'flex',
          position: 'relative',
          zIndex: 10,
          width: '100%'
        }}>
          {/* Main Layout Container */}
          <div style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            gap: '20px',
            position: 'relative'
          }}>

            {/* Left Spacer - Reserves space for collapsed sidebar */}
            <div className="desktop-only-sidebar" style={{ flex: '0 0 64px', position: 'relative' }}>
              <div style={{ position: 'sticky', top: '120px' }}>

                {/* Floating Island Sidebar - Expands on hover */}
                <aside
                  onMouseEnter={() => setIsSidebarOpen(true)}
                  onMouseLeave={() => setIsSidebarOpen(false)}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: isSidebarOpen ? '280px' : '64px',
                    height: 'fit-content',
                    maxHeight: 'calc(100vh - 160px)',
                    overflowY: 'auto',
                    overflowX: 'hidden',
                    backgroundColor: isDark ? 'rgba(18, 18, 22, 0.85)' : 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(30px)',
                    WebkitBackdropFilter: 'blur(30px)',
                    borderRadius: '24px',
                    padding: isSidebarOpen ? '24px 16px' : '24px 0',
                    border: isDark ? '1px solid rgba(255, 255, 255, 0.12)' : '1px solid rgba(0,0,0,0.06)',
                    boxShadow: isSidebarOpen ? (isDark ? '0 24px 80px rgba(0,0,0,0.6)' : '0 24px 80px rgba(0,0,0,0.1)') : (isDark ? '0 12px 40px rgba(0,0,0,0.4)' : '0 12px 40px rgba(0,0,0,0.04)'),
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: isSidebarOpen ? 'flex-start' : 'center',
                    gap: '6px',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    zIndex: 100
                  }}
                >

                  {SECTIONS.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      title={!isSidebarOpen ? section.title : ''}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: isSidebarOpen ? 'flex-start' : 'center',
                        width: isSidebarOpen ? '100%' : '40px',
                        minHeight: '40px',
                        background: 'transparent',
                        border: 'none',
                        padding: isSidebarOpen ? '8px 12px' : '0',
                        borderRadius: '12px',
                        fontSize: '13px',
                        fontWeight: activeSection === section.id ? 500 : 300,
                        color: activeSection === section.id ? (isDark ? '#ffffff' : '#111111') : (isDark ? '#a1a1aa' : '#86868b'),
                        backgroundColor: activeSection === section.id ? (isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0,0,0,0.04)') : 'transparent',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        whiteSpace: 'nowrap'
                      }}
                      onMouseOver={(e) => {
                        if (activeSection !== section.id) e.currentTarget.style.color = isDark ? '#ffffff' : '#111111';
                        if (activeSection !== section.id) e.currentTarget.style.backgroundColor = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0,0,0,0.02)';
                      }}
                      onMouseOut={(e) => {
                        if (activeSection !== section.id) e.currentTarget.style.color = isDark ? '#a1a1aa' : '#86868b';
                        if (activeSection !== section.id) e.currentTarget.style.backgroundColor = 'transparent';
                      }}
                    >
                      <span style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '16px',
                        marginRight: isSidebarOpen ? '12px' : '0',
                        transition: 'margin 0.3s ease'
                      }}>
                        {section.icon}
                      </span>

                      <span style={{
                        opacity: isSidebarOpen ? 1 : 0,
                        width: isSidebarOpen ? 'auto' : 0,
                        overflow: 'hidden',
                        transition: 'opacity 0.2s ease, width 0.3s ease',
                        textAlign: 'left',
                        lineHeight: 1.4
                      }}>
                        {section.title}
                      </span>
                    </button>
                  ))}
                </aside>
              </div>
            </div>

            {/* Content Container (Perfectly Centered) */}
            <div style={{
              flex: '1',
              maxWidth: '800px',
              margin: '0 auto',
              padding: '0 0 80px 0',
            }}>
              <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 400, color: isDark ? '#ffffff' : '#111111', margin: '40px 0 16px 0', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                Terms of Service
              </h1>
              <p style={{ fontSize: '12px', color: isDark ? '#a1a1aa' : '#86868b', marginBottom: '48px', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                Version 2.0 — Effective December 16, 2026
              </p>

              <div className="terms-content" style={{ display: 'flex', flexDirection: 'column', gap: '36px', color: isDark ? '#a1a1aa' : '#1d1d1f', fontSize: '15px', lineHeight: 1.7, fontWeight: 300, letterSpacing: '0.01em' }}>

                <section id="intro">
                  <p>These Enterprise Terms of Service (&ldquo;Terms&rdquo;) constitute a legally binding agreement between <strong>GLYNNE S.A.S.</strong>, a Colombian simplified joint-stock company (<em>Sociedad por Acciones Simplificada</em>), Tax ID (NIT) <code>901966512</code>, operating under the commercial brand <strong>AXGLYNNE</strong> (&ldquo;GLYNNE&rdquo;, &ldquo;AXGLYNNE&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;Company&rdquo;), and the legal entity or authorized professional accessing or contracting our services (&ldquo;Client&rdquo;, &ldquo;Customer&rdquo;, or &ldquo;you&rdquo;).</p>
                  <br />
                  <p>These Terms govern access to and use of the AXGLYNNE platform ecosystem, APIs, developer tooling, model fine-tuning infrastructure, autonomous agent frameworks, and enterprise integrations available at <a href="https://axglynne.com">https://axglynne.com</a> and its associated endpoints.</p>
                  <br />
                  <p>Where the Client and GLYNNE S.A.S. have executed a separate Master Services Agreement (MSA), Statement of Work (SOW), Data Processing Agreement (DPA), or Enterprise Order Form, the express terms of that executed instrument shall prevail over these Terms solely to the extent of any direct conflict.</p>
                </section>

                <section id="scope">
                  <h2>1. Scope, Eligibility &amp; Covered Platforms</h2>
                  <p><strong>1.1 Eligibility &amp; Authority.</strong> AXGLYNNE services are designed for corporate, institutional, and professional engineering use. By accepting these Terms or provisioning an account, you represent that you are at least eighteen (18) years of age and possess full legal authority to bind the represented organization.</p>
                  <h3>1.2 Covered Platforms &amp; Modules</h3>
                  <p>These Terms govern all enterprise services and complementary open-source R&amp;D modules within the AXGLYNNE suite, including:</p>
                  <ul style={{ paddingLeft: '20px', margin: '12px 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li><strong>GLYNNE Harness (Core Enterprise Business):</strong> Deterministic execution runtime, tool-calling sandboxes, permission boundaries, and MCP/agentic orchestration infrastructure engineered for enterprise operations.</li>
                    <li><strong>SERVEXcopilot (Flagship Enterprise Production Case):</strong> Specialized industrial and enterprise workflow copilot built for SERVEX US (<code>servex-us.com</code>) at <code>servexcopilot.com</code>, integrating ERP, CRM, and structured CET/XML automation pipelines.</li>
                    <li><strong>AX Advisor:</strong> Architectural intelligence, strategic diagnostics, and guided engineering advisory workflows.</li>
                    <li><strong>Unified AI Gateway:</strong> Multi-provider routing, token metering, rate limiting, fallback orchestration, and OpenAI-compatible Sub-API enforcement APIs.</li>
                    <li><strong>QLoRA Studio:</strong> Managed dataset preparation, quantized low-rank adaptation (QLoRA) fine-tuning pipelines, evaluation harnesses, and adapter artifact management.</li>
                    <li><strong>Open-Weights Library:</strong> Curated registry of open-weights foundation models (GGUF, FP16, EXL2) hosted or orchestrated for enterprise inference and air-gapped deployment.</li>
                    <li><strong>Model Benchmarks:</strong> Standardized latency, throughput, accuracy, and VRAM efficiency evaluation suites.</li>
                    <li><strong>MIT Open-Source PyPI CLIs (R&amp;D Contribution):</strong> <code>glynne-claude-free</code> (dual Anthropic/OpenAI local gateway for Claude Code CLI), <code>glynne-ai-offline</code> (100% zero-internet local AI CLI), and <code>glynne-ax-fit</code> (AX-FIT CLI hardware and GGUF quantization evaluator), distributed under the MIT License.</li>
                  </ul>
                  <p><strong>1.3 Modifications to Services.</strong> GLYNNE may enhance, deprecate, or update platform modules for security, regulatory, or architectural reasons. Materially adverse changes to contracted enterprise capabilities will be communicated with reasonable advance notice.</p>
                </section>

                <section id="aup">
                  <h2>2. Accounts, Access Control &amp; Acceptable Use Policy (AUP)</h2>
                  <p><strong>2.1 Account Security &amp; Credentials.</strong> Clients are solely responsible for safeguarding API keys, OAuth tokens, SSH certificates, and role-based access control (RBAC) assignments within their tenant. Access granted to GLYNNE personnel for support or integration must follow the principle of least privilege and be revocable at any time.</p>
                  <h3>2.2 Prohibited Uses</h3>
                  <p>You shall not, and shall not permit any end user or automated agent to, use AXGLYNNE platforms to:</p>
                  <ul style={{ paddingLeft: '20px', margin: '12px 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li><strong>Unauthorized Access:</strong> Probe, scan, or test the vulnerability of any GLYNNE or third-party system without written authorization, or attempt to access cross-tenant data or weights.</li>
                    <li><strong>API &amp; Compute Abuse:</strong> Circumvent rate limits, token quotas, billing meters, or concurrency caps; conduct denial-of-service (DoS) attacks; or engage in unauthorized cryptocurrency mining or compute arbitrage.</li>
                    <li><strong>Bypassing Guardrails:</strong> Intentionally engineer prompt injections, jailbreaks, or adversarial payloads designed to disable safety filters, execution sandboxes, or tool-permission boundaries in <code>GLYNNE Harness</code>.</li>
                    <li><strong>Illegal Activity:</strong> Facilitate fraud, money laundering, cyberattacks, malware generation, CSAM, non-consensual surveillance, or violations of export control and sanctions laws.</li>
                    <li><strong>Infringing or Unlawful Content:</strong> Process personal data without a valid legal basis or upload datasets, code, or media that infringe third-party intellectual property, trade secrets, or privacy rights.</li>
                    <li><strong>Shared-Infrastructure Abuse:</strong> Execute noisy-neighbor workloads, fork bombs, or unthrottled scraping loops that degrade service stability for other tenants.</li>
                  </ul>
                  <p><strong>2.3 Suspension &amp; Investigation Procedures.</strong> GLYNNE reserves the right to immediately throttle or suspend API keys, sub-accounts, or tenant workspaces upon detecting anomalous security events, AUP violations, or imminent threats to infrastructure integrity. Where legally permissible and operationally safe, GLYNNE will notify the Client&rsquo;s designated security contact and provide an opportunity to remediate within a defined investigation window.</p>
                </section>

                <section id="ai-governance">
                  <h2>3. AI Governance &amp; Autonomous Agent Responsibility Matrix</h2>
                  <p>Artificial intelligence models—including large language models, multimodal systems, and fine-tuned adapters—are probabilistic systems capable of generating inaccurate, incomplete, or contextually inappropriate outputs. <strong>GLYNNE does not claim or warrant &ldquo;zero hallucinations.&rdquo;</strong> Instead, AXGLYNNE implements defense-in-depth engineering controls—including structured schema validation, retrieval grounding, deterministic tool gating, confidence thresholds, and audit logging—to materially reduce operational error rates.</p>
                  <h3>3.1 Operational Responsibility Matrix</h3>
                  <div className="terms-table-wrap">
                    <table className="terms-table">
                      <thead>
                        <tr>
                          <th>Execution Tier</th>
                          <th>Technical Behavior</th>
                          <th>Control &amp; Validation Mechanism</th>
                          <th>Allocated Responsibility</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><strong>(a) AI-Generated Recommendations</strong></td>
                          <td>Advisory outputs, code suggestions, diagnostics, or summaries produced by <code>AX Advisor</code> or gateway models.</td>
                          <td>Retrieval grounding, citation linking, and output schema checks; non-binding on production state.</td>
                          <td><strong>Client</strong> is solely responsible for independent verification before acting on or publishing outputs.</td>
                        </tr>
                        <tr>
                          <td><strong>(b) User-Approved Operations</strong></td>
                          <td>Agent-proposed mutations (e.g., PR merges, ERP updates, invoice drafts) queued for explicit operator sign-off.</td>
                          <td>Interactive confirmation prompts, diff previews, and RBAC permission verification inside <code>GLYNNE Harness</code>.</td>
                          <td><strong>Client</strong> assumes full operational liability upon user approval; GLYNNE ensures faithful execution of the approved payload.</td>
                        </tr>
                        <tr>
                          <td><strong>(c) Automated Deterministic Executions</strong></td>
                          <td>Rule-bound pipelines (e.g., XML parsing, schema transforms, scheduled routing) running without per-event prompts.</td>
                          <td>Deterministic code paths, idempotency keys, circuit breakers, and strict input/output type contracts.</td>
                          <td><strong>GLYNNE</strong> is responsible for conformance to documented deterministic specifications; <strong>Client</strong> is responsible for upstream data validity.</td>
                        </tr>
                        <tr>
                          <td><strong>(d) Human-in-the-Loop (HITL) Required</strong></td>
                          <td>High-impact actions affecting financial disbursements, legal compliance, clinical/safety systems, or irreversible deletions.</td>
                          <td>Mandatory policy locks prohibiting autonomous execution; enforced multi-party approval gates.</td>
                          <td><strong>Client</strong> must maintain qualified human oversight and never disable HITL gates for regulated or high-risk workflows.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                <section id="qlora-training">
                  <h2>4. Model Training &amp; Fine-Tuning Terms (<code>QLoRA Studio</code>)</h2>
                  <p><strong>4.1 Client Ownership of Source Data.</strong> The Client retains all right, title, and interest in and to all training datasets, validation corpora, prompts, and domain documents uploaded to <code>QLoRA Studio</code> (&ldquo;Client Training Data&rdquo;). GLYNNE acquires no ownership rights in Client Training Data.</p>
                  <p><strong>4.2 Purpose Limitation &amp; Tenant Isolation.</strong> Client Training Data is processed exclusively to execute the Client&rsquo;s requested fine-tuning, evaluation, and inference jobs. <strong>GLYNNE does not use Client Training Data, prompts, or outputs to train or improve foundation models for other customers or public release</strong> unless expressly authorized in a separate signed research agreement.</p>
                  <p><strong>4.3 Ownership of LoRA Adapters.</strong> Subject to the underlying base model&rsquo;s license (Section 5), the Client owns all contractual rights to the resulting trained Low-Rank Adaptation (LoRA) weights and adapter artifacts generated exclusively from Client Training Data, provided all applicable fees are paid.</p>
                  <p><strong>4.4 Checkpoint &amp; Backup Deletion.</strong> Upon job cancellation, workspace deletion, or contract termination, temporary training checkpoints, optimizer states, and ephemeral staging volumes are purged within thirty (30) days, and encrypted disaster-recovery backups are overwritten in accordance with our rolling retention cycle (maximum ninety (90) days), unless legal hold obligations apply.</p>
                </section>

                <section id="intellectual-property">
                  <h2>5. Intellectual Property &amp; Open-Weights Licensing</h2>
                  <p>Intellectual property rights across the AXGLYNNE ecosystem are strictly delineated across four distinct categories:</p>
                  <ul style={{ paddingLeft: '20px', margin: '12px 0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <li><strong>(1) GLYNNE Proprietary Platform &amp; Harness Code:</strong> GLYNNE S.A.S. retains exclusive ownership of the AXGLYNNE platform, <code>GLYNNE Harness</code>, <code>SERVEXcopilot</code> core architecture, <code>Unified AI Gateway</code>, <code>QLoRA Studio</code> orchestration engine, UI/UX designs, benchmarks methodology, and pre-existing reusable libraries. No implied license or transfer of source code is granted beyond the subscription right to access the service.</li>
                    <li><strong>(2) Third-Party Licensed Technologies:</strong> Commercial APIs, cloud infrastructure, proprietary frontier models, and enterprise connectors integrated via the Gateway remain the intellectual property of their respective licensors and are governed by applicable pass-through terms.</li>
                    <li><strong>(3) Open-Weights Models, MIT Open-Source CLIs &amp; Attribution Rules:</strong> AXGLYNNE&apos;s public PyPI packages (<code>glynne-claude-free</code>, <code>glynne-ai-offline</code>, and <code>glynne-ax-fit</code>) are released under the <strong>MIT License</strong> as open-source R&amp;D contributions. Models surfaced in the <code>Open-Weights Library</code> are governed by their respective upstream licenses, including <strong>MIT</strong>, <strong>Apache License 2.0</strong>, <strong>Meta Llama Community Licenses</strong>, and <strong>Alibaba Qwen Licenses</strong>. Clients deploying or redistributing fine-tuned derivatives must comply with all upstream commercial-use thresholds, acceptable-use restrictions, and mandatory attribution or notice requirements (e.g., &ldquo;Built with Llama&rdquo; or Apache <code>NOTICE</code> retention). GLYNNE makes no representation altering upstream open-weights license terms.</li>
                    <li><strong>(4) Client-Supplied Data &amp; Custom Developments:</strong> Client retains full ownership of Client-supplied data, business logic, and any bespoke custom software deliverables expressly assigned to the Client under a paid SOW, excluding underlying GLYNNE background IP.</li>
                  </ul>
                </section>

                <section id="confidentiality">
                  <h2>6. Enterprise Confidentiality, NDA &amp; Subprocessors</h2>
                  <p><strong>6.1 Mutual Confidentiality &amp; NDA Protection.</strong> Each party (&ldquo;Receiving Party&rdquo;) shall protect the non-public technical, financial, and operational information of the other party (&ldquo;Disclosing Party&rdquo;) using at least the same degree of care it uses to protect its own confidential information, and never less than reasonable care. Protected Confidential Information expressly includes Client source code, API credentials, system topologies, proprietary prompts, and industrial XML, ERP, and CRM payloads processed through <code>SERVEXcopilot</code> or <code>GLYNNE Harness</code>.</p>
                  <p><strong>6.2 Exclusions &amp; Compelled Disclosure.</strong> Confidentiality obligations do not apply to information that is publicly available without breach, independently developed, or rightfully obtained from a third party. If disclosure is compelled by court order or regulatory authority, the Receiving Party will provide prompt prior notice (where legally permitted) to allow the Disclosing Party to seek protective relief.</p>
                  <p><strong>6.3 Subprocessors.</strong> GLYNNE engages vetted cloud compute, storage, observability, and model-hosting subprocessors bound by written data protection and confidentiality obligations no less protective than these Terms. An up-to-date list of authorized subprocessors is available upon enterprise request via <a href="mailto:gateway@axglynne.com">gateway@axglynne.com</a>.</p>
                </section>

                <section id="sla-continuity">
                  <h2>7. Service Level Agreement (SLA), Continuity &amp; Support</h2>
                  <p><strong>7.1 Availability Commitment.</strong> For contracted production Enterprise plans, GLYNNE targets <strong>99.9% Monthly Uptime Percentage</strong> for the <code>Unified AI Gateway</code> and core control-plane APIs, excluding scheduled maintenance windows and force majeure events.</p>
                  <p><strong>7.2 Scheduled Maintenance.</strong> Planned infrastructure upgrades requiring downtime will be scheduled during low-traffic windows (typically 01:00–05:00 COT) with at least seventy-two (72) hours&rsquo; advance notice.</p>
                  <h3>7.3 Severity-Based Incident Response &amp; Resolution Targets</h3>
                  <div className="terms-table-wrap">
                    <table className="terms-table">
                      <thead>
                        <tr>
                          <th>Severity</th>
                          <th>Definition</th>
                          <th>Initial Response</th>
                          <th>Target Mitigation / Resolution</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><strong>Sev-1 (Critical)</strong></td>
                          <td>Complete production outage of Gateway or core tenant workspace with no workaround.</td>
                          <td>&le; 30 minutes (24/7)</td>
                          <td>4 hours (workaround or restoration)</td>
                        </tr>
                        <tr>
                          <td><strong>Sev-2 (High)</strong></td>
                          <td>Severe degradation of throughput, elevated error rates (&gt;5%), or major module failure.</td>
                          <td>&le; 2 hours</td>
                          <td>8 business hours</td>
                        </tr>
                        <tr>
                          <td><strong>Sev-3 (Medium)</strong></td>
                          <td>Non-critical feature defect or intermittent issue with a functional workaround.</td>
                          <td>&le; 1 business day</td>
                          <td>5 business days</td>
                        </tr>
                        <tr>
                          <td><strong>Sev-4 (Low)</strong></td>
                          <td>General inquiries, documentation clarifications, or enhancement requests.</td>
                          <td>&le; 2 business days</td>
                          <td>Next scheduled release cycle</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p><strong>7.4 SLA Exclusions.</strong> Uptime commitments do not apply to downtime caused by: (a) Client misconfigurations, invalid credentials, or AUP violations; (b) outages of third-party upstream model providers or public internet backbones; (c) beta, preview, or free-tier modules; or (d) force majeure events.</p>
                  <p><strong>7.5 Business Continuity (RPO / RTO).</strong> GLYNNE maintains automated multi-zone backups and disaster-recovery runbooks targeting a <strong>Recovery Point Objective (RPO) of &le; 1 hour</strong> for transactional metadata and configuration state, and a <strong>Recovery Time Objective (RTO) of &le; 4 hours</strong> for core gateway routing services.</p>
                </section>

                <section id="commercial-terms">
                  <h2>8. Commercial Terms, Billing, Refunds &amp; Termination</h2>
                  <p><strong>8.1 Pricing &amp; Taxes.</strong> Fees for platform subscriptions, token usage, GPU compute hours (<code>QLoRA Studio</code>), and custom engineering are set forth in the applicable Order Form or published pricing schedule. All fees are exclusive of applicable Colombian VAT (IVA), withholding taxes, or foreign indirect taxes, which shall be borne by the Client as required by law.</p>
                  <p><strong>8.2 Renewals &amp; Plan Changes.</strong> Enterprise subscriptions renew automatically for successive terms equal to the initial term unless either party provides written notice of non-renewal at least thirty (30) days prior to expiration. Upgrades take effect immediately on a pro-rata basis; downgrades take effect at the start of the next billing cycle.</p>
                  <p><strong>8.3 Cancellations &amp; Refunds.</strong> Except where expressly required by mandatory consumer protection law or an uncured material breach by GLYNNE, prepaid subscription fees and consumed compute/token credits are non-refundable. SLA service credits, where applicable under an Enterprise MSA, constitute the Client&rsquo;s sole financial remedy for availability shortfalls.</p>
                  <p><strong>8.4 Termination &amp; Data Return/Deletion.</strong> Either party may terminate for cause upon thirty (30) days&rsquo; written notice of a material breach that remains uncured. Upon termination or expiration, Client has thirty (30) days to export LoRA adapters, logs, and configurations via <code>AX-FIT CLI</code> or dashboard tools; thereafter, GLYNNE will securely delete all remaining Client data in accordance with Section 4.4.</p>
                </section>

                <section id="vulnerability-disclosure">
                  <h2>9. Vulnerability Disclosure &amp; Security Channel</h2>
                  <p><strong>9.1 Coordinated Disclosure &amp; Safe Harbor.</strong> GLYNNE values the security research community. We commit not to initiate legal action or AUP enforcement against researchers who conduct good-faith security testing on AXGLYNNE public-facing properties, provided they:</p>
                  <ul style={{ paddingLeft: '20px', margin: '12px 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li>Promptly report findings exclusively to <a href="mailto:gateway@axglynne.com">gateway@axglynne.com</a> with reproducible proof-of-concept details.</li>
                    <li>Avoid accessing, modifying, or exfiltrating third-party tenant data or executing denial-of-service attacks.</li>
                    <li>Allow GLYNNE a reasonable coordinated remediation window (minimum 90 days) prior to any public disclosure.</li>
                  </ul>
                </section>

                <section id="liability-law">
                  <h2>10. Limitation of Liability, Indemnification &amp; Governing Law</h2>
                  <p><strong>10.1 Limitation of Liability.</strong> To the maximum extent permitted by Colombian law, neither party shall be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, revenue, data, or business interruption. Except for indemnification obligations, confidentiality breaches, or gross negligence/willful misconduct, GLYNNE&rsquo;s aggregate cumulative liability arising out of or related to these Terms shall not exceed the total fees actually paid by the Client to GLYNNE during the twelve (12) months immediately preceding the event giving rise to liability.</p>
                  <p><strong>10.2 Mutual Indemnification.</strong> Client shall defend and indemnify GLYNNE against third-party claims arising from Client Training Data, Client&rsquo;s breach of the AUP, or Client&rsquo;s unauthorized deployment of AI outputs in violation of HITL requirements. GLYNNE shall defend and indemnify Client against third-party claims alleging that GLYNNE&rsquo;s proprietary platform software directly infringes a valid patent or copyright, excluding claims arising from Client data or open-weights third-party models.</p>
                  <p><strong>10.3 Governing Law &amp; Regulatory Alignment.</strong> These Terms are governed by and construed in accordance with the laws of the <strong>Republic of Colombia</strong>, including <strong>Law 527 of 1999</strong> (electronic commerce, data messages, and digital signatures) and <strong>Ley 1581 de 2012</strong> (personal data protection). Any dispute not resolved amicably within thirty (30) days shall be submitted to the competent courts of Bogotá D.C. / Cundinamarca, Colombia, unless arbitration is specified in an executed MSA.</p>
                  <p><strong>10.4 International Standards Alignment.</strong> AXGLYNNE&rsquo;s governance, security, and AI risk management controls are engineered in alignment with <strong>ISO/IEC 27001</strong> (Information Security), <strong>ISO/IEC 27701</strong> (Privacy Information Management), <strong>ISO/IEC 42001</strong> (AI Management Systems), the <strong>NIST AI Risk Management Framework (AI RMF)</strong>, and the <strong>OWASP Top 10 for LLM Applications</strong>.</p>
                </section>

                <section id="contact" style={{ marginTop: '24px', paddingTop: '24px', borderTop: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0,0,0,0.1)' }}>
                  <h2>Corporate Identification &amp; Legal Contact</h2>
                  <p>For enterprise contracting, DPA requests, SLA inquiries, or security disclosures:</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '16px 0 0 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li><strong>Corporate Entity:</strong> GLYNNE S.A.S. (Operating Brand: AXGLYNNE)</li>
                    <li><strong>Tax ID (NIT):</strong> 901966512</li>
                    <li><strong>Jurisdiction:</strong> Republic of Colombia</li>
                    <li><strong>Official Website:</strong> <a href="https://axglynne.com">https://axglynne.com</a></li>
                    <li><strong>Legal, Privacy &amp; Security Contact:</strong> <a href="mailto:gateway@axglynne.com">gateway@axglynne.com</a></li>
                    <li><strong>Address:</strong> Carrera 2 A 1 24 Sur — Madrid, Cundinamarca · Colombia</li>
                    <li><strong>Document Version:</strong> Version 2.0 — Effective December 16, 2026</li>
                  </ul>
                </section>

              </div>
            </div>

            {/* Right Spacer (Matches left sidebar width to keep text perfectly centered on screen) */}
            <div className="desktop-only-sidebar" style={{ flex: '0 0 64px', display: 'block' }}></div>

          </div>
        </div>
      </BackgroundWrapper>
    </>
  );
}
