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
    path: '/privacy',
    title: isZh ? '隐私政策' : 'Privacy Policy',
    description: isZh
      ? `${SITE_NAME} 隐私政策：说明简历数据存储、本地 API Key 安全、开源自托管与用户数据权利。`
      : `${SITE_NAME} Privacy Policy: how resume data, local BYOK API keys, and optional authentication are handled.`,
  });
}

export default async function PrivacyPage({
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
          {isZh ? '隐私政策' : 'Privacy Policy'}
        </h1>
        <p className="mt-2 text-sm text-zinc-500">
          {isZh ? '最后更新：2026 年 11 月' : 'Last updated: November 2026'}
        </p>

        <div className="mt-8 space-y-6 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
          {isZh ? (
            <>
              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  1. 我们收集哪些信息
                </h2>
                <p>
                  {SITE_NAME} 是一款开源免费的 AI 简历构建工具。你输入的简历内容仅用于为你提供编辑、预览、导出与分享服务。在未开启账号登录时，系统仅通过匿名浏览器标识关联你的简历记录；如果你使用离线桌面客户端或自托管 Docker 实例，所有数据完全保存在你自己的本地设备或服务器中。
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  2. API Key 与 AI 请求安全
                </h2>
                <p>
                  你在设置页填写的第三方 AI 模型 API Key（如 OpenAI、Anthropic、Google Gemini 等）仅保存在你的浏览器本地存储（localStorage）中，不会写入平台数据库或向无关第三方出售。当你主动触发 AI 润色、翻译、模拟面试或职业照生成时，相关请求内容会被发送到你配置的模型服务商以返回结果。
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  3. 公开分享链接
                </h2>
                <p>
                  只有当你主动生成简历分享链接时，持有该链接的人才可以查看对应简历；你可以随时为分享链接设置访问密码或一键撤销分享。
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  4. 数据导出、删除与开源透明度
                </h2>
                <p>
                  你可以随时将简历导出为 JSON/PDF/DOCX 或在工作台永久删除任意简历记录。项目全部源代码已在{' '}
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand underline"
                  >
                    GitHub
                  </a>{' '}
                  开源，欢迎审计与反馈。
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  1. Information We Handle
                </h2>
                <p>
                  {SITE_NAME} is an open-source AI resume builder. Resume content you create is stored solely to provide editing, preview, export, and optional sharing functionality. When running the desktop client or self-hosting via Docker, all resume data remains strictly on your own device or server.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  2. Local API Keys (BYOK) & AI Processing
                </h2>
                <p>
                  Any AI provider API key you configure (OpenAI, Anthropic, Google Gemini, or compatible endpoints) is stored locally in your browser localStorage. When you invoke AI features such as rewriting, translation, mock interviews, or headshot generation, your request is forwarded only to the AI provider you selected.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  3. Shared Resume Links
                </h2>
                <p>
                  Resumes remain private unless you explicitly generate a public share link. You can optionally protect any share link with a password and revoke it at any time.
                </p>
              </section>
              <section className="space-y-2">
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  4. Data Ownership & Open-Source Transparency
                </h2>
                <p>
                  You retain full ownership of your resumes and may export (PDF, DOCX, HTML, JSON) or permanently delete them anytime. Our full source code is publicly auditable on{' '}
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand underline"
                  >
                    GitHub
                  </a>
                  .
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
