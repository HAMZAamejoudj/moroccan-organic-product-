import Link from 'next/link';
import type { Locale } from '@/i18n';
import PageIntro from '@/components/site/PageIntro';
import PhotoSlot from '@/components/site/PhotoSlot';
import Section from '@/components/site/Section';
import SectionStack from '@/components/site/SectionStack';
import Button from '@/components/site/Button';
import CtaBand from '@/components/site/CtaBand';
import JsonLd from '@/components/site/JsonLd';
import { slotVisible } from '@/lib/images';
import { SITE_URL } from '@/config/site';
import { BLOG_UI, blogPath, formatPostDate, getRelatedPosts, type BlogPost } from '@/content/blog';
import { absoluteUrl, breadcrumbSchema, breadcrumbTrail, graph, organizationRef } from '@/lib/schema';

export default function BlogPostView({ post, locale = 'en' }: { post: BlogPost; locale?: Locale }) {
  const ui = BLOG_UI[locale];
  const path = blogPath(locale, post.slug);
  const trail = breadcrumbTrail(
    { name: ui.home, path: locale === 'en' ? '/' : `/${locale}` },
    { name: ui.blog, path: blogPath(locale) },
    { name: post.title, path },
  );
  const related = getRelatedPosts(post, locale);
  const prefix = locale === 'en' ? '' : `/${locale}`;

  return (
    <main className="mop-page" id="main" lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <JsonLd
        data={graph(
          {
            '@type': 'BlogPosting',
            '@id': `${absoluteUrl(path)}#article`,
            mainEntityOfPage: absoluteUrl(path),
            headline: post.title,
            description: post.description,
            image: `${SITE_URL}${post.image.src}`,
            datePublished: post.date,
            dateModified: post.date,
            articleSection: post.category,
            inLanguage: locale,
            author: organizationRef,
            publisher: organizationRef,
          },
          breadcrumbSchema(trail),
        )}
      />
      <PageIntro
        breadcrumbs={trail}
        title={post.title}
        lead={post.excerpt}
      />

      <SectionStack>
        <Section>
          <div className="mop-article">
            <p className="mop-blog-meta">
              <span className="mop-blog-meta__cat">{post.category}</span>
              <span>{formatPostDate(post.date, locale)}</span>
              <span>
                {post.readMinutes} {ui.minRead}
              </span>
            </p>
            {slotVisible(post.image.src) && (
              <div className="mop-article__cover">
                <PhotoSlot
                  src={post.image.src}
                  alt={post.image.alt}
                  label={post.title}
                  ratio="3:2"
                  priority
                  sizes="(max-width: 900px) 100vw, 820px"
                />
              </div>
            )}
            <div className="mop-article__body">
              {post.blocks.map((block, i) => {
                switch (block.type) {
                  case 'h2':
                    return <h2 key={i}>{block.text}</h2>;
                  case 'p':
                    return <p key={i}>{block.text}</p>;
                  case 'ul':
                    return (
                      <ul key={i}>
                        {block.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    );
                  case 'ol':
                    return (
                      <ol key={i}>
                        {block.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ol>
                    );
                }
              })}
            </div>
            <div className="mop-actions">
              <Button href={`${prefix}/contact-us`}>{ui.quote}</Button>
              <Button href={`${prefix}/products`} variant="secondary">
                {ui.browse}
              </Button>
            </div>
          </div>
        </Section>

        {related.length > 0 && (
          <Section title={ui.keepReading}>
            <div className="mop-blog-grid mop-blog-grid--2">
              {related.map((item) => (
                <article className="mop-card mop-blog-card" key={item.slug}>
                  <div className="mop-card__body">
                    <p className="mop-blog-meta">
                      <span className="mop-blog-meta__cat">{item.category}</span>
                      <span>
                        {item.readMinutes} {ui.minRead}
                      </span>
                    </p>
                    <h3 className="mop-h3">
                      <Link href={blogPath(locale, item.slug)}>{item.title}</Link>
                    </h3>
                    <p>{item.excerpt}</p>
                    <Link className="mop-card__link" href={blogPath(locale, item.slug)}>
                      {ui.readArticle}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </Section>
        )}
      </SectionStack>

      <CtaBand />
    </main>
  );
}
