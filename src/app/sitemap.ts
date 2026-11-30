import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/config';
import { TEMPLATES } from '@/lib/constants';
import { BLOG_POSTS } from '@/lib/blog-data';
import { localizedUrl } from '@/lib/seo';

function makeAlternates(path: string): MetadataRoute.Sitemap[number]['alternates'] {
  return {
    languages: {
      en: localizedUrl('en', path),
      'zh-CN': localizedUrl('zh', path),
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  // Core static & tool routes
  const coreRoutes: {
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }[] = [
    { path: '', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/templates', changeFrequency: 'weekly', priority: 0.95 },
    { path: '/blog', changeFrequency: 'weekly', priority: 0.85 },
    { path: '/linkedin-photo', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/interview', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/recruit', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
    { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
  ];

  for (const route of coreRoutes) {
    for (const locale of locales) {
      entries.push({
        url: localizedUrl(locale, route.path),
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: makeAlternates(route.path),
      });
    }
  }

  // Programmatic SEO: 50 resume templates x 2 locales = 100 landing pages
  for (const slug of TEMPLATES) {
    const path = `/templates/${slug}`;
    for (const locale of locales) {
      entries.push({
        url: localizedUrl(locale, path),
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.85,
        alternates: makeAlternates(path),
      });
    }
  }

  // Bilingual SEO Blog articles
  for (const post of BLOG_POSTS) {
    const path = `/blog/${post.slug}`;
    const updated = new Date(post.updatedAt);
    for (const locale of locales) {
      entries.push({
        url: localizedUrl(locale, path),
        lastModified: updated,
        changeFrequency: 'monthly',
        priority: 0.8,
        alternates: makeAlternates(path),
      });
    }
  }

  return entries;
}
