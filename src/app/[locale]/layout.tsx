import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { SessionProvider } from 'next-auth/react';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from '@/components/layout/theme-provider';
import { RuntimeConfigProvider } from '@/components/providers/runtime-config-provider';
import { BrandProvider } from '@/components/layout/brand-provider';
import { UpdateNotice } from '@/components/desktop/update-notice';
import { buildPageMetadata, normalizeLocale, SITE_NAME } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const isZh = locale === 'zh';

  const base = buildPageMetadata({
    locale,
    path: '',
    title: isZh
      ? `${SITE_NAME} - 免费开源 AI 智能简历生成器 | 50套 ATS 专业模板与无水印 PDF 导出`
      : `${SITE_NAME} - Free Open-Source AI Resume Builder | 50+ ATS Templates & PDF Export`,
    description: isZh
      ? '免费开源的 AI 简历制作神器：内置 50 套专业与 ATS 友好简历模板、拖拽编辑器、AI 对话润色、JD 匹配评分、模拟面试与 AI 职业照，支持无水印导出 PDF/Word/HTML。'
      : 'Build professional, ATS-friendly resumes in minutes for free. 50+ templates, drag-and-drop editor, AI writing assistant, JD match analyzer, mock interviews, and watermark-free PDF/DOCX export.',
    keywords: isZh
      ? [
          'AI简历生成器',
          '免费简历模板',
          'ATS简历模板',
          '在线简历制作免费无水印',
          '程序员简历模板',
          'AI模拟面试',
          '开源简历工具',
          'JadeAI',
        ]
      : [
          'AI resume builder',
          'free resume builder no watermark',
          'ATS friendly resume templates',
          'open source resume builder',
          'AI mock interview',
          'resume PDF DOCX export',
          'JadeAI',
        ],
  });

  return {
    ...base,
    title: {
      default: base.title as string,
      template: `%s | ${SITE_NAME}`,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const authEnabled = process.env.AUTH_ENABLED === 'true';
  const desktop = process.env.JADE_RUNTIME === 'desktop';

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) {
    notFound();
  }

  const messages = (await import(`../../../messages/${locale}.json`)).default;

  return (
    <SessionProvider>
      <RuntimeConfigProvider authEnabled={authEnabled} desktop={desktop}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            <BrandProvider>
              <TooltipProvider>
                {children}
                <Toaster />
                {/* Renders nothing outside the Electron shell. */}
                <UpdateNotice />
              </TooltipProvider>
            </BrandProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </RuntimeConfigProvider>
    </SessionProvider>
  );
}
