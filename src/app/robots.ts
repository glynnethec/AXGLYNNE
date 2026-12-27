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
          '/es',
          '/ai_only',
          '/Methodology',
          '/case-studies/servex',
          '/servex-specification',
          '/security',
          '/About',
          '/Industries',
          '/CEO_GLYNNE',
          '/studio/qlora-fine-tuning',
          '/tools/glynne-claude-free',
          '/tools/glynne-ai-offline',
          '/tools/glynne-ax-fit',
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
          '/es',
          '/ai_only',
          '/Methodology',
          '/case-studies/servex',
          '/servex-specification',
          '/security',
          '/About',
          '/Industries',
          '/CEO_GLYNNE',
          '/studio/qlora-fine-tuning',
          '/tools/glynne-claude-free',
          '/tools/glynne-ai-offline',
          '/tools/glynne-ax-fit',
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
