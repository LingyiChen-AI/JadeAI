import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { TEMPLATES } from '@/lib/constants';
import {
  getRelatedTemplates,
  getTemplateFaqs,
  getTemplateSeo,
  TEMPLATE_CATEGORIES,
} from '@/lib/template-seo';
import { buildMockResume } from '@/lib/mock-resume';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  localizedUrl,
  normalizeLocale,
} from '@/lib/seo';
import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { ResumePreview } from '@/components/preview/resume-preview';
import { UseTemplateButton } from '@/components/templates/use-template-button';

export function generateStaticParams() {
  return TEMPLATES.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale = normalizeLocale(rawLocale);
  const profile = getTemplateSeo(slug);
  if (!profile) return {};

  const isZh = locale === 'zh';
  const title = isZh
    ? `${profile.nameZh}简历模板（免费无水印 PDF/Word 导出）`
    : `Free ${profile.nameEn} Resume Template — Online Editor & PDF Download`;
  const description = isZh
    ? `${profile.taglineZh}。适用岗位：${profile.rolesZh.join('、')}。支持在线拖拽编辑、AI 润色优化与无水印 PDF / DOCX 免费导出。`
    : `${profile.taglineEn}. Ideal for ${profile.rolesEn.join(', ')}. Customize online with AI and download watermark-free PDF & DOCX for free.`;

  return buildPageMetadata({
    locale,
    path: `/templates/${profile.slug}`,
    title,
    description,
    keywords: isZh ? profile.keywordsZh : profile.keywordsEn,
  });
}

