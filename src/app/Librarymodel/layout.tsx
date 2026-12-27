import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'Open-Weights AI Model Library (GGUF) · Sovereign R&D Stack',
  description: 'Part of AXGLYNNE (GLYNNE S.A.S.) open-source R&D infrastructure: curated GGUF 4-bit, 8-bit, and FP16 open-weights models supporting air-gapped and sovereign enterprise AI Harness deployments.',
  keywords: [
    'Open-Weights AI Models',
    'GGUF Quantization Catalog',
    'Air-Gapped AI Models',
    'Offline AI Deployment',
    'Private Enterprise AI Weights',
    'Llama 3.3 70B Local Deployment',
    'Qwen 2.5 Coder Offline',
    'DeepSeek R1 Local Weights',
    'AXGLYNNE Model Library'
  ],
  alternates: {
    canonical: 'https://axglynne.com/Librarymodel',
  },
  openGraph: {
    title: 'Open-Weights AI Model Library | AXGLYNNE',
    description: 'Complementary open-weights GGUF repository maintained by AXGLYNNE (GLYNNE S.A.S.) for sovereign and air-gapped enterprise AI deployments.',
    url: 'https://axglynne.com/Librarymodel',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.svg',
        width: 1200,
        height: 630,
        alt: 'AXGLYNNE Open-Weights Library',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Open-Weights AI Model Library | AXGLYNNE',
    description: 'Complementary GGUF open-weights catalog by AXGLYNNE (GLYNNE S.A.S.) for private and air-gapped AI deployments.',
    images: ['/logos/GLYNNE.svg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function LibraryModelLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DataCatalog",
        "@id": "https://axglynne.com/Librarymodel#library",
        "name": "AXGLYNNE Open-Weights & Air-Gapped AI Model Library",
        "description": "Complementary R&D catalog of quantized GGUF (Q4_K_M, Q8_0, FP16) open-weights models curated by AXGLYNNE (GLYNNE S.A.S.) to support private, air-gapped enterprise AI Harness deployments.",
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
        "url": "https://axglynne.com/Librarymodel"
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
            "name": "Open-Weights AI Model Library",
            "item": "https://axglynne.com/Librarymodel"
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
