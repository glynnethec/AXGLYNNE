import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'Developer Documentation, AI Harness & API Reference',
  description: 'Official technical documentation for AXGLYNNE (GLYNNE S.A.S.): deterministic AI Harness & MCP architecture alongside OpenAI-compatible Sub-API endpoints, QLoRA fine-tuning guides, and real-time voice streaming.',
  keywords: [
    'AXGLYNNE Documentation',
    'Deterministic AI Harness Architecture',
    'MCP Tool Harness Guide',
    'GLYNNE S.A.S. API Reference',
    'SERVEXCOPILOT Architecture Docs',
    'OpenAI Compatible LLM Gateway',
    'QLoRA Fine-Tuning JSONL Format',
    'AX Voice WebSocket API'
  ],
  alternates: {
    canonical: 'https://axglynne.com/docs',
  },
  openGraph: {
    title: 'Developer Documentation, AI Harness & API Reference | AXGLYNNE (GLYNNE S.A.S.)',
    description: 'Architecture reference for GLYNNE S.A.S. deterministic AI Harness & MCP systems, plus OpenAI-compatible Sub-APIs, QLoRA fine-tuning, and real-time voice agents.',
    url: 'https://axglynne.com/docs',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.svg',
        width: 1200,
        height: 630,
        alt: 'AXGLYNNE Developer Documentation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Developer Documentation, AI Harness & API Reference | AXGLYNNE',
    description: 'Deterministic AI Harness & MCP guides, API reference, and QLoRA dataset specifications by AXGLYNNE (GLYNNE S.A.S.).',
    images: ['/logos/GLYNNE.svg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "AXGLYNNE Official Developer Documentation & API Quickstart",
    "description": "Technical reference for authenticating with AXGLYNNE Sub-API gateways, streaming neural voice over WebSockets, and formatting JSONL datasets for 4-bit QLoRA LLM fine-tuning.",
    "url": "https://axglynne.com/docs",
    "author": {
      "@type": "Organization",
      "@id": "https://axglynne.com/#organization",
      "name": "AXGLYNNE",
      "legalName": "GLYNNE S.A.S.",
      "url": "https://axglynne.com"
    },
    "publisher": {
      "@type": "Organization",
      "@id": "https://axglynne.com/#organization",
      "name": "AXGLYNNE",
      "legalName": "GLYNNE S.A.S.",
      "url": "https://axglynne.com"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}

