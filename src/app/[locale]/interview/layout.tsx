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
    path: '/interview',
    title: isZh
      ? 'AI 模拟面试练习 - 基于简历与 JD 智能追问和评分报告'
      : 'AI Mock Interview Practice - JD-Based Follow-Ups & Feedback Report',
    description: isZh
      ? '基于你的真实简历与目标岗位 JD 开展 AI 模拟面试。6 种预设面试官角色、多轮深度追问、面试后生成详细能力雷达图与逐题优化建议。'
      : 'Practice realistic AI mock interviews tailored to your resume and target job description. 6 interviewer personas, adaptive follow-up questions, and detailed feedback reports.',
    keywords: isZh
      ? ['AI模拟面试', '免费模拟面试练习', '技术面HR面模拟', '大厂面试准备工具']
      : ['AI mock interview', 'free interview practice tool', 'JD based mock interview', 'job interview prep'],
  });
}

export default function InterviewLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
      <SettingsDialog />
    </div>
  );
}
