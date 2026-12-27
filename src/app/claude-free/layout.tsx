import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'GLYNNE Claude Free · Run Claude Code Free with Gemini 3.5 & Nemotron | AXGLYNNE',
  description:
    'Open-source MIT R&D contribution by AXGLYNNE (GLYNNE S.A.S.): install glynne-claude-free (pipx install glynne-claude-free) to run Claude Code CLI 100% free using Google Gemini 3.5, NVIDIA Nemotron 3.5, Kimi K3.1, OpenRouter :free, Zhipu, and Groq with zero MITM, token compression, and real-time monitoring.',
  keywords: [
    'glynne-claude-free',
    'claude code free',
    'free claude code gateway',
    'claude code without subscription',
    'claude code gratis',
    'anthropic to openai proxy',
    'gemini 3.5 claude code',
    'nvidia nemotron 3.5 claude code',
    'kimi claude code',
    'pipx install glynne-claude-free',
    'pip install glynne-claude-free',
    'AXGLYNNE',
    'GLYNNE S.A.S.',
  ],
  authors: [{ name: 'AXGLYNNE (GLYNNE S.A.S.)', url: 'https://axglynne.com' }],
  creator: 'AXGLYNNE (GLYNNE S.A.S.)',
  publisher: 'AXGLYNNE',
  category: 'Developer Tools',
  alternates: {
    canonical: 'https://axglynne.com/claude-free',
  },
  openGraph: {
    title: 'GLYNNE Claude Free · All the Power of Claude Code, 100% Free & Open Source',
    description:
      'One command (glynne-claude-free) connects Claude Code CLI to free Gemini 3.5, NVIDIA Nemotron 3.5, Kimi K3.1, and OpenRouter APIs with zero MITM, automatic failover, and live token tracking.',
    url: 'https://axglynne.com/claude-free',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.svg',
        width: 1200,
        height: 630,
        alt: 'GLYNNE Claude Free by AXGLYNNE',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GLYNNE Claude Free · Free Claude Code CLI Gateway | AXGLYNNE',
    description:
      'Run Claude Code 100% free with Gemini 3.5 & NVIDIA Nemotron 3.5 in one command: pipx install glynne-claude-free.',
    images: ['/logos/GLYNNE.svg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const CLAUDE_FREE_GRAPH_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://axglynne.com/claude-free#software',
      name: 'glynne-claude-free',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Windows, macOS, Linux',
      softwareVersion: '0.1.0',
      isAccessibleForFree: true,
      license: 'https://opensource.org/licenses/MIT',
      url: 'https://axglynne.com/claude-free',
      downloadUrl: 'https://pypi.org/project/glynne-claude-free/',
      sameAs: ['https://pypi.org/project/glynne-claude-free/'],
      featureList: [
        'Dual Anthropic /v1/messages and OpenAI /v1/chat/completions local gateway',
        'Automatic failover across Google Gemini 3.5, NVIDIA Nemotron 3.5, Kimi K3.1, OpenRouter :free, Zhipu, and Groq',
        'Gemini 3.x thought_signature preservation for multi-turn tool calling',
        'SHA-256 history deduplication and sliding-window token compression',
        'Real-time 1s terminal monitor and web dashboard at http://127.0.0.1:20129/',
        'Zero MITM: uses official ANTHROPIC_BASE_URL without root CA certificates',
      ],
      description:
        'Open-source dual Anthropic/OpenAI local gateway that connects Claude Code CLI to free-tier AI models (Google Gemini 3.5, NVIDIA Nemotron 3.5, Kimi K3.1, OpenRouter :free, Zhipu, Groq) with automatic failover, token compression, and real-time RPM/TPM monitoring.',
      author: {
        '@type': 'Organization',
        name: 'AXGLYNNE (GLYNNE S.A.S.)',
        url: 'https://axglynne.com',
      },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'HowTo',
      name: 'How to run Claude Code for free with glynne-claude-free',
      description: 'Install glynne-claude-free from PyPI and connect Claude Code CLI to free Google Gemini 3.5 and NVIDIA Nemotron 3.5 APIs in under one minute.',
      totalTime: 'PT1M',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Install glynne-claude-free from PyPI',
          text: 'Run pipx install glynne-claude-free (or pip install glynne-claude-free) on Windows, macOS, or Linux.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Launch and paste your free API key',
          text: 'Run glynne-claude-free and paste a free Google Gemini API key from aistudio.google.com/apikey (and optionally an NVIDIA NIM key from build.nvidia.com/models).',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Code with Claude Code CLI',
          text: 'glynne-claude-free auto-installs Claude Code if missing, starts the local gateway at 127.0.0.1:20129, and launches Claude Code ready to edit files and run Bash.',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How can I use Claude Code for free without an Anthropic subscription?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Install glynne-claude-free via pipx install glynne-claude-free and run glynne-claude-free. It routes Claude Code locally through ANTHROPIC_BASE_URL to free-tier APIs such as Google Gemini 3.5, NVIDIA Nemotron 3.5, Kimi K3.1, and OpenRouter :free.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does glynne-claude-free use MITM proxies or install root CA certificates?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. Unlike MITM-based proxies, glynne-claude-free uses official ANTHROPIC_BASE_URL environment routing on 127.0.0.1:20129 without modifying /etc/hosts or installing root certificates.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which free AI models work best with glynne-claude-free?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Google Gemini 3.5 Flash Lite (1M context window) is the primary recommended default, followed by NVIDIA NIM (nvidia/nemotron-3.5-super-vl-120b-a12b and moonshotai/kimi-k3.1-pro), OpenRouter :free models (qwen3-coder:free, deepseek-r1-0528:free), Zhipu glm-4-flash, and Groq.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does glynne-claude-free reduce token consumption and avoid rate limits?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'It deduplicates repeated file reads using SHA-256, compacts stale tool outputs outside the active window, trims verbose JSON schemas, rotates multiple comma-separated API keys round-robin, and fails over automatically on HTTP 429.',
          },
        },
      ],
    },
  ],
};

export default function ClaudeFreeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CLAUDE_FREE_GRAPH_JSON_LD) }}
      />
      {children}
    </>
  );
}
