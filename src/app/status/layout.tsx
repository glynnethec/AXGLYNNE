import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'System Status & Infrastructure Uptime | AXGLYNNE',
  description:
    'Live operational status of AXGLYNNE (GLYNNE S.A.S.) inference gateways, WebSocket voice relays, GPU training clusters, and enterprise vector storage.',
  alternates: {
    canonical: 'https://axglynne.com/status',
  },
  robots: { index: true, follow: true },
};

export default function StatusLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
