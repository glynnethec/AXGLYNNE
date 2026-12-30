import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'SERVEXCOPILOT × ALYSA · Enterprise AI Harness Case Study (servex-us.com)',
  description: 'Flagship production case study by AXGLYNNE (GLYNNE S.A.S.) for SERVEX US (servex-us.com): SERVEXCOPILOT (servexcopilot.com) automates Configura CET Designer .db3 and OFDA XML catalogs via a deterministic MCP AI Harness, cutting weeks to minutes.',
  keywords: [
    'SERVEXCOPILOT',
    'SERVEX US AI Case Study',
    'servex-us.com',
    'servexcopilot.com',
    'ALYSA AI Agent',
    'Deterministic AI Harness Case Study',
    'CET Designer XML Matrix Converter',
    'OFDA XML Catalog Automation',
    'Enterprise AI Process Engineering',
    'GLYNNE S.A.S. Case Study'
  ],
  alternates: {
    canonical: 'https://axglynne.com/case-studies/servex',
  },
  openGraph: {
    title: 'SERVEXCOPILOT × ALYSA · Production AI Harness Case Study for SERVEX US | AXGLYNNE',
    description: 'How GLYNNE S.A.S. (AXGLYNNE) engineered SERVEXCOPILOT (servexcopilot.com) for SERVEX US (servex-us.com): deterministic MCP tool harness, vectorized catalog matrix, and automated XML/XLSX/CSV/PDF deliverables.',
    url: 'https://axglynne.com/case-studies/servex',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    alternateLocale: ['es_CO', 'es_ES'],
    type: 'article',
    images: [
      {
        url: '/SERVEX/frames/frame-01-el-intro.jpg',
        width: 1200,
        height: 630,
        alt: 'SERVEXCOPILOT x ALYSA Enterprise AI Harness Case Study by AXGLYNNE',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SERVEXCOPILOT × ALYSA · Enterprise AI Case Study (servex-us.com) | AXGLYNNE',
    description: 'Production deterministic AI Harness built by GLYNNE S.A.S. for SERVEX US (servex-us.com) at servexcopilot.com.',
    images: ['/SERVEX/frames/frame-01-el-intro.jpg'],
  },
};

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": "https://axglynne.com/case-studies/servex#article",
        "headline": "SERVEXCOPILOT × ALYSA: Deterministic Enterprise AI Harness Engineered for SERVEX US (servex-us.com)",
        "name": "SERVEXCOPILOT Enterprise AI Case Study",
        "description": "Flagship production AI Harness system engineered by AXGLYNNE (GLYNNE S.A.S.) for SERVEX US (https://servex-us.com/) and deployed at https://servexcopilot.com/. Automates Configura CET Designer .db3 and OFDA XML catalog matrices with deterministic pre-audits, MCP tool orchestration, and Row-Level Security.",
        "url": "https://axglynne.com/case-studies/servex",
        "mainEntityOfPage": "https://servexcopilot.com/",
        "author": {
          "@type": ["Organization", "ProfessionalService"],
          "@id": "https://axglynne.com/#organization",
          "name": "AXGLYNNE",
          "legalName": "GLYNNE S.A.S.",
          "url": "https://axglynne.com",
          "sameAs": [
            "https://www.linkedin.com/company/axglynne/",
            "https://www.youtube.com/@AXGLYNNE",
            "https://www.instagram.com/axglynne/",
            "https://www.linkedin.com/in/alexander-quiroga-a992452b4/",
            "https://www.informacolombia.com/directorio-empresas/informacion-empresa/glynne-sas",
            "https://servexcopilot.com/"
          ]
        },
        "publisher": {
          "@type": "Organization",
          "@id": "https://axglynne.com/#organization",
          "name": "AXGLYNNE",
          "legalName": "GLYNNE S.A.S.",
          "url": "https://axglynne.com"
        },
        "mentions": [
          {
            "@type": "Organization",
            "name": "SERVEX US",
            "url": "https://servex-us.com/"
          },
          {
            "@type": "SoftwareApplication",
            "name": "SERVEXCOPILOT",
            "url": "https://servexcopilot.com/",
            "applicationCategory": "BusinessApplication"
          }
        ],
        "about": [
          {
            "@type": "Thing",
            "name": "Deterministic AI Harness & MCP Tool Orchestration"
          },
          {
            "@type": "Thing",
            "name": "SERVEX US (servex-us.com) Catalog Automation"
          },
          {
            "@type": "Thing",
            "name": "Configura CET Designer & OFDA XML Matrix Conversion"
          },
          {
            "@type": "Thing",
            "name": "Enterprise AI Process Engineering in Production"
          }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "AXGLYNNE (GLYNNE S.A.S.)",
            "item": "https://axglynne.com"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Enterprise AI Solutions & SERVEX",
            "item": "https://axglynne.com/case-studies/servex"
          }
        ]
      }
    ]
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
