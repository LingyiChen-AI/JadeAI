import type { Metadata } from 'next';
import { Header } from '@/components/layout/header';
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
    path: '/dashboard',
    title: isZh ? '我的简历工作台' : 'My Resumes Dashboard',
    description: isZh
      ? '管理、编辑与导出你的全部 AI 简历。'
      : 'Manage, edit, and export all your AI-powered resumes.',
    noIndex: true,
  });
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
    </div>
  );
}
