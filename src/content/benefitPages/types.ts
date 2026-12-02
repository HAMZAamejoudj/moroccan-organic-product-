export type BenefitSlug =
  | 'argan-oil-benefits'
  | 'prickly-pear-seed-oil-benefits'
  | 'moroccan-black-soap-benefits'
  | 'ghassoul-clay-benefits'
  | 'nila-powder-benefits'
  | 'aker-fassi-benefits';

export interface BenefitPageText {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  benefits: string[];
  uses: string[];
  faq: { q: string; a: string }[];
}

export interface BenefitPageUi {
  hubName: string;
  home: string;
  readMore: string;
  benefitsTitle: string;
  usesTitle: string;
  faqTitle: string;
  seeProduct: string;
  quote: string;
  otherTitle: string;
  note: string;
}
