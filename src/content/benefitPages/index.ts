import type { Locale } from '@/i18n';
import { en } from './en';
import { fr } from './fr';
import { ar } from './ar';
import { de } from './de';
import type { BenefitPageText, BenefitPageUi, BenefitSlug } from './types';

export type { BenefitPageText, BenefitPageUi, BenefitSlug } from './types';

export const BENEFIT_SLUGS: BenefitSlug[] = [
  'argan-oil-benefits',
  'prickly-pear-seed-oil-benefits',
  'moroccan-black-soap-benefits',
  'ghassoul-clay-benefits',
  'nila-powder-benefits',
  'aker-fassi-benefits',
];

export const BENEFIT_ASSETS: Record<BenefitSlug, { image: string; productHref: string }> = {
  'argan-oil-benefits': { image: '/images/product-argan-oil-5l-jerrycans.webp', productHref: '/products/argan-oil-bulk' },
  'prickly-pear-seed-oil-benefits': { image: '/images/product-prickly-pear-seed-oil-5l-jerrycans.webp', productHref: '/products/prickly-pear-seed-oil-bulk' },
  'moroccan-black-soap-benefits': { image: '/images/product-black-soap-beldi-jar.webp', productHref: '/products/moroccan-black-soap' },
  'ghassoul-clay-benefits': { image: '/images/ghassoul-mask-cream-texture-spatula.webp', productHref: '/products/ghassoul-clay' },
  'nila-powder-benefits': { image: '/images/product-nila-powder-bulk-and-jar.webp', productHref: '/products/nila-powder' },
  'aker-fassi-benefits': { image: '/images/product-aker-fassi-bulk-and-jar.webp', productHref: '/products/aker-fassi' },
};

const PAGES: Record<Locale, Record<BenefitSlug, BenefitPageText>> = { en, fr, ar, de };

export const BENEFIT_UI: Record<Locale, BenefitPageUi> = {
  en: {
    hubName: 'Benefits', home: 'Home', readMore: 'Read the full benefits guide',
    benefitsTitle: 'Key benefits', usesTitle: 'Where it fits in your range', faqTitle: 'Common questions',
    seeProduct: 'See the product for sale', quote: 'Request a Quote', otherTitle: 'More benefit guides',
    note: 'For cosmetic use. Results vary from person to person, so we recommend a patch test before first use. General information, not medical advice.',
  },
  fr: {
    hubName: 'Bienfaits', home: 'Accueil', readMore: 'Lire le guide complet des bienfaits',
    benefitsTitle: 'Principaux bienfaits', usesTitle: 'Où il s’intègre dans votre gamme', faqTitle: 'Questions fréquentes',
    seeProduct: 'Voir le produit en vente', quote: 'Demander un devis', otherTitle: 'Autres guides des bienfaits',
    note: 'Usage cosmétique. Les résultats varient d’une personne à l’autre : un test cutané est recommandé avant la première utilisation. Information générale, pas un avis médical.',
  },
  ar: {
    hubName: 'الفوائد', home: 'الرئيسية', readMore: 'اقرأ دليل الفوائد كاملاً',
    benefitsTitle: 'أهم الفوائد', usesTitle: 'أين يناسب تشكيلتك', faqTitle: 'أسئلة شائعة',
    seeProduct: 'عرض المنتج للبيع', quote: 'اطلب عرض سعر', otherTitle: 'أدلة فوائد أخرى',
    note: 'للاستعمال التجميلي. تختلف النتائج من شخص لآخر، لذا ننصح بتجربة على منطقة صغيرة قبل أول استعمال. معلومات عامة وليست نصيحة طبية.',
  },
  de: {
    hubName: 'Vorteile', home: 'Startseite', readMore: 'Den ganzen Vorteile-Ratgeber lesen',
    benefitsTitle: 'Wichtigste Vorteile', usesTitle: 'Wo es in Ihre Linie passt', faqTitle: 'Häufige Fragen',
    seeProduct: 'Produkt zum Kauf ansehen', quote: 'Angebot anfragen', otherTitle: 'Weitere Vorteile-Ratgeber',
    note: 'Für die kosmetische Anwendung. Ergebnisse sind individuell verschieden, daher empfehlen wir einen Patch-Test vor der ersten Anwendung. Allgemeine Information, keine medizinische Beratung.',
  },
};

export function benefitPath(locale: Locale, slug?: BenefitSlug): string {
  const prefix = locale === 'en' ? '' : `/${locale}`;
  return `${prefix}/benefits${slug ? `/${slug}` : ''}`;
}

export function isBenefitSlug(slug: string): slug is BenefitSlug {
  return (BENEFIT_SLUGS as string[]).includes(slug);
}

export function getBenefitPage(slug: string, locale: Locale): BenefitPageText | undefined {
  return isBenefitSlug(slug) ? PAGES[locale][slug] : undefined;
}
