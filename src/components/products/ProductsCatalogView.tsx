import type { Locale } from '@/i18n';
import { getProductsCatalogDictionary } from '@/i18n/products';
import { getProductDetail } from '@/i18n/productDetails';
import Button from '@/components/site/Button';
import Section from '@/components/site/Section';
import SectionStack from '@/components/site/SectionStack';
import PageIntro from '@/components/site/PageIntro';
import { ProductCard, type CardData } from '@/components/site/CardGrid';
import CatalogBrowser, { type CatalogItem } from './CatalogBrowser';
import CtaBand from '@/components/site/CtaBand';
import JsonLd from '@/components/site/JsonLd';
import { absoluteUrl, breadcrumbSchema, breadcrumbTrail, graph, organizationRef } from '@/lib/schema';

interface ProductsCatalogViewProps {
  locale: Locale;
}

function getLocalizedPath(path: string, locale: Locale): string {
  if (locale === 'en') return path;
  return `/${locale}${path}`;
}

const CATALOG_LABELS: Record<Locale, import('./CatalogBrowser').CatalogLabels> = {
  en: { searchPlaceholder: 'Search products…', searchLabel: 'Search', categories: 'Categories', all: 'All products', noResults: 'No products match your search.', reset: 'Clear filters', productsWord: 'products' },
  fr: { searchPlaceholder: 'Rechercher un produit…', searchLabel: 'Recherche', categories: 'Catégories', all: 'Tous les produits', noResults: 'Aucun produit ne correspond à votre recherche.', reset: 'Réinitialiser', productsWord: 'produits' },
  ar: { searchPlaceholder: 'ابحث عن منتج…', searchLabel: 'بحث', categories: 'الفئات', all: 'كل المنتجات', noResults: 'لا توجد منتجات مطابقة لبحثك.', reset: 'مسح التصفية', productsWord: 'منتج' },
  de: { searchPlaceholder: 'Produkte suchen…', searchLabel: 'Suche', categories: 'Kategorien', all: 'Alle Produkte', noResults: 'Keine Produkte gefunden.', reset: 'Filter zurücksetzen', productsWord: 'Produkte' },
};

const VIEW_PRODUCT_LABEL: Record<Locale, string> = {
  en: 'View product details',
  fr: 'Voir la fiche produit',
  ar: 'عرض تفاصيل المنتج',
  de: 'Produktdetails ansehen',
};

