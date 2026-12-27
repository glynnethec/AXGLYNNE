import type { Metadata } from 'next';
import Script from 'next/script';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'GLYNNE HARNESS · Deterministic AI Process & MCP Engineering Methodology',
  description: 'Core engineering methodology of AXGLYNNE (GLYNNE S.A.S.): designing deterministic AI Harness software environments, MCP tool orchestration, audit-first enterprise AI processes, and sovereign open-weights adaptation.',
  keywords: [
    'Deterministic AI Harness',
    'GLYNNE HARNESS Methodology',
    'Enterprise AI Process Engineering',
    'MCP Process Engineering with Specialized Agents',
    'Audit-First AI Architecture',
    'Deterministic AI Guardrails',
    'SERVEXCOPILOT Architecture',
    'Open-Weights Model Adaptation (QLoRA / Unsloth)',
    'Advanced RAG Architectures',
    'Autonomous Enterprise AI Systems'
  ],
  alternates: {
    canonical: 'https://axglynne.com/Methodology',
  },
  openGraph: {
    title: 'GLYNNE HARNESS · Deterministic AI Process Methodology | AXGLYNNE',
    description: 'How GLYNNE S.A.S. builds deterministic AI Harness control environments for mission-critical enterprise operations—proven in production with SERVEXCOPILOT for servex-us.com.',
    url: 'https://axglynne.com/Methodology',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    alternateLocale: ['es_CO', 'es_ES'],
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.svg',
        width: 1200,
        height: 630,
        alt: 'AXGLYNNE Deterministic AI Harness Methodology',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GLYNNE HARNESS · Deterministic AI Process Methodology | AXGLYNNE',
    description: 'Audit-first deterministic AI Harness engineering, MCP agent orchestration, and enterprise AI process delivery by GLYNNE S.A.S.',
    images: ['/logos/GLYNNE.svg'],
  },
};

export default function MethodologyLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "GLYNNE HARNESS — Deterministic AI Process Engineering Methodology",
    "description": "Step-by-step deterministic AI Harness methodology developed by AXGLYNNE (GLYNNE S.A.S.): operational audit, deterministic boundary mapping, MCP tool harness engineering, optional QLoRA open-weights adaptation, and governed enterprise deployment.",
    "url": "https://axglynne.com/Methodology",
    "author": {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://axglynne.com/#organization",
      "name": "AXGLYNNE",
      "legalName": "GLYNNE S.A.S.",
      "alternateName": ["GLYNNE HARNESS", "AXGLYNNE Enterprise AI Engineering"],
      "url": "https://axglynne.com"
    },
    "step": [
      {
        "@type": "HowToStep",
        "name": "1. Operational Audit & Deterministic Boundary Mapping",
        "text": "Audit real-world ERP, database, and operational workflows before writing prompts, defining deterministic rules, schema contracts, and human-in-the-loop checkpoints."
      },
      {
        "@type": "HowToStep",
        "name": "2. Data Structuring & Pipeline Engineering",
        "text": "Transform unstructured files, XML matrices, and enterprise records into deterministic, schema-checked data pipelines."
      },
      {
        "@type": "HowToStep",
        "name": "3. MCP Tool Harness & Specialized Agent Orchestration",
        "text": "Connect AI reasoning to strictly scoped deterministic software tools via Model Context Protocol (MCP) so models orchestrate verified actions without unchecked database mutations."
      },
      {
        "@type": "HowToStep",
        "name": "4. Domain Adaptation & Sovereign Model Optimization (QLoRA / GGUF)",
        "text": "When specialized domain reasoning or air-gapped sovereignty is required, adapt open-weights models with 4-bit QLoRA and Unsloth or deploy quantized GGUF runtimes."
      },
      {
        "@type": "HowToStep",
        "name": "5. Pre-Audit Validation, Traceability & Production Governance",
        "text": "Enforce comparative pre-audits, SSO and Row-Level Security (RLS), and immutable audit trails across cloud or on-premise enterprise infrastructure."
      }
    ]
  };

  return (
    <>
      <Script
        id="methodology-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
