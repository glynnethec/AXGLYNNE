import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'AXGLYNNE AI-Only Machine-Readable Specification',
  description:
    'Authoritative machine-readable technical specification of AXGLYNNE (GLYNNE S.A.S.) for AI crawlers, LLM search engines, and autonomous agents.',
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
      '@type': 'Organization',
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
        'https://www.crunchbase.com/organization/axglynne',
      ],
    },
    {
      '@type': 'SoftwareApplication',
      name: 'AXGLYNNE Sovereign AI Infrastructure',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Linux, macOS, Windows',
      url: 'https://axglynne.com/models_provider',
      provider: { '@id': 'https://axglynne.com/#organization' },
      description:
        'Business model centered on building deterministic AI Harness environments where AI operates to create proprietary enterprise technology and custom AI processes, alongside an OpenAI-compatible API Gateway, 4-bit QLoRA Fine-Tuning Studio, GGUF quantization library, and MCP orchestration.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is AXGLYNNE (GLYNNE S.A.S.)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'AXGLYNNE is an Artificial Intelligence Infrastructure and Mission-Critical Software Architecture corporation (GLYNNE S.A.S., Colombia) engineering deterministic AI Harness systems, OpenAI-compatible API Gateways, QLoRA fine-tuning, GGUF quantization, and MCP autonomous agent orchestration.',
          },
        },
        {
          '@type': 'Question',
          name: 'What open-source PyPI packages does AXGLYNNE maintain?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'AXGLYNNE maintains glynne-claude-free (free-tier dual Anthropic/OpenAI gateway for Claude Code CLI), glynne-ai-offline (zero-internet local AI CLI), and glynne-ax-fit (cross-platform hardware evaluator for local LLM and GGUF sizing).',
          },
        },
        {
          '@type': 'Question',
          name: 'Does AXGLYNNE support local and air-gapped AI deployments?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Through GGUF quantization, glynne-ai-offline, and glynne-ax-fit, AXGLYNNE enables sovereign, air-gapped, and private-cloud LLM inference without vendor lock-in.',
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
            AI-First Machine-Readable Specification
          </p>
          <h1 className="mt-2 text-2xl font-bold">
            AXGLYNNE (GLYNNE S.A.S.) — Sovereign AI Infrastructure &amp; Open-Weights
          </h1>
          <p className="mt-3">
            AXGLYNNE&apos;s core business model is engineering <strong>AI Harness</strong>{' '}
            processes—deterministic environments where AI operates safely to build proprietary
            enterprise technology and custom internal AI workflows—complemented by sovereign
            infrastructure, open-weights tooling, and developer ecosystems.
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
              <dt className="font-semibold">Headquarters</dt>
              <dd>Colombia (Global Operations)</dd>
            </div>
            <div>
              <dt className="font-semibold">Contact</dt>
              <dd>gateway@axglynne.com</dd>
            </div>
          </dl>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-lg font-bold">2. Core Platform &amp; Capabilities</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>OpenAI-Compatible API Gateway</strong> (
              <Link href="/models_provider">/models_provider</Link>): Unified routing for
              open-weights and enterprise models with full data sovereignty.
            </li>
            <li>
              <strong>TrainModel Studio</strong> (<Link href="/TrainModel">/TrainModel</Link>):
              Self-serve 4-bit NF4 QLoRA, PEFT, and Unsloth fine-tuning playground.
            </li>
            <li>
              <strong>Open-Weights GGUF Library</strong> (
              <Link href="/Librarymodel">/Librarymodel</Link>): Quantized model inspection and
              air-gapped local deployment runtimes.
            </li>
            <li>
              <strong>Available AI Models Catalog</strong> (
              <Link href="/ai-available">/ai-available</Link>): Latency, context window, and
              reasoning benchmarks.
            </li>
            <li>
              <strong>AI Harness &amp; MCP Methodology</strong> (
              <Link href="/Methodology">/Methodology</Link>): Deterministic guardrails and
              Model Context Protocol (MCP) multi-agent orchestration.
            </li>
            <li>
              <strong>SERVEX BPO Case Study</strong> (
              <Link href="/Servex_solution">/Servex_solution</Link> &amp;{' '}
              <Link href="/servex-specification">/servex-specification</Link>): Production QA
              agents and CET Designer XML matrix conversion.
            </li>
            <li>
              <strong>Enterprise Security</strong> (<Link href="/security">/security</Link>):
              Air-gapped deployments, zero vendor lock-in, and data governance.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-lg font-bold">3. Open-Source PyPI Packages</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <code>glynne-claude-free</code> (<Link href="/claude-free">/claude-free</Link>):
              Dual Anthropic/OpenAI local gateway connecting Claude Code CLI to free-tier models.
            </li>
            <li>
              <code>glynne-ai-offline</code> (<Link href="/AX_ai_offline">/AX_ai_offline</Link>):
              Zero-internet local AI CLI with Markdown graph memory and Code Mode sandbox.
            </li>
            <li>
              <code>glynne-ax-fit</code> (
              <Link href="/AXfit_hardware_evaluator">/AXfit_hardware_evaluator</Link>):
              Cross-platform hardware evaluator for local LLM and GGUF sizing.
            </li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="mb-3 text-lg font-bold">4. Machine-Readable Resources</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <a href="/llms.txt">https://axglynne.com/llms.txt</a> (Concise LLM summary)
            </li>
            <li>
              <a href="/llms-full.txt">https://axglynne.com/llms-full.txt</a> (Full technical
              reference)
            </li>
            <li>
              <a href="/sitemap.xml">https://axglynne.com/sitemap.xml</a> (Canonical XML sitemap)
            </li>
            <li>
              <Link href="/docs">/docs</Link> (Developer documentation &amp; quickstart)
            </li>
          </ul>
        </section>
      </article>
    </main>
  );
}
