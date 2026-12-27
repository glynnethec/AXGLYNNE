import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Run Local LLMs 100% Offline in Python with Zero Setup (glynne-ai-offline)',
  description:
    'Run local LLMs 100% offline with zero setup in Python: install glynne-ai-offline (pip install glynne-ai-offline) and run glynne-ai to auto-select, download, and chat with a private open-weights model (<=30% RAM/VRAM). Open-source MIT R&D by AXGLYNNE (GLYNNE S.A.S.).',
  keywords: [
    'run local LLM offline python',
    'glynne-ai-offline',
    'offline AI CLI',
    'local AI without internet',
    'private LLM chat',
    'pip install glynne-ai-offline',
    'GGUF offline chat',
    'AXGLYNNE',
  ],
  alternates: {
    canonical: 'https://axglynne.com/tools/glynne-ai-offline',
  },
  openGraph: {
    title: 'Run Local LLMs 100% Offline in Python | glynne-ai-offline',
    description:
      'Zero weird setups. Installs via pip/pipx, inspects your hardware, picks an optimal <=30% memory model, and runs 100% offline with graph memory.',
    url: 'https://axglynne.com/tools/glynne-ai-offline',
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
    title: 'Run Local LLMs 100% Offline | glynne-ai-offline',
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
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://axglynne.com/tools/glynne-ai-offline#software',
      name: 'glynne-ai-offline',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Windows, macOS, Linux',
      softwareVersion: '0.1.0',
      isAccessibleForFree: true,
      license: 'https://opensource.org/licenses/MIT',
      url: 'https://axglynne.com/tools/glynne-ai-offline',
      downloadUrl: 'https://pypi.org/project/glynne-ai-offline/',
      sameAs: ['https://pypi.org/project/glynne-ai-offline/', 'https://github.com/AXGLYNNE/glynne-ai-offline'],
      description:
        'Free zero-internet local AI CLI (<=30% RAM/VRAM) with Markdown graph memory, Code Mode sandbox, and native device tools. Open-source MIT R&D contribution by AXGLYNNE (GLYNNE S.A.S.).',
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
      name: 'How to run a local LLM 100% offline in Python with glynne-ai-offline',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Install via pip or pipx', text: 'Run pipx install glynne-ai-offline or pip install glynne-ai-offline.' },
        { '@type': 'HowToStep', position: 2, name: 'Auto-audit hardware & download model', text: 'Run glynne-ai to inspect RAM/VRAM and download an optimal <=30% memory open-weights GGUF model.' },
        { '@type': 'HowToStep', position: 3, name: 'Disconnect internet & run privately', text: 'Chat, analyze files, and run Code Mode 100% offline with zero external telemetry.' },
      ],
    },
  ],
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
