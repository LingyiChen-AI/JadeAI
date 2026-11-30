import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS, getBlogPost, getLocalizedBlogPost } from '@/lib/blog-data';
import { getTemplateSeo } from '@/lib/template-seo';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  localizedUrl,
  normalizeLocale,
  SITE_NAME,
  SITE_URL,
} from '@/lib/seo';
import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = normalizeLocale(rawLocale);
  const rawPost = getBlogPost(slug);
  if (!rawPost) return {};

  const post = getLocalizedBlogPost(rawPost, locale);

  return buildPageMetadata({
    locale,
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.excerpt,
    keywords: post.keywords,
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = normalizeLocale(rawLocale);
  const rawPost = getBlogPost(slug);
  if (!rawPost) notFound();

  const post = getLocalizedBlogPost(rawPost, locale);
  const isZh = locale === 'zh';
  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const recommendedTemplates = post.recommendedTemplates
    .map((tplSlug) => getTemplateSeo(tplSlug))
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const articleUrl = localizedUrl(locale, `/blog/${post.slug}`);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: isZh ? '首页' : 'Home', url: localizedUrl(locale) },
    { name: isZh ? '博客与指南' : 'Blog', url: localizedUrl(locale, '/blog') },
    { name: post.title, url: articleUrl },
  ]);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: isZh ? 'zh-CN' : 'en-US',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.svg`,
      },
    },
    image: `${SITE_URL}/${locale}/opengraph-image`,
  };

  return (
    <article className="mx-auto max-w-3xl space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* Back link */}
      <div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <ArrowLeft className="h-4 w-4" />
          {isZh ? '返回全部文章' : 'Back to All Articles'}
        </Link>
      </div>

      {/* Article header */}
      <header className="space-y-4 border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
          <span className="rounded-full bg-brand-muted px-3 py-1 font-semibold text-brand">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {isZh ? `更新于 ${post.updatedAt}` : `Updated ${post.updatedAt}`}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {isZh ? `${post.readingMinutes} 分钟阅读` : `${post.readingMinutes} min read`}
          </span>
        </div>

        <h1 className="text-3xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">
          {post.title}
        </h1>
        <p className="text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
          {post.excerpt}
        </p>
      </header>

      {/* Article body */}
      <div className="space-y-8">
        {post.sections.map((section) => (
          <section key={section.heading} className="space-y-3.5">
            <h2 className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl dark:text-zinc-100">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph, i) => (
              <p
                key={i}
                className="text-base leading-7 text-zinc-700 dark:text-zinc-300"
              >
                {paragraph}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="list-disc space-y-2 pl-5 text-base leading-7 text-zinc-700 dark:text-zinc-300">
                {section.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Recommended Templates Internal Linking Box */}
      {recommendedTemplates.length > 0 && (
        <section className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
          <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
            {isZh ? '本文推荐直接使用的免费简历模板' : 'Recommended Free Resume Templates'}
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {recommendedTemplates.map((tpl) => (
              <Link
                key={tpl.slug}
                href={`/templates/${tpl.slug}`}
                className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-brand hover:text-brand dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200"
              >
                <span>{isZh ? `${tpl.nameZh}简历模板` : `${tpl.nameEn} Resume Template`}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-brand" />
              </Link>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild className="bg-brand text-white hover:bg-brand-hover">
              <Link href="/dashboard">
                {isZh ? '免费开始制作我的简历' : 'Start Building for Free'}
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/interview">
                {isZh ? '体验 AI 模拟面试' : 'Try AI Mock Interview'}
              </Link>
            </Button>
          </div>
        </section>
      )}

      {/* Related articles */}
      <section className="border-t border-zinc-200 pt-8 dark:border-zinc-800">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
          {isZh ? '更多求职实战指南' : 'More Career & Resume Guides'}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {relatedPosts.map((item) => {
            const localized = getLocalizedBlogPost(item, locale);
            return (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="rounded-xl border border-zinc-200 p-4 transition-colors hover:border-brand/60 dark:border-zinc-800"
              >
                <p className="text-xs font-medium text-brand">{localized.category}</p>
                <h3 className="mt-1.5 line-clamp-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {localized.title}
                </h3>
              </Link>
            );
          })}
        </div>
      </section>
    </article>
  );
}
