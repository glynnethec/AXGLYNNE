'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FiFileText, FiTarget, FiLayers, FiCpu,
  FiShield, FiBriefcase, FiUsers, FiActivity,
  FiTrendingUp, FiCheckCircle, FiZap
} from 'react-icons/fi';

import { useTheme } from '@/lib/ThemeContext';

const SECTIONS = [
  { id: 'intro', title: 'Introduction', icon: <FiFileText /> },
  { id: 'audit', title: '1. Foundations & Audit', icon: <FiTarget /> },
  { id: 'architecture', title: '2. Architecture & Ecosystem', icon: <FiLayers /> },
  { id: 'finetuning', title: '3. Fine-Tuning & QLoRA', icon: <FiZap /> },
  { id: 'rules', title: '4. Rules & Artificial Intelligence', icon: <FiCpu /> },
  { id: 'infrastructure', title: '5. Operations & Control', icon: <FiShield /> },
  { id: 'industries', title: '6. Specific Industries', icon: <FiBriefcase /> },
  { id: 'agents', title: '7. Agents & Orchestration', icon: <FiUsers /> },
  { id: 'metrics', title: '8. Observability & Scalability', icon: <FiActivity /> },
  { id: 'control', title: '9. Evolution & Migration', icon: <FiTrendingUp /> },
  { id: 'conclusion', title: '10. From Human to Intelligent Process', icon: <FiCheckCircle /> }
];

