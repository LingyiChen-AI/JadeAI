import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { getLocale } from 'next-intl/server';
import { SITE_NAME, SITE_URL } from '@/lib/seo';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const verificationOther: Record<string, string> = {};
if (process.env.BING_SITE_VERIFICATION) {
  verificationOther['msvalidate.01'] = process.env.BING_SITE_VERIFICATION;
}
if (process.env.BAIDU_SITE_VERIFICATION) {
  verificationOther['baidu-site-verification'] = process.env.BAIDU_SITE_VERIFICATION;
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} - Free Open-Source AI Resume Builder`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Free open-source AI resume builder with 50+ ATS-friendly templates, drag-and-drop editor, JD match analyzer, AI mock interviews, and watermark-free PDF/DOCX export.',
  applicationName: SITE_NAME,
  icons: {
    icon: '/favicon.svg',
    apple: '/logo-icon.svg',
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION || Object.keys(verificationOther).length > 0
    ? {
        verification: {
          ...(process.env.GOOGLE_SITE_VERIFICATION
            ? { google: process.env.GOOGLE_SITE_VERIFICATION }
            : {}),
          ...(Object.keys(verificationOther).length > 0
            ? { other: verificationOther }
            : {}),
        },
      }
    : {}),
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let lang = 'zh-CN';
  try {
    const locale = await getLocale();
    lang = locale === 'en' ? 'en' : 'zh-CN';
  } catch {
    lang = 'zh-CN';
  }

  return (
    <html lang={lang} suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var b=localStorage.getItem('jadeai-brand');if(b==='boss'){b='mint';localStorage.setItem('jadeai-brand','mint');}else if(b==='jade'){b='blue';localStorage.setItem('jadeai-brand','blue');}if(b==='blue'||b==='pink'){document.documentElement.setAttribute('data-brand',b);}}catch(e){}})();`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
