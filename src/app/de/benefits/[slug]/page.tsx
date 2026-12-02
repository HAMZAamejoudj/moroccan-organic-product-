import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BENEFIT_SLUGS, isBenefitSlug } from '@/content/benefitPages';
import { benefitPageMetadata } from '@/content/benefitPages/seo';
import BenefitPageView from '@/components/benefits/BenefitPageView';

export const dynamicParams = false;

export function generateStaticParams() {
  return BENEFIT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return benefitPageMetadata(slug, 'de');
}

export default async function BenefitPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isBenefitSlug(slug)) notFound();
  return <BenefitPageView slug={slug} locale="de" />;
}
