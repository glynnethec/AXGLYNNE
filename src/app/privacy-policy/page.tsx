'use client';

import React, { useState } from 'react';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import BackgroundWrapper from '@/components/BackgroundWrapper';
import LinPromptSection from '@/components/LinPromptSection';
import PolicyBrandBanner from '@/components/PolicyBrandBanner';
import { useTheme } from '@/lib/ThemeContext';
import {
  FiFileText, FiUser, FiDatabase, FiSettings, FiCpu,
  FiLayout, FiGlobe, FiClock, FiShield, FiUsers,
  FiAlertTriangle
} from 'react-icons/fi';

const SECTIONS = [
  { id: 'intro', title: 'Overview & Framework', icon: <FiFileText /> },
  { id: 'corporate-scope', title: '1. Corporate ID & Scope', icon: <FiUser /> },
  { id: 'data-categories', title: '2. Data Categories', icon: <FiDatabase /> },
  { id: 'purposes-legal', title: '3. Purposes & Legal Bases', icon: <FiSettings /> },
  { id: 'ai-training', title: '4. AI Usage & QLoRA Training', icon: <FiCpu /> },
  { id: 'product-dpa', title: '5. Product DPA Annexes', icon: <FiLayout /> },
  { id: 'transfers-subprocessors', title: '6. Transfers & Subprocessors', icon: <FiGlobe /> },
  { id: 'retention-backups', title: '7. Retention & Backups', icon: <FiClock /> },
  { id: 'security-incidents', title: '8. Security & Incident Response', icon: <FiShield /> },
  { id: 'rights-ley1581', title: '9. Data Subject Rights', icon: <FiUsers /> },
  { id: 'sensitive-control', title: '10. Sensitive Data & Control', icon: <FiAlertTriangle /> }
];

