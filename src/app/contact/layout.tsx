import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'Contact AXGLYNNE Engineering · AI Harness & Enterprise AI Assessment',
  description: 'Schedule an engineering assessment with AXGLYNNE (GLYNNE S.A.S.) for deterministic AI Harness systems, custom enterprise AI processes, MCP workflows, and sovereign private deployment.',
  keywords: [
    'Contact AXGLYNNE',
    'GLYNNE S.A.S. Engineering Assessment',
    'Enterprise AI Harness Consultation',
    'Custom Enterprise AI Process Development',
    'MCP Agent Protocol Integration',
    'SERVEXCOPILOT Engineering Team',
    'Sovereign AI Deployment Quote'
  ],
  alternates: {
    canonical: 'https://axglynne.com/contact',
  },
  openGraph: {
    title: 'Contact AXGLYNNE Engineering · AI Harness & Enterprise AI | AXGLYNNE',
    description: 'Book an engineering assessment for deterministic AI Harness systems, custom enterprise AI process automation, and sovereign infrastructure.',
    url: 'https://axglynne.com/contact',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    alternateLocale: ['es_CO', 'es_ES'],
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.svg',
        width: 1200,
        height: 630,
        alt: 'AXGLYNNE Contact',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact AXGLYNNE Engineering · AI Harness & Enterprise AI',
    description: 'Schedule an enterprise assessment for deterministic AI Harness systems and custom AI process engineering.',
    images: ['/logos/GLYNNE.svg'],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "AXGLYNNE Contact & Enterprise AI Engineering Assessment",
    "description": "Official contact page for deterministic AI Harness engineering, custom enterprise AI processes, MCP orchestration, and private deployment.",
    "url": "https://axglynne.com/contact",
    "mainEntity": {
      "@type": ["Organization", "ProfessionalService"],
      "@id": "https://axglynne.com/#organization",
      "name": "AXGLYNNE",
      "legalName": "GLYNNE S.A.S.",
      "alternateName": ["GLYNNE HARNESS", "AXGLYNNE Enterprise AI Engineering"],
      "url": "https://axglynne.com",
      "email": "gateway@axglynne.com",
      "sameAs": [
        "https://www.linkedin.com/company/axglynne/",
        "https://www.linkedin.com/company/glynne/",
        "https://www.youtube.com/@AXGLYNNE",
        "https://www.instagram.com/axglynne/",
        "https://www.linkedin.com/in/alexander-quiroga-a992452b4/",
        "https://www.informacolombia.com/directorio-empresas/informacion-empresa/glynne-sas"
      ],
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+57-314-253-4962",
          "contactType": "secretary",
          "availableLanguage": ["Spanish", "English"],
          "areaServed": ["US", "LATAM", "ES", "Global"]
        },
        {
          "@type": "ContactPoint",
          "telephone": "+57-312-345-5328",
          "contactType": "management",
          "availableLanguage": ["Spanish", "English"],
          "areaServed": ["US", "LATAM", "ES", "Global"]
        }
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
