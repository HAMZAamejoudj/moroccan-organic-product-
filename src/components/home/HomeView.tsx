import Link from 'next/link';
import Image from 'next/image';
import type { Locale } from '@/i18n';
import { getHomeDictionary, getLocaleInfo } from '@/i18n';
import { businessFacts as facts, whatsappHref } from '@/config/businessFacts';
import Button from '@/components/site/Button';
import HeroProduct3D from './HeroProduct3D';
import Section from '@/components/site/Section';
import SectionDivider from '@/components/site/SectionDivider';
import SectionStack from '@/components/site/SectionStack';
import { BuyCards } from '@/components/site/InfoCards';
import PhotoSlot from '@/components/site/PhotoSlot';
import Steps from '@/components/site/Steps';
import VideoShowcase from '@/components/site/VideoShowcase';
import FaqList, { type FaqItem } from '@/components/site/FaqList';
import CtaBand from '@/components/site/CtaBand';
import Related from '@/components/site/Related';
import JsonLd from '@/components/site/JsonLd';
import QuoteForm from '@/components/QuoteForm';
import CardGrid, { type CardData } from '@/components/site/CardGrid';
import { ArrowRight, Award, CheckCircle2, ChevronRight, FileCheck2, Gem, Globe, MessageSquareText, ShieldCheck, Tag } from 'lucide-react';
import { slotVisible } from '@/lib/images';
import { graph, organizationSchema, webSiteSchema } from '@/lib/schema';

interface HomeViewProps {
  locale: Locale;
}

const HERO_PRODUCT_CUTOUT = '/images/hero-products-3d.webp';
const PRIVATE_LABEL_PHOTO = '/images/home-private-label.jpg';

/** Splits the last two words of the hero title so they can be styled in italic brand green without altering the text. */
function splitHeroTitle(title: string): { main: string; accent: string } {
  const words = title.trim().split(/\s+/);
  if (words.length <= 3) return { main: title, accent: '' };
  return {
    main: words.slice(0, -2).join(' '),
    accent: words.slice(-2).join(' '),
  };
}