export default function ProductsCatalogView({ locale }: ProductsCatalogViewProps) {
  const dict = getProductsCatalogDictionary(locale);

  const trail = breadcrumbTrail({
    name: dict.intro.breadcrumbProducts,
    path: getLocalizedPath('/products', locale),
  });

  const NEW_SLUGS = ['moroccan-matliya', 'olive-oil', 'amlou', 'honey', 'cyperus-rotundus-oil'] as const;
  const newItems = NEW_SLUGS.flatMap((s) => {
    const d = getProductDetail(s, locale);
    return d ? [{ slug: s, d }] : [];
  });

  const productPages = [
    { name: dict.cosmeticOils.items.argan.title, path: getLocalizedPath('/products/argan-oil-bulk', locale) },
    { name: dict.cosmeticOils.items.pricklyPear.title, path: getLocalizedPath('/products/prickly-pear-seed-oil-bulk', locale) },
    { name: dict.readyToBrand.items.hairSerum.title, path: getLocalizedPath('/products/argan-hair-serum', locale) },
    { name: dict.readyToBrand.items.beardOil.title, path: getLocalizedPath('/products/argan-beard-oil', locale) },
    { name: dict.traditional.items.blackSoap.title, path: getLocalizedPath('/products/moroccan-black-soap', locale) },
    { name: dict.traditional.items.ghassoul.title, path: getLocalizedPath('/products/ghassoul-clay', locale) },
    { name: dict.traditional.items.akerFassi.title, path: getLocalizedPath('/products/aker-fassi', locale) },
    { name: dict.traditional.items.nila.title, path: getLocalizedPath('/products/nila-powder', locale) },
    { name: dict.traditional.items.tbrima.title, path: getLocalizedPath('/products/tbrima-powder', locale) },
    { name: dict.bodyCare.items.nilaMask.title, path: getLocalizedPath('/products/nila-mask', locale) },
    { name: dict.bodyCare.items.muskBars.title, path: getLocalizedPath('/products/musk-soap-bars', locale) },
    { name: dict.bodyCare.items.bodyLotion.title, path: getLocalizedPath('/products/body-lotion', locale) },
    { name: dict.bodyCare.items.bodyScrub.title, path: getLocalizedPath('/products/body-scrub', locale) },
    ...newItems.map(({ slug, d }) => ({ name: d.intro.breadcrumbCurrent, path: getLocalizedPath(`/products/${slug}`, locale) })),
  ];

  const cosmeticOils: CardData[] = [
    {
      title: dict.cosmeticOils.items.argan.title,
      text: dict.cosmeticOils.items.argan.text,
      href: getLocalizedPath('/products/argan-oil-bulk', locale),
      linkLabel: dict.cosmeticOils.items.argan.linkLabel,
      slot: {
        src: '/images/product-argan-oil-5l-jerrycans.webp',
        alt: dict.cosmeticOils.items.argan.imageAlt,
        label: dict.cosmeticOils.items.argan.imageLabel,
      },
    },
    {
      title: dict.cosmeticOils.items.pricklyPear.title,
      text: dict.cosmeticOils.items.pricklyPear.text,
      href: getLocalizedPath('/products/prickly-pear-seed-oil-bulk', locale),
      linkLabel: dict.cosmeticOils.items.pricklyPear.linkLabel,
      slot: {
        src: '/images/product-prickly-pear-seed-oil-5l-jerrycans.webp',
        alt: dict.cosmeticOils.items.pricklyPear.imageAlt,
        label: dict.cosmeticOils.items.pricklyPear.imageLabel,
      },
    },
  ];

  const readyToBrand: CardData[] = [
    {
      title: dict.readyToBrand.items.hairSerum.title,
      text: dict.readyToBrand.items.hairSerum.text,
      href: getLocalizedPath('/products/argan-hair-serum', locale),
      linkLabel: dict.readyToBrand.items.hairSerum.linkLabel,
      slot: {
        src: '/images/product-hair-serum-droppers.webp',
        alt: dict.readyToBrand.items.hairSerum.imageAlt,
        label: dict.readyToBrand.items.hairSerum.imageLabel,
      },
    },
    {
      title: dict.readyToBrand.items.beardOil.title,
      text: dict.readyToBrand.items.beardOil.text,
      href: getLocalizedPath('/products/argan-beard-oil', locale),
      linkLabel: dict.readyToBrand.items.beardOil.linkLabel,
      slot: {
        src: '/images/product-beard-oil-black-droppers.webp',
        alt: dict.readyToBrand.items.beardOil.imageAlt,
        label: dict.readyToBrand.items.beardOil.imageLabel,
      },
    },
  ];

  const traditional: CardData[] = [
    {
      title: dict.traditional.items.blackSoap.title,
      text: dict.traditional.items.blackSoap.text,
      href: getLocalizedPath('/products/moroccan-black-soap', locale),
      linkLabel: VIEW_PRODUCT_LABEL[locale],
      slot: {
        src: '/images/product-black-soap-beldi-jar.webp',
        alt: dict.traditional.items.blackSoap.imageAlt,
        label: dict.traditional.items.blackSoap.imageLabel,
      },
    },
    {
      title: dict.traditional.items.ghassoul.title,
      text: dict.traditional.items.ghassoul.text,
      href: getLocalizedPath('/products/ghassoul-clay', locale),
      linkLabel: VIEW_PRODUCT_LABEL[locale],
      slot: {
        src: '/images/ghassoul-mask-cream-texture-spatula.webp',
        alt: dict.traditional.items.ghassoul.imageAlt,
        label: dict.traditional.items.ghassoul.imageLabel,
      },
    },
    {
      title: dict.traditional.items.akerFassi.title,
      text: dict.traditional.items.akerFassi.text,
      href: getLocalizedPath('/products/aker-fassi', locale),
      linkLabel: VIEW_PRODUCT_LABEL[locale],
      slot: {
        src: '/images/product-aker-fassi-bulk-and-jar.webp',
        alt: dict.traditional.items.akerFassi.imageAlt,
        label: dict.traditional.items.akerFassi.imageLabel,
      },
    },
    {
      title: dict.traditional.items.nila.title,
      text: dict.traditional.items.nila.text,
      href: getLocalizedPath('/products/nila-powder', locale),
      linkLabel: VIEW_PRODUCT_LABEL[locale],
      slot: {
        src: '/images/product-nila-powder-bulk-and-jar.webp',
        alt: dict.traditional.items.nila.imageAlt,
        label: dict.traditional.items.nila.imageLabel,
      },
    },
    {
      title: dict.traditional.items.tbrima.title,
      text: dict.traditional.items.tbrima.text,
      href: getLocalizedPath('/products/tbrima-powder', locale),
      linkLabel: VIEW_PRODUCT_LABEL[locale],
      slot: {
        src: '/images/product-tbrima-mask-jar.webp',
        alt: dict.traditional.items.tbrima.imageAlt,
        label: dict.traditional.items.tbrima.imageLabel,
      },
    },
    ...newItems.map(({ slug, d }) => ({
      title: d.intro.breadcrumbCurrent,
      text: d.seo.ogDescription,
      href: getLocalizedPath(`/products/${slug}`, locale),
      linkLabel: VIEW_PRODUCT_LABEL[locale],
      slot: { src: d.image.src, alt: d.image.alt, label: d.image.label },
    })),
  ];

  const bodyCare: CardData[] = [
    {
      title: dict.bodyCare.items.nilaMask.title,
      text: dict.bodyCare.items.nilaMask.text,
      href: getLocalizedPath('/products/nila-mask', locale),
      linkLabel: VIEW_PRODUCT_LABEL[locale],
      slot: {
        src: '/images/nila-mask-cream-bowl.webp',
        alt: dict.bodyCare.items.nilaMask.imageAlt,
        label: dict.bodyCare.items.nilaMask.imageLabel,
      },
    },
    {
      title: dict.bodyCare.items.muskBars.title,
      text: dict.bodyCare.items.muskBars.text,
      href: getLocalizedPath('/products/musk-soap-bars', locale),
      linkLabel: VIEW_PRODUCT_LABEL[locale],
      slot: {
        src: '/images/musk-soap-bars-bins.webp',
        alt: dict.bodyCare.items.muskBars.imageAlt,
        label: dict.bodyCare.items.muskBars.imageLabel,
      },
    },
    {
      title: dict.bodyCare.items.bodyLotion.title,
      text: dict.bodyCare.items.bodyLotion.text,
      href: getLocalizedPath('/products/body-lotion', locale),
      linkLabel: VIEW_PRODUCT_LABEL[locale],
      slot: {
        src: '/images/body-lotion-white-pump-bottles.webp',
        alt: dict.bodyCare.items.bodyLotion.imageAlt,
        label: dict.bodyCare.items.bodyLotion.imageLabel,
      },
    },
    {
      title: dict.bodyCare.items.bodyScrub.title,
      text: dict.bodyCare.items.bodyScrub.text,
      href: getLocalizedPath('/products/body-scrub', locale),
      linkLabel: VIEW_PRODUCT_LABEL[locale],
      slot: {
        src: '/images/body-scrub-golden-jar.webp',
        alt: dict.bodyCare.items.bodyScrub.imageAlt,
        label: dict.bodyCare.items.bodyScrub.imageLabel,
      },
    },
  ];

  const showMedia = true;
  const toItems = (category: string, cards: CardData[]): CatalogItem[] =>
    cards.map((card) => ({
      id: card.href ?? card.title,
      category,
      search: `${card.title} ${card.text}`,
      node: <ProductCard card={card} showMedia={showMedia} />,
    }));
  const catalogItems: CatalogItem[] = [
    ...toItems('oils', cosmeticOils),
    ...toItems('brand', readyToBrand),
    ...toItems('traditional', traditional),
    ...toItems('body', bodyCare),
  ];

  const canonicalPath = getLocalizedPath('/products', locale);

  return (
    <main className="mop-page" id="main" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <JsonLd
        data={graph(
          {
            '@type': 'CollectionPage',
            '@id': `${absoluteUrl(canonicalPath)}#webpage`,
            url: absoluteUrl(canonicalPath),
            name: dict.intro.title,
            description: dict.seo.description,
            about: organizationRef,
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: productPages.map((page, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: page.name,
                url: absoluteUrl(page.path),
              })),
            },
          },
          breadcrumbSchema(trail),
        )}
      />
      <PageIntro
        breadcrumbs={trail}
        title={dict.intro.title}
        lead={dict.intro.lead}
      />

      <SectionStack>
        <Section>
          <CatalogBrowser
            items={catalogItems}
            categories={[
              { id: 'oils', label: dict.cosmeticOils.sectionTitle },
              { id: 'brand', label: dict.readyToBrand.sectionTitle },
              { id: 'traditional', label: dict.traditional.sectionTitle },
              { id: 'body', label: dict.bodyCare.sectionTitle },
            ]}
            labels={CATALOG_LABELS[locale]}
          />
        </Section>

        <Section title={dict.formatGuide.sectionTitle} split>
          <ul className="mop-list">
            {dict.formatGuide.points.map((pt, i) => (
              <li key={i}>
                <strong>{pt.strong}</strong> {pt.text}
              </li>
            ))}
          </ul>
          <div className="mop-actions">
            <Button href={getLocalizedPath('/contact-us', locale)}>{dict.formatGuide.btnQuote}</Button>
            <Button href={getLocalizedPath('/wholesale', locale)} variant="secondary">
              {dict.formatGuide.btnWholesale}
            </Button>
          </div>
        </Section>
      </SectionStack>

      <CtaBand />
    </main>
  );
}