export default function MethodologyManifesto() {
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
        }
        .methodology-article ul {
          margin-bottom: 24px;
          padding-left: 20px;
        }
        .methodology-article li {
          margin-bottom: 8px;
        }
        .methodology-article strong {
          font-weight: 500;
          color: ${isDark ? '#ffffff' : '#111111'};
        }
        .methodology-article .workflow-step {
          display: block;
          margin: 12px 0;
          font-family: monospace;
          background: ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.03)'};
          color: ${isDark ? '#ffffff' : '#111111'};
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 14px;
        }
      `}</style>

      <div style={{
        minHeight: '100vh',
        padding: '48px 40px 80px 40px',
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

          {/* Left Spacer - Reserves space for the fixed sidebar */}
          <div className="desktop-only-sidebar" style={{ flex: '0 0 54px' }}></div>

          {/* Fixed Island Sidebar - Expands on hover */}
          <aside
            className="desktop-only-sidebar"
            onMouseEnter={() => setIsSidebarOpen(true)}
            onMouseLeave={() => setIsSidebarOpen(false)}
            style={{
              position: 'fixed',
              top: '50%',
              left: '24px',
              transform: 'translateY(-50%)',
              width: isSidebarOpen ? '276px' : '54px',
              height: 'fit-content',
              maxHeight: 'calc(100vh - 140px)',
              overflowY: 'auto',
              overflowX: 'hidden',
              backgroundColor: isDark ? 'rgba(10, 10, 14, 0.86)' : 'rgba(255, 255, 255, 0.88)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderRadius: '18px',
              padding: isSidebarOpen ? '16px 12px' : '14px 0',
              border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(0,0,0,0.08)',
              boxShadow: isSidebarOpen
                ? (isDark ? '0 24px 64px rgba(0,0,0,0.65)' : '0 24px 64px rgba(0,0,0,0.12)')
                : (isDark ? '0 10px 32px rgba(0,0,0,0.45)' : '0 10px 32px rgba(0,0,0,0.06)'),
              display: 'flex',
              flexDirection: 'column',
              alignItems: isSidebarOpen ? 'stretch' : 'center',
              gap: '4px',
              transition: 'all 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
              zIndex: 100,
            }}
          >
            {isSidebarOpen && (
              <div
                style={{
                  fontFamily: "'SF Mono', Monaco, 'Courier New', monospace",
                  fontSize: '10px',
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: isDark ? '#71717a' : '#71717a',
                  padding: '2px 10px 8px 10px',
                  borderBottom: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.06)',
                  marginBottom: '4px',
                  whiteSpace: 'nowrap',
                }}
              >
                METHODOLOGY // INDEX
              </div>
            )}
            {SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  title={!isSidebarOpen ? section.title : ''}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: isSidebarOpen ? 'flex-start' : 'center',
                    width: isSidebarOpen ? '100%' : '38px',
                    minHeight: '38px',
                    border: isActive
                      ? (isDark ? '1px solid rgba(255,255,255,0.14)' : '1px solid rgba(0,0,0,0.08)')
                      : '1px solid transparent',
                    padding: isSidebarOpen ? '8px 10px' : '0',
                    borderRadius: '10px',
                    fontSize: '12.5px',
                    fontWeight: isActive ? 500 : 400,
                    color: isActive
                      ? (isDark ? '#ffffff' : '#111111')
                      : (isDark ? '#a1a1aa' : '#6b7280'),
                    backgroundColor: isActive
                      ? (isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)')
                      : 'transparent',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseOver={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = isDark ? '#ffffff' : '#111111';
                      e.currentTarget.style.backgroundColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.03)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.color = isDark ? '#a1a1aa' : '#6b7280';
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                >
                  <span style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '15px',
                    flexShrink: 0,
                    marginRight: isSidebarOpen ? '10px' : '0',
                    transition: 'margin 0.25s ease',
                  }}>
                    {section.icon}
                  </span>

                  <span style={{
                    opacity: isSidebarOpen ? 1 : 0,
                    width: isSidebarOpen ? 'auto' : 0,
                    overflow: 'hidden',
                    transition: 'opacity 0.2s ease, width 0.25s ease',
                    textAlign: 'left',
                    lineHeight: 1.35,
                  }}>
                    {section.title}
                  </span>
                </button>
              );
            })}
          </aside>

          {/* Content Container (Perfectly Centered) */}
          <div style={{
            flex: '1',
            maxWidth: '800px',
            margin: '0 auto',
            padding: '0 0 80px 0',
          }}>

            {/* Hero Section */}
            <div style={{ textAlign: 'left', marginBottom: '80px', marginTop: '120px' }}>
              <div style={{ fontSize: '11px', letterSpacing: '0.2em', fontWeight: 600, color: isDark ? '#a1a1aa' : '#86868b', textTransform: 'uppercase', marginBottom: '24px' }}>
                Our Methodology
              </div>
              <h1 style={{
                fontSize: 'clamp(32px, 5vw, 48px)',
                fontWeight: 400,
                color: isDark ? '#ffffff' : '#111111',
                letterSpacing: '-0.02em',
                lineHeight: 1.1,
                maxWidth: '800px',
                margin: '0 0 32px 0'
              }}>
                How GLYNNE Transforms Enterprise Processes into Intelligent Technology Ecosystems
              </h1>
            </div>

            <article className="methodology-article" style={{ fontSize: '18px', fontWeight: 300, color: isDark ? '#e4e4e7' : '#333333', lineHeight: 1.6 }}>

              <section id="intro">
                <p>Enterprises do not simply need to bolt on artificial intelligence.</p>
                <p>They need to <strong>transform how their processes operate</strong>.</p>
                <p>In many organizations, a major share of daily operations still depends on emails, spreadsheets, scattered files, disconnected systems, manual steps, repetitive decisions, human validations, and vast amounts of information that must constantly be interpreted by different people.</p>
                <p>The problem is not always the absence of technology.</p>
                <p>In many cases, the problem is that existing technology was never designed to work as an ecosystem.</p>
                <p>GLYNNE starts from a different premise:</p>
                <p>
                  <strong>before automating, we understand how the enterprise works.<br />
                    before introducing AI, we design the infrastructure that must govern it.<br />
                    before allowing a model to make a decision, we define exactly what it can know, what it can do, and under what conditions it can do it.</strong>
                </p>
                <p>In this way, GLYNNE does not merely layer artificial intelligence onto an existing process.</p>
                <p><strong>It builds the technological infrastructure required to turn that process into a digital system capable of operating, analyzing, deciding, executing, and evolving.</strong></p>
              </section>

              <section id="audit">
                <h2>01. Understand the Business Before Building</h2>
                <p>Every company has a distinct structure.</p>
                <p>Even two organizations in the same industry can operate in completely different ways.</p>
                <p>That is why GLYNNE does not start by asking:</p>
                <p><strong>“Which artificial intelligence model can we use?”</strong></p>
                <p>It starts by asking:</p>
                <p><strong>“How does this process actually work?”</strong></p>
                <p>The first step is to study how the organization currently operates.</p>
                <p>This means identifying:</p>
                <ul>
                  <li>how information enters;</li>
                  <li>where data originates;</li>
                  <li>who participates at each stage;</li>
                  <li>what decisions must be made;</li>
                  <li>what rules exist;</li>
                  <li>what tools teams use;</li>
                  <li>which systems store information;</li>
                  <li>what information is duplicated;</li>
                  <li>where manual tasks exist;</li>
                  <li>where errors appear;</li>
                  <li>which activities depend on human expertise;</li>
                  <li>which processes require approval;</li>
                  <li>what events trigger new actions;</li>
                  <li>which systems need to communicate;</li>
                  <li>what information must remain restricted;</li>
                  <li>and where the operation loses time, accuracy, or traceability.</li>
                </ul>
                <p>GLYNNE translates this information into a technical representation of the process.</p>
                <p>The goal is not merely to document it.</p>
                <p>The goal is to <strong>understand it as a system</strong>.</p>

                <h2>02. Audit the Process</h2>
                <p>Once the operation is understood, GLYNNE conducts a technical and functional audit.</p>
                <p>This audit reveals the gap between:</p>
                <p><strong>how the process should work</strong> and <strong>how it actually works today.</strong></p>
                <p>Problems that often remain hidden for years surface here.</p>
                <p>A process can appear efficient simply because employees have learned to work around its limitations.</p>
                <p>One person downloads a file. Another modifies it. A third validates the data. Then someone sends an email. Another person copies the data into a system. A manager reviews the information again. Finally, someone makes a decision.</p>
                <p>From a human perspective, it may look like normal operations.</p>
                <p>From a technological perspective, it represents a chain of multiple friction points.</p>
                <p>GLYNNE identifies these dependencies and determines which activities can become software, which need automation, which can be assisted by AI, and which must remain under human control.</p>
              </section>

              <section id="architecture">
                <h2>03. Turn the Business Process into Architecture</h2>
                <p>After understanding and auditing the process, GLYNNE begins building the architecture.</p>
                <p>This is where a fundamental transformation takes place.</p>
                <p>The process stops being viewed as a sequence of tasks performed by people and becomes a <strong>technology ecosystem composed of services, data, rules, interfaces, integrations, and intelligent mechanisms</strong>.</p>
                <p>Depending on the organization’s needs, the architecture can incorporate different components:</p>
                <ul>
                  <li>web applications and internal applications;</li>
                  <li>APIs and microservices;</li>
                  <li>databases and authentication systems;</li>
                  <li>document storage and processing queues;</li>
                  <li>event-driven systems;</li>
                  <li>integrations with ERP, CRM, and accounting systems;</li>
                  <li>communication platforms (email, WhatsApp);</li>
                  <li>cloud services and search engines;</li>
                  <li>analytics systems;</li>
                  <li>machine learning models and AI agents;</li>
                  <li>observability systems and security layers.</li>
                </ul>
                <p>Not every company needs the same components.</p>
                <p>That is why the infrastructure is engineered <strong>tailored to the process</strong>.</p>

                <h2>04. Build the Technology Ecosystem</h2>
                <p>GLYNNE does not aim to indiscriminately replace all existing systems.</p>
                <p>An enterprise may have years of data, infrastructure, applications, and processes in production.</p>
                <p>The objective is to determine what should be kept, what should be connected, what should be modernized, and what should be rebuilt.</p>
                <p>GLYNNE can act as a technological layer that connects different parts of an organization. For example:</p>
                <span className="workflow-step">ERP → GLYNNE → Process Engine → AI → Operating System</span>
                <span className="workflow-step">CRM → API → GLYNNE → Specialized Agent → CRM</span>
                <span className="workflow-step">Email → Controlled Ingestion → Classification → Decision Engine → Enterprise System</span>
                <p>In this way, GLYNNE becomes an orchestration layer between existing systems and new intelligent capabilities. The enterprise does not necessarily need to abandon its infrastructure—it can start building on top of it.</p>

                <h2>05. Centralize and Structure Information</h2>
                <p>Automation cannot be accurate if data is disorganized.</p>
                <p>Therefore, a core part of the architecture consists of defining how information is acquired, transformed, stored, and used.</p>
                <p>GLYNNE establishes dedicated data structures for each process.</p>

                <h3>Customer Data</h3>
                <span className="workflow-step">identification → history → products → transactions → requests → behavior</span>

                <h3>Operational Data</h3>
                <span className="workflow-step">orders → statuses → owners → dates → resources → incidents</span>

                <h3>Financial Data</h3>
                <span className="workflow-step">invoices → payments → costs → budgets → movements → reconciliations</span>

                <p>Information stops being arbitrarily scattered across files, emails, and disconnected systems. It becomes structured data accessible through software.</p>
              </section>

              <section id="finetuning">
                <h2>Model Specialization: Fine-Tuning, QLoRA, and Proprietary Models</h2>
                <p>Generic AI APIs offer an excellent starting point, but enterprises with a real competitive advantage do not rely exclusively on standard models that their competitors can also query.</p>
                <p>At GLYNNE, we take artificial intelligence to the next technical level through <strong>Fine-Tuning, QLoRA quantization, Unsloth acceleration, and private in-house deployment</strong>.</p>

                <h3>01. Generic Models vs. Domain-Expert Models</h3>
                <p>A public model does not know your company’s specific jargon, product codes, complex JSON schemas, or industry regulatory rules. Moreover, external APIs introduce ongoing privacy risks, rising per-token costs, and hallucinations in technical responses.</p>
                <p>GLYNNE trains and adapts Open-Weights language models (such as Llama 3, Qwen 2.5, DeepSeek, and Mistral) directly on your enterprise’s operational memory.</p>

                <h3>02. Efficient Fine-Tuning with QLoRA (Quantized Low-Rank Adaptation)</h3>
                <p>Traditional training of models with billions of parameters required unattainable supercomputing clusters. Through <strong>QLoRA (Quantized Low-Rank Adaptation)</strong>, GLYNNE transforms this process:</p>
                <ul>
                  <li><strong>4-bit / 8-bit Quantization (NF4/FP4):</strong> We freeze the base model weights in high-fidelity reduced precision, cutting VRAM consumption by up to 80%.</li>
                  <li><strong>Low-Rank LoRA Adapters:</strong> We inject small trainable matrices into attention and feed-forward layers to teach the model specific patterns, behavior, and domain terminology.</li>
                  <li><strong>Intact Performance:</strong> We preserve over 99% of the base model’s reasoning capability at a fraction of the compute cost.</li>
                </ul>

                <h3>03. Training Acceleration with Unsloth</h3>
                <p>To accelerate the model development and refinement cycle, GLYNNE integrates <strong>Unsloth</strong> into its training pipelines:</p>
                <ul>
                  <li><strong>2x to 5x Faster:</strong> We rewrite Triton CUDA kernels and manually optimize autograd to exponentially reduce compute time.</li>
                  <li><strong>Maximum VRAM Efficiency:</strong> Enables training 8B, 14B, 32B, or 70B parameter models on optimized hardware without out-of-memory (OOM) crashes.</li>
                  <li><strong>Continuous Iteration:</strong> Makes it possible to retrain and update enterprise models weekly as the company generates new data.</li>
                </ul>

                <h3>04. Dataset Curation, Preparation, and Alignment</h3>
                <p>Fine-Tuning is only as good as the data it is fed. GLYNNE builds the upstream data pipeline:</p>
                <span className="workflow-step">Raw Data → ETL Extraction → Cleaning & PII Sanitization → Instruction Formatting (Alpaca/ShareGPT) → Tokenization → DPO / RLHF Alignment</span>
                <ul>
                  <li><strong>PII Sanitization:</strong> Automated removal of personal data and sensitive credentials prior to training.</li>
                  <li><strong>Exact Instruction Formatting:</strong> Specializing the model to respond in strict JSON schemas, execute tool calls (Tool-Calling), and follow workflows without deviation.</li>
                  <li><strong>DPO Alignment (Direct Preference Optimization):</strong> Calibrating model behavior to align rigorously with brand values, policies, and tone.</li>
                </ul>

                <h3>05. Technological Sovereignty, Privacy, and Private Deployment (vLLM / Ollama)</h3>
                <p>Once training is complete, GLYNNE deploys the models into the company’s private infrastructure (VPC or physical On-Premise servers):</p>
                <ul>
                  <li><strong>Private Infrastructure &amp; Compliance:</strong> Your operational data stays within your controlled infrastructure rather than being routed to external third-party SaaS endpoints.</li>
                  <li><strong>High-Speed Inference Engines:</strong> Deployment on <strong>vLLM</strong> (with PagedAttention) and <strong>Ollama / TensorRT-LLM</strong> for low latency and high concurrency.</li>
                  <li><strong>Cost Predictability:</strong> Unlimited inference with no recurring per-token charges.</li>
                  <li><strong>Reduced Vendor Dependency:</strong> Fine-tuned adapters and configurations become software assets controlled by the enterprise.</li>
                </ul>
              </section>

              <section id="rules">
                <h2>06. Build Deterministic Rules</h2>
                <p>Not everything needs artificial intelligence. This is a foundational principle of GLYNNE’s architecture.</p>
                <p>If a decision can be resolved with a deterministic rule, that rule must remain in software.</p>
                <p>For example:</p>
                <p>If an invoice exceeds a given threshold: <strong>it requires approval.</strong></p>
                <p>If a user lacks a specific permission: <strong>they cannot execute the operation.</strong></p>
                <p>If a document is missing a mandatory field: <strong>the process cannot proceed.</strong></p>
                <p>If an order belongs to a specific category: <strong>it must be routed to a specific workflow.</strong></p>
                <p>These operations do not need a language model to “think.” They need software.</p>
                <p>GLYNNE uses this separation to build more predictable systems. AI is used where interpretation, reasoning, or adaptation is required. Traditional software governs everything that must be exact.</p>

                <h2>07. Incorporate Artificial Intelligence Where It Truly Adds Value</h2>
                <p>After building the infrastructure, GLYNNE incorporates artificial intelligence at the exact points where real interpretation or judgment is needed.</p>
                <p>This can include natural language understanding, information classification, data extraction, document analysis, pattern recognition, content generation, request interpretation, context analysis, recommendations, prioritization, anomaly detection, operational assistance, conditional decision-making, and tool-based task execution.</p>
                <p>AI does not become the entire system.</p>
                <p>It becomes <strong>an intelligent layer inside the system</strong>.</p>
              </section>

              <section id="infrastructure">
                <h2>08. AI as an Operator Inside the Infrastructure</h2>
                <p>One of GLYNNE’s core principles is that a model should never need indiscriminate access to the entire organization to perform a task.</p>
                <p>The architecture can work differently. The company has systems. Systems contain tools. Tools execute operations. AI agents use those tools under predefined permissions and rules.</p>
                <p>Instead of dumping massive amounts of information into a model and asking it to figure everything out, GLYNNE provides only:</p>
                <p><strong>the necessary context + the necessary tools + the necessary permissions.</strong></p>
                <p>For example, an order-management agent may have access to: <code>get_order()</code>, <code>check_stock()</code>, <code>create_order()</code>, <code>update_status()</code>, <code>notify_customer()</code>.</p>
                <p>But it will not necessarily have direct access to the entire customer database, global financial records, internal documents, or administrative credentials.</p>
                <p>The difference is architectural. AI does not directly control the entire organization. <strong>It operates inside a system designed to control what it can do.</strong></p>

                <h2>09. Control What Information Each Model Receives</h2>
                <p>One of the biggest differences between bolting on AI and building a governed architecture lies in context management. Not all information should be sent to every model.</p>
                <p>GLYNNE establishes an information selection and preparation layer.</p>
                <span className="workflow-step">Enterprise Information → Classification → Validation → Filtering → Transformation → Minimum Necessary Context → AI Model</span>
                <p>This ensures the model receives only the information needed to execute a specific operation, reducing unnecessary data exposure and establishing clear boundaries over data flow.</p>
                <p>The architecture can enforce different policies by user, department, agent, operation, document, information type, authorization level, source/destination system, and data sensitivity.</p>

                <h2>10. Separate Intelligence from Information</h2>
                <p>An intelligent architecture does not require the model to know the entire company. It requires the model to <strong>interact properly with the knowledge it needs</strong>.</p>
                <p>This distinction is fundamental. GLYNNE separates <strong>intelligence</strong> from <strong>information</strong>.</p>
                <p>The model provides reasoning and interpretation capabilities. The infrastructure provides the data. Software provides the tools. Rules provide the constraints. Permissions provide the control. And enterprise systems provide the source of truth.</p>
                <p>This creates an architecture where AI never needs to become the organization’s central knowledge repository.</p>

                <h2>11. Transform Manual Tasks into Digital Operations</h2>
                <p>Once the infrastructure is in place, GLYNNE identifies which tasks can become automated operations.</p>

                <h3>Before (Manual)</h3>
                <span className="workflow-step">Receive email → Download file → Read information → Look up data → Copy information → Validate rules → Update record → Send reply</span>

                <h3>With GLYNNE (Automated)</h3>
                <span className="workflow-step">System detects event → Extracts data → Queries system → Engine validates rules → AI interprets → Software executes → Updates system → Logs execution → Generates response</span>

                <p>Transformation is not just about “adding AI.” It is about turning a manual sequence into <strong>an orchestrated digital process</strong>.</p>
              </section>

              <section id="industries">
                <h2>12. Automation Across Industries</h2>
                <p>GLYNNE’s architecture adapts across industries because the approach does not start from a prebuilt application. It starts from the process.</p>
                <ul>
                  <li><strong>Finance:</strong> Invoice processing, reconciliations, document classification, data validation, payment tracking, and reporting. AI interprets documents while software enforces the rules.</li>
                  <li><strong>Human Resources:</strong> Internal request management, candidate screening, employee onboarding, and document processing.</li>
                  <li><strong>Logistics:</strong> Connecting inventory, orders, suppliers, transport, warehouses, and customers through ERP systems and tracking platforms.</li>
                  <li><strong>Manufacturing:</strong> Integrating production, inventory, maintenance, quality, sensors, and predictive analytics. Software maintains control over critical operations.</li>
                  <li><strong>Healthcare:</strong> Automating administrative tasks, scheduling, and request processing while maintaining strict privacy and regulatory compliance controls.</li>
                  <li><strong>Retail & E-Commerce:</strong> Integrating catalog, inventory, orders, customers, payments, logistics, and marketing.</li>
                  <li><strong>Professional Services:</strong> Transforming document-driven workflows: intake, extraction, classification, analysis, content generation, validation, and delivery.</li>
                </ul>
              </section>

              <section id="agents">
                <h2>13. Build Specialized Agents</h2>
                <p>GLYNNE does not need to build a single monolithic agent that does everything. It builds multiple specialized agents.</p>
                <ul>
                  <li><strong>Agent Finance:</strong> Responsible for financial workflows.</li>
                  <li><strong>Agent Operations:</strong> Responsible for operations.</li>
                  <li><strong>Agent Support:</strong> Responsible for customer support.</li>
                  <li><strong>Agent Logistics:</strong> Responsible for logistics.</li>
                  <li><strong>Agent Documents:</strong> Responsible for document processing.</li>
                  <li><strong>Agent Analytics:</strong> Responsible for analytics.</li>
                </ul>
                <p>Each agent can have its own context, tools, permissions, instructions, data sources, rules, controlled memory, and specific objectives. This enables distributed systems where every component has a clear responsibility.</p>

                <h2>14. Orchestrate Multiple Agents</h2>
                <p>When a process requires multiple capabilities, GLYNNE designs a coordinated multi-agent architecture.</p>
                <span className="workflow-step">Request → Intake Agent → Analysis Agent → Validation Agent → Execution Agent → Communication Agent</span>
                <p>Each agent performs a dedicated function. The system controls the flow. This makes it possible to build complex processes without turning a single model into a bottleneck that must understand everything.</p>

                <h2>15. Keep Humans Where It Truly Matters</h2>
                <p>Automating does not mean indiscriminately removing human oversight. Some decisions must remain supervised. GLYNNE designs explicit approval checkpoints.</p>
                <span className="workflow-step">AI analyzes → System validates → Operation exceeds threshold → Request human approval → User approves → System executes</span>
                <p>This lets enterprises use AI to accelerate workflows without automatically granting it final authority over every operation.</p>
              </section>

              <section id="metrics">
                <h2>16. Design Observable Systems</h2>
                <p>An automated system must be able to explain what happened. That is why GLYNNE builds in traceability mechanisms.</p>
                <p>Every operation can log: event, timestamp, user, agent, tool used, data queried, operation executed, outcome, errors, validations, approvals, and final state.</p>
                <p>Automation stops being a black box. It becomes an observable process.</p>

                <h2>17. Measure System Performance</h2>
                <p>After automating, GLYNNE establishes metrics to evaluate the process: processing times, rate of human intervention, error rates, scalability capacity, and end-to-end traceability.</p>
                <p>These metrics ensure automation is a measurable system rather than a mere technological promise.</p>

                <h2>18. Build Infrastructure Ready to Scale</h2>
                <p>Enterprise automation should never depend on a single server or a monolithic script when operations need to scale. That is why GLYNNE uses modular architectures.</p>
                <ul>
                  <li><strong>Frontend:</strong> User interface.</li>
                  <li><strong>Backend:</strong> Business logic.</li>
                  <li><strong>APIs:</strong> Inter-system communication.</li>
                  <li><strong>Microservices:</strong> Independent capabilities.</li>
                  <li><strong>Data Layer:</strong> Structured information.</li>
                  <li><strong>AI Layer:</strong> Models and agents.</li>
                  <li><strong>Integration Layer:</strong> Connectors to external systems.</li>
                  <li><strong>Infrastructure Layer:</strong> Cloud, servers, networking, storage, and observability.</li>
                </ul>

                <h2>19. Integrate Multiple AI Models and Fine-Tuned Models</h2>
                <p>GLYNNE does not need to rely on a single model or provider. Depending on the workflow, different architectures can be used: frontier language models, multimodal models, specialized agents, or <strong>proprietary models fine-tuned with QLoRA and Unsloth running on private servers</strong>.</p>
                <p>The architecture dynamically determines which model to use based on per-token cost, response latency, privacy requirements, reasoning complexity, and process specifications. In this way, artificial intelligence becomes a flexible, interchangeable capability of the infrastructure.</p>

                <h2>20. Design an Architecture Built to Evolve</h2>
                <p>Technology changes constantly. An enterprise system should never be permanently locked into one specific model. GLYNNE designs integrations so the ecosystem can evolve.</p>
                <p>If a more efficient model emerges tomorrow, the architecture should allow adopting it. If an enterprise changes cloud providers, the infrastructure should adapt. The architecture must outlast technological evolution.</p>
              </section>

              <section id="control">
                <h2>21. Create a Control Layer for AI</h2>
                <p>Here lies one of GLYNNE’s core concepts. Artificial intelligence can be extraordinarily powerful, but an enterprise must define <strong>where that intelligence is allowed to operate</strong>.</p>
                <p>GLYNNE acts as a control layer between AI models and enterprise systems. The architecture determines what AI can see, what it can query, which tools it can invoke, which operations require approval, and what information it must never receive.</p>

                <h2>22. AI Does Not Replace Architecture</h2>
                <p>A common mistake is thinking: “We have a powerful model, so we can automate the process.” But a model does not replace a database, an API, a permissions system, an audit trail, or reliable infrastructure.</p>
                <p>GLYNNE starts from a different idea: <strong>AI must live inside software, not replace it.</strong></p>

                <h2>23. Migrate Progressively—Do Not Disrupt Operations</h2>
                <p>Technological transformation does not have to happen all at once. GLYNNE designs a progressive migration strategy: Audit → Mapping → Architectural Design → Infrastructure → Integration → Deterministic Automation → AI Integration → Supervision → Optimization → Scaling.</p>
                <p>This allows the business to keep running smoothly while its infrastructure evolves.</p>

                <h2>24. Turn Isolated Processes into an Ecosystem</h2>
                <p>The real goal is not to automate a single task. It is to connect processes.</p>
                <span className="workflow-step">Sales → CRM → Operations → Inventory → Logistics → Billing → Finance → Customer</span>
                <p>GLYNNE builds the architecture that connects these domains. Information stops moving manually. Systems begin communicating directly.</p>

                <h2>25. Build Software Around the Business</h2>
                <p>GLYNNE does not start with a generic application and force the company to adapt to it. It starts from the business problem and designs the software around it. The software becomes a technological representation of the organization.</p>
              </section>

              <section id="conclusion">
                <h2>26. From Human Process to Intelligent Process</h2>
                <p>The full transformation can be understood as a 6-stage evolution:</p>
                <ol>
                  <li><strong>Manual process:</strong> People execute tasks.</li>
                  <li><strong>Digital process:</strong> Tasks move into software.</li>
                  <li><strong>Integrated process:</strong> Systems begin communicating.</li>
                  <li><strong>Automated process:</strong> Software executes operations automatically.</li>
                  <li><strong>Intelligent process:</strong> AI interprets information and participates in decisions.</li>
                  <li><strong>Intelligent ecosystem:</strong> Software, data, automation, and AI operate as one coordinated infrastructure.</li>
                </ol>

                <h2>27. Architecture as the Natural Infrastructure for AI</h2>
                <p>Artificial intelligence should not be an isolated tool employees use occasionally. It can become a cross-cutting capability of the infrastructure, embedded through architecture.</p>

                <h2>28. An Ecosystem Designed for Each Enterprise</h2>
                <p>No universal architecture can properly solve every business problem. That is why GLYNNE designs every implementation starting from the business itself.</p>

                <h2>29. The Result: An Enterprise Capable of Operating as a System</h2>
                <p>When all these layers work together, an organization moves from multiple isolated tools to an integrated technology ecosystem. The goal is to build an enterprise whose technological infrastructure is ready to use artificial intelligence in a controlled, accurate, and scalable way.</p>

                <h2>30. GLYNNE: Building the Infrastructure Behind Intelligence</h2>
                <p>GLYNNE understands artificial intelligence as a capability that must be integrated within an enterprise architecture.</p>
                <p>The outcome is not just a chatbot, an isolated automation, or a language-model wrapper. It is a <strong>technology ecosystem designed around the enterprise</strong>, where software, data, infrastructure, automation, and artificial intelligence work together.</p>
                <p>Because real transformation does not happen when a company starts using AI. It happens when its infrastructure is engineered to <strong>do something new with it</strong>.</p>
              </section>

              <h3 style={{ marginTop: '60px', fontSize: '24px', letterSpacing: '-0.02em', lineHeight: 1.4, color: isDark ? '#ffffff' : '#111111' }}>
                GLYNNE transforms enterprise processes into technological systems capable of operating, interpreting, executing, and evolving.
              </h3>
              <p style={{ fontSize: '20px', fontWeight: 500, color: isDark ? '#ffffff' : '#111111' }}>Audit. Investigate. Architect. Build.</p>
              <p style={{ fontSize: '14px', letterSpacing: '0.1em', textTransform: 'uppercase', color: isDark ? '#a1a1aa' : '#888', marginTop: '40px' }}>AI as natural infrastructure.</p>

            </article>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <section style={{
        width: '100%',
        paddingTop: '40px',
        paddingBottom: '160px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : '#f5f5f7'
      }}>
        <h2 style={{
          fontSize: 'clamp(28px, 4vw, 40px)',
          fontWeight: 300,
          color: isDark ? '#ffffff' : '#111111',
          lineHeight: 1.4,
          maxWidth: '900px',
          margin: '0 auto 60px auto',
          padding: '0 24px',
          letterSpacing: '-0.01em'
        }}>
          Transform your enterprise into an intelligent ecosystem
        </h2>

        <Link href="/contact" style={{
          padding: '16px 32px',
          backgroundColor: isDark ? '#ffffff' : '#111111',
          color: isDark ? '#111111' : '#ffffff',
          border: isDark ? '1px solid #ffffff' : '1px solid #111111',
          borderRadius: '30px',
          fontSize: '15px',
          fontWeight: 500,
          textDecoration: 'none',
          transition: 'transform 0.2s ease, opacity 0.2s ease',
        }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '0.85';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '1';
          }}>
          Start Architectural Design
        </Link>
      </section>

    </>
  );
}
