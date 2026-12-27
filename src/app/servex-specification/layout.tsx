import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'SERVEXCOPILOT Technical Specification · Deterministic AI Harness (servex-us.com)',
  description: 'Technical specification of SERVEXCOPILOT (servexcopilot.com), the deterministic MCP AI Harness engineered by AXGLYNNE (GLYNNE S.A.S.) for SERVEX US (servex-us.com) to govern CET Designer and OFDA XML catalog pipelines.',
  keywords: [
    'SERVEXCOPILOT Technical Specification',
    'SERVEX US servex-us.com',
    'Deterministic AI Harness Architecture',
    'CET Designer XML Matrix Converter',
    'SERVEX Case Study',
    'AI Governance & MCP Control Layer',
    'AXGLYNNE Servex Solutions'
  ],
  alternates: {
    canonical: 'https://axglynne.com/servex-specification',
  },
  openGraph: {
    title: 'SERVEX Technical Specification | AXGLYNNE',
    description: 'Technical documentation of the AI ecosystem developed for SERVEX: XML matrix processing and autonomous workflow execution.',
    url: 'https://axglynne.com/servex-specification',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    type: 'article',
    images: [
      {
        url: '/logos/GLYNNE.svg',
        width: 1200,
        height: 630,
        alt: 'SERVEX Specification',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SERVEX Technical Specification | AXGLYNNE',
    description: 'Case study on how AXGLYNNE deployed autonomous AI solutions for SERVEX complex XML catalog matrices.',
    images: ['/logos/GLYNNE.svg'],
  },
};

export default function ServexCaseStudyLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "SERVEX Technical Specification & AI Architecture",
    "description": "Detailed technical study on data processing algorithms and AI model integration for matrix catalog automation (CET Designer) at SERVEX.",
    "url": "https://axglynne.com/servex-specification",
    "author": {
      "@type": "Organization",
      "name": "AXGLYNNE",
      "legalName": "GLYNNE S.A.S.",
      "alternateName": ["AXGLYNNE Frontier AI Labs"],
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
