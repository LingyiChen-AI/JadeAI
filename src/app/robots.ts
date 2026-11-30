import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/en',
          '/zh',
          '/en/templates',
          '/zh/templates',
          '/en/blog',
          '/zh/blog',
          '/en/linkedin-photo',
          '/zh/linkedin-photo',
          '/en/interview',
          '/zh/interview',
          '/en/recruit',
          '/zh/recruit',
          '/en/privacy',
          '/zh/privacy',
          '/en/terms',
          '/zh/terms',
        ],
        disallow: [
          '/api/',
          '/en/dashboard',
          '/zh/dashboard',
          '/en/editor/',
          '/zh/editor/',
          '/en/preview/',
          '/zh/preview/',
          '/en/login',
          '/zh/login',
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
