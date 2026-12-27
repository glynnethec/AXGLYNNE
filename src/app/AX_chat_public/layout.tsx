import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AX Chat · Enterprise AI Harness & Architecture Advisor',
  description: 'Interactive AI advisor by AXGLYNNE (GLYNNE S.A.S.) demonstrating deterministic AI Harness workflows, enterprise process automation, and custom system architecture.',
  alternates: {
    canonical: 'https://axglynne.com/AX_chat_public',
  },
  openGraph: {
    title: 'AX Chat · Enterprise AI Harness & Architecture Advisor | AXGLYNNE',
    description: 'Interactive enterprise AI advisor by AXGLYNNE (GLYNNE S.A.S.) showcasing deterministic AI Harness workflows and custom enterprise AI engineering.',
    url: 'https://axglynne.com/AX_chat_public',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.svg',
        width: 1200,
        height: 630,
        alt: 'AX Chat',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AXChatPublicLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
