import type { Metadata } from 'next';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import { BLOG_POSTS, getLocalizedBlogPost } from '@/lib/blog-data';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  localizedUrl,
  normalizeLocale,
} from '@/lib/seo';
import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const isZh = locale === 'zh';

  return buildPageMetadata({
    locale,
    path: '/blog',
    title: isZh
      ? '求职简历与 AI 面试实战指南博客'
      : 'Resume Writing, ATS & AI Interview Guide Blog',
    description: isZh
      ? 'JadeAI 官方博客：分享 ATS 简历机筛攻略、程序员/金融/外企英文简历写作技巧、STAR 模拟面试法则与开源工具实战教程。'
      : 'Actionable guides on ATS resume formatting, software engineer resumes, bilingual CVs, STAR method mock interviews, and open-source career tools.',
    keywords: isZh
      ? ['简历写作技巧', 'ATS简历指南', '面试准备攻略', '英文简历教程', 'JadeAI博客']
      : ['resume writing blog', 'ATS resume tips', 'job interview guides', 'career advice', 'JadeAI blog'],
  });
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const isZh = locale === 'zh';

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: isZh ? '首页' : 'Home', url: localizedUrl(locale) },
    { name: isZh ? '博客与指南' : 'Blog', url: localizedUrl(locale, '/blog') },
  ]);

  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <header className="space-y-3 border-b border-zinc-200 pb-8 dark:border-zinc-800">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand">
          {isZh ? '求职实战专栏' : 'Career & Resume Guides'}
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">
          {isZh ? '简历优化、ATS 机筛与 AI 面试指南' : 'Resume Tips, ATS Strategy & Interview Guides'}
        </h1>
        <p className="max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
          {isZh
            ? '用经过验证的简历排版规范、量化成果公式与 AI 模拟面试方法，帮你拿下更多大厂与海外岗位面试邀约。'
            : 'Practical playbooks for beating Applicant Tracking Systems, writing quantified bullets, and acing technical & behavioral interviews.'}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {BLOG_POSTS.map((rawPost) => {
          const post = getLocalizedBlogPost(rawPost, locale);
          return (
            <article
              key={post.slug}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="rounded-full bg-brand-muted px-2.5 py-0.5 font-medium text-brand">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.publishedAt}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {isZh ? `${post.readingMinutes} 分钟阅读` : `${post.readingMinutes} min read`}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-bold leading-snug text-zinc-900 transition-colors group-hover:text-brand dark:text-zinc-100">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
                >
                  {isZh ? '阅读全文' : 'Read Article'}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom Conversion Banner */}
      <section className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
              {isZh ? '准备好直接套用 ATS 高通过率模板了吗？' : 'Ready to put these tips into practice?'}
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {isZh
                ? '50 套专业简历模板完全免费，支持 AI 润色与无水印 PDF / Word 导出。'
                : 'Pick from 50+ free ATS-friendly templates and export watermark-free PDF or DOCX in minutes.'}
            </p>
          </div>
          <Button asChild className="shrink-0 bg-brand text-white hover:bg-brand-hover">
            <Link href="/templates">
              {isZh ? '浏览 50 套免费模板' : 'Browse 50+ Free Templates'}
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
