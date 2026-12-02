import type { Metadata } from 'next';
import type { Locale } from '@/i18n';
import { SITE_NAME, SITE_URL } from '@/config/site';
import { BLOG_UI, blogPath, getPost } from './index';

const LOCALES: Locale[] = ['en', 'fr', 'ar', 'de'];
const OG_LOCALE: Record<Locale, string> = { en: 'en_US', fr: 'fr_FR', ar: 'ar_MA', de: 'de_DE' };

function languages(slug?: string) {
  const entries = LOCALES.map((l) => [l, `${SITE_URL}${blogPath(l, slug)}`] as const);
  return { ...Object.fromEntries(entries), 'x-default': `${SITE_URL}${blogPath('en', slug)}` };
}

export function blogIndexMetadata(locale: Locale): Metadata {
  const ui = BLOG_UI[locale];
  const canonical = `${SITE_URL}${blogPath(locale)}`;
  return {
    title: ui.metaTitle,
    description: ui.metaDescription,
    alternates: { canonical, languages: languages() },
    openGraph: {
      title: ui.title,
      description: ui.metaDescription,
      url: canonical,
      locale: OG_LOCALE[locale],
      siteName: SITE_NAME,
      images: [{ url: `${SITE_URL}/images/hero-organic-products.jpg`, alt: ui.title }],
    },
  };
}

export function blogPostMetadata(slug: string, locale: Locale): Metadata {
  const post = getPost(slug, locale);
  if (!post) return {};
  const canonical = `${SITE_URL}${blogPath(locale, slug)}`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical, languages: languages(slug) },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url: canonical,
      locale: OG_LOCALE[locale],
      siteName: SITE_NAME,
      publishedTime: post.date,
      images: [{ url: `${SITE_URL}${post.image.src}`, alt: post.image.alt }],
    },
  };
}
