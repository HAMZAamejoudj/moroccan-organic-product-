import type { Metadata } from 'next';
import type { Locale } from '@/i18n';
import { SITE_NAME, SITE_URL } from '@/config/site';
import { BENEFIT_ASSETS, benefitPath, getBenefitPage } from './index';

const LOCALES: Locale[] = ['en', 'fr', 'ar', 'de'];
const OG_LOCALE: Record<Locale, string> = { en: 'en_US', fr: 'fr_FR', ar: 'ar_MA', de: 'de_DE' };

export function benefitPageMetadata(slug: string, locale: Locale): Metadata {
  const page = getBenefitPage(slug, locale);
  if (!page) return {};
  const s = slug as keyof typeof BENEFIT_ASSETS;
  const canonical = `${SITE_URL}${benefitPath(locale, s)}`;
  const languages = {
    ...Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}${benefitPath(l, s)}`])),
    'x-default': `${SITE_URL}${benefitPath('en', s)}`,
  };
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical, languages },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: canonical,
      locale: OG_LOCALE[locale],
      siteName: SITE_NAME,
      images: [{ url: `${SITE_URL}${BENEFIT_ASSETS[s].image}`, alt: page.h1 }],
    },
  };
}
