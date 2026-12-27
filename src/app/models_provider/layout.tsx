import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'Unified Models Provider & Sub-APIs · Sovereign R&D Gateway',
  description: 'Part of AXGLYNNE (GLYNNE S.A.S.) complementary sovereign AI infrastructure: generate isolated OpenAI-compatible Sub-API keys to route open-weights models that power enterprise AI Harness workflows without vendor lock-in.',
  keywords: [
    'Unified AI API Gateway',
    'Sub-API Key Management',
    'OpenAI-Compatible Open-Weights Gateway',
    'AI Model Provider',
    'Qwen 2.5 API Gateway',
    'DeepSeek R1 Sub-APIs',
    'Llama 3.3 70B Inference',
    'AXGLYNNE Models Provider',
    'GLYNNE S.A.S. AI Infrastructure'
  ],
  alternates: {
    canonical: 'https://axglynne.com/models_provider',
  },
  openGraph: {
    title: 'Unified Models Provider & Sub-APIs | AXGLYNNE',
    description: 'Complementary sovereign AI routing layer by AXGLYNNE (GLYNNE S.A.S.): unified OpenAI-compatible Sub-APIs connecting open-weights models to enterprise applications.',
    url: 'https://axglynne.com/models_provider',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.svg',
        width: 1200,
        height: 630,
        alt: 'AXGLYNNE Models Provider',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unified Models Provider & Sub-APIs | AXGLYNNE',
    description: 'Complementary OpenAI-compatible Sub-API gateway by AXGLYNNE (GLYNNE S.A.S.) for open-weights inference.',
    images: ['/logos/GLYNNE.svg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ModelsProviderLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": "https://axglynne.com/models_provider#gateway",
        "name": "AXGLYNNE Unified AI Models Provider & Sub-API Gateway",
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "Cloud NVIDIA H100 API Gateway",
        "description": "Complementary OpenAI-compatible API Gateway built by AXGLYNNE (GLYNNE S.A.S.) as part of its sovereign AI R&D infrastructure—generating isolated Sub-API keys with RPM and token quota controls to power AI Harness and developer workflows.",
        "provider": {
          "@type": "Organization",
          "@id": "https://axglynne.com/#organization",
          "name": "AXGLYNNE",
          "legalName": "GLYNNE S.A.S.",
          "url": "https://axglynne.com",
          "sameAs": [
            "https://www.linkedin.com/company/axglynne/",
            "https://www.linkedin.com/company/glynne/",
            "https://www.youtube.com/@AXGLYNNE",
            "https://www.instagram.com/axglynne/",
            "https://www.linkedin.com/in/alexander-quiroga-a992452b4/",
            "https://www.informacolombia.com/directorio-empresas/informacion-empresa/glynne-sas"
          ]
        },
        "url": "https://axglynne.com/models_provider"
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
            "name": "Unified Models Provider & Sub-APIs",
            "item": "https://axglynne.com/models_provider"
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
