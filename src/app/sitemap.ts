import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://axglynne.com';

  // Explicit Tier 1, Tier 2, and Tier 3 priority hierarchy for Google Sitelinks & AI Search
  const routesWithPriority = [
    // TIER 1: Core Public Platform, AI Harness Solutions, Catalogs & Developer Research
    { route: '', priority: 1.0, changeFrequency: 'daily' as const },
    { route: '/ai_only', priority: 0.95, changeFrequency: 'weekly' as const },
    { route: '/models_provider', priority: 0.95, changeFrequency: 'weekly' as const },
    { route: '/TrainModel', priority: 0.95, changeFrequency: 'weekly' as const },
    { route: '/Librarymodel', priority: 0.90, changeFrequency: 'weekly' as const },
    { route: '/Methodology', priority: 0.95, changeFrequency: 'weekly' as const },
    { route: '/Servex_solution', priority: 0.95, changeFrequency: 'weekly' as const },
    { route: '/ai-available', priority: 0.90, changeFrequency: 'daily' as const },
    { route: '/AX_chat_public', priority: 0.90, changeFrequency: 'weekly' as const },
    { route: '/AX_voice', priority: 0.85, changeFrequency: 'weekly' as const },
    { route: '/claude-free', priority: 0.90, changeFrequency: 'weekly' as const },
    { route: '/AX_ai_offline', priority: 0.90, changeFrequency: 'weekly' as const },
    { route: '/AXfit_hardware_evaluator', priority: 0.90, changeFrequency: 'weekly' as const },
    { route: '/docs', priority: 0.85, changeFrequency: 'weekly' as const },

    // TIER 2: Technical Specs, Security, Leadership & Institutional
    { route: '/servex-specification', priority: 0.80, changeFrequency: 'monthly' as const },
    { route: '/security', priority: 0.75, changeFrequency: 'monthly' as const },
    { route: '/CEO_GLYNNE', priority: 0.75, changeFrequency: 'monthly' as const },
    { route: '/About', priority: 0.70, changeFrequency: 'monthly' as const },
    { route: '/Industries', priority: 0.70, changeFrequency: 'monthly' as const },
    { route: '/contact', priority: 0.65, changeFrequency: 'monthly' as const },
    { route: '/Blog', priority: 0.75, changeFrequency: 'weekly' as const },
    { route: '/novedades', priority: 0.70, changeFrequency: 'weekly' as const },
    { route: '/modelos', priority: 0.75, changeFrequency: 'weekly' as const },
    { route: '/integraciones', priority: 0.75, changeFrequency: 'monthly' as const },
    { route: '/caracteristicas', priority: 0.70, changeFrequency: 'monthly' as const },
    { route: '/comparar', priority: 0.70, changeFrequency: 'monthly' as const },
    { route: '/industrias', priority: 0.70, changeFrequency: 'monthly' as const },
    { route: '/faq', priority: 0.70, changeFrequency: 'monthly' as const },
    { route: '/Support', priority: 0.65, changeFrequency: 'monthly' as const },
    { route: '/status', priority: 0.60, changeFrequency: 'daily' as const },

    // TIER 3: Legal & Compliance Pages (Low priority to avoid Sitelinks cannibalization)
    { route: '/privacy-policy', priority: 0.20, changeFrequency: 'yearly' as const },
    { route: '/terms-of-service', priority: 0.20, changeFrequency: 'yearly' as const },
    { route: '/cookie-policy', priority: 0.20, changeFrequency: 'yearly' as const }
  ];

  const lastMod = new Date('2026-12-22T00:00:00.000Z');

  return routesWithPriority.map((item) => ({
    url: `${baseUrl}${item.route}`,
    lastModified: lastMod,
    changeFrequency: item.changeFrequency,
    priority: item.priority
  }));
}


