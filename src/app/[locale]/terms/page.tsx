import type { Metadata } from 'next';
import { LandingHeader } from '@/components/landing/landing-header';
import { LandingFooter } from '@/components/landing/landing-footer';
import { buildPageMetadata, GITHUB_REPO_URL, normalizeLocale, SITE_NAME } from '@/lib/seo';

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
    path: '/terms',
    title: isZh ? '服务条款' : 'Terms of Service',
    description: isZh
      ? `${SITE_NAME} 服务条款与开源使用说明。`
      : `${SITE_NAME} Terms of Service and open-source usage terms.`,
  });
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const isZh = locale === 'zh';

  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-zinc-950">
      <LandingHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          {isZh ? '服务条款' : 'Terms of Service'}
        </h1>
        <p className="mt-2 text-sm text-zinc-500">
          {isZh ? '最后更新：2026 年 11 月' : 'Last updated: November 2026'}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
          {isZh ? (
            <>
              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  1. 服务说明
                </h2>
                <p>
                  {SITE_NAME} 免费提供在线简历编辑、模板预览、多格式导出、AI 辅助优化与模拟面试等工具。本服务按“现状”提供，所有核心功能免费开放且无导出水印。
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  2. 用户内容归属与责任
                </h2>
                <p>
                  你对在 {SITE_NAME} 中创建、上传和导出的全部简历内容拥有完整所有权，并应确保所填写信息真实合法，不利用本平台发布违法或侵权内容。使用 AI 生成或润色的文本前，请自行核对准确性。
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  3. 开源许可
                </h2>
                <p>
                  {SITE_NAME} 源代码基于 Apache-2.0 协议在{' '}
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand underline"
                  >
                    GitHub
                  </a>{' '}
                  开源。你可以依据开源协议自由自托管、二次开发或用于个人求职。
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  1. Scope of Service
                </h2>
                <p>
                  {SITE_NAME} provides free online resume building, template previews, multi-format exports, AI writing tools, and mock interview practice on an &ldquo;as-is&rdquo; basis with no export watermarks.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  2. User Content & AI Output
                </h2>
                <p>
                  You retain 100% ownership of all resumes and materials you create or upload. You are responsible for verifying the accuracy of any AI-assisted rewrites, translations, or cover letters before submitting them to employers.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  3. Open-Source License
                </h2>
                <p>
                  {SITE_NAME} is open-source under the Apache-2.0 License on{' '}
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand underline"
                  >
                    GitHub
                  </a>
                  . You are welcome to self-host, audit, and contribute in accordance with the license.
                </p>
              </section>
            </>
          )}
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
