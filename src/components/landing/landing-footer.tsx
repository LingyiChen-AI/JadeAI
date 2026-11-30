import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { Github } from 'lucide-react';
import { GITHUB_REPO_URL } from '@/lib/seo';

export function LandingFooter() {
  const t = useTranslations('landing.footer');
  const locale = useLocale();
  const isZh = locale === 'zh';
  const year = new Date().getFullYear();

  const columns: {
    title: string;
    links: { label: string; href: string; external?: boolean }[];
  }[] = [
    {
      title: t('product.title'),
      links: [
        { label: t('product.templates'), href: '/templates' },
        { label: isZh ? 'AI 模拟面试' : 'AI Mock Interview', href: '/interview' },
        { label: isZh ? 'AI 职业照生成' : 'AI LinkedIn Headshot', href: '/linkedin-photo' },
        { label: isZh ? 'AI 智能招聘' : 'AI Hiring Workbench', href: '/recruit' },
        {
          label: isZh ? '下载桌面客户端 (macOS/Win)' : 'Desktop App (macOS/Win)',
          href: `${GITHUB_REPO_URL}/releases/latest`,
          external: true,
        },
      ],
    },
    {
      title: t('resources.title'),
      links: [
        { label: t('resources.blog'), href: '/blog' },
        { label: isZh ? 'ATS 简历模板' : 'ATS Resume Template', href: '/templates/ats' },
        { label: isZh ? '程序员简历模板' : 'Developer Resume Template', href: '/templates/developer' },
        { label: t('resources.resumeTips'), href: '/blog/ats-resume-guide-2026' },
      ],
    },
    {
      title: t('legal.title'),
      links: [
        { label: t('legal.privacy'), href: '/privacy' },
        { label: t('legal.terms'), href: '/terms' },
        { label: 'GitHub Open Source', href: GITHUB_REPO_URL, external: true },
      ],
    },
  ];

  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-12 sm:py-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            {/* Brand column */}
            <div className="sm:col-span-2 lg:col-span-1">
              <Image src="/logo.svg" alt="JadeAI" width={100} height={30} />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                {isZh
                  ? '开源免费的 AI 智能简历生成器，50 套专业模板与无水印 PDF/DOCX 导出。'
                  : 'Free open-source AI resume builder with 50+ ATS-friendly templates and watermark-free export.'}
              </p>
              <div className="mt-6 flex items-center gap-4">
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="JadeAI GitHub Repository"
                  className="text-zinc-400 transition-colors hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300"
                >
                  <Github className="h-5 w-5" />
                </a>
              </div>
              <a
                href="https://launchai.tools"
                target="_blank"
                rel="noopener noreferrer"
                data-launchai-badge="featured"
                aria-label="Featured on LaunchAI: Build Your Perfect Resume with AI"
                className="mt-6 inline-flex items-center gap-2.5 rounded-md border border-[#1f2a24] bg-[#f8f8f6] px-[13px] py-2.5 text-[#17211b] no-underline transition-opacity hover:opacity-90"
              >
                <img
                  src="https://launchai.tools/brand/launchai-rocket-mark-web.png"
                  alt=""
                  width={34}
                  height={34}
                  loading="lazy"
                  decoding="async"
                  className="block h-[34px] w-[34px] shrink-0 rounded-[5px] object-contain"
                />
                <span className="grid gap-0.5 leading-none">
                  <span className="text-[11px] font-bold uppercase text-[#5f6966]">
                    Featured on
                  </span>
                  <strong className="text-[19px] font-extrabold">LaunchAI</strong>
                </span>
              </a>
            </div>

            {/* Link columns */}
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="block text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-zinc-200 py-6 dark:border-zinc-800">
          <p suppressHydrationWarning className="text-center text-sm text-zinc-400 dark:text-zinc-500">
            {t('copyright', { year })}
          </p>
        </div>
      </div>
    </footer>
  );
}
