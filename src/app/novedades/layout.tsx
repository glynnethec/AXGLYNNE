import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://axglynne.com'),
  title: 'Release History & Changelog · AXGLYNNE Engineering',
  description:
    'Changelog and engineering releases from AXGLYNNE (GLYNNE S.A.S.): deterministic AI Harness updates, vector RAG sync, voice streaming, and sovereign open-weights R&D.',
  alternates: {
    canonical: 'https://axglynne.com/novedades',
  },
  openGraph: {
    title: 'Release History & Changelog | AXGLYNNE (GLYNNE S.A.S.)',
    description:
      'Engineering milestones, AI Harness infrastructure releases, and developer platform updates from AXGLYNNE.',
    url: 'https://axglynne.com/novedades',
    siteName: 'AXGLYNNE',
    locale: 'en_US',
    type: 'website',
    images: [{ url: '/logos/GLYNNE.svg', width: 1200, height: 630, alt: 'AXGLYNNE Releases' }],
  },
  robots: { index: true, follow: true },
};

export default function NovedadesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