export default async function TemplateDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale = normalizeLocale(rawLocale);
  const profile = getTemplateSeo(slug);
  if (!profile) notFound();

  const isZh = locale === 'zh';
  const mockResume = buildMockResume(profile.slug, locale);
  const related = getRelatedTemplates(profile.slug, 4);
  const faqs = getTemplateFaqs(profile, locale);
  const categoryInfo = TEMPLATE_CATEGORIES.find((c) => c.id === profile.category);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: isZh ? '首页' : 'Home', url: localizedUrl(locale) },
    { name: isZh ? '简历模板库' : 'Templates', url: localizedUrl(locale, '/templates') },
    {
      name: isZh ? `${profile.nameZh}简历模板` : `${profile.nameEn} Resume Template`,
      url: localizedUrl(locale, `/templates/${profile.slug}`),
    },
  ]);

  const faqJsonLd = buildFaqJsonLd(faqs);

  const layoutLabel =
    profile.layout === 'single-column'
      ? isZh
        ? '单栏线性布局'
        : 'Single-Column'
      : profile.layout === 'two-column'
        ? isZh
          ? '左右双栏布局'
          : 'Two-Column'
        : isZh
          ? '模块化网格布局'
          : 'Modular Grid';

  return (
    <div className="space-y-12 pb-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400"
      >
        <Link href="/" className="hover:text-zinc-900 dark:hover:text-zinc-100">
          {isZh ? '首页' : 'Home'}
        </Link>
        <span>/</span>
        <Link href="/templates" className="hover:text-zinc-900 dark:hover:text-zinc-100">
          {isZh ? '模板库' : 'Templates'}
        </Link>
        <span>/</span>
        <span className="font-medium text-zinc-900 dark:text-zinc-100">
          {isZh ? `${profile.nameZh}简历模板` : `${profile.nameEn} Template`}
        </span>
      </nav>

      {/* Main split section: Live Preview + SEO Details & CTA */}
      <section className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        {/* Left: Live full-fidelity template preview */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center justify-between border-b border-zinc-100 bg-zinc-50/70 px-5 py-3 dark:border-zinc-800 dark:bg-zinc-900">
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {isZh ? '实时高清模板预览（所见即所得）' : 'Live High-Resolution Template Preview'}
              </span>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                {isZh ? '100% 免费 · 无水印' : '100% Free · No Watermark'}
              </span>
            </div>
            <div className="overflow-x-auto bg-zinc-100/70 p-4 sm:p-6 dark:bg-zinc-950">
              <div className="mx-auto max-w-[794px] overflow-hidden rounded-lg bg-white shadow-md">
                <ResumePreview resume={mockResume} />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Conversion + Specs + Highlights */}
        <div className="space-y-6 lg:sticky lg:top-20 lg:col-span-5">
          <div>
            {categoryInfo && (
              <span className="inline-flex items-center rounded-full bg-brand-muted px-3 py-1 text-xs font-semibold text-brand">
                {isZh ? categoryInfo.nameZh : categoryInfo.nameEn}
              </span>
            )}
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">
              {isZh
                ? `${profile.nameZh}简历模板`
                : `${profile.nameEn} Resume Template`}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {isZh ? profile.descriptionZh : profile.descriptionEn}
            </p>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <UseTemplateButton
              template={profile.slug}
              size="lg"
              showIcon
              label={isZh ? '立即免费使用此模板' : 'Use This Template Free'}
              className="h-12 flex-1 rounded-xl text-base font-semibold shadow-md shadow-brand/20"
            />
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 rounded-xl"
            >
              <Link href="/templates">
                <ArrowLeft className="mr-1.5 h-4 w-4" />
                {isZh ? '浏览全部 50 套' : 'All 50 Templates'}
              </Link>
            </Button>
          </div>

          {/* Quick Spec Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                {isZh ? 'ATS 机筛兼容' : 'ATS Compatibility'}
              </div>
              <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {profile.atsScore === 'High'
                  ? isZh
                    ? '高（强推荐网申）'
                    : 'High (ATS-Optimized)'
                  : isZh
                    ? '标准（推荐直投）'
                    : 'Standard (Visual)'}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                <Layers className="h-4 w-4 text-brand" />
                {isZh ? '版式结构' : 'Layout Type'}
              </div>
              <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {layoutLabel}
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                <Download className="h-4 w-4 text-blue-500" />
                {isZh ? '导出格式' : 'Export Formats'}
              </div>
              <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                PDF / 1-Page / DOCX / HTML
              </p>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                <FileText className="h-4 w-4 text-amber-500" />
                {isZh ? '费用与水印' : 'Pricing'}
              </div>
              <p className="mt-1 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {isZh ? '完全免费 · 零水印' : '100% Free · No Watermark'}
              </p>
            </div>
          </div>

          {/* Best For Roles */}
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {isZh ? '适用岗位与求职方向' : 'Best Suited For'}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {(isZh ? profile.rolesZh : profile.rolesEn).map((role) => (
                <span
                  key={role}
                  className="rounded-lg bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          {/* Design Highlights */}
          <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
            <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {isZh ? '为什么选择这款模板？' : 'Why Choose This Template'}
            </h2>
            <ul className="mt-3 space-y-2.5">
              {(isZh ? profile.highlightsZh : profile.highlightsEn).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-400"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Template FAQ section */}
      <section className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
          {isZh ? '常见问题' : 'Frequently Asked Questions'}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {faqs.map((faq) => (
            <div key={faq.question} className="space-y-2">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {faq.question}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Templates (Internal linking mesh for SEO) */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
            {isZh ? '相似推荐模板' : 'Related Resume Templates'}
          </h2>
          <Link
            href="/templates"
            className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline"
          >
            {isZh ? '查看全部 50 套' : 'View all 50 templates'}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((rel) => (
            <Link
              key={rel.slug}
              href={`/templates/${rel.slug}`}
              className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-zinc-900 group-hover:text-brand dark:text-zinc-100">
                    {isZh ? `${rel.nameZh}模板` : `${rel.nameEn} Template`}
                  </h3>
                  {rel.atsScore === 'High' && (
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      ATS
                    </span>
                  )}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {isZh ? rel.taglineZh : rel.taglineEn}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand">
                {isZh ? '查看与使用' : 'Preview & Use'}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
