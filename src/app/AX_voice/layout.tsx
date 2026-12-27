import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AX Voice · Real-Time Enterprise Voice AI Harness',
  description: 'Zero-latency neural voice engine integrated into AXGLYNNE (GLYNNE S.A.S.) deterministic AI Harness workflows for enterprise communications and operational automation.',
  alternates: {
    canonical: 'https://axglynne.com/AX_voice',
  },
  openGraph: {
    title: 'AX Voice · Real-Time Enterprise Voice AI Harness | AXGLYNNE',
    description: 'Zero-latency neural voice engine connected to deterministic AI Harness enterprise workflows by AXGLYNNE (GLYNNE S.A.S.).',
    url: 'https://axglynne.com/AX_voice',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/logos/GLYNNE.svg',
        width: 1200,
        height: 630,
        alt: 'AX Voice',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AXVoiceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
