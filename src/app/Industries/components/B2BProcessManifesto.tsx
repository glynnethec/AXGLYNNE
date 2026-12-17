'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FiFileText, FiTarget, FiLayers, FiCpu,
  FiShield, FiBriefcase, FiUsers, FiActivity,
  FiTrendingUp, FiCheckCircle
} from 'react-icons/fi';
import { useTheme } from '@/lib/ThemeContext';

const CATEGORIES = ['The Premise', 'Sectors', 'GLYNNE Philosophy'];

const SECTIONS = [
  // The Premise
  { id: 'intro', title: 'The Premise', category: 'The Premise', icon: <FiTarget /> },

  // Sectors
  { id: 'finanzas', title: '01. Finance', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'legal', title: '02. Legal & Compliance', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'salud', title: '03. Healthcare', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'manufactura', title: '04. Manufacturing', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'logistica', title: '05. Logistics', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'retail', title: '06. Retail & E-commerce', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'seguros', title: '07. Insurance', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'inmobiliario', title: '08. Real Estate', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'educacion', title: '09. Education', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'rrhh', title: '10. Human Resources', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'ventas', title: '11. Sales & Commercial', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'marketing', title: '12. Marketing', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'energia', title: '13. Energy & Utilities', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'telecom', title: '14. Telecommunications', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'software', title: '15. Tech & Software', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'agro', title: '16. Agribusiness', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'industrial', title: '17. Industrial', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'banca', title: '18. Banking', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'gobierno', title: '19. Government', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'turismo', title: '20. Tourism & Hospitality', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'automocion', title: '21. Automotive', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'farma', title: '22. Pharmaceuticals', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'outsourcing', title: '23. Outsourcing', category: 'Sectors', icon: <FiBriefcase /> },
  { id: 'support', title: '24. Customer Service', category: 'Sectors', icon: <FiBriefcase /> },

  // Philosophy
  { id: 'filosofia-1', title: '25. Real-World Application', category: 'GLYNNE Philosophy', icon: <FiCpu /> },
  { id: 'filosofia-2', title: '26. What to Automate?', category: 'GLYNNE Philosophy', icon: <FiCpu /> },
  { id: 'filosofia-3', title: '27. Adaptability', category: 'GLYNNE Philosophy', icon: <FiCpu /> },
  { id: 'filosofia-4', title: '28. AI Where It Makes Sense', category: 'GLYNNE Philosophy', icon: <FiCpu /> },
  { id: 'filosofia-5', title: '29. Specific Architecture', category: 'GLYNNE Philosophy', icon: <FiCpu /> },
  { id: 'filosofia-6', title: '30. Intelligent Evolution', category: 'GLYNNE Philosophy', icon: <FiCpu /> },
  { id: 'filosofia-7', title: '31. Conclusion', category: 'GLYNNE Philosophy', icon: <FiCheckCircle /> }
];

