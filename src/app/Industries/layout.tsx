import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'Enterprise AI Across 24 Industries · Deterministic AI Harness Engineering',
  description: 'Custom deterministic AI Harness systems and end-to-end AI process engineering across 24 industries—finance, legal, healthcare, manufacturing, logistics, and BPO—backed by SERVEXCOPILOT production proof.',
  keywords: [
    'Enterprise AI Process Engineering',
    'Deterministic AI Harness by Industry',
    'AI for Enterprise Sectors',
    'B2B AI Automation & ERP Integration',
    'Financial & BPO AI Systems',
    'Industry Custom AI Processes',
    'Specialized MCP Agent Workflows',
    'AXGLYNNE Industries'
  ],
  alternates: {
    canonical: 'https://axglynne.com/Industries',
  },
  openGraph: {
    title: 'Enterprise AI Across Industries · Deterministic AI Harness | AXGLYNNE',
    description: 'We engineer operational AI Harnesses and custom AI workflows across 24 enterprise sectors—connecting models safely to ERPs, rules, and databases.',
    url: 'https://axglynne.com/Industries',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    alternateLocale: ['es_CO', 'es_ES'],
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.svg',
        width: 1200,
        height: 630,
        alt: 'AXGLYNNE Industries',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Enterprise AI Across Industries | AXGLYNNE',
    description: 'Deterministic AI Harness engineering and custom enterprise AI processes across 24 industries.',
    images: ['/logos/GLYNNE.svg'],
  },
};

export default function IndustriesLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Deterministic AI Harness & Enterprise AI Process Engineering",
    "provider": {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://axglynne.com/#organization",
      "name": "AXGLYNNE",
      "legalName": "GLYNNE S.A.S.",
      "alternateName": ["GLYNNE HARNESS", "AXGLYNNE Enterprise AI Engineering"],
      "url": "https://axglynne.com"
    },
    "areaServed": ["US", "LATAM", "ES", "Global"],
    "description": "End-to-end deterministic AI Harness engineering, MCP agent orchestration, ERP/database integration, and custom enterprise AI process automation across 24 sectors."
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
