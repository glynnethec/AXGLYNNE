import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/Panel',
        '/login',
        '/auth/',
        '/Create_you_GLYNNE_model',
        '/api/'
      ],
    },
    sitemap: 'https://axglynne.com/sitemap.xml',
  };
}
