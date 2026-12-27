import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: '/Segurity',
        destination: '/security',
        permanent: true,
      },
      {
        source: '/seguridad',
        destination: '/es',
        permanent: true,
      },
      {
        source: '/comparar',
        destination: '/ai-available',
        permanent: true,
      },
      {
        source: '/servex_espesification',
        destination: '/servex-specification',
        permanent: true,
      },
      {
        source: '/ia_vailable',
        destination: '/ai-available',
        permanent: true,
      },
      {
        source: '/claude-free',
        destination: '/tools/glynne-claude-free',
        permanent: true,
      },
      {
        source: '/AX_ai_offline',
        destination: '/tools/glynne-ai-offline',
        permanent: true,
      },
      {
        source: '/AXfit_hardware_evaluator',
        destination: '/tools/glynne-ax-fit',
        permanent: true,
      },
      {
        source: '/TrainModel',
        destination: '/studio/qlora-fine-tuning',
        permanent: true,
      },
      {
        source: '/Servex_solution',
        destination: '/case-studies/servex',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(self), geolocation=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
