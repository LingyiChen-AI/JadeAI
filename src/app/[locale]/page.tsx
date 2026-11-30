import { LandingPage } from '@/components/landing/landing-page';
import {
  buildFaqJsonLd,
  buildSoftwareAppJsonLd,
  buildWebSiteJsonLd,
  getHomeFaqItems,
  normalizeLocale,
} from '@/lib/seo';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);

  const softwareJsonLd = buildSoftwareAppJsonLd(locale);
  const websiteJsonLd = buildWebSiteJsonLd(locale);
  const faqJsonLd = buildFaqJsonLd(getHomeFaqItems(locale));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <LandingPage locale={locale} />
    </>
  );
}
