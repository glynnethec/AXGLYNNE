import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign In · AX Console | AXGLYNNE',
  description: 'Authenticate to access the AXGLYNNE enterprise console and developer workspace.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
