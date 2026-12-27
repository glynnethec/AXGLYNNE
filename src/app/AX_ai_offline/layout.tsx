import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'GLYNNE AI-Offline · Private Zero-Internet Local AI CLI | AXGLYNNE',
  description:
    'Open-source MIT R&D contribution by AXGLYNNE (GLYNNE S.A.S.): install glynne-ai-offline via pip and run glynne-ai to auto-select, download, and chat with a private open-weights AI model 100% offline (<=30% RAM/VRAM).',
  keywords: [
    'glynne-ai-offline',
    'offline AI CLI',
    'local AI without internet',
    'private LLM chat',
    'pip install glynne-ai-offline',
    'GGUF offline chat',
    'AXGLYNNE',
  ],
  alternates: {
    canonical: 'https://axglynne.com/AX_ai_offline',
  },
  openGraph: {
    title: 'GLYNNE AI-Offline · Private Local AI in One Command | AXGLYNNE',
    description:
      'Zero weird setups. Installs via pip/pipx, inspects your hardware, picks an optimal <=30% memory model, and runs 100% offline with graph memory.',
    url: 'https://axglynne.com/AX_ai_offline',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.svg',
        width: 1200,
        height: 630,
        alt: 'GLYNNE AI-Offline by AXGLYNNE',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GLYNNE AI-Offline | AXGLYNNE',
    description: 'Run your own private AI locally with zero internet in one command: pip install glynne-ai-offline.',
    images: ['/logos/GLYNNE.svg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const AI_OFFLINE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'glynne-ai-offline',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Windows, macOS, Linux',
  softwareVersion: '0.1.0',
  isAccessibleForFree: true,
  license: 'https://opensource.org/licenses/MIT',
  url: 'https://axglynne.com/AX_ai_offline',
  downloadUrl: 'https://pypi.org/project/glynne-ai-offline/',
  sameAs: ['https://pypi.org/project/glynne-ai-offline/'],
  description:
    'Free zero-internet local AI CLI (<=30% RAM/VRAM) with Markdown graph memory, Code Mode sandbox, and native device tools.',
  author: {
    '@type': 'Organization',
    name: 'AXGLYNNE (GLYNNE S.A.S.)',
    url: 'https://axglynne.com',
  },
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
};

export default function AXAiOfflineLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(AI_OFFLINE_JSON_LD) }}
      />
      {children}
    </>
  );
}
