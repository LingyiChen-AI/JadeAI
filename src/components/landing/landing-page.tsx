import { LandingHeader } from './landing-header';
import { HeroSection } from './hero-section';
import { FeaturesSection } from './features-section';
import { TemplateShowcaseSection } from './template-showcase-section';
import { StatsSection } from './stats-section';
import { FaqSection } from './faq-section';
import { CTASection } from './cta-section';
import { LandingFooter } from './landing-footer';
import type { Locale } from '@/i18n/config';

export function LandingPage({ locale = 'zh' }: { locale?: Locale }) {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <LandingHeader />
      <main>
        <HeroSection />
        <FeaturesSection />
        <TemplateShowcaseSection />
        <StatsSection />
        <FaqSection locale={locale} />
        <CTASection />
      </main>
      <LandingFooter />
    </div>
  );
}
