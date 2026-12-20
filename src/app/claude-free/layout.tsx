import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'GLYNNE Claude Free · Run Claude Code Free with Gemini & Nemotron | AXGLYNNE',
  description:
    'Install glynne-claude-free from PyPI and run Claude Code 100% free and open source using Google Gemini 3.5, NVIDIA Nemotron 3.5, Kimi K3.1, OpenRouter :free, Zhipu, and Groq with automatic failover and real-time token monitoring.',
  keywords: [
    'glynne-claude-free',
    'claude code free',
    'free claude code gateway',
    'anthropic to openai proxy',
    'gemini claude code',
    'nvidia nemotron 3.5 claude code',
    'kimi claude code',
    'pip install glynne-claude-free',
    'AXGLYNNE',
  ],
  alternates: {
    canonical: 'https://axglynne.com/claude-free',
  },
  openGraph: {
    title: 'GLYNNE Claude Free · All the Power of Claude Code, 100% Free & Open Source',
    description:
      'One command (glynne-claude-free) connects Claude Code CLI to free Gemini 3.5, NVIDIA Nemotron 3.5, and OpenRouter APIs with zero MITM, automatic failover, and live token tracking.',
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
    title: 'GLYNNE Claude Free | AXGLYNNE',
    description:
      'Use Claude Code free with Gemini 3.5 & NVIDIA Nemotron 3.5 in one command: pipx install glynne-claude-free.',
    images: ['/logos/GLYNNE.svg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ClaudeFreeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
