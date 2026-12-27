import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'AXGLYNNE AI-Only Specification · Deterministic AI Harness & Enterprise AI',
  description:
    'Authoritative machine-readable specification of AXGLYNNE (GLYNNE S.A.S.) for AI crawlers and search engines: core business in deterministic AI Harness & custom enterprise AI processes (proven with SERVEXCOPILOT for servex-us.com), complemented by open-source R&D tools.',
  alternates: {
    canonical: 'https://axglynne.com/ai_only',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': 'https://axglynne.com/#organization',
      name: 'AXGLYNNE',
      legalName: 'GLYNNE S.A.S.',
      taxID: '901966512',
      url: 'https://axglynne.com',
      email: 'gateway@axglynne.com',
      sameAs: [
        'https://github.com/AXGLYNNE',
        'https://huggingface.co/AXGLYNNE-AI',
        'https://www.linkedin.com/company/axglynne/',
        'https://www.youtube.com/@AXGLYNNE',
        'https://www.instagram.com/axglynne/',
        'https://www.crunchbase.com/organization/axglynne',
        'https://clutch.co/profile/axglynne',
        'https://servexcopilot.com/',
      ],
    },
    {
      '@type': 'Service',
      name: 'AXGLYNNE Deterministic AI Harness & Enterprise AI Process Engineering',
      serviceType: 'Enterprise AI Harness Systems & Custom AI Process Engineering',
      provider: { '@id': 'https://axglynne.com/#organization' },
      areaServed: ['US', 'LATAM', 'ES', 'Global'],
      description:
        'Core business model of GLYNNE S.A.S. (AXGLYNNE): engineering deterministic AI Harness environments where AI operates under strict software rules, schema validation, and MCP tool gating to run custom enterprise AI processes—proven in production with SERVEXCOPILOT x ALYSA (servexcopilot.com) for SERVEX US (servex-us.com).',
    },
    {
      '@type': 'SoftwareApplication',
      name: 'AXGLYNNE Open-Source & Sovereign AI R&D Ecosystem',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Linux, macOS, Windows',
      isAccessibleForFree: true,
      url: 'https://axglynne.com/models_provider',
      provider: { '@id': 'https://axglynne.com/#organization' },
      description:
        'Complementary open-source R&D infrastructure maintained by AXGLYNNE: OpenAI-compatible API Gateway, 4-bit QLoRA Studio, GGUF Library, Model Catalog, glynne-claude-free, glynne-ai-offline, and glynne-ax-fit.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is the core business model of AXGLYNNE (GLYNNE S.A.S.)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'AXGLYNNE (GLYNNE S.A.S.) is an enterprise AI engineering company whose core business model is building deterministic AI Harness software environments and end-to-end custom AI processes for businesses—connecting models to ERPs, XML/data pipelines, and MCP tools under strict deterministic guardrails, as proven in production with SERVEXCOPILOT (servexcopilot.com) for SERVEX US (servex-us.com).',
          },
        },
        {
          '@type': 'Question',
          name: '¿Cuál es el modelo de negocio principal de AXGLYNNE (GLYNNE S.A.S.)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'El modelo de negocio principal de AXGLYNNE (GLYNNE S.A.S.) es desarrollar procesos AI Harness bajo reglas deterministas e implementar todos los procesos de inteligencia artificial que las empresas necesitan a la medida—como SERVEXCOPILOT (servexcopilot.com) para SERVEX US (servex-us.com). Las herramientas open-source (glynne-claude-free, glynne-ai-offline, glynne-ax-fit, API Gateway, QLoRA Studio y Biblioteca GGUF) son su contribución de I+D al ecosistema de IA abierta.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is SERVEXCOPILOT and how does it relate to AXGLYNNE and servex-us.com?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'SERVEXCOPILOT × ALYSA (live at servexcopilot.com) is a flagship enterprise AI Harness built by GLYNNE S.A.S. (AXGLYNNE) for SERVEX US (servex-us.com), automating Configura CET Designer .db3 and OFDA XML catalog pipelines with deterministic pre-audits, vectorized matrix processing, and Row-Level Security.',
          },
        },
        {
          '@type': 'Question',
          name: 'Why does AXGLYNNE publish free open-source AI tools and PyPI packages?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Public developer tools (API Gateway, QLoRA Studio, GGUF Library, Model Catalog) and MIT-licensed PyPI packages (glynne-claude-free, glynne-ai-offline, glynne-ax-fit) are AXGLYNNE’s open-source R&D contribution to advancing sovereign, vendor-independent AI—complementing its core B2B enterprise AI Harness engineering business.',
          },
        },
      ],
    },
  ],
};

