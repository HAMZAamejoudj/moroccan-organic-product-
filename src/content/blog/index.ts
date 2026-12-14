import type { Locale } from '@/i18n';
import type { BlogPost, BlogTranslation } from './types';
import { posts1 } from './posts1';
import { posts2 } from './posts2';
import { posts3 } from './posts3';
import { fr1 } from './tr/fr1';
import { fr2 } from './tr/fr2';
import { fr3 } from './tr/fr3';
import { ar1 } from './tr/ar1';
import { ar2 } from './tr/ar2';
import { ar3 } from './tr/ar3';
import { de1 } from './tr/de1';
import { de2 } from './tr/de2';
import { de3 } from './tr/de3';

export type { BlogPost, BlogBlock, BlogTranslation } from './types';

const BASE_POSTS: BlogPost[] = [...posts1, ...posts2, ...posts3].sort((a, b) => b.date.localeCompare(a.date));

const TRANSLATIONS: Record<Exclude<Locale, 'en'>, Record<string, BlogTranslation>> = {
  fr: { ...fr1, ...fr2, ...fr3 },
  ar: { ...ar1, ...ar2, ...ar3 },
  de: { ...de1, ...de2, ...de3 },
};

function localize(post: BlogPost, locale: Locale): BlogPost {
  if (locale === 'en') return post;
  const tr = TRANSLATIONS[locale][post.slug];
  if (!tr) return post;
  return {
    ...post,
    title: tr.title,
    description: tr.description,
    category: tr.category,
    excerpt: tr.excerpt,
    blocks: tr.blocks,
    image: { src: post.image.src, alt: tr.imageAlt },
  };
}

export const BLOG_SLUGS = BASE_POSTS.map((post) => post.slug);

export function getBlogPosts(locale: Locale = 'en'): BlogPost[] {
  return BASE_POSTS.map((post) => localize(post, locale));
}

export function getPost(slug: string, locale: Locale = 'en'): BlogPost | undefined {
  const post = BASE_POSTS.find((p) => p.slug === slug);
  return post ? localize(post, locale) : undefined;
}

export function getRelatedPosts(post: BlogPost, locale: Locale = 'en'): BlogPost[] {
  return post.related.map((slug) => getPost(slug, locale)).filter((p): p is BlogPost => Boolean(p));
}

const DATE_LOCALES: Record<Locale, string> = { en: 'en-GB', fr: 'fr-FR', ar: 'ar-MA', de: 'de-DE' };

export function formatPostDate(iso: string, locale: Locale = 'en'): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString(DATE_LOCALES[locale], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export const BLOG_UI: Record<
  Locale,
  {
    home: string;
    blog: string;
    title: string;
    lead: string;
    metaTitle: string;
    metaDescription: string;
    readArticle: string;
    minRead: string;
    keepReading: string;
    quote: string;
    browse: string;
  }
> = {
  en: {
    home: 'Home',
    blog: 'Blog',
    title: 'Moroccan Oils and Beauty Sourcing Blog',
    lead: 'Practical guides for brands, spas and importers: how argan and prickly pear oil are made, how to check quality, and how to launch your own private label range.',
    metaTitle: 'Blog | Moroccan Oils, Private Label and Sourcing Guides',
    metaDescription:
      'Guides on argan oil, prickly pear seed oil, hammam products and private label: quality checks, sourcing, packaging and brand launch tips from a Moroccan producer.',
    readArticle: 'Read article',
    minRead: 'min read',
    keepReading: 'Keep Reading',
    quote: 'Request a Quote',
    browse: 'Browse Products',
  },
  fr: {
    home: 'Accueil',
    blog: 'Blog',
    title: 'Blog sur les huiles marocaines et le sourcing beauté',
    lead: 'Des guides pratiques pour les marques, spas et importateurs : fabrication des huiles d’argan et de figue de barbarie, contrôle qualité et lancement de votre propre gamme en marque blanche.',
    metaTitle: 'Blog | Huiles marocaines, marque blanche et sourcing',
    metaDescription:
      'Guides sur l’huile d’argan, l’huile de figue de barbarie, les produits de hammam et la marque blanche : contrôle qualité, sourcing, emballage et lancement de marque.',
    readArticle: 'Lire l’article',
    minRead: 'min de lecture',
    keepReading: 'À lire aussi',
    quote: 'Demander un devis',
    browse: 'Voir les produits',
  },
  ar: {
    home: 'الرئيسية',
    blog: 'المدونة',
    title: 'مدونة الزيوت المغربية وتوريد منتجات الجمال',
    lead: 'أدلة عملية للعلامات والسبا والمستوردين: كيف يُصنع زيت الأركان وزيت التين الشوكي، وكيف تفحص الجودة، وكيف تطلق تشكيلتك الخاصة بعلامتك.',
    metaTitle: 'المدونة | الزيوت المغربية والعلامة الخاصة والتوريد',
    metaDescription:
      'أدلة حول زيت الأركان وزيت التين الشوكي ومنتجات الحمام والعلامة الخاصة: فحص الجودة والتوريد والتغليف ونصائح إطلاق العلامة.',
    readArticle: 'اقرأ المقال',
    minRead: 'دقائق قراءة',
    keepReading: 'تابع القراءة',
    quote: 'طلب عرض أسعار',
    browse: 'تصفح المنتجات',
  },
  de: {
    home: 'Startseite',
    blog: 'Blog',
    title: 'Blog über marokkanische Öle und Beauty-Beschaffung',
    lead: 'Praktische Leitfäden für Marken, Spas und Importeure: wie Argan- und Kaktusfeigenöl hergestellt werden, wie Sie Qualität prüfen und wie Sie Ihre eigene Private-Label-Linie starten.',
    metaTitle: 'Blog | Marokkanische Öle, Private Label and Beschaffung',
    metaDescription:
      'Leitfäden zu Arganöl, Kaktusfeigenkernöl, Hammam-Produkten und Private Label: Qualitätsprüfung, Beschaffung, Verpackung und Markenstart.',
    readArticle: 'Artikel lesen',
    minRead: 'Min. Lesezeit',
    keepReading: 'Weiterlesen',
    quote: 'Angebot anfordern',
    browse: 'Produkte ansehen',
  },
};

export function blogPath(locale: Locale, slug?: string): string {
  const base = slug ? `/blog/${slug}` : '/blog';
  return locale === 'en' ? base : `/${locale}${base}`;
}
