import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'AI Models Directory & Benchmarks · R&D Evaluation Matrix',
  description: 'Part of AXGLYNNE (GLYNNE S.A.S.) R&D evaluation stack: benchmark open-weights and frontier models (Llama 3.3, Qwen 2.5, DeepSeek R1, Phi 3.5) across latency, context windows, and hardware fit.',
  keywords: [
    'AI Model Directory',
    'LLM Inference Speed Benchmarks',
    'Available AI Models Catalog',
    'Open-Source LLMs Library',
    'Llama 3.3 70B',
    'DeepSeek R1',
    'Qwen 2.5',
    'Phi 3.5 Mini',
    'AXGLYNNE AI Directory'
  ],
  alternates: {
    canonical: 'https://axglynne.com/ai-available',
  },
  openGraph: {
    title: 'AI Models Directory & Benchmarks | AXGLYNNE',
    description: 'Complementary R&D benchmark catalog by AXGLYNNE (GLYNNE S.A.S.) comparing language, vision, and voice models for enterprise AI Harness selection.',
    url: 'https://axglynne.com/ai-available',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.svg',
        width: 1200,
        height: 630,
        alt: 'AXGLYNNE AI Model Catalog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Models Directory & Benchmarks | AXGLYNNE',
    description: 'R&D benchmark matrix by AXGLYNNE (GLYNNE S.A.S.) for comparing open-weights and frontier AI models.',
    images: ['/logos/GLYNNE.svg'],
  },
};

export default function IaAvailableLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DataCatalog",
        "@id": "https://axglynne.com/ai-available#catalog",
        "name": "AXGLYNNE AI Models Directory & Inference Benchmarks",
        "url": "https://axglynne.com/ai-available",
        "description": "Complementary R&D benchmark directory maintained by AXGLYNNE (GLYNNE S.A.S.) evaluating open-weights and frontier AI models (Llama 3.3 70B, DeepSeek R1, Qwen 2.5, Phi 3.5, Whisper) for enterprise AI Harness workflows.",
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
        }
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
            "name": "AI Models Directory & Benchmarks",
            "item": "https://axglynne.com/ai-available"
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
