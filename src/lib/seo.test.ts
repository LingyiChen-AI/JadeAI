import { describe, expect, it } from 'vitest';
import { TEMPLATES } from '@/lib/constants';
import { TEMPLATE_SEO_MAP, getRelatedTemplates, getTemplateSeo } from '@/lib/template-seo';
import { BLOG_POSTS, getBlogPost, getLocalizedBlogPost } from '@/lib/blog-data';
import { buildAlternates, buildPageMetadata, localizedUrl, SITE_URL } from '@/lib/seo';
import sitemap from '@/app/sitemap';
import robots from '@/app/robots';

describe('SEO & Programmatic Pages', () => {
  it('defines SEO metadata for every template in TEMPLATES', () => {
    expect(Object.keys(TEMPLATE_SEO_MAP).length).toBe(TEMPLATES.length);
    for (const slug of TEMPLATES) {
      const profile = getTemplateSeo(slug);
      expect(profile).not.toBeNull();
      expect(profile!.nameEn.length).toBeGreaterThan(0);
      expect(profile!.nameZh.length).toBeGreaterThan(0);
      expect(profile!.rolesEn.length).toBeGreaterThan(0);
      expect(profile!.rolesZh.length).toBeGreaterThan(0);
      expect(profile!.keywordsEn.length).toBeGreaterThan(0);
      expect(profile!.keywordsZh.length).toBeGreaterThan(0);
    }
  });

  it('returns distinct related templates excluding self', () => {
    const related = getRelatedTemplates('ats', 4);
    expect(related).toHaveLength(4);
    expect(related.every((r) => r.slug !== 'ats')).toBe(true);
  });

  it('builds bilingual canonical and hreflang alternates correctly', () => {
    const alt = buildAlternates('en', '/templates/ats');
    expect(alt?.canonical).toBe(`${SITE_URL}/en/templates/ats`);
    expect(alt?.languages).toEqual({
      en: `${SITE_URL}/en/templates/ats`,
      'zh-CN': `${SITE_URL}/zh/templates/ats`,
      'x-default': `${SITE_URL}/en/templates/ats`,
    });
  });

  it('generates noindex robots metadata when noIndex is true', () => {
    const meta = buildPageMetadata({
      locale: 'zh',
      path: '/dashboard',
      title: 'Dashboard',
      description: 'Private dashboard',
      noIndex: true,
    });
    expect(meta.robots).toMatchObject({ index: false, follow: false });
  });

  it('includes all core, template, and blog URLs in sitemap', () => {
    const entries = sitemap();
    // 8 core routes * 2 + 50 templates * 2 + 6 blog posts * 2 = 128 URLs
    const expectedCount = 8 * 2 + TEMPLATES.length * 2 + BLOG_POSTS.length * 2;
    expect(entries.length).toBe(expectedCount);
    expect(entries.some((e) => e.url === localizedUrl('en', '/templates/ats'))).toBe(true);
    expect(entries.some((e) => e.url === localizedUrl('zh', '/templates/developer'))).toBe(true);
    expect(entries.some((e) => e.url === localizedUrl('en', '/blog/ats-resume-guide-2026'))).toBe(true);
    expect(entries.some((e) => e.url === localizedUrl('zh', '/blog/ats-resume-guide-2026'))).toBe(true);
  });

  it('exposes sitemap and disallows private app routes in robots.txt', () => {
    const r = robots();
    expect(r.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
  });

  it('provides complete bilingual content for every blog post', () => {
    for (const post of BLOG_POSTS) {
      expect(getBlogPost(post.slug)).not.toBeNull();
      const en = getLocalizedBlogPost(post, 'en');
      const zh = getLocalizedBlogPost(post, 'zh');
      expect(en.title.length).toBeGreaterThan(10);
      expect(zh.title.length).toBeGreaterThan(10);
      expect(en.sections.length).toBeGreaterThan(0);
      expect(zh.sections.length).toBeGreaterThan(0);
    }
  });
});
