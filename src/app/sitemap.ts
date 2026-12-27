import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://axglynne.com';

  // Explicit Tier 1, Tier 2, and Tier 3 priority hierarchy for Google Sitelinks & AI Search
  const routesWithPriority = [
    // TIER 1: Core Enterprise AI Harness Business, Flagship Production Case Study, Spanish Silo & Machine-Readable Specs
    { route: '', priority: 1.0, changeFrequency: 'daily' as const },
    { route: '/es', priority: 0.98, changeFrequency: 'weekly' as const },
    { route: '/case-studies/servex', priority: 0.98, changeFrequency: 'weekly' as const },
    { route: '/Methodology', priority: 0.98, changeFrequency: 'weekly' as const },
    { route: '/ai_only', priority: 0.95, changeFrequency: 'weekly' as const },
    { route: '/security', priority: 0.92, changeFrequency: 'monthly' as const },
    { route: '/About', priority: 0.90, changeFrequency: 'monthly' as const },
    { route: '/Industries', priority: 0.88, changeFrequency: 'monthly' as const },
    { route: '/servex-specification', priority: 0.88, changeFrequency: 'monthly' as const },
    { route: '/CEO_GLYNNE', priority: 0.88, changeFrequency: 'monthly' as const },
    { route: '/contact', priority: 0.85, changeFrequency: 'monthly' as const },

    // TIER 2: Dedicated SEO Silos (Open-Source PyPI Tools, Fine-Tuning Studio, Gateway & Docs)
    { route: '/tools/glynne-claude-free', priority: 0.88, changeFrequency: 'weekly' as const },
    { route: '/tools/glynne-ai-offline', priority: 0.88, changeFrequency: 'weekly' as const },
    { route: '/tools/glynne-ax-fit', priority: 0.88, changeFrequency: 'weekly' as const },
    { route: '/studio/qlora-fine-tuning', priority: 0.85, changeFrequency: 'weekly' as const },
    { route: '/models_provider', priority: 0.82, changeFrequency: 'weekly' as const },
    { route: '/Librarymodel', priority: 0.80, changeFrequency: 'weekly' as const },
    { route: '/ai-available', priority: 0.80, changeFrequency: 'daily' as const },
    { route: '/docs', priority: 0.80, changeFrequency: 'weekly' as const },
    { route: '/AX_chat_public', priority: 0.75, changeFrequency: 'weekly' as const },
    { route: '/AX_voice', priority: 0.75, changeFrequency: 'weekly' as const },
    { route: '/integraciones', priority: 0.72, changeFrequency: 'monthly' as const },
    { route: '/caracteristicas', priority: 0.70, changeFrequency: 'monthly' as const },
    { route: '/novedades', priority: 0.65, changeFrequency: 'weekly' as const },
    { route: '/Support', priority: 0.60, changeFrequency: 'monthly' as const },
    { route: '/status', priority: 0.55, changeFrequency: 'daily' as const },

    // TIER 3: Legal & Compliance Pages (Low priority to avoid Sitelinks cannibalization)
    { route: '/privacy-policy', priority: 0.20, changeFrequency: 'yearly' as const },
    { route: '/terms-of-service', priority: 0.20, changeFrequency: 'yearly' as const },
    { route: '/cookie-policy', priority: 0.20, changeFrequency: 'yearly' as const }
  ];

  const lastMod = new Date('2026-12-27T00:00:00.000Z');

  return routesWithPriority.map((item) => ({
    url: `${baseUrl}${item.route}`,
    lastModified: lastMod,
    changeFrequency: item.changeFrequency,
    priority: item.priority
  }));
}


