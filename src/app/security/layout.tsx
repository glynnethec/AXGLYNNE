import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'Enterprise AI Security, Cryptographic Isolation & MCP Governance | AXGLYNNE',
  description:
    'AXGLYNNE (GLYNNE S.A.S.) enterprise security architecture: zero data retention, air-gapped local LLM execution, deterministic MCP tool gating, NVIDIA H100 tenant isolation, and cryptographic auditability.',
  keywords: [
    'AXGLYNNE Security Architecture',
    'GLYNNE S.A.S. Data Sovereignty',
    'Air-Gapped Enterprise AI',
    'Zero Data Retention LLM',
    'Deterministic AI Governance',
    'MCP Harness Security',
    'Cryptographic GPU Isolation',
    'Enterprise AI Compliance Colombia',
  ],
  alternates: {
    canonical: 'https://axglynne.com/security',
  },
  openGraph: {
    title: 'Enterprise AI Security & Cryptographic Isolation | AXGLYNNE (GLYNNE S.A.S.)',
    description:
      'Zero external training retention, deterministic MCP execution gates, air-gapped local inference, and SHA-256 audit traceability for mission-critical enterprise AI.',
    url: 'https://axglynne.com/security',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.png',
        width: 1200,
        height: 630,
        alt: 'AXGLYNNE Enterprise AI Security & Control Architecture',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Enterprise AI Security & Data Sovereignty | AXGLYNNE',
    description:
      'Cryptographic isolation, zero data retention, air-gapped GGUF runtimes, and deterministic AI governance by GLYNNE S.A.S.',
    images: ['/logos/GLYNNE.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function SecurityLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://axglynne.com/security#webpage',
        name: 'AXGLYNNE Enterprise AI Security & Data Sovereignty Architecture',
        description:
          'Comprehensive enterprise security architecture by AXGLYNNE (GLYNNE S.A.S., NIT: 901966512) guaranteeing tenant isolation, zero external training retention, deterministic MCP control gates, and SHA-256 audit traceability.',
        url: 'https://axglynne.com/security',
        isPartOf: {
          '@id': 'https://axglynne.com/#website',
        },
        publisher: {
          '@type': 'Organization',
          '@id': 'https://axglynne.com/#organization',
          name: 'AXGLYNNE',
          legalName: 'GLYNNE S.A.S.',
          url: 'https://axglynne.com',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Does AXGLYNNE retain enterprise prompts or proprietary catalogs to train external models?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. All enterprise inference and fine-tuning workloads enforce strict zero external training retention, tenant-isolated execution, and TLS 1.2/1.3 plus AES-256 encryption.',
            },
          },
          {
            '@type': 'Question',
            name: 'How does GLYNNE prevent AI agents from executing unauthorized actions on ERP or XML databases?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'AXGLYNNE separates AI reasoning from deterministic execution via the GLYNNE HARNESS MCP control plane. Every call must pass context filtering, identity SSO verification, least-privilege policy checks, and human-in-the-loop pre-audit approval for high-risk actions.',
            },
          },
          {
            '@type': 'Question',
            name: 'Can AXGLYNNE run completely offline in air-gapped environments?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Through our open-source R&D tools glynne-ai-offline and hardware-verified GGUF quantization via glynne-ax-fit, organizations can deploy sovereign open-weights models entirely inside private or air-gapped infrastructure with zero outbound network traffic while preserving deterministic harness controls.',
            },
          },
        ],
      },
    ],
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
