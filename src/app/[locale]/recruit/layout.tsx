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
    path: '/recruit',
    title: isZh
      ? 'AI 智能招聘与候选人评估工作台 - 简历筛选与面试题生成'
      : 'AI Hiring & Candidate Evaluation Workbench - Resume Screening & Interview Questions',
    description: isZh
      ? '面向面试官与招聘团队的免费开源 AI 辅助招聘工作台：一键解析候选人简历、按维度自动评估、生成定制化面试追问清单与评估报告。'
      : 'Free open-source AI hiring workbench for recruiters and engineering managers: evaluate candidate resumes by custom criteria, generate tailored interview questions, and export hiring reports.',
    keywords: isZh
      ? ['AI招聘筛选', '候选人简历评估', 'AI生成面试题', '开源ATS招聘工具']
      : ['AI candidate screening', 'resume evaluation tool', 'AI interview question generator', 'open source hiring workbench'],
  });
}

export default function RecruitLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-background">
      <Header />
      <main>{children}</main>
      <SettingsDialog />
    </div>
  );
}
