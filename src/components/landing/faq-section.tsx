import { getHomeFaqItems } from '@/lib/seo';
import type { Locale } from '@/i18n/config';

export function FaqSection({ locale }: { locale: Locale }) {
  const isZh = locale === 'zh';
  const items = getHomeFaqItems(locale);

  return (
    <section
      id="faq"
      className="bg-zinc-50 px-4 py-20 sm:px-6 sm:py-24 lg:px-8 dark:bg-zinc-900/50"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            FAQ
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">
            {isZh ? '常见问题解答' : 'Frequently Asked Questions'}
          </h2>
          <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
            {isZh
              ? '关于免费无水印导出、ATS 简历机筛、隐私安全与离线桌面版的常见疑问'
              : 'Everything you need to know about watermark-free exports, ATS compatibility, privacy, and desktop apps.'}
          </p>
        </div>

        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.question}
              className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
            >
              <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                {item.question}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
