import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'Alexander Quiroga | CEO & Lead AI Architect',
  description: 'Alexander Quiroga is CEO and Lead AI Architect at AXGLYNNE (GLYNNE S.A.S.), specializing in deterministic AI Harness systems, enterprise AI process engineering (SERVEXCOPILOT for servex-us.com), MCP orchestration, and open-source AI R&D.',
  keywords: [
    'Alexander Quiroga',
    'CEO AXGLYNNE',
    'GLYNNE S.A.S. Founder',
    'Deterministic AI Harness Architect',
    'Enterprise AI Process Engineering',
    'SERVEXCOPILOT Architect',
    'Software Architect',
    'MCP Agent Protocols',
    'Open-Source AI R&D'
  ],
  alternates: {
    canonical: 'https://axglynne.com/CEO_GLYNNE',
  },
  openGraph: {
    title: 'Alexander Quiroga | CEO & Lead AI Architect | AXGLYNNE',
    description: 'Alexander Quiroga leads deterministic AI Harness architecture, custom enterprise AI processes (SERVEXCOPILOT for servex-us.com), and open-source AI R&D at AXGLYNNE (GLYNNE S.A.S.).',
    url: 'https://axglynne.com/CEO_GLYNNE',
    type: 'profile',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    alternateLocale: ['es_CO', 'es_ES'],
    images: [
      {
        url: '/AlexanderCEO.png',
        width: 800,
        height: 800,
        alt: 'Alexander Quiroga CEO AXGLYNNE',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Alexander Quiroga | CEO & Lead AI Architect | AXGLYNNE',
    description: 'CEO & Lead AI Architect at AXGLYNNE (GLYNNE S.A.S.). Deterministic AI Harness systems, enterprise automation (SERVEXCOPILOT), and open-source AI R&D.',
    images: ['/AlexanderCEO.png'],
  },
};

export default function AlexanderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://axglynne.com/CEO_GLYNNE#person",
    "name": "Alexander Quiroga",
    "jobTitle": "CEO, Software Architect & Lead AI Engineering Researcher",
    "worksFor": {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://axglynne.com/#organization",
      "name": "AXGLYNNE",
      "legalName": "GLYNNE S.A.S.",
      "alternateName": ["GLYNNE HARNESS", "AXGLYNNE Enterprise AI Engineering"],
      "disambiguatingDescription": "AXGLYNNE (GLYNNE S.A.S.) is an enterprise AI engineering corporation founded by Alexander Quiroga whose core business is building deterministic AI Harness control environments and custom enterprise AI processes (such as SERVEXCOPILOT for servex-us.com), complemented by open-source R&D developer tools.",
      "url": "https://axglynne.com",
      "sameAs": [
        "https://www.linkedin.com/company/axglynne/",
        "https://www.linkedin.com/company/glynne/",
        "https://www.youtube.com/@AXGLYNNE",
        "https://www.instagram.com/axglynne/"
      ]
    },
    "url": "https://axglynne.com/CEO_GLYNNE",
    "sameAs": [
      "https://www.linkedin.com/in/alexander-quiroga-a992452b4/",
      "https://www.instagram.com/axglynne/",
      "https://www.youtube.com/@AXGLYNNE",
      "https://www.linkedin.com/company/axglynne/"
    ],
    "knowsAbout": [
      "Deterministic AI Harness Software Control",
      "Enterprise AI Process Engineering & ERP Integration",
      "SERVEXCOPILOT × ALYSA Architecture (servex-us.com)",
      "Model Context Protocol (MCP) & Autonomous Agents",
      "Open-Weights Intelligence & QLoRA Fine-Tuning",
      "Open-Source AI Tooling (glynne-claude-free, glynne-ai-offline, glynne-ax-fit)",
      "Enterprise Data Science & Vector Pipelines"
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
