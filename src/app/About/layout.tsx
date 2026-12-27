import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'About AXGLYNNE (GLYNNE S.A.S.) · Deterministic AI Harness & Enterprise AI',
  description: 'Learn about AXGLYNNE (GLYNNE S.A.S.): core business engineering deterministic AI Harness systems and custom enterprise AI processes (proven with SERVEXCOPILOT for servex-us.com), complemented by open-source R&D tools.',
  keywords: [
    'About AXGLYNNE',
    'GLYNNE S.A.S.',
    'Deterministic AI Harness',
    'Enterprise AI Process Engineering',
    'SERVEXCOPILOT servex-us.com',
    'Alexander Quiroga CEO',
    'Model Context Protocol (MCP) Engineering',
    'Custom Enterprise AI Systems',
    'Open-Source AI R&D Contribution',
    'Latin America AI Engineering Company'
  ],
  alternates: {
    canonical: 'https://axglynne.com/About',
  },
  openGraph: {
    title: 'About AXGLYNNE (GLYNNE S.A.S.) · Deterministic AI Harness & Enterprise AI',
    description: 'Core B2B engineering of deterministic AI Harness systems and custom enterprise AI processes—proven with SERVEXCOPILOT for servex-us.com—backed by open-source AI R&D.',
    url: 'https://axglynne.com/About',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    alternateLocale: ['es_CO', 'es_ES'],
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.svg',
        width: 1200,
        height: 630,
        alt: 'About AXGLYNNE',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About AXGLYNNE (GLYNNE S.A.S.) · Deterministic AI Harness & Enterprise AI',
    description: 'Deterministic AI Harness & custom enterprise AI process engineering (SERVEXCOPILOT for servex-us.com), complemented by open-source R&D tools.',
    images: ['/logos/GLYNNE.svg'],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "mainEntity": {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://axglynne.com/#organization",
      "name": "AXGLYNNE",
      "legalName": "GLYNNE S.A.S.",
      "alternateName": ["GLYNNE HARNESS", "AXGLYNNE Enterprise AI Engineering", "AXGLYNNE Data Science & AI Engineering"],
      "disambiguatingDescription": "AXGLYNNE (GLYNNE S.A.S., NIT 901966512) is an enterprise software architecture and AI engineering company whose core business model is developing deterministic AI Harness systems and full-cycle custom AI processes for enterprises—proven in production with SERVEXCOPILOT (servexcopilot.com) for SERVEX US (servex-us.com). Its open-source tools (glynne-claude-free, glynne-ai-offline, glynne-ax-fit, QLoRA Studio, GGUF Library, and API Gateway) represent its R&D contribution to open AI.",
      "url": "https://axglynne.com",
      "inLanguage": ["en", "es"],
      "description": "Enterprise AI engineering company (GLYNNE S.A.S.) building deterministic AI Harness control systems and turnkey enterprise AI workflows (SERVEXCOPILOT for servex-us.com), complemented by open-source developer tools and sovereign AI R&D.",
      "founder": {
        "@type": "Person",
        "name": "Alexander Quiroga",
        "jobTitle": "CEO, Software Architect & Lead AI Engineering Researcher",
        "sameAs": [
          "https://www.linkedin.com/in/alexander-quiroga-a992452b4/",
          "https://www.instagram.com/axglynne/",
          "https://www.youtube.com/@AXGLYNNE"
        ]
      },
      "sameAs": [
        "https://www.linkedin.com/company/axglynne/",
        "https://www.linkedin.com/company/glynne/",
        "https://www.youtube.com/@AXGLYNNE",
        "https://www.instagram.com/axglynne/",
        "https://www.linkedin.com/in/alexander-quiroga-a992452b4/",
        "https://www.informacolombia.com/directorio-empresas/informacion-empresa/glynne-sas",
        "https://servexcopilot.com/"
      ],
      "knowsAbout": [
        "Deterministic AI Harness Software Control",
        "Enterprise AI Process Engineering & ERP Integration",
        "SERVEXCOPILOT × ALYSA Production AI Deployment (servex-us.com)",
        "Model Context Protocol (MCP) Process Engineering",
        "Open-Weights Model Re-training & Adaptation (QLoRA / Unsloth)",
        "Open-Source AI Developer Tools (glynne-claude-free, glynne-ai-offline, glynne-ax-fit)",
        "Advanced RAG Pipelines & Data Science Matrix Optimization"
      ]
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