export default function HomeView({ locale }: HomeViewProps) {
  const dict = getHomeDictionary(locale);
  const locInfo = getLocaleInfo(locale);
  const waDigits = facts.whatsapp ? facts.whatsapp.replace(/\D/g, '') : '212641517831';
  const waMessage = encodeURIComponent(
    locale === 'ar'
      ? 'السلام عليكم، أود الاستفسار عن منتجاتكم المغربية الطبيعية.'
      : locale === 'fr'
      ? 'Bonjour, je souhaite me renseigner sur vos produits bio marocains.'
      : locale === 'de'
      ? 'Hallo, ich interessiere mich für Ihre marokkanischen Bio-Produkte.'
      : 'Hello, I would like to inquire about your Moroccan organic products.'
  );
  const whatsapp = `https://wa.me/${waDigits}?text=${waMessage}`;
  const showPrivateLabelPhoto = slotVisible(PRIVATE_LABEL_PHOTO);
  const heroTitleParts = splitHeroTitle(dict.hero.title);
  const trustIcons = [
    '/images/trust-made-in-morocco.png',
    '/images/trust-cold-pressed.png',
    '/images/trust-private-label.png',
    '/images/trust-worldwide-shipping.png',
  ];

  // Same anchor text on many links is weak for SEO, so repeated labels get the product name added.
  const labelCount = new Map<string, number>();
  dict.bestsellers.items.forEach((item) => labelCount.set(item.linkLabel, (labelCount.get(item.linkLabel) ?? 0) + 1));

  const bestsellers: CardData[] = dict.bestsellers.items.map((item) => ({
    title: item.title,
    text: item.text,
    href: locale === 'en' ? item.href : `/${locale}${item.href}`,
    linkLabel: (labelCount.get(item.linkLabel) ?? 0) > 1 ? `${item.linkLabel}: ${item.title}` : item.linkLabel,
    slot: {
      src: item.imageSrc,
      alt: item.imageAlt,
      label: item.imageLabel,
    },
  }));

  const steps = dict.steps.items.map((item) => ({
    title: item.title,
    text: item.text,
    photo: {
      src: item.imageSrc,
      alt: item.imageAlt,
      label: item.imageLabel,
    },
  }));

  const faqItems: FaqItem[] = dict.faq.items.map((item) => ({
    question: item.question,
    answer: item.answer,
  }));

  return (
    <main className="mop-page" id="main" lang={locale} dir={locInfo.dir}>
      <JsonLd data={graph(organizationSchema(), webSiteSchema())} />

      {/* Hero Section */}
      <section className="mop-hero">
        <div className="mop-hero__glow" aria-hidden="true" />

        <div className="mop-container mop-hero__inner">
          <div className="mop-hero__grid">
            <div className="mop-hero__copy">
              <p className="mop-eyebrow mop-hero__eyebrow">
                {dict.hero.eyebrow}
                <span className="mop-eyebrow__line" aria-hidden="true" />
              </p>
              <h1 className="mop-h1 mop-hero__title">
                {heroTitleParts.main}
                {heroTitleParts.accent && (
                  <>
                    {' '}
                    <em className="mop-hero__title-accent">
                      {heroTitleParts.accent}
                      <svg
                        className="mop-hero__title-swoosh"
                        viewBox="0 0 220 14"
                        fill="none"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M2 10.5C68 1.5 148 0.5 218 7.5C148 4.2 68 5.2 2 10.5Z"
                          fill="#E8C992"
                        />
                      </svg>
                    </em>
                  </>
                )}
              </h1>
              <p className="mop-lead mop-hero__lead">{dict.hero.lead}</p>
              <div className="mop-actions mop-hero__actions">
                <Button href="/products" variant="cream">
                  {dict.hero.btnProducts}
                  <ArrowRight className="mop-btn__icon" size={17} aria-hidden="true" />
                </Button>
                <Button href="/contact-us" variant="secondary">
                  {dict.hero.btnPricing}
                </Button>
              </div>
            </div>

            <div className="mop-hero__media">
              <HeroProduct3D src={HERO_PRODUCT_CUTOUT} alt={dict.hero.title} />
            </div>
          </div>

          {/* Trust bar integrated at the base of the hero */}
          <div className="mop-trust">
            <ul className="mop-trust__list" style={{ ['--mop-trust-count' as string]: dict.trust.length }}>
              {dict.trust.map((fact, idx) => {
                const iconSrc = trustIcons[idx % trustIcons.length];
                return (
                  <li key={fact}>
                    <span className="mop-trust__icon" aria-hidden="true">
                      <Image src={iconSrc} alt="" width={68} height={68} className="mop-trust__img" />
                    </span>
                    <span>{fact}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Refined shallow asymmetric cream curve with thin champagne-gold accent */}
        <div className="mop-hero__wave" aria-hidden="true">
          <svg viewBox="0 0 1440 48" fill="none" preserveAspectRatio="none">
            <path
              d="M0 18 C380 48 900 42 1440 4 L1440 48 L0 48 Z"
              fill="#F6F2E7"
            />
            <path
              d="M0 18 C380 48 900 42 1440 4"
              fill="none"
              stroke="#D9BD77"
              strokeWidth="2"
            />
          </svg>
        </div>
      </section>

      <SectionStack start="plain">
        {/* Brand Split Feature Section */}
        <Section>
          <div className="mop-brand-split">
            <div className="mop-brand-split__media">
              <PhotoSlot
                src="/images/home-workshop-filling-machine.webp"
                alt="Moroccan argan oil production workshop in Marrakech"
                label="Workshop"
                ratio="3:4"
                sizes="(max-width: 959px) 100vw, 480px"
              />
            </div>
            <div className="mop-brand-split__copy">
              <p className="mop-eyebrow">{dict.brandSplit.eyebrow}</p>
              <h2 className="mop-h2">{dict.brandSplit.title}</h2>
              <p className="mop-lead">{dict.brandSplit.lead}</p>
              <ul className="mop-feature-rows">
                <li className="mop-feature-row">
                  <span className="mop-feature-row__icon" aria-hidden="true">
                    <Gem strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="mop-h3">{dict.brandSplit.features[0].title}</h3>
                    <p>{dict.brandSplit.features[0].desc}</p>
                  </div>
                </li>
                <li className="mop-feature-row">
                  <span className="mop-feature-row__icon" aria-hidden="true">
                    <Tag strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="mop-h3">{dict.brandSplit.features[1].title}</h3>
                    <p>{dict.brandSplit.features[1].desc}</p>
                  </div>
                </li>
                <li className="mop-feature-row">
                  <span className="mop-feature-row__icon" aria-hidden="true">
                    <Globe strokeWidth={1.75} />
                  </span>
                  <div>
                    <h3 className="mop-h3">{dict.brandSplit.features[2].title}</h3>
                    <p>{dict.brandSplit.features[2].desc}</p>
                  </div>
                </li>
              </ul>
              <p className="mop-badge">{dict.brandSplit.badge}</p>
            </div>
          </div>
        </Section>

        {/* Bestsellers Section */}
        <Section className="mop-bestsellers">
          <div className="mop-bestsellers__head">
            <h2 className="mop-h2 mop-bestsellers__title">{dict.bestsellers.title}</h2>
            <div className="mop-bestsellers__divider" aria-hidden="true">
              <span className="mop-bestsellers__line" />
              <svg className="mop-bestsellers__star" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2L14.3 7.7L20 6L16.3 11L21 15L15 15.5L14 21.5L12 16.5L10 21.5L9 15.5L3 15L7.7 11L4 6L9.7 7.7L12 2Z"
                  stroke="#D9BD77"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="mop-bestsellers__line" />
            </div>
          </div>
          <CardGrid cards={bestsellers} columns={3} priorityFirst plainTitles variant="arch" />
          <div className="mop-bestsellers__footer">
            <span className="mop-bestsellers__footer-line" aria-hidden="true" />
            <Link href={locale === 'en' ? '/products' : `/${locale}/products`} className="mop-btn mop-bestsellers__cta">
              <span>{dict.bestsellers.btnViewAll}</span>
              <ChevronRight className="mop-btn__icon" size={17} aria-hidden="true" />
            </Link>
            <span className="mop-bestsellers__footer-line" aria-hidden="true" />
          </div>
        </Section>

        {/* SECTION 01: From Kernel to Bottle (Steps) */}
        <Section className="mop-steps-section">
          <div className="mop-bestsellers__head">
            <h2 className="mop-h2 mop-bestsellers__title">{dict.steps.title}</h2>
            <div className="mop-bestsellers__divider" aria-hidden="true">
              <span className="mop-bestsellers__line" />
              <span className="mop-divider-dot" />
              <span className="mop-bestsellers__line" />
            </div>
          </div>
          <Steps items={steps} />
        </Section>

        <SectionDivider from="cream" to="emerald" variant="asymmetric" goldLine flip />

        {/* SECTION 02: Cold press video (Emerald) */}
        <Section className="mop-section--emerald mop-video-section">
          <VideoShowcase
            src="/videos/prickly-pear-seed-oil-cold-pressing-morocco.mp4"
            poster="/videos/prickly-pear-seed-oil-cold-pressing-morocco-poster.webp"
            posterAlt={dict.video.posterAlt}
            name={dict.video.name}
            description={dict.video.description}
            duration="PT22S"
            uploadDate="2026-12-02"
          >
            <h2 className="mop-h2 mop-emerald-title">
              {dict.video.title}
              <svg className="mop-title-swoosh" viewBox="0 0 180 10" fill="none" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 8C56 1.5 124 0.5 178 6C124 3.5 56 4.5 2 8Z" fill="#D9BD77" />
              </svg>
            </h2>
            <p className="mop-lead">{dict.video.text}</p>
            <div className="mop-actions">
              <Button href="/products/prickly-pear-seed-oil-bulk" variant="cream">
                {dict.video.btnLabel}
              </Button>
            </div>
          </VideoShowcase>
        </Section>

        <SectionDivider from="emerald" to="cream" variant="s-curve" />

        {/* SECTION 03: Ready-to-sell bottles (Cream) */}
        <Section className="mop-ready-section">
          <div className="mop-brand-split mop-brand-split--reverse">
            <div className="mop-brand-split__copy">
              <h2 className="mop-h2">{dict.readyToSell.title}</h2>
              <p className="mop-lead">{dict.readyToSell.lead}</p>
              <ul className="mop-check-list">
                {dict.readyToSell.bullets.map((bullet) => (
                  <li key={bullet}>
                    <CheckCircle2 className="mop-check-list__icon" size={18} strokeWidth={1.75} aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="mop-actions">
                <Button href="/wholesale">{dict.readyToSell.btnLabel}</Button>
              </div>
            </div>
            <div className="mop-brand-split__media">
              <PhotoSlot
                src="/images/ready-to-sell-oils-v2.webp"
                alt={dict.readyToSell.imageAlt}
                label="Ready-to-sell oils"
                ratio="1:1"
                sizes="(max-width: 959px) 100vw, 400px"
              />
            </div>
          </div>
        </Section>

        {/* SECTION 04: Three Ways to Buy (Cream) */}
        <Section className="mop-buy-section">
          <div className="mop-bestsellers__head">
            <h2 className="mop-h2 mop-bestsellers__title">{dict.waysToBuy.title}</h2>
            <div className="mop-bestsellers__divider" aria-hidden="true">
              <span className="mop-bestsellers__line" />
              <span className="mop-divider-dot" />
              <span className="mop-bestsellers__line" />
            </div>
          </div>
          <BuyCards cards={dict.waysToBuy.items} />
        </Section>
      </SectionStack>

      {/* SECTION 05: Private Label Highlight Band (Cream) */}
      <section className="mop-section mop-section--plain mop-private-section">
        <div className="mop-container">
          <div className="mop-band">
            {showPrivateLabelPhoto ? (
              <div className="mop-band__media">
                <PhotoSlot
                  src={PRIVATE_LABEL_PHOTO}
                  alt={dict.privateLabelBand.title}
                  label="Private label"
                  ratio="4:3"
                  sizes="(max-width: 900px) 100vw, 560px"
                />
              </div>
            ) : (
              <p className="mop-bigstat mop-bigstat--solo">
                <span className="mop-bigstat__num">{dict.privateLabelBand.badgeNum}</span>
                <span className="mop-bigstat__label">{dict.privateLabelBand.badgeLabel}</span>
              </p>
            )}
            <div className="mop-band__copy">
              <h2 className="mop-h2">{dict.privateLabelBand.title}</h2>
              {showPrivateLabelPhoto && (
                <p className="mop-bigstat">
                  <span className="mop-bigstat__num">{dict.privateLabelBand.badgeNum}</span>
                  <span className="mop-bigstat__label">
                    {dict.privateLabelBand.badgeLabel}
                    <svg className="mop-title-swoosh" viewBox="0 0 180 10" fill="none" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M2 8C56 1.5 124 0.5 178 6C124 3.5 56 4.5 2 8Z" fill="#D9BD77" />
                    </svg>
                  </span>
                </p>
              )}
              <p className="mop-lead">
                {dict.privateLabelBand.description}{' '}
                <Link href={dict.privateLabelBand.href}>{dict.privateLabelBand.linkLabel}</Link>
              </p>
              <div className="mop-actions">
                <Button href={dict.privateLabelBand.href}>{dict.privateLabelBand.btnLearnMore}</Button>
                <Button href="/contact-us" variant="secondary">
                  {dict.privateLabelBand.btnInquiry}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider from="cream" to="emerald" variant="wave" goldLine />

      {/* SECTION 06: Moroccan Oil Bulk Supplier (Emerald) */}
      <section className="mop-section mop-section--emerald mop-bulk-section">
        <div className="mop-container">
          <div className="mop-bulk-grid">
            <div className="mop-bulk-grid__media">
              <PhotoSlot
                src="/images/bulk-argan-oil-5l-jerrycan-1l-bottle.webp"
                alt={dict.bulkSupplier.imageAlt}
                label="Bulk oil"
                ratio="3:4"
                sizes="(max-width: 899px) 100vw, 460px"
              />
            </div>
            <div className="mop-bulk-grid__copy">
              <h2 className="mop-h2 mop-emerald-title">{dict.bulkSupplier.title}</h2>
              <p className="mop-lead">{dict.bulkSupplier.lead}</p>
              <ul className="mop-bulk-benefits">
                {dict.bulkSupplier.bullets.map((bullet, idx) => {
                  const icons = [Award, FileCheck2, ShieldCheck, MessageSquareText];
                  const Icon = icons[idx % icons.length];
                  return (
                    <li className="mop-bulk-benefit" key={idx}>
                      <span className="mop-bulk-benefit__icon" aria-hidden="true">
                        <Icon size={24} strokeWidth={1.6} />
                      </span>
                      <div>
                        <strong>{bullet.split('—')[0]}</strong>
                        {bullet.includes('—') ? ` — ${bullet.split('—')[1]}` : ''}
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p className="mop-bulk-shipping">{dict.bulkSupplier.shippingText}</p>
              <div className="mop-actions">
                <Button href="/wholesale" variant="cream">
                  {dict.bulkSupplier.btnWholesale}
                </Button>
                <Button href="/contact-us" variant="secondary">
                  {dict.bulkSupplier.btnQuote}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider from="emerald" to="cream" variant="asymmetric" flip />

      {/* SECTION 07: Get a Fast Quote (Contained 2-part module on Cream) */}
      <section className="mop-section mop-section--plain mop-quote-section">
        <div className="mop-container">
          <div className="mop-quote-card">
            <div className="mop-quote-card__left">
              <h2 className="mop-h2 mop-emerald-title">
                {dict.quoteForm.title}
                <svg className="mop-title-swoosh" viewBox="0 0 180 10" fill="none" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 8C56 1.5 124 0.5 178 6C124 3.5 56 4.5 2 8Z" fill="#D9BD77" />
                </svg>
              </h2>
              <p>{dict.quoteForm.description}</p>
            </div>
            <div className="mop-quote-card__right">
              <QuoteForm source={`Home page (${locale.toUpperCase()})`} interests={dict.quoteForm.interests} variant="short" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08: Popular FAQs for Your Business (Cream, 2-column) */}
      <section className="mop-section mop-section--plain mop-faq-section">
        <div className="mop-container">
          <div className="mop-bestsellers__head">
            <h2 className="mop-h2 mop-bestsellers__title">{dict.faq.title}</h2>
            <div className="mop-bestsellers__divider" aria-hidden="true">
              <span className="mop-bestsellers__line" />
              <span className="mop-divider-dot" />
              <span className="mop-bestsellers__line" />
            </div>
          </div>
          <div className="mop-faq-two-col">
            <FaqList items={faqItems} />
          </div>
          <div className="mop-faq-related-center">
            <Related>
              {dict.faq.relatedText.intro}{' '}
              <Link href={dict.faq.relatedText.aboutUsHref}>{dict.faq.relatedText.aboutUs}</Link>
              {', '}
              <Link href={dict.faq.relatedText.wholesaleHref}>{dict.faq.relatedText.wholesale}</Link>
              {' '}&{' '}
              <Link href={dict.faq.relatedText.faqHref}>{dict.faq.relatedText.faq}</Link>.
            </Related>
          </div>
        </div>
      </section>

      {/* CTA Footer Band */}
      <CtaBand sentence={dict.ctaBand} />
    </main>
  );
}
