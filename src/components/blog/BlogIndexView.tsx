import Link from 'next/link';
import type { Locale } from '@/i18n';
import PageIntro from '@/components/site/PageIntro';
import PhotoSlot from '@/components/site/PhotoSlot';
import Section from '@/components/site/Section';
import SectionStack from '@/components/site/SectionStack';
import CtaBand from '@/components/site/CtaBand';
import JsonLd from '@/components/site/JsonLd';
import { slotVisible } from '@/lib/images';
import { BLOG_UI, blogPath, formatPostDate, getBlogPosts } from '@/content/blog';
import { absoluteUrl, breadcrumbSchema, breadcrumbTrail, graph, organizationRef } from '@/lib/schema';

export default function BlogIndexView({ locale = 'en' }: { locale?: Locale }) {
  const ui = BLOG_UI[locale];
  const posts = getBlogPosts(locale);
  const trail = breadcrumbTrail(
    { name: ui.home, path: locale === 'en' ? '/' : `/${locale}` },
    { name: ui.blog, path: blogPath(locale) },
  );

  return (
    <main className="mop-page" id="main" lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <JsonLd
        data={graph(
          {
            '@type': 'Blog',
            '@id': `${absoluteUrl(blogPath(locale))}#blog`,
            url: absoluteUrl(blogPath(locale)),
            name: ui.title,
            description: ui.lead,
            inLanguage: locale,
            publisher: organizationRef,
            blogPost: posts.map((post) => ({
              '@type': 'BlogPosting',
              headline: post.title,
              url: absoluteUrl(blogPath(locale, post.slug)),
              datePublished: post.date,
            })),
          },
          breadcrumbSchema(trail),
        )}
      />
      <PageIntro breadcrumbs={trail} title={ui.title} lead={ui.lead} />

      <SectionStack>
        <Section>
          <div className="mop-blog-grid">
            {posts.map((post, index) => (
              <article className="mop-card mop-blog-card" key={post.slug}>
                {slotVisible(post.image.src) && (
                  <div className="mop-card__media">
                    <PhotoSlot
                      src={post.image.src}
                      alt={post.image.alt}
                      label={post.title}
                      ratio="4:3"
                      priority={index < 3}
                      sizes="(max-width: 700px) 100vw, 400px"
                    />
                  </div>
                )}
                <div className="mop-card__body">
                  <p className="mop-blog-meta">
                    <span className="mop-blog-meta__cat">{post.category}</span>
                    <span>{formatPostDate(post.date, locale)}</span>
                    <span>
                      {post.readMinutes} {ui.minRead}
                    </span>
                  </p>
                  <h2 className="mop-h3">
                    <Link href={blogPath(locale, post.slug)}>{post.title}</Link>
                  </h2>
                  <p>{post.excerpt}</p>
                  <Link className="mop-card__link" href={blogPath(locale, post.slug)}>
                    {ui.readArticle}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Section>
      </SectionStack>

      <CtaBand />
    </main>
  );
}