export default function PrivacyPolicy() {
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
        .privacy-content h2 {
          font-size: 20px;
          font-weight: 400;
          color: ${isDark ? '#ffffff' : '#111111'};
          margin-bottom: 16px;
          letter-spacing: -0.01em;
        }
        .privacy-content h3 {
          font-size: 16px;
          font-weight: 600;
          color: ${isDark ? '#ffffff' : '#111111'};
          margin-top: 24px;
          margin-bottom: 8px;
        }
        .privacy-content strong {
          font-weight: 600;
          color: ${isDark ? '#ffffff' : '#111111'};
        }
        .privacy-content a {
          color: ${isDark ? '#ffffff' : '#111111'};
          text-decoration: underline;
        }
      `}</style>
      <Header />
      <BackgroundWrapper>
        {/* Full Width Brand Guidelines Banner matching reference image */}
        <div style={{ width: '100%', position: 'relative', zIndex: 10, paddingTop: '80px' }}>
          <PolicyBrandBanner
            titleLine1="Privacy"
            titleLine2="Policies"
            subTitle="Data privacy, Ley 1581 de 2012 & enterprise DPA governance"
            brandLogoText="AXGLYNNE"
            badgeText="AX"
            section1Label="ELEMENTS OF GOVERNANCE & ARCHITECTURE"
            footerLeftLabel="SECURITY & ENCRYPTION PROTOCOLS"
            footerRightLabel="REGULATORY SCOPE & DATA SUBJECT RIGHTS"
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
                    zIndex: 100 // Ensure it overlaps the content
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
                Privacy Policy &amp; Data Processing Agreement
              </h1>
              <p style={{ fontSize: '12px', color: isDark ? '#a1a1aa' : '#86868b', marginBottom: '48px', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                Version 2.0 — Effective December 16, 2026
              </p>

              <div className="privacy-content" style={{ display: 'flex', flexDirection: 'column', gap: '32px', color: isDark ? '#a1a1aa' : '#1d1d1f', fontSize: '15px', lineHeight: 1.7, fontWeight: 300, letterSpacing: '0.01em' }}>

                <section id="intro">
                  <p>At <strong>AXGLYNNE</strong> (operated by <strong>GLYNNE S.A.S.</strong>), enterprise information and personal data are treated as critical assets governed by strict confidentiality, least-privilege access control, architectural isolation, and data minimization.</p>
                  <p>This document serves three integrated functions: (i) our global <strong>Privacy Policy</strong>, (ii) our statutory <strong>Personal Data Processing Policy</strong> pursuant to Colombian <strong>Ley 1581 de 2012</strong> and <strong>Decree 1074 of 2015</strong>, and (iii) our enterprise <strong>Data Processing Agreement (DPA) Overview</strong> governing AI inference, QLoRA fine-tuning, and software platforms.</p>
                </section>

                <section id="corporate-scope">
                  <h2>1. Corporate Identification &amp; Scope</h2>
                  <p>The legal entity responsible for personal data processing (as Data Controller for its own operations and Data Processor for enterprise client workloads) is:</p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '16px 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li><strong>Corporate Name:</strong> GLYNNE S.A.S.</li>
                    <li><strong>Commercial Brand:</strong> AXGLYNNE</li>
                    <li><strong>Tax ID (NIT):</strong> 901966512</li>
                    <li><strong>Jurisdiction &amp; Domicile:</strong> Madrid, Cundinamarca / Bogotá, Colombia</li>
                    <li><strong>Privacy &amp; Compliance Email:</strong> <a href="mailto:gateway@axglynne.com">gateway@axglynne.com</a></li>
                    <li><strong>Telephone:</strong> +57 312 345 5328</li>
                    <li><strong>Official Website:</strong> <a href="https://axglynne.com">https://axglynne.com</a></li>
                  </ul>
                  <p>This Policy applies to all visitors, prospective customers, enterprise clients, authorized users, collaborators, and third parties interacting with AXGLYNNE websites, APIs, model gateways, fine-tuning studios, and enterprise AI deployments.</p>
                </section>

                <section id="data-categories">
                  <h2>2. Categories of Data Collected</h2>
                  <p>Depending on the contractual or operational relationship with AXGLYNNE, we process the following categories of data:</p>

                  <h3>Identification &amp; Contact Data</h3>
                  <ul style={{ paddingLeft: '20px', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <li>Full name, corporate affiliation, job title, and role.</li>
                    <li>Business email address, telephone number, and physical or fiscal address.</li>
                    <li>Identity verification records when required for statutory rights requests or enterprise onboarding.</li>
                  </ul>

                  <h3>Billing, Contractual &amp; Commercial Data</h3>
                  <ul style={{ paddingLeft: '20px', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <li>Tax identification (NIT/EIN/VAT), invoicing details, payment status, and purchase order history.</li>
                    <li>Master Service Agreements (MSAs), Statements of Work (SOWs), DPAs, and commercial correspondence.</li>
                  </ul>

                  <h3>Navigation, Technical Logs &amp; Metadata</h3>
                  <ul style={{ paddingLeft: '20px', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <li>IP addresses, user-agent strings, browser and operating system telemetry, and session timestamps.</li>
                    <li>API request metadata, latency metrics, token counts, HTTP status codes, authentication events, and security audit logs.</li>
                  </ul>

                  <h3>Collaborator &amp; Recruitment Data</h3>
                  <ul style={{ paddingLeft: '20px', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <li>Resumes, professional credentials, background verification records, and payroll/contractual data of employees and contractors.</li>
                  </ul>

                  <h3>Enterprise Client Datasets &amp; Operational Inputs</h3>
                  <ul style={{ paddingLeft: '20px', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <li>Prompts, system instructions, uploaded documents, knowledge bases, structured databases, fine-tuning datasets, and workflow telemetry submitted by enterprise clients under a service contract.</li>
                  </ul>
                </section>

                <section id="purposes-legal">
                  <h2>3. Purposes &amp; Legal Bases (Ley 1581 de 2012 &amp; Decree 1074 of 2015)</h2>
                  <p>In accordance with Colombian <strong>Ley 1581 de 2012</strong>, <strong>Decree 1377 of 2013</strong> (compiled in <strong>Decree 1074 of 2015</strong>), and international enterprise standards, GLYNNE S.A.S. distinguishes between two legal capacities:</p>

                  <h3>A. AXGLYNNE as Data Controller (Responsable del Tratamiento)</h3>
                  <p>GLYNNE S.A.S. acts as Data Controller for website visitors, commercial leads, billing contacts, and internal personnel. Processing is grounded in prior, express, and informed authorization (consent), contractual necessity, and statutory compliance for:</p>
                  <ul style={{ paddingLeft: '20px', margin: '12px 0 16px 0', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <li>Account provisioning, identity verification, billing, and tax reporting under Colombian law.</li>
                    <li>Commercial proposals, enterprise support, and service-level communications.</li>
                    <li>Platform security, fraud prevention, abuse detection, and infrastructure reliability.</li>
                  </ul>

                  <h3>B. AXGLYNNE as Data Processor (Encargado del Tratamiento)</h3>
                  <p>When enterprise clients ingest business documents, end-user records, or proprietary datasets into AXGLYNNE platforms, the Client remains the <strong>Data Controller</strong> and GLYNNE S.A.S. acts strictly as <strong>Data Processor</strong>. In this capacity, GLYNNE processes data solely on documented Client instructions to execute inference, retrieval, fine-tuning, agent orchestration, and software delivery, never for independent commercial exploitation.</p>
                </section>

                <section id="ai-training">
                  <h2>4. Customer Data Usage in AI Systems &amp; QLoRA Training</h2>
                  <p><strong>Express Non-Training Commitment:</strong> AXGLYNNE does <strong>not</strong> use enterprise client confidential data, prompts, completions, uploaded files, or proprietary datasets to train, fine-tune, or improve general-purpose or public GLYNNE foundation models—nor does it authorize third-party model providers to do so—without prior, express, written contractual authorization from the Client.</p>

                  <h3>Technical Lifecycle of Client Data in AI Workloads</h3>
                  <ul style={{ paddingLeft: '20px', margin: '16px 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li><strong>Temporary Inference Processing:</strong> Prompts, context windows, and retrieval payloads transmitted to inference endpoints are processed transiently in volatile memory (GPU VRAM / RAM) to generate responses and are not persisted in shared training corpora.</li>
                    <li><strong>Technical Logs &amp; Encrypted Backups:</strong> Minimal operational metadata (such as timestamps, latency, token consumption, error codes, and tenant identifiers) is recorded in isolated audit logs for billing, rate-limiting, and security monitoring. Where persistence is enabled by the Client (e.g., conversation history or knowledge-base storage), data resides in encrypted storage subject to scheduled backup rotation and contractual deletion.</li>
                    <li><strong>Custom QLoRA Adapters &amp; Client Ownership:</strong> When a Client contracts dedicated fine-tuning services, Client datasets are processed inside tenant-isolated environments. All resulting custom LoRA/QLoRA weights, adapter artifacts, and evaluation outputs remain the exclusive intellectual property of the Client and are never shared across tenants.</li>
                    <li><strong>Architectural Boundaries:</strong> AXGLYNNE implements strict tenant segmentation and role-based access controls, while transparently noting that no networked software environment can guarantee zero residual operational logging or absolute invulnerability against every emerging threat vector.</li>
                  </ul>
                </section>

                <section id="product-dpa">
                  <h2>5. Product-Specific Data Processing Annexes (DPA Summary)</h2>
                  <p>The following technical boundaries apply across AXGLYNNE&apos;s enterprise product suite:</p>
                  <ul style={{ paddingLeft: '20px', margin: '16px 0', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <li><strong>AX Advisor:</strong> Processes enterprise diagnostic inputs, architectural questionnaires, and strategic business context solely to generate tailored AI transformation roadmaps and executive deliverables for the requesting organization.</li>
                    <li><strong>QLoRA Studio:</strong> Processes client-supplied training corpora, validation sets, and base model configurations within isolated GPU jobs. Resulting adapter weights are encrypted at rest and accessible only to the owning tenant.</li>
                    <li><strong>Unified AI Gateway:</strong> Acts as a centralized routing, observability, and policy-enforcement layer. Logs request metadata, token usage, latency, and guardrail triggers; payload logging is configurable per tenant policy.</li>
                    <li><strong>Open-Weights Library:</strong> Serves curated, open-weight model artifacts and benchmark metadata. Standard browsing and download telemetry is collected for integrity verification and abuse prevention without ingesting client proprietary data.</li>
                    <li><strong>GLYNNE Harness &amp; SERVEXcopilot (Core Enterprise Engineering):</strong> Orchestrates multi-step deterministic workflows, tool invocations, execution sandboxes, and enterprise catalog/ERP pipelines (such as SERVEXcopilot at <code>servexcopilot.com</code>) strictly within the Client&rsquo;s authorized tenant scope.</li>
                    <li><strong>Open-Source PyPI CLIs (<code>glynne-claude-free</code>, <code>glynne-ai-offline</code>, <code>glynne-ax-fit</code>):</strong> Execute locally on the user&rsquo;s machine under the MIT License. <code>glynne-claude-free</code> routes requests locally via <code>127.0.0.1:20129</code> using the user&apos;s own API keys, <code>glynne-ai-offline</code> runs 100% without internet, and <code>glynne-ax-fit</code> audits local hardware without transmitting proprietary enterprise datasets to GLYNNE servers.</li>
                  </ul>
                </section>

                <section id="transfers-subprocessors">
                  <h2>6. International Transfers, Transmissions &amp; Subprocessors</h2>
                  <p>To deliver high-availability enterprise AI services, GLYNNE S.A.S. operates a hybrid infrastructure spanning Colombia and international jurisdictions (primarily the United States and the European Union), complying with Colombian Superintendencia de Industria y Comercio (SIC) rules under <strong>Ley 1581 de 2012</strong> and <strong>Decree 1074 of 2015</strong>:</p>
                  <ul style={{ paddingLeft: '20px', margin: '12px 0 18px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li><strong>International Transmission (<em>Transmisión</em>):</strong> When GLYNNE S.A.S. transmits personal or enterprise data to authorized subprocessors or infrastructure providers acting strictly on GLYNNE&apos;s instructions under a written Data Processing Agreement (DPA), or when an enterprise Client acts as Controller and designates GLYNNE as Processor.</li>
                    <li><strong>International Transfer (<em>Transferencia</em>):</strong> When data is transferred to an independent third-party Data Controller outside Colombia (only where authorized by the data subject, covered by an adequacy determination, or permitted under statutory exceptions in Article 26 of Ley 1581).</li>
                  </ul>

                  <h3>Core Infrastructure &amp; Authorized Subprocessors Inventory</h3>
                  <div style={{ overflowX: 'auto', margin: '16px 0' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left', lineHeight: 1.5 }}>
                      <thead>
                        <tr style={{ borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}` }}>
                          <th style={{ padding: '10px 8px' }}>Provider / Category</th>
                          <th style={{ padding: '10px 8px' }}>Function</th>
                          <th style={{ padding: '10px 8px' }}>Region</th>
                          <th style={{ padding: '10px 8px' }}>Data Categories</th>
                          <th style={{ padding: '10px 8px' }}>Model Training</th>
                          <th style={{ padding: '10px 8px' }}>Security Guarantees</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}` }}>
                          <td style={{ padding: '10px 8px' }}><strong>Dedicated GPU Providers</strong></td>
                          <td style={{ padding: '10px 8px' }}>NVIDIA H100 SXM5 bare-metal / private-cloud compute</td>
                          <td style={{ padding: '10px 8px' }}>US / EU</td>
                          <td style={{ padding: '10px 8px' }}>Inference payloads, QLoRA datasets, LoRA adapters</td>
                          <td style={{ padding: '10px 8px' }}>No (isolated job execution)</td>
                          <td style={{ padding: '10px 8px' }}>Dedicated tenant isolation, TLS 1.2/1.3, ephemeral job storage</td>
                        </tr>
                        <tr style={{ borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}` }}>
                          <td style={{ padding: '10px 8px' }}><strong>Supabase</strong></td>
                          <td style={{ padding: '10px 8px' }}>Managed PostgreSQL, RLS, Auth &amp; Vector Store</td>
                          <td style={{ padding: '10px 8px' }}>US / Global</td>
                          <td style={{ padding: '10px 8px' }}>Account IDs, metadata, vector embeddings</td>
                          <td style={{ padding: '10px 8px' }}>No</td>
                          <td style={{ padding: '10px 8px' }}>AES-256 at rest, TLS in transit, Row-Level Security (RLS)</td>
                        </tr>
                        <tr style={{ borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}` }}>
                          <td style={{ padding: '10px 8px' }}><strong>Vercel &amp; Render</strong></td>
                          <td style={{ padding: '10px 8px' }}>Web hosting, edge routing &amp; API orchestration</td>
                          <td style={{ padding: '10px 8px' }}>US / Global Edge</td>
                          <td style={{ padding: '10px 8px' }}>HTTP metadata, session tokens, API requests</td>
                          <td style={{ padding: '10px 8px' }}>No</td>
                          <td style={{ padding: '10px 8px' }}>TLS 1.3 edge encryption, SOC 2 Type II infrastructure</td>
                        </tr>
                        <tr style={{ borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}` }}>
                          <td style={{ padding: '10px 8px' }}><strong>External AI Model APIs</strong></td>
                          <td style={{ padding: '10px 8px' }}>Optional third-party frontier model routing via Gateway</td>
                          <td style={{ padding: '10px 8px' }}>US / EU</td>
                          <td style={{ padding: '10px 8px' }}>Prompts &amp; completions (only when selected)</td>
                          <td style={{ padding: '10px 8px' }}>No (Enterprise zero-training APIs)</td>
                          <td style={{ padding: '10px 8px' }}>DPA &amp; zero-training API terms with respective provider</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p><strong>Client Notice &amp; Objection Rights:</strong> Enterprise clients under an active MSA/DPA receive advance written notice of any material addition or replacement of subprocessors and retain the right to object on reasonable data-protection grounds within 15 business days of notice.</p>
                </section>

                <section id="retention-backups">
                  <h2>7. Data Retention, Deletion &amp; Backups Schedule</h2>
                  <p>AXGLYNNE enforces differentiated retention schedules by data category, aligned with operational necessity, contractual commitments, and Colombian statutory obligations (without making blanket &ldquo;zero-retention&rdquo; claims where operational logs or encrypted backups exist):</p>
                  <div style={{ overflowX: 'auto', margin: '16px 0' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left', lineHeight: 1.5 }}>
                      <thead>
                        <tr style={{ borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}` }}>
                          <th style={{ padding: '10px 8px' }}>Data Category</th>
                          <th style={{ padding: '10px 8px' }}>Retention Period</th>
                          <th style={{ padding: '10px 8px' }}>Deletion / Purge Rule</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}` }}>
                          <td style={{ padding: '10px 8px' }}><strong>Prompts &amp; Inference Outputs</strong></td>
                          <td style={{ padding: '10px 8px' }}>Transient in memory (unless session history is enabled by Client)</td>
                          <td style={{ padding: '10px 8px' }}>Cleared immediately post-inference or upon workspace/session deletion</td>
                        </tr>
                        <tr style={{ borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}` }}>
                          <td style={{ padding: '10px 8px' }}><strong>Enterprise Documents &amp; ERP/XML Inputs</strong></td>
                          <td style={{ padding: '10px 8px' }}>Active contract duration or single-job processing window</td>
                          <td style={{ padding: '10px 8px' }}>Purged within 30 calendar days of termination or verified deletion request</td>
                        </tr>
                        <tr style={{ borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}` }}>
                          <td style={{ padding: '10px 8px' }}><strong>QLoRA Datasets, Checkpoints &amp; Adapters</strong></td>
                          <td style={{ padding: '10px 8px' }}>Active QLoRA Studio workspace / contract duration</td>
                          <td style={{ padding: '10px 8px' }}>Checkpoints &amp; source JSONL purged within 30 days of deletion/termination</td>
                        </tr>
                        <tr style={{ borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}` }}>
                          <td style={{ padding: '10px 8px' }}><strong>API Keys &amp; Secrets</strong></td>
                          <td style={{ padding: '10px 8px' }}>Until revoked, rotated, or account closure</td>
                          <td style={{ padding: '10px 8px' }}>Immediate cryptographic invalidation upon revocation</td>
                        </tr>
                        <tr style={{ borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}` }}>
                          <td style={{ padding: '10px 8px' }}><strong>Technical &amp; Security Audit Logs</strong></td>
                          <td style={{ padding: '10px 8px' }}>90 to 365 days (depending on enterprise tier)</td>
                          <td style={{ padding: '10px 8px' }}>Automatic rotation or anonymization at end of window</td>
                        </tr>
                        <tr style={{ borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}` }}>
                          <td style={{ padding: '10px 8px' }}><strong>Encrypted Disaster-Recovery Backups</strong></td>
                          <td style={{ padding: '10px 8px' }}>Rolling 30 to 90-day snapshot cycle</td>
                          <td style={{ padding: '10px 8px' }}>Deleted data excluded from new backups; overwritten as snapshots expire</td>
                        </tr>
                        <tr style={{ borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.1)'}` }}>
                          <td style={{ padding: '10px 8px' }}><strong>Billing, Invoicing &amp; Tax Records</strong></td>
                          <td style={{ padding: '10px 8px' }}>10 years (Colombian Commercial Code / Law 962 of 2005)</td>
                          <td style={{ padding: '10px 8px' }}>Retained strictly for statutory tax and accounting compliance</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                <section id="security-incidents">
                  <h2>8. Information Security &amp; Incident Response</h2>
                  <p>GLYNNE S.A.S. maintains a defense-in-depth security program incorporating technical and organizational safeguards proportionate to enterprise AI risk:</p>
                  <ul style={{ paddingLeft: '20px', margin: '16px 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li><strong>Access Governance:</strong> Mandatory Multi-Factor Authentication (MFA), Role-Based Access Control (RBAC), and strict least-privilege enforcement across production infrastructure.</li>
                    <li><strong>Encryption:</strong> TLS 1.2/1.3 encryption for all data in transit and AES-256 (or equivalent industry-standard) encryption for databases, object storage, and backups at rest.</li>
                    <li><strong>Secret Management &amp; Isolation:</strong> Centralized secret vaults for API keys and credentials, paired with logical tenant isolation (row-level security, namespace separation, and dedicated GPU job sandboxing).</li>
                    <li><strong>Observability &amp; Vulnerability Management:</strong> Immutable security audit logs, continuous dependency scanning, and periodic infrastructure patching.</li>
                    <li><strong>Breach Notification Protocol:</strong> In the event of a confirmed security incident affecting personal data or confidential Client assets, AXGLYNNE will initiate containment immediately, notify affected enterprise Clients without undue delay (and within contractual SLA windows, typically 48–72 hours of confirmation), and report to the Colombian Superintendencia de Industria y Comercio (SIC) when legally required.</li>
                  </ul>
                </section>

                <section id="rights-ley1581">
                  <h2>9. Data Subject Rights &amp; Ley 1581 Procedures</h2>
                  <p>Under Article 8 of Colombian <strong>Ley 1581 de 2012</strong>, data subjects have the right to:</p>
                  <ul style={{ paddingLeft: '20px', margin: '16px 0', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <li><strong>Access (Conocer):</strong> Know, free of charge, what personal data is being processed and the conditions of its use.</li>
                    <li><strong>Update &amp; Rectification (Actualizar y Rectificar):</strong> Request correction of partial, inaccurate, incomplete, or misleading data.</li>
                    <li><strong>Suppression &amp; Revocation (Suprimir y Revocar):</strong> Request deletion of data or revoke authorization when processing violates constitutional or statutory principles and no legal or contractual duty requires retention.</li>
                    <li><strong>Proof of Authorization &amp; Complaints:</strong> Request proof of consent granted and file complaints before the Superintendencia de Industria y Comercio (SIC) after exhausting the direct claim procedure with GLYNNE S.A.S.</li>
                  </ul>

                  <h3>Statutory SLA &amp; Submission Channel</h3>
                  <p>Requests must be submitted in writing to <a href="mailto:gateway@axglynne.com">gateway@axglynne.com</a> including the data subject&apos;s full name, identification document, clear description of the request, supporting evidence (if applicable), and response contact details.</p>
                  <ul style={{ paddingLeft: '20px', margin: '12px 0', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <li><strong>Consultations (Consultas — Art. 14 Ley 1581):</strong> Answered within a maximum term of <strong>10 business days</strong> from receipt (extendable by up to 5 additional business days with prior notice).</li>
                    <li><strong>Claims (Reclamos — Art. 15 Ley 1581):</strong> Answered within a maximum term of <strong>15 business days</strong> from the day following receipt of a complete claim (extendable by up to 8 additional business days with prior notice).</li>
                  </ul>
                </section>

                <section id="sensitive-control" style={{ marginTop: '24px', paddingTop: '24px', borderTop: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0,0,0,0.1)' }}>
                  <h2>10. Sensitive Data, Minors &amp; Document Control</h2>
                  <p><strong>Sensitive Data:</strong> In accordance with Articles 5 and 6 of Ley 1581 de 2012, AXGLYNNE does not require the disclosure of sensitive data (biometric, health, political, religious, or union data) for standard platform access. Where an enterprise client processes sensitive data through AXGLYNNE infrastructure, the Client is responsible for obtaining explicit, heightened authorization from data subjects.</p>
                  <p><strong>Data of Minors:</strong> AXGLYNNE platforms are enterprise B2B services not directed at minors under 18 years of age. We do not knowingly collect personal data from minors without verifiable parental or legal guardian authorization and strict adherence to Article 7 of Ley 1581 de 2012.</p>

                  <h3>Document Control &amp; Governance</h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '16px 0 0 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li><strong>Document Version:</strong> Version 2.0</li>
                    <li><strong>Effective Date:</strong> December 16, 2026</li>
                    <li><strong>Review Schedule:</strong> Reviewed annually or upon material regulatory, architectural, or subprocessor changes.</li>
                    <li><strong>Data Protection Contact:</strong> <a href="mailto:gateway@axglynne.com">gateway@axglynne.com</a> · +57 312 345 5328</li>
                    <li><strong>Corporate Entity:</strong> GLYNNE S.A.S. (AXGLYNNE) · NIT 901966512 · <a href="https://axglynne.com">https://axglynne.com</a></li>
                  </ul>
                </section>

              </div>
            </div>

            {/* Right Spacer (Matches left sidebar width to keep text perfectly centered on screen) */}
            <div className="desktop-only-sidebar" style={{ flex: '0 0 64px', display: 'block' }}></div>

          </div>
        </div>
        <Footer />
      </BackgroundWrapper>
    </>
  );
}
