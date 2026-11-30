import type { Metadata } from 'next';
import { Header } from '@/components/layout/header';
import { SettingsDialog } from '@/components/settings/settings-dialog';
import { buildPageMetadata, normalizeLocale } from '@/lib/seo';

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
    path: '/linkedin-photo',
    title: isZh
      ? '免费 AI 职业照 / 领英头像生成器 - 上传自拍一键生成简历证件照'
      : 'Free AI LinkedIn Headshot & Resume Photo Generator',
    description: isZh
      ? '上传一张普通自拍或实时拍照，一键用 AI 生成专业商务职业照、简历寸照与 LinkedIn 领英头像，支持多种比例并可直接设为简历头像。'
      : 'Turn any selfie into a studio-quality LinkedIn headshot or resume ID photo with AI. Choose aspect ratios, customize styling, and apply directly to your resume.',
    keywords: isZh
      ? ['AI职业照生成', '免费简历证件照', 'AI领英头像', '简历头像制作']
      : ['AI LinkedIn headshot generator', 'free resume photo maker', 'AI business portrait', 'ID photo generator'],
  });
}

export default function LinkedInPhotoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
      <SettingsDialog />
    </div>
  );
}
