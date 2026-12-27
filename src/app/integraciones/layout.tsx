import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'Enterprise Integrations & Connectors · AI Harness Ecosystem',
  description:
    'Connect AXGLYNNE (GLYNNE S.A.S.) deterministic AI Harness workflows to WhatsApp Business, Supabase Vector DB, Twilio Voice, HubSpot CRM, Python SDKs, and REST APIs.',
  keywords: [
    'AXGLYNNE Integrations',
    'AI Harness Enterprise Connectors',
    'WhatsApp Business AI Integration',
    'Supabase pgvector RAG',
    'Twilio AI Voice Gateway',
    'HubSpot CRM AI Sync',
    'GLYNNE S.A.S. REST API',
  ],
  alternates: {
    canonical: 'https://axglynne.com/integraciones',
  },
  openGraph: {
    title: 'Enterprise Integrations & Connectors | AXGLYNNE (GLYNNE S.A.S.)',
    description:
      'Native enterprise connectors integrating AXGLYNNE deterministic AI Harness processes with messaging, telephony, CRMs, and vector databases.',
    url: 'https://axglynne.com/integraciones',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/logos/GLYNNE.svg', width: 1200, height: 630, alt: 'AXGLYNNE Integrations' }],
  },
  robots: { index: true, follow: true },
};

export default function IntegracionesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
