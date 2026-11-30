import { Suspense } from 'react';
import type { Metadata } from 'next';
import { TEMPLATES } from '@/lib/constants';
import { TEMPLATE_SEO_MAP } from '@/lib/template-seo';
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  localizedUrl,
  normalizeLocale,
} from '@/lib/seo';
import { TemplatesGallery } from '@/components/templates/templates-gallery';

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
    path: '/templates',
    title: isZh
      ? '50+ 免费简历模板库 - ATS 友好、程序员、金融、学术与双栏简历在线制作'
      : '50+ Free Resume Templates - ATS-Friendly, Tech, Finance & Modern Layouts',
    description: isZh
      ? '免费浏览 50 套专业设计简历模板：ATS 机筛专用、程序员开发者、金融投行、学术 CV、欧式/日式与创意双栏模板，一键在线编辑，无水印导出 PDF / Word。'
      : 'Browse 50+ free professional resume templates for software engineers, finance, executives, academics, and designers. ATS-friendly online editing with zero-watermark PDF and DOCX export.',
    keywords: isZh
      ? [
          '免费简历模板',
          '简历模板下载PDF',
          'ATS简历模板',
          '程序员简历模板',
          '个人简历模板免费',
          '双栏简历模板',
        ]
      : [
          'free resume templates',
          'ATS resume templates free',
          'modern resume template PDF',
          'software engineer resume template',
          'professional CV templates',
        ],
  });
}

export default async function TemplatesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const isZh = locale === 'zh';

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: isZh ? '首页' : 'Home', url: localizedUrl(locale) },
    { name: isZh ? '简历模板库' : 'Templates', url: localizedUrl(locale, '/templates') },
  ]);

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: isZh ? 'JadeAI 50 套免费简历模板' : 'JadeAI 50+ Free Resume Templates',
    numberOfItems: TEMPLATES.length,
    itemListElement: TEMPLATES.map((slug, idx) => {
      const profile = TEMPLATE_SEO_MAP[slug];
      return {
        '@type': 'ListItem',
        position: idx + 1,
        name: isZh ? `${profile.nameZh}简历模板` : `${profile.nameEn} Resume Template`,
        url: localizedUrl(locale, `/templates/${slug}`),
      };
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <Suspense fallback={null}>
        <TemplatesGallery />
      </Suspense>
    </>
  );
}
