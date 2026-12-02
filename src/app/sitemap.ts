import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/config/site';
import { ALL_PRODUCT_SLUGS } from '@/i18n/productDetails';
import { BLOG_SLUGS } from '@/content/blog';
import { BENEFIT_SLUGS } from '@/content/benefitPages';

const basePages = [
  '/',
  '/fr',
  '/ar',
  '/de',
  '/products',
  '/fr/products',
  '/ar/products',
  '/de/products',
  '/products/argan-oil-bulk',
  '/fr/products/argan-oil-bulk',
  '/ar/products/argan-oil-bulk',
  '/de/products/argan-oil-bulk',
  '/products/prickly-pear-seed-oil-bulk',
  '/fr/products/prickly-pear-seed-oil-bulk',
  '/ar/products/prickly-pear-seed-oil-bulk',
  '/de/products/prickly-pear-seed-oil-bulk',
  '/wholesale',
  '/fr/wholesale',
  '/ar/wholesale',
  '/de/wholesale',
  '/private-label-moroccan-beauty-products',
  '/fr/private-label-moroccan-beauty-products',
  '/ar/private-label-moroccan-beauty-products',
  '/de/private-label-moroccan-beauty-products',
  '/about-us',
  '/fr/about-us',
  '/ar/about-us',
  '/de/about-us',
  '/faq',
  '/fr/faq',
  '/ar/faq',
  '/de/faq',
  '/contact-us',
  '/fr/contact-us',
  '/ar/contact-us',
  '/de/contact-us',
];

const productDetailPages = ALL_PRODUCT_SLUGS.flatMap((slug) => [
  `/products/${slug}`,
  `/fr/products/${slug}`,
  `/ar/products/${slug}`,
  `/de/products/${slug}`,
]);

const blogPages = ['', '/fr', '/ar', '/de'].flatMap((prefix) => [
  `${prefix}/blog`,
  ...BLOG_SLUGS.map((slug) => `${prefix}/blog/${slug}`),
]);

const benefitsPages = ['', '/fr', '/ar', '/de'].flatMap((prefix) => [
  `${prefix}/benefits`,
  ...BENEFIT_SLUGS.map((slug) => `${prefix}/benefits/${slug}`),
]);

const pages = [...basePages, ...productDetailPages, ...benefitsPages, ...blogPages];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority:
      path === '/' || path === '/fr' || path === '/ar' || path === '/de'
        ? 1.0
        : path.includes('products') || path.includes('wholesale') || path.includes('private-label')
        ? 0.9
        : 0.8,
    ...(path === '/'
      ? {
          videos: [
            {
              title: 'Prickly pear seed oil cold pressing in Morocco',
              description:
                'Video of prickly pear seeds being cold pressed into pure prickly pear seed oil at the Moroccan Organic Products workshop in Morocco.',
              thumbnail_loc: `${SITE_URL}/videos/prickly-pear-seed-oil-cold-pressing-morocco-poster.webp`,
              content_loc: `${SITE_URL}/videos/prickly-pear-seed-oil-cold-pressing-morocco.mp4`,
              duration: 22,
              publication_date: '2026-12-02',
              family_friendly: 'yes' as const,
            },
          ],
        }
      : {}),
  }));
}
