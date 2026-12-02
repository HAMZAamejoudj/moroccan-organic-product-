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
import {
  BENEFIT_ASSETS,
  BENEFIT_SLUGS,
  BENEFIT_UI,
  benefitPath,
  getBenefitPage,
  type BenefitSlug,
} from '@/content/benefitPages';
import { absoluteUrl, breadcrumbSchema, breadcrumbTrail, graph, organizationRef } from '@/lib/schema';

export default function BenefitPageView({ slug, locale = 'en' }: { slug: BenefitSlug; locale?: Locale }) {
  const page = getBenefitPage(slug, locale);
  if (!page) return null;
  const ui = BENEFIT_UI[locale];
  const assets = BENEFIT_ASSETS[slug];
  const prefix = locale === 'en' ? '' : `/${locale}`;
  const path = benefitPath(locale, slug);
  const trail = breadcrumbTrail(
    { name: ui.home, path: prefix === '' ? '/' : prefix },
    { name: ui.hubName, path: benefitPath(locale) },
    { name: page.h1, path },
  );
  const others = BENEFIT_SLUGS.filter((s) => s !== slug);

  return (
    <main className="mop-page" id="main" lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <JsonLd
        data={graph(
          {
            '@type': 'WebPage',
            '@id': `${absoluteUrl(path)}#webpage`,
            url: absoluteUrl(path),
            name: page.metaTitle,
            description: page.metaDescription,
            image: `${SITE_URL}${assets.image}`,
            inLanguage: locale,
            publisher: organizationRef,
          },
          {
            '@type': 'FAQPage',
            '@id': `${absoluteUrl(path)}#faq`,
            mainEntity: page.faq.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: { '@type': 'Answer', text: item.a },
            })),
          },
          breadcrumbSchema(trail),
        )}
      />
      <PageIntro breadcrumbs={trail} title={page.h1} lead={page.lead} />

      <SectionStack>
        <Section>
          <div className="mop-article">
            {slotVisible(assets.image) && (
              <div className="mop-article__cover">
                <PhotoSlot
                  src={assets.image}
                  alt={page.h1}
                  label={page.h1}
                  ratio="3:2"
                  priority
                  sizes="(max-width: 900px) 100vw, 820px"
                />
              </div>
            )}
            <div className="mop-article__body">
              <h2>{ui.benefitsTitle}</h2>
              <ul>
                {page.benefits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h2>{ui.usesTitle}</h2>
              <ul>
                {page.uses.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h2>{ui.faqTitle}</h2>
              {page.faq.map((item) => (
                <div key={item.q}>
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}
              <p className="mop-benefits__note-text">{ui.note}</p>
            </div>
            <div className="mop-actions">
              <Button href={`${prefix}${assets.productHref}`}>{ui.seeProduct}</Button>
              <Button href={`${prefix}/contact-us`} variant="secondary">
                {ui.quote}
              </Button>
            </div>
          </div>
        </Section>

        <Section title={ui.otherTitle}>
          <div className="mop-blog-grid mop-blog-grid--2">
            {others.map((other) => {
              const text = getBenefitPage(other, locale);
              if (!text) return null;
              return (
                <article className="mop-card mop-blog-card" key={other}>
                  <div className="mop-card__body">
                    <h3 className="mop-h3">
                      <Link href={benefitPath(locale, other)}>{text.h1}</Link>
                    </h3>
                    <p>{text.lead}</p>
                    <Link className="mop-card__link" href={benefitPath(locale, other)}>
                      {ui.readMore}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Section>
      </SectionStack>

      <CtaBand />
    </main>
  );
}