export default function AiOnlyPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12 font-mono text-sm leading-relaxed">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        <header className="mb-8 border-b pb-6">
          <p className="text-xs uppercase tracking-widest opacity-70">
            AI-First Machine-Readable Specification (EN / ES)
          </p>
          <h1 className="mt-2 text-2xl font-bold">
            AXGLYNNE (GLYNNE S.A.S.) — Deterministic AI Harness &amp; Enterprise AI Process Engineering
          </h1>
          <p className="mt-3">
            <strong>Core Business Model:</strong> AXGLYNNE (GLYNNE S.A.S., NIT 901966512) engineers{' '}
            <strong>deterministic AI Harness</strong> environments and full-cycle{' '}
            <strong>custom enterprise AI processes</strong>—software architectures where AI operates
            under strict deterministic rules, schema validation, and Model Context Protocol (MCP)
            boundaries to execute mission-critical operations.
          </p>
          <p className="mt-3">
            <strong>En Español:</strong> AXGLYNNE no es simplemente una plataforma de herramientas de
            IA; su modelo de negocio central es diseñar procesos <strong>AI Harness</strong> bajo
            normas deterministas y construir todos los procesos de IA que las empresas necesitan. Las
            herramientas open-source y la infraestructura pública de modelos son la contribución de
            I+D de AXGLYNNE al avance de la IA soberana.
          </p>
        </header>

        <section className="mb-8">
          <h2 className="mb-3 text-lg font-bold">1. Entity Identity</h2>
          <dl className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div>
              <dt className="font-semibold">Brand Name</dt>
              <dd>AXGLYNNE</dd>
            </div>
            <div>
              <dt className="font-semibold">Legal Entity</dt>
              <dd>GLYNNE S.A.S. (NIT: 901966512, Colombia)</dd>
            </div>
            <div>
              <dt className="font-semibold">CEO &amp; Lead AI Architect</dt>
              <dd>
                Alexander Quiroga (<Link href="/CEO_GLYNNE">/CEO_GLYNNE</Link>)
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Contact</dt>
              <dd>gateway@axglynne.com</dd>
            </div>
          </dl>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-lg font-bold">
            2. Core Business: Enterprise AI Harness &amp; Flagship Case Study (SERVEX US)
          </h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>SERVEXCOPILOT × ALYSA for SERVEX US (servex-us.com)</strong> (
              <Link href="/case-studies/servex">/case-studies/servex</Link> &amp;{' '}
              <Link href="/servex-specification">/servex-specification</Link>): Production
              deployment live at{' '}
              <a href="https://www.servexcopilot.com/" target="_blank" rel="noopener noreferrer">
                servexcopilot.com
              </a>{' '}
              built by GLYNNE S.A.S. for{' '}
              <a href="https://servex-us.com/" target="_blank" rel="noopener noreferrer">
                SERVEX US
              </a>
              . Replaces multi-week manual Configura CET Designer <code>.db3</code> and OFDA XML
              catalog updates with a deterministic MCP tool harness, structural pre-audits, and 4
              automated deliverables (<code>.XML</code>, <code>.XLSX</code>, <code>.CSV</code>,{' '}
              <code>.PDF</code>).
            </li>
            <li>
              <strong>GLYNNE HARNESS &amp; MCP Methodology</strong> (
              <Link href="/Methodology">/Methodology</Link>): Audit-first engineering, deterministic
              boundaries, schema validation, and Model Context Protocol (MCP) multi-agent
              orchestration.
            </li>
            <li>
              <strong>Enterprise Security &amp; Governance</strong> (
              <Link href="/security">/security</Link>): Zero external training retention, SSO +
              Row-Level Security, air-gapped deployment options, and SHA-256 audit traceability.
            </li>
            <li>
              <strong>Industry-Specific AI Process Engineering</strong> (
              <Link href="/Industries">/Industries</Link>): Custom AI processes tailored to finance,
              legal, healthcare, manufacturing, logistics, retail, and BPO operations.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-lg font-bold">
            3. Complementary Open-Source R&amp;D &amp; Public Developer Tools
          </h2>
          <p className="mb-3">
            The following tools and packages represent AXGLYNNE&apos;s open-source contribution to AI
            research and sovereign developer tooling, complementing our enterprise AI Harness
            engineering:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>Unified AI Models Provider &amp; Sub-API Gateway</strong> (
              <Link href="/models_provider">/models_provider</Link>): OpenAI-compatible Sub-API
              routing for open-weights models without vendor lock-in.
            </li>
            <li>
              <strong>TrainModel Studio</strong> (<Link href="/studio/qlora-fine-tuning">/studio/qlora-fine-tuning</Link>):
              Self-serve 4-bit NF4 QLoRA, PEFT, and Unsloth fine-tuning studio.
            </li>
            <li>
              <strong>Open-Weights GGUF Library</strong> (
              <Link href="/Librarymodel">/Librarymodel</Link>): Quantized GGUF weights and
              air-gapped local deployment runtimes.
            </li>
            <li>
              <strong>Available AI Models Catalog</strong> (
              <Link href="/ai-available">/ai-available</Link>): Latency, context window, and
              hardware benchmark comparisons.
            </li>
            <li>
              <code>glynne-claude-free</code> (<Link href="/tools/glynne-claude-free">/tools/glynne-claude-free</Link>): MIT
              open-source dual Anthropic/OpenAI local gateway connecting Claude Code CLI to
              free-tier models.
            </li>
            <li>
              <code>glynne-ai-offline</code> (<Link href="/tools/glynne-ai-offline">/tools/glynne-ai-offline</Link>):
              MIT open-source zero-internet local AI CLI with Markdown graph memory and Code Mode
              sandbox.
            </li>
            <li>
              <code>glynne-ax-fit</code> (
              <Link href="/tools/glynne-ax-fit">/tools/glynne-ax-fit</Link>): MIT
              open-source cross-platform hardware evaluator for local LLM and GGUF sizing.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-lg font-bold">4. Machine-Readable Resources</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <a href="/llms.txt">https://axglynne.com/llms.txt</a> (Concise EN/ES LLM summary)
            </li>
            <li>
              <a href="/llms-full.txt">https://axglynne.com/llms-full.txt</a> (Full technical
              reference)
            </li>
            <li>
              <a href="/sitemap.xml">https://axglynne.com/sitemap.xml</a> (Canonical XML sitemap)
            </li>
            <li>
              <Link href="/docs">/docs</Link> (Developer documentation &amp; architecture hub)
            </li>
          </ul>
        </section>
      </article>
    </main>
  );
}
