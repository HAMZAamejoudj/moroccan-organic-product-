import type { Metadata } from 'next';
import { SITE_URL, SITE_NAME } from '@/config/site';
import { getBenefitsDictionary } from '@/content/benefits';
import BenefitsView from '@/components/benefits/BenefitsView';

const dict = getBenefitsDictionary('ar');
const canonical = `${SITE_URL}/ar/benefits`;

export const metadata: Metadata = {
  title: dict.seo.title,
  description: dict.seo.description,
  alternates: {
    canonical,
    languages: {
      en: `${SITE_URL}/benefits`,
      fr: `${SITE_URL}/fr/benefits`,
      ar: `${SITE_URL}/ar/benefits`,
      de: `${SITE_URL}/de/benefits`,
      'x-default': `${SITE_URL}/benefits`,
    },
  },
  openGraph: {
    title: dict.seo.title,
    description: dict.seo.description,
    url: canonical,
    locale: 'ar_MA',
    siteName: SITE_NAME,
    images: [{ url: `${SITE_URL}/images/product-argan-oil-5l-jerrycans.webp`, alt: dict.intro.title }],
  },
};

export default function BenefitsPage() {
  return <BenefitsView locale="ar" />;
}
