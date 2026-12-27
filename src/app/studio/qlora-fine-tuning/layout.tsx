import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'QLoRA Fine-Tuning & Model Studio · Open-Weights R&D',
  description: 'Part of AXGLYNNE (GLYNNE S.A.S.) complementary sovereign AI R&D stack: adapt open-source LLMs (Qwen 2.5, Llama 3.2, Phi 3.5) with 4-bit QLoRA and Unsloth so custom models can run inside deterministic enterprise AI Harness pipelines.',
  keywords: [
    'LLM Fine-Tuning Studio',
    'QLoRA 4-bit & 8-bit Quantization',
    'Unsloth Acceleration Kernels',
    'Open-Weights Model Adaptation',
    'AI Harness Domain Adaptation',
    'Re-train Llama 3.2 & Qwen 2.5',
    'Custom Dataset JSONL',
    'AXGLYNNE Open-Source R&D Tools'
  ],
  alternates: {
    canonical: 'https://axglynne.com/studio/qlora-fine-tuning',
  },
  openGraph: {
    title: 'QLoRA Fine-Tuning & Model Studio | AXGLYNNE',
    description: 'Complementary R&D studio by AXGLYNNE (GLYNNE S.A.S.) to fine-tune open-weights models with 4-bit QLoRA and export sovereign GGUF weights.',
    url: 'https://axglynne.com/studio/qlora-fine-tuning',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.svg',
        width: 1200,
        height: 630,
        alt: 'AXGLYNNE Model Fine-Tuning Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QLoRA Fine-Tuning & Model Studio | AXGLYNNE',
    description: 'Complementary open-weights QLoRA fine-tuning studio from AXGLYNNE (GLYNNE S.A.S.) R&D ecosystem.',
    images: ['/logos/GLYNNE.svg'],
  },
};

export default function TrainModelLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["WebApplication", "SoftwareApplication"],
        "@id": "https://axglynne.com/studio/qlora-fine-tuning#software",
        "name": "GLYNNE Train · QLoRA LLM Fine-Tuning & Model Alignment Studio",
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "Web Browser / Cloud NVIDIA H100 GPU Cluster",
        "url": "https://axglynne.com/studio/qlora-fine-tuning",
        "description": "Complementary R&D studio by AXGLYNNE (GLYNNE S.A.S.) to fine-tune and adapt open-weights LLMs (Qwen 2.5, Llama 3.2, Phi 3.5) with 4-bit QLoRA and Unsloth for sovereign deployment inside deterministic enterprise AI Harness workflows.",
        "browserRequirements": "Requires JavaScript. Requires HTML5.",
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
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        },
        "featureList": [
          "Re-training of Qwen 2.5, Llama 3.2, and Phi 3.5 open-weights models",
          "Support for custom JSONL datasets and automated synthetic dataset generation",
          "QLoRA 4-bit/8-bit NF4 quantization and Unsloth kernel optimization on NVIDIA H100",
          "Export quantized .GGUF weights for local air-gapped or private API inference"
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
            "name": "GLYNNE Train · LLM Fine-Tuning Studio",
            "item": "https://axglynne.com/studio/qlora-fine-tuning"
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
