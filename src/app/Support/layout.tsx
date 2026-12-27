import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'Technical Support & Engineering Helpdesk | AXGLYNNE',
  description:
    'Direct technical support channel for AXGLYNNE (GLYNNE S.A.S.) enterprise AI Harness deployments, API integrations, and sovereign developer infrastructure.',
  alternates: {
    canonical: 'https://axglynne.com/Support',
  },
  robots: { index: true, follow: true },
};

export default function SupportLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
