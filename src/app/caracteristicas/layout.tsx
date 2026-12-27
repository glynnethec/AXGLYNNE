import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'Platform Capabilities · Deterministic Guardrails & AI Infrastructure',
  description:
    'Explore AXGLYNNE (GLYNNE S.A.S.) engineering capabilities: deterministic guardrails, enterprise data sovereignty, vector RAG, real-time voice streaming, and complementary QLoRA fine-tuning.',
  keywords: [
    'Deterministic AI Guardrails',
    'Enterprise Data Sovereignty',
    'AXGLYNNE Engineering Capabilities',
    'Vector RAG Integration',
    'AX Voice WebSocket',
    'QLoRA Fine-Tuning Studio',
  ],
  alternates: {
    canonical: 'https://axglynne.com/caracteristicas',
  },
  openGraph: {
    title: 'Engineering Capabilities & Deterministic Guardrails | AXGLYNNE',
    description:
      'Deterministic guardrails, zero-retention data sovereignty, vector RAG, and sovereign AI infrastructure by AXGLYNNE (GLYNNE S.A.S.).',
    url: 'https://axglynne.com/caracteristicas',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/logos/GLYNNE.svg', width: 1200, height: 630, alt: 'AXGLYNNE Capabilities' }],
  },
  robots: { index: true, follow: true },
};

export default function CaracteristicasLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
