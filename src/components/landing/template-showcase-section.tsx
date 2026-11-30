'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ResumePreview } from '@/components/preview/resume-preview';
import { buildMockResume } from '@/lib/mock-resume';
import { TEMPLATE_SEO_MAP } from '@/lib/template-seo';
import type { Template } from '@/lib/constants';
import type { Locale } from '@/i18n/config';

const FEATURED_TEMPLATES: { id: Template; labelKey: string }[] = [
  { id: 'ats', labelKey: 'dashboard.templateAts' },
  { id: 'modern', labelKey: 'dashboard.templateModern' },
  { id: 'developer', labelKey: 'dashboard.templateDeveloper' },
  { id: 'minimal', labelKey: 'dashboard.templateMinimal' },
  { id: 'two-column', labelKey: 'dashboard.templateTwoColumn' },
  { id: 'executive', labelKey: 'dashboard.templateExecutive' },
  { id: 'finance', labelKey: 'dashboard.templateFinance' },
  { id: 'creative', labelKey: 'dashboard.templateCreative' },
];

function TemplateCard({
  template,
  label,
  locale,
}: {
  template: Template;
  label: string;
  locale: Locale;
}) {
  const mockResume = buildMockResume(template, locale);
  const profile = TEMPLATE_SEO_MAP[template];
  const isZh = locale === 'zh';

  return (
    <Link
      href={`/templates/${template}`}
      className="group block overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-brand/50 hover:shadow-xl hover:shadow-zinc-200/50 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:shadow-zinc-900/50"
    >
      <div className="relative h-[320px] overflow-hidden bg-zinc-50 dark:bg-zinc-950">
        <div
          className="absolute left-1/2 top-1/2"
          style={{
            width: '794px',
            transform: 'translate(-50%, -50%) scale(0.28)',
            transformOrigin: 'center center',
          }}
        >
          <ResumePreview resume={mockResume} />
        </div>
        <div className="absolute inset-x-0 bottom-0 flex items-center justify-center bg-gradient-to-t from-black/60 via-black/25 to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1 rounded-full bg-brand px-3.5 py-1.5 text-xs font-semibold text-white shadow">
            {isZh ? '查看与使用此模板' : 'Preview & Use Template'}
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-zinc-100 px-4 py-3 dark:border-zinc-700">
        <p className="text-sm font-medium text-zinc-900 group-hover:text-brand dark:text-zinc-100">
          {label}
        </p>
        {profile.atsScore === 'High' && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            <CheckCircle2 className="h-3 w-3" />
            ATS
          </span>
        )}
      </div>
    </Link>
  );
}

export function TemplateShowcaseSection() {
  const t = useTranslations('landing.templates');
  const tGlobal = useTranslations();
  const locale = (useLocale() === 'en' ? 'en' : 'zh') as Locale;

  return (
    <section
      id="templates"
      className="bg-zinc-50 px-4 py-24 sm:px-6 sm:py-32 lg:px-8 dark:bg-zinc-900/50"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">
            {t('title')}
          </h2>
          <p className="mt-4 text-base text-zinc-600 sm:text-lg dark:text-zinc-400">
            {t('subtitle')}
          </p>
        </div>

        {/* Mobile horizontal scroll */}
        <div
          className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-4 snap-x snap-mandatory sm:hidden [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none' }}
        >
          {FEATURED_TEMPLATES.map(({ id, labelKey }) => (
            <div key={id} className="w-[280px] flex-shrink-0 snap-center">
              <TemplateCard template={id} label={tGlobal(labelKey)} locale={locale} />
            </div>
          ))}
        </div>

        {/* Desktop grid */}
        <div className="hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_TEMPLATES.map(({ id, labelKey }) => (
            <TemplateCard key={id} template={id} label={tGlobal(labelKey)} locale={locale} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/templates"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
          >
            {t('viewAll')}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
