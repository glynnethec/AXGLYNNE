import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AX Chat · Public AI Advisor',
  description: 'Public enterprise AI conversational advisor powered by AXGLYNNE.',
  alternates: {
    canonical: 'https://axglynne.com/AX_chat_public',
  },
  openGraph: {
    title: 'AX Chat · Public AI Advisor | AXGLYNNE',
    description: 'Public enterprise AI conversational advisor powered by AXGLYNNE.',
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
