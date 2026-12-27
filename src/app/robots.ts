import { MetadataRoute } from 'next';

const DISALLOWED_PATHS = [
  '/Panel',
  '/login',
  '/auth/',
  '/Create_you_GLYNNE_model',
  '/api/',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/ai_only',
          '/Methodology',
          '/Servex_solution',
          '/servex-specification',
          '/security',
          '/About',
          '/Industries',
          '/CEO_GLYNNE',
          '/claude-free',
          '/AX_ai_offline',
          '/AXfit_hardware_evaluator',
          '/llms.txt',
          '/llms-full.txt',
        ],
        disallow: DISALLOWED_PATHS,
      },
      // Explicit GEO allow-list for Generative AI & Search Crawlers
      {
        userAgent: [
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'PerplexityBot',
          'ClaudeBot',
          'anthropic-ai',
          'Google-Extended',
          'Applebot-Extended',
        ],
        allow: [
          '/',
          '/ai_only',
          '/Methodology',
          '/Servex_solution',
          '/servex-specification',
          '/security',
          '/About',
          '/Industries',
          '/CEO_GLYNNE',
          '/claude-free',
          '/AX_ai_offline',
          '/AXfit_hardware_evaluator',
          '/docs',
          '/llms.txt',
          '/llms-full.txt',
        ],
        disallow: DISALLOWED_PATHS,
      },
    ],
    sitemap: 'https://axglynne.com/sitemap.xml',
  };
}
