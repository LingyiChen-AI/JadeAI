import type { Metadata } from 'next';
import { locales, type Locale } from '@/i18n/config';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://jadeai.cturing.cn'
).replace(/\/$/, '');

export const SITE_NAME = process.env.APP_NAME || 'JadeAI';
export const GITHUB_REPO_URL = 'https://github.com/twwch/JadeAI';

export function normalizeLocale(locale: string): Locale {
  return locale === 'en' ? 'en' : 'zh';
}

export function localizedUrl(locale: Locale, path = ''): string {
  const cleanPath = path === '/' ? '' : path.replace(/\/$/, '');
  return `${SITE_URL}/${locale}${cleanPath}`;
}

export function buildAlternates(locale: Locale, path = ''): Metadata['alternates'] {
  const cleanPath = path === '/' ? '' : path.replace(/\/$/, '');
  const languages: Record<string, string> = {};
  for (const loc of locales) {
    languages[loc === 'zh' ? 'zh-CN' : 'en'] = localizedUrl(loc, cleanPath);
  }
  languages['x-default'] = localizedUrl('en', cleanPath);

  return {
    canonical: localizedUrl(locale, cleanPath),
    languages,
  };
}

interface BuildPageMetadataOptions {
  locale: string;
  path?: string;
  title: string;
  description: string;
  keywords?: string[];
  type?: 'website' | 'article';
  noIndex?: boolean;
  publishedTime?: string;
  modifiedTime?: string;
}

export function buildPageMetadata({
  locale: rawLocale,
  path = '',
  title,
  description,
  keywords,
  type = 'website',
  noIndex = false,
  publishedTime,
  modifiedTime,
}: BuildPageMetadataOptions): Metadata {
  const locale = normalizeLocale(rawLocale);
  const url = localizedUrl(locale, path);
  const ogImageUrl = `${SITE_URL}/${locale}/opengraph-image`;

  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: buildAlternates(locale, path),
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: locale === 'zh' ? 'zh_CN' : 'en_US',
      alternateLocale: locale === 'zh' ? ['en_US'] : ['zh_CN'],
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
  };
}

export function getHomeFaqItems(locale: Locale): { question: string; answer: string }[] {
  if (locale === 'zh') {
    return [
      {
        question: 'JadeAI 简历制作是完全免费的吗？导出 PDF 会带水印吗？',
        answer:
          '完全免费且开源。你可以免费使用全部 50 套专业简历模板，支持导出高清 PDF、智能一页 PDF、Word（DOCX）、HTML、纯文本与 JSON，全格式均无水印、无次数限制。',
      },
      {
        question: 'JadeAI 的简历模板支持 ATS（招聘筛选系统）吗？',
        answer:
          '支持。JadeAI 提供多款专为 ATS 优化的单栏与标准结构模板（如 ATS、经典、极简、专业、学术模板），内置 JD 职位匹配分析工具，帮助你提升关键词覆盖率与机筛通过率。',
      },
      {
        question: '不注册账号可以直接做简历吗？数据安全吗？',
        answer:
          '支持免注册直接体验，也提供 macOS / Windows 离线桌面客户端和 Docker 私有部署方案。所有 AI 功能均支持使用你自己的 API Key，密钥仅保存在本地浏览器，简历数据完全由你自己掌控。',
      },
      {
        question: 'JadeAI 除了写简历，还提供哪些求职 AI 工具？',
        answer:
          'JadeAI 一站式集成 AI 对话润色、PDF/图片旧简历一键解析、JD 匹配度评分、AI 语法检查、10+ 语言一键翻译、求职信生成、AI 模拟面试（6 种面试官角色+评估报告）以及 AI 职业照生成。',
      },
      {
        question: '可以把中文简历一键翻译成英文简历吗？',
        answer:
          '可以。内置 AI 简历翻译引擎支持中、英、日、德、法等 10 多种语言互译，自动保留专业技术术语与排版结构，适合投递外企与海外远程岗位。',
      },
    ];
  }

  return [
    {
      question: 'Is JadeAI really free? Are exported PDFs watermark-free?',
      answer:
        'Yes. JadeAI is 100% free and open-source. All 50+ professionally designed resume templates are free to edit and export to PDF, Smart One-Page PDF, Word (DOCX), HTML, TXT, and JSON with zero watermarks.',
    },
    {
      question: 'Are JadeAI resume templates ATS-friendly?',
      answer:
        'Yes. JadeAI includes dedicated ATS-optimized templates (ATS, Classic, Minimal, Professional, Academic, and Developer) with clean text layers, standard section headings, and a built-in JD Match Analyzer to boost keyword coverage.',
    },
    {
      question: 'Do I need to sign up or share my resume data with third parties?',
      answer:
        'No sign-up is required to start browsing templates and building resumes. You can also download the macOS/Windows desktop app or self-host via Docker. AI features support BYOK (Bring Your Own Key) stored locally in your browser.',
    },
    {
      question: 'What AI tools are included beyond the resume builder?',
      answer:
        'JadeAI includes AI resume chat polishing, PDF/image resume parsing, ATS JD match scoring, grammar and weak-verb checking, 10+ language translation, cover letter generation, AI mock interviews with 6 interviewer personas, and an AI LinkedIn headshot generator.',
    },
    {
      question: 'Can I import my existing PDF resume or translate it to another language?',
      answer:
        'Yes. Upload an existing PDF or photo of your resume to parse it into structured editable sections, and translate the entire resume across 10+ languages while preserving formatting and industry terminology.',
    },
  ];
}

export function buildSoftwareAppJsonLd(locale: Locale) {
  const isZh = locale === 'zh';
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Windows, macOS',
    url: localizedUrl(locale),
    inLanguage: isZh ? 'zh-CN' : 'en-US',
    description: isZh
      ? '开源免费的 AI 智能简历生成器，内置 50 套专业 ATS 友好模板、拖拽编辑器、AI 润色、JD 匹配、模拟面试与无水印多格式导出。'
      : 'Free open-source AI resume builder with 50+ ATS-friendly templates, drag-and-drop editor, AI writing assistant, JD match analyzer, mock interviews, and watermark-free PDF/DOCX export.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: isZh
      ? [
          '50 套专业与 ATS 友好简历模板',
          '拖拽式所见即所得编辑器',
          'AI 简历润色、生成与语法检查',
          'JD 职位描述匹配分析与 ATS 评分',
          'AI 模拟面试与评估报告',
          '无水印导出 PDF、一页 PDF、Word DOCX、HTML、JSON',
        ]
      : [
          '50+ professional and ATS-friendly resume templates',
          'Drag-and-drop live resume editor',
          'AI resume writing, rewriting, and grammar checker',
          'Job description ATS match scoring',
          'AI mock interviews with detailed feedback reports',
          'Watermark-free PDF, Smart 1-Page PDF, DOCX, HTML, and JSON export',
        ],
    sameAs: [GITHUB_REPO_URL],
  };
}

export function buildWebSiteJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: localizedUrl(locale),
    inLanguage: locale === 'zh' ? 'zh-CN' : 'en-US',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${localizedUrl(locale, '/templates')}?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildFaqJsonLd(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
