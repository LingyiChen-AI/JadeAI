import type { Metadata } from 'next';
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
    path: '/editor',
    title: isZh ? '在线简历编辑器' : 'Resume Editor',
    description: isZh
      ? 'JadeAI 所见即所得拖拽式 AI 简历编辑器。'
      : 'JadeAI live drag-and-drop AI resume editor.',
    noIndex: true,
  });
}

export default function EditorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="h-screen overflow-hidden bg-zinc-50">{children}</div>;
}
