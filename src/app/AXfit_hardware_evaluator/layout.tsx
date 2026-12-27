import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AX-FIT Hardware Evaluator · Local LLM & GGUF Analyzer | AXGLYNNE',
  description:
    'Open-source MIT R&D contribution by AXGLYNNE (GLYNNE S.A.S.): free PyPI CLI (glynne-ax-fit) to audit CPU, RAM, GPU VRAM, and memory bandwidth—matching 30+ open-weights models and exact .gguf quantizations without OOM crashes.',
  keywords: [
    'glynne-ax-fit',
    'local LLM hardware evaluator',
    'GGUF quantization calculator',
    'VRAM calculator LLM',
    'open-weights models',
    'AXGLYNNE',
    'GLYNNE',
  ],
  alternates: {
    canonical: 'https://axglynne.com/AXfit_hardware_evaluator',
  },
  openGraph: {
    title: 'AX-FIT Hardware Evaluator · Deterministic Local LLM Sizing | AXGLYNNE',
    description:
      'One command (pipx run glynne-ax-fit) audits your machine across macOS, Windows, and Linux to find exact open-weights models and GGUF quantizations.',
    url: 'https://axglynne.com/AXfit_hardware_evaluator',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.svg',
        width: 1200,
        height: 630,
        alt: 'AX-FIT Hardware Evaluator by AXGLYNNE',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AX-FIT Hardware Evaluator | AXGLYNNE',
    description: 'Audit your CPU, RAM, and GPU/VRAM in one command to see which open-weights LLMs fit locally.',
    images: ['/logos/GLYNNE.svg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const AX_FIT_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'glynne-ax-fit',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Windows, macOS, Linux',
  softwareVersion: '0.2.0',
  isAccessibleForFree: true,
  license: 'https://opensource.org/licenses/MIT',
  url: 'https://axglynne.com/AXfit_hardware_evaluator',
  downloadUrl: 'https://pypi.org/project/glynne-ax-fit/',
  sameAs: ['https://pypi.org/project/glynne-ax-fit/'],
  description:
    'Cross-platform hardware analyzer and local LLM recommender for GLYNNE Open-Weights Library and GGUF quantizations.',
  author: {
    '@type': 'Organization',
    name: 'AXGLYNNE (GLYNNE S.A.S.)',
    url: 'https://axglynne.com',
  },
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function AXFitLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(AX_FIT_JSON_LD) }}
      />
      {children}
    </>
  );
}
