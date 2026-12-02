import Link from 'next/link';
import type { Locale } from '@/i18n';
import PageIntro from '@/components/site/PageIntro';
import PhotoSlot from '@/components/site/PhotoSlot';
import { slotVisible } from '@/lib/images';
import Section from '@/components/site/Section';
import SectionStack from '@/components/site/SectionStack';
import CtaBand from '@/components/site/CtaBand';
import JsonLd from '@/components/site/JsonLd';
import { BENEFIT_TARGETS, getBenefitsDictionary } from '@/content/benefits';
import { BENEFIT_ASSETS, BENEFIT_UI, isBenefitSlug } from '@/content/benefitPages';
import { absoluteUrl, breadcrumbSchema, breadcrumbTrail, graph, organizationRef } from '@/lib/schema';

export default function BenefitsView({ locale = 'en' }: { locale?: Locale }) {
  const dict = getBenefitsDictionary(locale);
  const prefix = locale === 'en' ? '' : `/${locale}`;
  const path = `${prefix}/benefits`;
  const trail = breadcrumbTrail(
    { name: dict.intro.home, path: prefix === '' ? '/' : prefix },
    { name: dict.intro.current, path },
  );

  return (
    <main className="mop-page" id="main" lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <JsonLd
        data={graph(
          {
            '@type': 'WebPage',
            '@id': `${absoluteUrl(path)}#webpage`,
            url: absoluteUrl(path),
            name: dict.intro.title,
            description: dict.seo.description,
            inLanguage: locale,
            about: organizationRef,
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: dict.sections.map((section, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: section.title,
                url: absoluteUrl(`${prefix}${BENEFIT_TARGETS[section.key].href}`),
              })),
            },
          },
          breadcrumbSchema(trail),
        )}
      />
      <PageIntro breadcrumbs={trail} title={dict.intro.title} lead={dict.intro.lead} />

      <SectionStack>
        <Section>
          <div className="mop-benefits">
            {dict.sections.map((section, index) => {
              const target = BENEFIT_TARGETS[section.key];
              const slug = target.href.split('/').pop() ?? '';
              const image = isBenefitSlug(slug) ? BENEFIT_ASSETS[slug].image : null;
              return (
                <article className="mop-card mop-benefit" key={section.key} id={section.key}>
                  {image && slotVisible(image) && (
                    <div className="mop-card__media">
                      <PhotoSlot
                        src={image}
                        alt={section.title}
                        label={section.title}
                        ratio="4:3"
                        priority={index < 2}
                        sizes="(max-width: 700px) 100vw, 560px"
                      />
                    </div>
                  )}
                  <div className="mop-card__body">
                    <h2 className="mop-h3">{section.title}</h2>
                    <p>{section.text}</p>
                    <p className="mop-benefit__origin">
                      <strong>{dict.originLabel}:</strong> {section.origin}
                    </p>
                    <ul className="mop-benefit__list">
                      {section.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <Link className="mop-card__link" href={`${prefix}${target.href}`}>
                      {BENEFIT_UI[locale].readMore}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
          <aside className="mop-benefits__note">
            <h2 className="mop-h3">{dict.noteTitle}</h2>
            <p>{dict.note}</p>
          </aside>
        </Section>
      </SectionStack>

      <CtaBand />
    </main>
  );
}