export default function B2BProcessManifesto() {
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
        @media (max-width: 900px) {
          .desktop-only-sidebar {
            display: none !important;
          }
        }
        .methodology-article h1 {
          font-size: 36px;
          font-weight: 500;
          color: ${isDark ? '#ffffff' : '#111111'};
          letter-spacing: -0.02em;
          margin: 0 0 40px 0;
          padding-bottom: 20px;
          border-bottom: ${isDark ? '2px solid rgba(255,255,255,0.1)' : '2px solid rgba(0,0,0,0.1)'};
        }
        .methodology-article h2 {
          font-size: 28px;
          font-weight: 500;
          color: ${isDark ? '#ffffff' : '#111111'};
          letter-spacing: -0.01em;
          margin: 60px 0 20px 0;
          padding-bottom: 20px;
          border-bottom: ${isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)'};
        }
        .methodology-article h3 {
          font-size: 22px;
          font-weight: 500;
          color: ${isDark ? '#ffffff' : '#111111'};
          margin: 40px 0 16px 0;
        }
        .methodology-article p {
          margin-bottom: 24px;
          line-height: 1.7;
          color: ${isDark ? '#a1a1aa' : '#1d1d1f'};
        }
        .methodology-article ul {
          margin-bottom: 24px;
          padding-left: 20px;
        }
        .methodology-article li {
          margin-bottom: 8px;
          line-height: 1.6;
          color: ${isDark ? '#a1a1aa' : '#1d1d1f'};
        }
        .methodology-article strong {
          font-weight: 600;
          color: ${isDark ? '#ffffff' : '#111111'};
        }
        .methodology-article .workflow-step {
          display: block;
          margin: 16px 0;
          font-family: 'SF Mono', monospace;
          background: ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.03)'};
          padding: 12px 20px;
          border-radius: 8px;
          font-size: 14px;
          color: ${isDark ? '#ffffff' : '#333333'};
          border: ${isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.05)'};
        }
      `}</style>

      <div style={{
        minHeight: '100vh',
        padding: '60px 40px 80px 40px',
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

          {/* Left Column with Sticky Sidebar - Only visible within the text section */}
          <div className="desktop-only-sidebar" style={{ flex: '0 0 64px', position: 'relative' }}>
            <div style={{ position: 'sticky', top: '120px' }}>
              <aside
                onMouseEnter={() => setIsSidebarOpen(true)}
                onMouseLeave={() => setIsSidebarOpen(false)}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: isSidebarOpen ? '320px' : '64px',
                  height: 'fit-content',
                  maxHeight: 'calc(100vh - 160px)',
                  overflowY: 'auto',
                  overflowX: 'hidden',
                  backgroundColor: isDark ? 'rgba(18, 18, 22, 0.85)' : 'rgba(255, 255, 255, 0.85)',
                  backdropFilter: 'blur(30px)',
                  WebkitBackdropFilter: 'blur(30px)',
                  borderRadius: '24px',
                  padding: isSidebarOpen ? '24px 16px' : '24px 0',
                  border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(0,0,0,0.06)',
                  boxShadow: isSidebarOpen ? (isDark ? '0 24px 80px rgba(0,0,0,0.6)' : '0 24px 80px rgba(0,0,0,0.1)') : (isDark ? '0 12px 40px rgba(0,0,0,0.4)' : '0 12px 40px rgba(0,0,0,0.04)'),
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: isSidebarOpen ? 'flex-start' : 'center',
                  gap: '6px',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  zIndex: 100
                }}
              >
            {CATEGORIES.map(category => (
              <div key={category} style={{ width: '100%', marginBottom: isSidebarOpen ? '16px' : '0' }}>
                {isSidebarOpen && (
                  <div style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: isDark ? '#a1a1aa' : '#86868b',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    padding: '0 12px 8px 12px',
                    borderBottom: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.05)',
                    marginBottom: '8px'
                  }}>
                    {category}
                  </div>
                )}
                {SECTIONS.filter(s => s.category === category).map((section) => (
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
                      color: activeSection === section.id ? (isDark ? '#ffffff' : '#111111') : (isDark ? '#a1a1aa' : '#86868b'),
                      fontWeight: activeSection === section.id ? 600 : 400,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      textAlign: 'left',
                      marginBottom: !isSidebarOpen ? '8px' : '2px',
                      position: 'relative'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.color = isDark ? '#ffffff' : '#111111';
                      if (!isSidebarOpen) {
                        e.currentTarget.style.background = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)';
                      }
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.color = activeSection === section.id ? (isDark ? '#ffffff' : '#111111') : (isDark ? '#a1a1aa' : '#86868b');
                      if (!isSidebarOpen) {
                        e.currentTarget.style.background = 'transparent';
                      }
                    }}
                  >
                    {/* Dot indicator for collapsed state */}
                    {!isSidebarOpen && activeSection === section.id && (
                      <div style={{
                        position: 'absolute',
                        left: '4px',
                        width: '4px',
                        height: '4px',
                        borderRadius: '50%',
                        backgroundColor: isDark ? '#ffffff' : '#111111'
                      }} />
                    )}
                    <span style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '16px',
                      width: '24px',
                      color: activeSection === section.id ? (isDark ? '#ffffff' : '#111111') : (isDark ? '#a1a1aa' : '#86868b')
                    }}>
                      {section.icon}
                    </span>
                    <span style={{
                      opacity: isSidebarOpen ? 1 : 0,
                      width: isSidebarOpen ? 'auto' : 0,
                      overflow: 'hidden',
                      marginLeft: isSidebarOpen ? '12px' : '0',
                      whiteSpace: 'nowrap',
                      transition: 'all 0.3s ease'
                    }}>
                      {section.title}
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </aside>
        </div>
      </div>

          {/* Right Content Area - Transparent on Background Grid (85vw) */}
          <div style={{
            flex: '1',
            width: '85vw',
            maxWidth: '85vw',
            margin: '0 auto',
            backgroundColor: 'transparent',
            padding: '0 0 60px 0'
          }}>
            <article className="methodology-article" style={{ fontSize: '17px', lineHeight: 1.7, color: isDark ? '#a1a1aa' : '#1d1d1f', fontWeight: 300 }}>

              <div id="intro">
                <h1>Artificial Intelligence Applied to Real Industries</h1>

                <p>Artificial intelligence does not serve the same purpose across every industry.</p>
                <p>A financial firm does not face the same problems as a law firm. A logistics company does not operate like a healthcare organization. A factory does not need the same architecture as a professional services firm.</p>
                <p>That is why GLYNNE does not start with a technology.</p>
                <p><strong>It starts with an industry, a process, and a concrete problem.</strong></p>
                <p>The goal is to identify where an operation consumes time, requires large volumes of information, relies on repetitive decisions, or needs to connect multiple systems—and from there, build a technological infrastructure capable of automating it.</p>

                <span className="workflow-step">
                  AI can interpret information.<br />
                  Software can execute rules.<br />
                  Systems can store and query data.<br />
                  Agents can use tools.
                </span>

                <p>And GLYNNE connects all of these components within an architecture engineered specifically for each organization.</p>
              </div>

              <div id="finanzas">
                <h2>01. Finance</h2>

                <h3>The Problem</h3>
                <p>Financial organizations work with massive volumes of structured and unstructured information. Invoices, statements, receipts, contracts, transactions, requests, reports, emails, and documents must be processed constantly.</p>
                <p>A significant share of these operations still depends on people reviewing information, comparing data, classifying documents, checking conditions, and manually entering results into different systems. This creates repetitive work and multiple points where errors can occur.</p>

                <h3>Where Can GLYNNE Intervene?</h3>
                <p>GLYNNE can build an infrastructure that connects:</p>

                <span className="workflow-step">
                  Documents → financial systems → rules → AI → automation → audit
                </span>

                <p>For example, an invoice can enter the ecosystem automatically. The system identifies the document, extracts and structures the data, compares it against existing records, checks rules, queries the ERP, and flags inconsistencies.</p>

                <p>Depending on the configured conditions, it can:</p>
                <ul>
                  <li>record the information;</li>
                  <li>request approval;</li>
                  <li>classify the expense;</li>
                  <li>trigger an alert;</li>
                  <li>send information to another system;</li>
                  <li>or halt the process.</li>
                </ul>

                <h3>Where Does AI Add Value?</h3>
                <p>AI can be used to understand information that would traditionally require human reading. It can help interpret documents, classify transactions, extract fields, detect patterns, summarize reports, analyze requests, flag anomalies for review, and generate explanations or reports.</p>
                <p>Meanwhile, critical financial rules remain in software.</p>

                <span className="workflow-step">
                  AI interprets.<br />
                  The system validates.<br />
                  The infrastructure governs.
                </span>

                <h3>Why Is It a Strong Fit?</h3>
                <p>Because finance combines three elements particularly suited to an intelligent architecture:</p>
                <p><strong>high volume of information + repetitive processes + clearly definable rules.</strong></p>
                <p>This makes it possible to use AI where ambiguity and interpretation exist, while software maintains control over deterministic operations.</p>
              </div>

              <div id="legal">
                <h2>02. Legal & Compliance Services</h2>

                <h3>The Problem</h3>
                <p>Law firms work primarily with information. Contracts, lawsuits, case files, case law, communications, corporate documents, regulations, and multiple file revisions can turn into massive volumes of information that are difficult to manage manually.</p>
                <p>The challenge is not just finding documents—it is understanding them in context.</p>

                <h3>How Would GLYNNE Approach It?</h3>
                <p>GLYNNE can build a legal ecosystem where documents are processed and structured. For example:</p>

                <span className="workflow-step">
                  Document → Extraction → Classification → Indexing → Contextual Search → Analysis → Professional Review
                </span>

                <p>The system can identify: parties, dates, obligations, clauses, references, potential risks for review, inconsistencies, relationships between documents, and relevant elements according to the configured workflow.</p>

                <h3>Where Does AI Step In?</h3>
                <p>AI can act as a document analysis layer. It can help summarize documents, locate information, compare versions, classify case files, extract clauses, prepare drafts, organize records, and answer questions using authorized sources.</p>
                <p>However, GLYNNE designs the architecture so that the model never has indiscriminate access to all case files. A lawyer can access specific matters. An agent can access only the required documentation. A process can query only an authorized source. This ensures AI operates within strict boundaries.</p>

                <h3>Why Is It a Strong Fit?</h3>
                <p>Because legal work involves a heavy component of:</p>
                <p><strong>reading + analysis + search + comparison + information organization.</strong></p>
                <p>AI can reduce repetitive information-processing work and allow professionals to focus more time on legal analysis and decisions requiring professional judgment. AI does not replace legal judgment. <strong>It expands the technological capacity around it.</strong></p>
              </div>

              <div id="salud">
                <h2>03. Healthcare</h2>

                <h3>The Problem</h3>
                <p>Healthcare generates enormous amounts of information. Medical records, administrative documents, orders, lab results, communications, appointments, and disparate systems can form complex ecosystems. The difficulty lies in integrating information without compromising privacy, security, or professional accountability.</p>

                <h3>How Can GLYNNE Intervene?</h3>
                <p>GLYNNE can design dedicated layers for administrative management, document classification, scheduling, request processing, information organization, communication automation, internal workflow management, and operational analytics.</p>

                <span className="workflow-step">
                  Patient Request → Classification → Process Identification → Authorized Data Query → Automation → Response or Escalation
                </span>

                <h3>Where Does AI Add Value?</h3>
                <p>It can help interpret language, classify documents, organize information, and assist specific administrative workflows.</p>
                <p>In clinical settings, any use of AI must incorporate strict controls, professional validation, privacy, security, and regulatory compliance. GLYNNE designs the architecture to clearly separate:</p>

                <span className="workflow-step">
                  clinical information<br />
                  (from)<br />
                  administrative processes<br />
                  (and)<br />
                  AI capabilities
                </span>

                <h3>Why Is It a Strong Fit?</h3>
                <p>Because there are numerous repetitive administrative processes that require information processing and cross-system coordination. The opportunity is not to let AI make unchecked medical decisions—it is to build infrastructure that <strong>automates what can be automated while keeping sensitive decisions under professional supervision.</strong></p>
              </div>

              <div id="manufactura">
                <h2>04. Manufacturing</h2>

                <h3>The Problem</h3>
                <p>A factory can run multiple systems simultaneously: ERP, inventory, production, maintenance, quality, suppliers, and logistics. When these systems are not properly connected, much of the information must be reviewed and transferred manually.</p>

                <h3>How Would GLYNNE Approach It?</h3>
                <p>GLYNNE can build an architecture that connects:</p>

                <span className="workflow-step">
                  Production ↔ Inventory ↔ Maintenance ↔ Quality ↔ ERP ↔ Logistics
                </span>

                <p>Events in one system can automatically trigger actions in another. For example: a production order changes status → the system updates inventory → a material requirement is detected → availability is checked → an alert or purchase request is generated → the workflow continues automatically according to configured rules.</p>

                <h3>Where Does AI Add Value?</h3>
                <p>AI can help analyze incidents, reports, historical data, operational patterns, technical documentation, requests, and anomalies. It can also support predictive workflows when sufficient data and appropriate models are available.</p>

                <h3>Why Is It a Strong Fit?</h3>
                <p>Because manufacturing generates structured processes, constant events, and large volumes of data—allowing you to combine <strong>deterministic automation + intelligent analysis + connected systems.</strong></p>
              </div>

              <div id="logistica">
                <h2>05. Logistics & Transportation</h2>
                <h3>The Problem</h3>
                <p>Logistics is a chain of decisions: orders, inventory, routes, vehicles, suppliers, warehouses, timelines, incidents, and customers. A small delay can cascade across multiple downstream stages.</p>

                <h3>How Would GLYNNE Approach It?</h3>
                <p>GLYNNE can build a system that connects every stage:</p>

                <span className="workflow-step">
                  Order Received → Validation → Inventory → Assignment → Transport → Tracking → Delivery → Confirmation
                </span>

                <p>Each event can automatically update the next component.</p>

                <h3>Where Does AI Step In?</h3>
                <p>It can analyze incidents, customer inquiries, historical patterns, logistics data, order classification, priorities, documentation, and operational signals.</p>
                <p>An agent can receive an incident and use tools to check order status, verify details, and trigger the appropriate action—without needing direct access to the entire infrastructure, only to specific scoped tools.</p>

                <h3>Why Is It a Strong Fit?</h3>
                <p>Because logistics means coordinating multiple systems and decisions. Combining automation, integration, and intelligent analysis reduces the manual intervention required to keep operations running.</p>
              </div>

              <div id="retail">
                <h2>06. Retail & E-Commerce</h2>
                <h3>The Problem</h3>
                <p>A retail business must coordinate customers, products, inventory, orders, payments, logistics, and support. When these systems are disconnected, teams end up acting as intermediaries between platforms.</p>

                <h3>How Would GLYNNE Approach It?</h3>
                <p>GLYNNE can connect:</p>

                <span className="workflow-step">
                  Customer → E-commerce → Inventory → Orders → Logistics → Billing → Support
                </span>
                <p>The architecture enables one event to automatically trigger downstream processes.</p>

                <h3>Applied AI</h3>
                <p>AI can assist with inquiry classification, automated support, behavioral analysis, recommendations, review processing, product analysis, issue triage, content generation, and internal assistance.</p>

                <h3>Why?</h3>
                <p>Because commerce generates massive volumes of interactions and repetitive operations. AI can interpret much of that information while software governs the transactions.</p>
              </div>

              <div id="seguros">
                <h2>07. Insurance</h2>
                <h3>The Problem</h3>
                <p>Insurers process high volumes of documents, claims, policies, communications, and data. Many workflows require cross-checking multiple sources before moving forward.</p>

                <h3>GLYNNE Can Build</h3>
                <p>A system where:</p>
                <span className="workflow-step">
                  Request → Documents → Extraction → Validation → Rules → Analysis → Escalation or Automation
                </span>
                <p>AI can interpret documentation and extract relevant information, while the software engine enforces the corresponding business rules.</p>

                <h3>Why?</h3>
                <p>Because insurance combines large information volumes with highly structured processes—a scenario where separating AI from business rules is especially critical.</p>
              </div>

              <div id="inmobiliario">
                <h2>08. Real Estate & Construction</h2>
                <h3>The Problem</h3>
                <p>Construction and real estate combine contracts, blueprints, budgets, suppliers, materials, clients, schedules, and documentation—often scattered across multiple stakeholders.</p>

                <h3>How Would GLYNNE Approach It?</h3>
                <p>GLYNNE can build a platform that connects:</p>
                <span className="workflow-step">
                  Project → documentation → suppliers → budget → materials → schedule → progress → incidents → clients
                </span>
                <p>AI can interpret documents, summarize progress, classify incidents, and help locate information, while software governs statuses, permissions, budgets, and workflows.</p>
              </div>

              <div id="educacion">
                <h2>09. Education</h2>
                <h3>The Problem</h3>
                <p>Educational institutions manage students, faculty, documents, assessments, communications, schedules, and administrative workflows—many of them repetitive.</p>

                <h3>GLYNNE Can Automate</h3>
                <p>Requests, communications, document classification, administrative workflows, report generation, information management, scheduling, and internal assistance.</p>
                <p>AI can interpret inquiries and help organize information, while the institution retains full control over data and decisions.</p>
              </div>

              <div id="rrhh">
                <h2>10. Human Resources</h2>
                <h3>The Problem</h3>
                <p>HR constantly receives requests, documents, and questions: PTO, hiring, medical leave, documentation, benefits, internal policies, and employee inquiries.</p>

                <h3>GLYNNE Can Build</h3>
                <p>An ecosystem where an employee initiates a request and the system automatically determines:</p>
                <span className="workflow-step">
                  which process applies → what data is needed → which system to query → which rules apply → what action to execute → whether human approval is required
                </span>

                <h3>Applied AI</h3>
                <p>It can interpret natural-language requests. For example: <em>“I need to know how many vacation days I have available.”</em> The agent can invoke a dedicated tool to look up that information without needing access to the entire employee database.</p>
              </div>

              <div id="ventas">
                <h2>11. Sales & Commercial Development</h2>
                <h3>The Problem</h3>
                <p>Commercial teams receive information across multiple channels: email, WhatsApp, CRM, forms, meetings, documents, and proposals. The challenge is turning that information into action.</p>

                <h3>GLYNNE Can Build</h3>
                <span className="workflow-step">
                  Lead → Classification → Enrichment → CRM → Priority → Follow-up → Proposal → Conversion
                </span>
                <p>AI can analyze conversations and inquiries. Software automatically updates the CRM. One agent can draft a proposal using authorized data, while another prepares follow-up.</p>
              </div>

              <div id="marketing">
                <h2>12. Marketing</h2>
                <p>Marketing produces and analyzes massive amounts of data: campaigns, customers, outcomes, content, audiences, interactions, and metrics.</p>
                <p>GLYNNE can build an infrastructure that integrates these sources to automate classification, analysis, reporting, content generation, segmentation, tracking, and data processing. AI analyzes while software controls publishing and metrics.</p>
              </div>

              <div id="energia">
                <h2>13. Energy & Utilities</h2>
                <p>Energy companies manage physical infrastructure, consumption, maintenance, customers, and large volumes of telemetry data.</p>
                <span className="workflow-step">
                  Sensors → data → operating systems → analytics → alerts → actions
                </span>
                <p>AI can analyze patterns and help detect anomalies, while deterministic systems maintain control over critical operations.</p>
              </div>

              <div id="telecom">
                <h2>14. Telecommunications</h2>
                <p>Telecom providers operate massive infrastructure and handle huge volumes of requests. A single incident can trigger thousands of customer interactions.</p>
                <p>GLYNNE can automate incident classification, support, request analysis, ticket management, assisted diagnostics, documentation, and communication. An agent can interpret a request and use tools to query internal systems.</p>
              </div>

              <div id="software">
                <h2>15. Technology & Software Companies</h2>
                <p>Even software companies have manual processes: support, QA, DevOps, documentation, sales, onboarding, analytics, and incident response.</p>
                <p>GLYNNE can become an internal automation layer:</p>
                <span className="workflow-step">
                  GitHub → tickets → documentation → monitoring → databases → agents → automation
                </span>
                <p>AI can help analyze incidents, documentation, and code, while tools strictly control which operations it can execute.</p>
              </div>

              <div id="agro">
                <h2>16. Natural Resources & Agribusiness</h2>
                <p>Agribusiness combines weather data, production, inventory, logistics, suppliers, and physical field operations.</p>
                <p>GLYNNE can integrate production, inventory, logistics, sensor, and administrative systems. AI helps interpret data and spot patterns, while the infrastructure turns those insights into alerts and operational workflows.</p>
              </div>

              <div id="industrial">
                <h2>17. Energy, Oil & Industrial Sectors</h2>
                <p>Industrial operations generate vast amounts of data and require strict procedures. Automation must be engineered carefully because certain operations carry significant physical or financial consequences.</p>
                <p>GLYNNE can support analysis, documentation, maintenance, reporting, and monitoring—where AI helps interpret information while deterministic systems retain control over critical operations.</p>
              </div>

              <div id="banca">
                <h2>18. Banking & Financial Services</h2>
                <p>While it shares traits with corporate finance, banking has an additional defining factor: <strong>scale.</strong> Thousands or millions of operations execute continuously.</p>
                <p>GLYNNE designs layers for automation, classification, customer service, anomaly detection, and orchestration. At scale, even small improvements in repetitive processes yield major operational gains—all under rigorous security and compliance controls.</p>
              </div>

              <div id="gobierno">
                <h2>19. Government & Public Administration</h2>
                <p>Public-sector organizations handle massive volumes of requests, documents, and procedures. GLYNNE helps build systems for document management, administrative automation, and public case tracking. AI interprets requests, while the infrastructure governs which data may be used.</p>
              </div>

              <div id="turismo">
                <h2>20. Hospitality & Tourism</h2>
                <p>The tourism industry combines reservations, guests, rooms, suppliers, payments, and communications.</p>
                <p>GLYNNE connects these systems. An agent interprets a customer request. The system checks availability. Business rules determine what can be offered. The platform logs the transaction, and the customer receives an immediate, tailored response.</p>
              </div>

              <div id="automocion">
                <h2>21. Automotive</h2>
                <p>Automotive operations span production, inventory, maintenance, sales, service, warranties, suppliers, and logistics. GLYNNE builds an architecture that connects these workflows: AI analyzes documentation and incidents, while software controls inventory and rules.</p>
              </div>

              <div id="farma">
                <h2>22. Pharmaceuticals</h2>
                <p>Pharma operates with documentation, research, manufacturing, distribution, and regulatory processes. GLYNNE supports traceability, document management, and internal automation—always adhering to strict compliance frameworks.</p>
              </div>

              <div id="outsourcing">
                <h2>23. Human Resources & Outsourcing</h2>
                <p>Organizations managing large workforces or outsourced operations often handle hundreds of repetitive workflows.</p>
                <span className="workflow-step">
                  Employee → request → validation → rules → system → approval → execution → traceability
                </span>
                <p>Scale turns seemingly small processes into massive operational workloads.</p>
              </div>

              <div id="support">
                <h2>24. Contact Centers & Customer Service</h2>
                <h3>The Problem</h3>
                <p>Support teams constantly receive repetitive questions. Yet not all requests are alike: some require information, others require an operation, and others require a human.</p>

                <h3>GLYNNE Differentiates Each Scenario</h3>
                <ul>
                  <li><strong>informational</strong> → respond.</li>
                  <li><strong>operational</strong> → invoke a tool.</li>
                  <li><strong>complex</strong> → gather context and escalate.</li>
                  <li><strong>sensitive</strong> → pause automation and request human intervention.</li>
                </ul>
                <p>AI interprets intent. Software controls the operation. Humans step in when appropriate. This elevates a basic chatbot into a system capable of <strong>understanding and operating inside an enterprise architecture</strong>.</p>
              </div>

              <div id="filosofia-1">
                <h2>25. GLYNNE’s Real Application Is Not a Single Industry</h2>
                <p>Although GLYNNE applies across many sectors, there is a common thread. It is not about finding industries where “AI is trendy.”</p>
                <p>It is about finding processes where there is a combination of:</p>
                <span className="workflow-step">
                  information * rules * repetition * systems * decisions * actions
                </span>
                <p>Wherever these elements exist, there is an opportunity to build an intelligent architecture.</p>
              </div>

              <div id="filosofia-2">
                <h2>26. How Does GLYNNE Determine What to Automate?</h2>
                <p>GLYNNE classifies each process according to its characteristics:</p>
                <ul>
                  <li><strong>Level 01 — Deterministic Automation:</strong> Fully defined processes. Automated purely through software.</li>
                  <li><strong>Level 02 — Assisted Automation:</strong> The system executes most of the process, but requires human input.</li>
                  <li><strong>Level 03 — Artificial Intelligence:</strong> AI interprets information, classifies, analyzes, or recommends.</li>
                  <li><strong>Level 04 — Agents:</strong> AI invokes tools to execute authorized actions.</li>
                  <li><strong>Level 05 — Governed Autonomous Systems:</strong> Multiple components work in coordination with rules, permissions, supervision, and escalation.</li>
                </ul>
                <p>Not every process needs to reach level five. The right architecture is the one that applies <strong>the right level to each problem.</strong></p>
              </div>

              <div id="filosofia-3">
                <h2>27. Why Can GLYNNE Adapt Across Different Industries?</h2>
                <p>Because GLYNNE does not sell a single prepackaged automation. It builds infrastructure. The same philosophy applies across organizations:</p>

                <span className="workflow-step">
                  Audit → Understand → Design → Build → Integrate → Automate → Incorporate AI → Govern → Measure → Evolve
                </span>

                <p>What changes is the specific architecture. In finance, it is transactions; in legal, documents; in logistics, events. Yet the architectural principle remains constant.</p>
              </div>

              <div id="filosofia-4">
                <h2>28. The Goal Is Not to Put AI Everywhere</h2>
                <p>GLYNNE does not place artificial intelligence into every process just because it is possible. It determines <strong>where it actually makes sense</strong>.</p>
                <ul>
                  <li>If an operation can be solved with a rule: <strong>software.</strong></li>
                  <li>If it needs language interpretation: <strong>AI.</strong></li>
                  <li>If it needs to query information: <strong>tool.</strong></li>
                  <li>If it needs a sensitive decision: <strong>human supervision.</strong></li>
                  <li>If it needs coordination: <strong>orchestration.</strong></li>
                  <li>If it needs data: <strong>infrastructure.</strong></li>
                  <li>If it needs traceability: <strong>observability.</strong></li>
                </ul>
                <p>This separation makes it possible to build systems that are more efficient, controllable, and maintainable.</p>
              </div>

              <div id="filosofia-5">
                <h2>29. A Different Architecture for Every Problem</h2>
                <p>A business does not simply need “an AI.” It needs an architecture. It may require:</p>
                <ul>
                  <li><strong>Frontend</strong> to interact with the system.</li>
                  <li><strong>Backend</strong> to execute business logic.</li>
                  <li><strong>Database</strong> to manage information.</li>
                  <li><strong>APIs</strong> to connect systems.</li>
                  <li><strong>Microservices</strong> to decouple capabilities.</li>
                  <li><strong>AI Layer</strong> to interpret information.</li>
                  <li><strong>Agent Layer</strong> to execute tools.</li>
                  <li><strong>Security Layer</strong> to control access.</li>
                  <li><strong>Integration Layer</strong> to connect infrastructure.</li>
                  <li><strong>Observability Layer</strong> to log and analyze.</li>
                </ul>
                <p>GLYNNE combines these layers according to each enterprise’s real needs.</p>
              </div>

              <div id="filosofia-6">
                <h2>30. From Traditional Industry to Intelligent Ecosystem</h2>
                <p>The transformation can be represented simply:</p>

                <h3>Traditional Enterprise</h3>
                <span className="workflow-step">
                  People → Isolated Tools → Manual Processes → Scattered Information → Decisions → Actions
                </span>

                <h3>Enterprise Evolved with GLYNNE</h3>
                <span className="workflow-step">
                  People → Technology Ecosystem → Structured Data → Software → Automation → AI → Agents → Tools → Rules → Supervision → Traceability → Evolution
                </span>

                <p>The difference is not merely using artificial intelligence. It is building an infrastructure where that intelligence can operate in a controlled way.</p>
              </div>

              <div id="filosofia-7">
                <h2>31. GLYNNE Does Not Automate Companies. It Automates What Makes a Company Run.</h2>
                <p>Every organization has processes that can evolve. Some are administrative. Others are financial. Others are operational. GLYNNE studies each one and determines how to turn it into a system.</p>
                <p>Because real automation is not about adding a button that says: <strong>“Use AI.”</strong></p>
                <p>It is about redesigning how information enters, is processed, validated, transformed, and ultimately produces an action. That is the point where artificial intelligence stops being an isolated tool—and begins becoming infrastructure.</p>

                <div style={{
                  marginTop: '80px',
                  padding: '40px',
                  backgroundColor: isDark ? 'rgba(255, 255, 255, 0.04)' : '#f5f5f7',
                  borderRadius: '16px',
                  border: isDark ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0,0,0,0.05)'
                }}>
                  <h2 style={{ margin: '0 0 24px 0', border: 'none', padding: 0, color: isDark ? '#ffffff' : '#111111' }}>AXGLYNNE</h2>
                  <p style={{ fontWeight: 500, fontSize: '18px', color: isDark ? '#ffffff' : '#111111' }}>
                    We understand the industry.<br />
                    We audit the process.<br />
                    We design the architecture.<br />
                    We build the infrastructure.<br />
                    We integrate the systems.<br />
                    We automate operations.<br />
                    We incorporate intelligence.<br />
                    We govern every interaction.<br />
                    And we build the ecosystem the enterprise needs to evolve.
                  </p>
                  <p style={{ color: isDark ? '#a1a1aa' : '#1d1d1f' }}>Because every industry has different problems. Yet they all share one thing in common: <strong>processes that can work better.</strong></p>
                  <p style={{ color: isDark ? '#a1a1aa' : '#1d1d1f' }}>GLYNNE turns those processes into technological systems capable of understanding information, executing operations, connecting infrastructure, and using artificial intelligence under strict control.</p>
                  <p style={{ fontSize: '20px', fontWeight: 500, color: isDark ? '#ffffff' : '#111111', marginTop: '32px' }}>
                    We do not build an AI for your company.<br />
                    We build the infrastructure where AI can work for your company.
                  </p>
                </div>
              </div>

            </article>
          </div>

        </div>
      </div>
    </>
  );
}
