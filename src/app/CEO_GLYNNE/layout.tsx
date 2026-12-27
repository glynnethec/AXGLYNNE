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
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": "https://axglynne.com/CEO_GLYNNE#profile",
        "url": "https://axglynne.com/CEO_GLYNNE",
        "name": "Alexander Quiroga — Founder & CEO of AXGLYNNE (GLYNNE S.A.S.)",
        "mainEntity": {
          "@type": "Person",
          "@id": "https://axglynne.com/CEO_GLYNNE#person",
          "name": "Alexander Quiroga",
          "jobTitle": "Founder, CEO & Lead AI Systems Architect",
          "description": "Founder and CEO of GLYNNE S.A.S. (AXGLYNNE), a legally registered Colombian software and AI engineering company (NIT 901966512). With 9+ years in software architecture, he leads deterministic AI Harness engineering, custom enterprise AI processes (including SERVEXCOPILOT for servex-us.com), and open-source AI R&D.",
          "worksFor": {
            "@type": ["Organization", "ProfessionalService"],
            "@id": "https://axglynne.com/#organization",
            "name": "AXGLYNNE",
            "legalName": "GLYNNE S.A.S.",
            "taxID": "901966512",
            "url": "https://axglynne.com",
            "sameAs": [
              "https://www.linkedin.com/company/axglynne/",
              "https://www.crunchbase.com/organization/axglynne",
              "https://clutch.co/profile/axglynne",
              "https://www.informacolombia.com/directorio-empresas/informacion-empresa/glynne-sas",
              "https://github.com/AXGLYNNE",
              "https://huggingface.co/AXGLYNNE-AI",
              "https://www.youtube.com/@AXGLYNNE",
              "https://www.instagram.com/axglynne/"
            ]
          },
          "url": "https://axglynne.com/CEO_GLYNNE",
          "sameAs": [
            "https://www.linkedin.com/in/alexander-quiroga-a992452b4/",
            "https://www.instagram.com/axglynne/",
            "https://www.youtube.com/@AXGLYNNE",
            "https://www.linkedin.com/company/axglynne/",
            "https://github.com/AXGLYNNE"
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
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Who is the CEO of AXGLYNNE (GLYNNE S.A.S.)?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Alexander Quiroga is the Founder, CEO, and Lead AI Systems Architect of GLYNNE S.A.S. (operating as AXGLYNNE), with over 9 years of software engineering experience building deterministic AI Harness architectures, enterprise automation systems like SERVEXCOPILOT for servex-us.com, and open-source PyPI AI tools."
            }
          },
          {
            "@type": "Question",
            "name": "¿Quién es el CEO de AXGLYNNE y esta empresa es confiable?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "El fundador y CEO es Alexander Quiroga (arquitecto de software con más de 9 años de experiencia). AXGLYNNE es la marca comercial de GLYNNE S.A.S., empresa legalmente constituida en Colombia (NIT 901966512, verificable en Informa Colombia, Clutch y Crunchbase), con despliegues empresariales reales en producción como SERVEXCOPILOT (servexcopilot.com) para SERVEX US (servex-us.com) y código abierto auditado en GitHub y PyPI."
            }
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
