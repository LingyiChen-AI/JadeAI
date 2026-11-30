'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Eye, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { TEMPLATES, type Template } from '@/lib/constants';
import { Link } from '@/i18n/routing';
import { useFingerprint } from '@/hooks/use-fingerprint';
import { ResumePreview } from '@/components/preview/resume-preview';
import { TourOverlay, type TourStepConfig } from '@/components/tour/tour-overlay';
import { useTourStore, hasCompletedTour } from '@/stores/tour-store';
import { templateLabelsMap as templateLabelKeys } from '@/lib/template-labels';
import {
  TEMPLATE_CATEGORIES,
  TEMPLATE_SEO_MAP,
  type TemplateCategory,
} from '@/lib/template-seo';
import { buildMockResume } from '@/lib/mock-resume';
import { UseTemplateButton } from '@/components/templates/use-template-button';
import { cn } from '@/lib/utils';
import type { Locale } from '@/i18n/config';

const TEMPLATES_TOUR_STEPS: TourStepConfig[] = [
  { target: 'tpl-preview', placement: 'bottom', i18nKey: 'tplPreview' },
  { target: 'tpl-use', placement: 'bottom', i18nKey: 'tplUse' },
];

function LazyResumeThumb({
  template,
  locale,
  eager = false,
}: {
  template: Template;
  locale: Locale;
  eager?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(eager);

  useEffect(() => {
    if (visible) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '320px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  const mockResume = useMemo(
    () => (visible ? buildMockResume(template, locale) : null),
    [visible, template, locale]
  );

  return (
    <div
      ref={containerRef}
      className="relative h-[320px] overflow-hidden bg-zinc-50 dark:bg-zinc-950"
    >
      {mockResume ? (
        <div
          className="absolute left-1/2 top-0 origin-top"
          style={{
            width: '794px',
            transform: 'translateX(-50%) scale(0.28)',
          }}
        >
          <ResumePreview resume={mockResume} />
        </div>
      ) : (
        <div className="flex h-full items-center justify-center p-6">
          <div className="h-[260px] w-[195px] animate-pulse rounded-md border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="h-5 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="mt-2 h-2.5 w-1/2 rounded bg-zinc-100 dark:bg-zinc-800" />
            <div className="mt-5 space-y-2">
              <div className="h-2 w-full rounded bg-zinc-100 dark:bg-zinc-800" />
              <div className="h-2 w-5/6 rounded bg-zinc-100 dark:bg-zinc-800" />
              <div className="h-2 w-4/6 rounded bg-zinc-100 dark:bg-zinc-800" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function TemplatesGallery() {
  const t = useTranslations();
  const locale = (useLocale() === 'en' ? 'en' : 'zh') as Locale;
  const isZh = locale === 'zh';
  const searchParams = useSearchParams();
  useFingerprint();

  const [selectedCategory, setSelectedCategory] = useState<'all' | TemplateCategory>('all');
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '');
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);
  const startTour = useTourStore((s) => s.startTour);

  useEffect(() => {
    if (hasCompletedTour('templates')) return;
    if (window.innerWidth < 768) return;
    const timer = setTimeout(() => startTour('templates', TEMPLATES_TOUR_STEPS.length), 800);
    return () => clearTimeout(timer);
  }, [startTour]);

  const filteredTemplates = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEMPLATES.filter((slug) => {
      const profile = TEMPLATE_SEO_MAP[slug];
      if (selectedCategory !== 'all' && profile.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        slug,
        profile.nameEn,
        profile.nameZh,
        profile.taglineEn,
        profile.taglineZh,
        ...profile.rolesEn,
        ...profile.rolesZh,
        ...profile.keywordsEn,
        ...profile.keywordsZh,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, query]);

  const previewResume = useMemo(
    () => (previewTemplate ? buildMockResume(previewTemplate, locale) : null),
    [previewTemplate, locale]
  );

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <Link
            href="/"
            className="mb-3 inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <ArrowLeft className="h-4 w-4" />
            {isZh ? '返回首页' : 'Back to Home'}
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-foreground">
            {isZh ? '50+ 免费专业简历模板库' : '50+ Free Professional Resume Templates'}
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-500 dark:text-zinc-400">
            {isZh
              ? '覆盖 ATS 机筛专用、程序员、金融投行、学术 CV、创意设计与国际化风格，全部免费在线编辑并支持无水印 PDF / Word 导出。'
              : 'ATS-friendly, engineering, finance, academic, creative, and international resume layouts—100% free to edit online with watermark-free PDF and DOCX export.'}
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isZh ? '搜索模板、行业或岗位（如 ATS、程序员）...' : 'Search template or role (e.g. ATS, Engineer)...'
            }
            className="bg-white pl-9 dark:bg-zinc-900"
          />
        </div>
      </div>

      {/* Category tabs */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={cn(
            'cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
            selectedCategory === 'all'
              ? 'border-brand bg-brand text-white'
              : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
          )}
        >
          {isZh ? `全部模板 (${TEMPLATES.length})` : `All Templates (${TEMPLATES.length})`}
        </button>
        {TEMPLATE_CATEGORIES.map((cat) => {
          const count = TEMPLATES.filter((slug) => TEMPLATE_SEO_MAP[slug].category === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                'cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                selectedCategory === cat.id
                  ? 'border-brand bg-brand text-white'
                  : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
              )}
            >
              {isZh ? cat.nameZh : cat.nameEn} ({count})
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filteredTemplates.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center dark:border-zinc-700 dark:bg-zinc-900">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {isZh ? '没有找到匹配的简历模板，试试换个关键词。' : 'No resume templates match your search.'}
          </p>
          <Button
            variant="outline"
            size="sm"
            className="mt-4 cursor-pointer"
            onClick={() => {
              setSelectedCategory('all');
              setQuery('');
            }}
          >
            {isZh ? '查看全部 50 套模板' : 'Show All 50 Templates'}
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredTemplates.map((template, idx) => {
            const profile = TEMPLATE_SEO_MAP[template];
            const label = t(templateLabelKeys[template]);
            const isFirst = idx === 0;

            return (
              <article
                key={template}
                className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all hover:-translate-y-0.5 hover:shadow-lg dark:border-zinc-700 dark:bg-zinc-900"
              >
                {/* Template name + ATS badge */}
                <div className="flex items-center justify-between gap-2 border-b border-zinc-100 px-4 py-3 dark:border-zinc-800">
                  <Link
                    href={`/templates/${template}`}
                    className="flex items-center gap-1 text-sm font-semibold text-zinc-800 transition-colors hover:text-brand dark:text-zinc-200"
                  >
                    <span>{label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                  {profile.atsScore === 'High' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      ATS
                    </span>
                  )}
                </div>

                {/* Clickable scaled preview */}
                <Link href={`/templates/${template}`} className="block" aria-label={label}>
                  <LazyResumeThumb template={template} locale={locale} eager={idx < 8} />
                </Link>

                {/* Target roles caption */}
                <div className="border-t border-zinc-100 px-4 pt-2.5 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                  <p className="truncate">
                    {(isZh ? profile.rolesZh : profile.rolesEn).slice(0, 2).join(' · ')}
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex gap-2 px-4 py-3">
                  <Button
                    {...(isFirst ? { 'data-tour': 'tpl-preview' } : {})}
                    variant="outline"
                    size="sm"
                    className="flex-1 cursor-pointer gap-1.5"
                    onClick={() => setPreviewTemplate(template)}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {t('templates.preview')}
                  </Button>
                  <UseTemplateButton
                    template={template}
                    size="sm"
                    className="flex-1"
                    dataTour={isFirst ? 'tpl-use' : undefined}
                  />
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Full-size preview dialog */}
      <Dialog
        open={!!previewTemplate}
        onOpenChange={(open) => {
          if (!open) setPreviewTemplate(null);
        }}
      >
        <DialogContent className="flex h-[90vh] w-[90vw] max-h-[90vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-[900px]">
          <DialogHeader className="flex flex-row items-center justify-between shrink-0 border-b border-zinc-100 px-6 py-4 dark:border-zinc-800">
            <DialogTitle>
              {previewTemplate && t(templateLabelKeys[previewTemplate])}
            </DialogTitle>
            {previewTemplate && (
              <div className="mr-6 hidden items-center gap-2 sm:flex">
                <Button asChild variant="outline" size="sm">
                  <Link href={`/templates/${previewTemplate}`}>
                    {isZh ? '查看模板详情' : 'Template Details'}
                  </Link>
                </Button>
                <UseTemplateButton template={previewTemplate} size="sm" />
              </div>
            )}
          </DialogHeader>
          <div className="flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {previewResume && (
              <div className="mx-auto w-full max-w-[794px] p-6">
                <ResumePreview resume={previewResume} />
              </div>
            )}
          </div>
          <div className="sticky bottom-0 border-t bg-white p-3 dark:bg-background sm:hidden">
            {previewTemplate && (
              <UseTemplateButton template={previewTemplate} className="w-full" />
            )}
          </div>
        </DialogContent>
      </Dialog>

      <TourOverlay tourId="templates" steps={TEMPLATES_TOUR_STEPS} />
    </div>
  );
}
