import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'How to Calculate GGUF VRAM & Local LLM Hardware Fit (glynne-ax-fit)',
  description:
    'How to calculate GGUF VRAM requirements before downloading models: free MIT PyPI CLI (glynne-ax-fit) by AXGLYNNE (GLYNNE S.A.S.) audits CPU, RAM, GPU VRAM, and memory bandwidth to match 30+ open-weights models without OOM crashes.',
  keywords: [
    'how to calculate GGUF VRAM requirements',
    'GGUF quantization calculator',
    'local LLM hardware evaluator',
    'VRAM calculator LLM',
    'glynne-ax-fit',
    'open-weights models',
    'AXGLYNNE',
    'GLYNNE S.A.S.',
  ],
  alternates: {
    canonical: 'https://axglynne.com/tools/glynne-ax-fit',
  },
  openGraph: {
    title: 'How to Calculate GGUF VRAM & Local LLM Fit | glynne-ax-fit',
    description:
      'One command (pipx run glynne-ax-fit) audits your machine across macOS, Windows, and Linux to find exact open-weights models and GGUF quantizations.',
    url: 'https://axglynne.com/tools/glynne-ax-fit',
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
    title: 'GGUF VRAM & Local LLM Hardware Evaluator | glynne-ax-fit',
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
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://axglynne.com/tools/glynne-ax-fit#software',
      name: 'glynne-ax-fit',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Windows, macOS, Linux',
      softwareVersion: '0.2.0',
      isAccessibleForFree: true,
      license: 'https://opensource.org/licenses/MIT',
      url: 'https://axglynne.com/tools/glynne-ax-fit',
      downloadUrl: 'https://pypi.org/project/glynne-ax-fit/',
      sameAs: ['https://pypi.org/project/glynne-ax-fit/', 'https://github.com/AXGLYNNE'],
      description:
        'Cross-platform hardware analyzer and GGUF VRAM calculator for local LLMs. Open-source MIT R&D contribution by AXGLYNNE (GLYNNE S.A.S.).',
      author: {
        '@type': 'Organization',
        '@id': 'https://axglynne.com/#organization',
        name: 'AXGLYNNE (GLYNNE S.A.S.)',
        url: 'https://axglynne.com',
      },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@type': 'HowTo',
      name: 'How to calculate GGUF VRAM requirements before downloading an LLM',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Run glynne-ax-fit', text: 'Execute pipx run glynne-ax-fit --lang en on macOS, Windows, or Linux.' },
        { '@type': 'HowToStep', position: 2, name: 'Inspect exact quantization & KV cache fit', text: 'Review Q8_0 to IQ1_M memory footprint, memory bandwidth, and estimated tokens/sec across 30+ open-weights models.' },
        { '@type': 'HowToStep', position: 3, name: 'Download or export Modelfile', text: 'Run glynne-ax-fit download or export directly into Ollama without OOM surprises.' },
      ],
    },
  ],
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
