import type { ProductDetailItem } from '../types';

export const bodyLotion: ProductDetailItem = {
    slug: "body-lotion",
    seo: { title: "Body Lotion Wholesale | Private Label Moroccan Body Care", description: "Private label body lotion in white 100 ml bottles with pump or spray. Wholesale from 50 pieces for spas, shops and beauty brands.", ogTitle: "Wholesale Body Lotion | Private Label Supplier", ogDescription: "Ready-to-brand body lotion in white 100 ml bottles from a Moroccan producer. Bulk, retail and private label from 50 pieces." },
    intro: { title: "Body Lotion — Wholesale & Private Label", lead: "A light daily body lotion filled in white 100 ml bottles with a pump or spray collar. We fill, cap and label the bottles for you, so your brand can launch a body care product without running its own production.", breadcrumbCurrent: "Body Lotion", btnQuote: "Request Body Lotion Quote", btnSample: "Order a Sample" },
    image: { src: "/images/body-lotion-white-pump-bottles.webp", alt: "Rows of white 100 ml pump bottles for body lotion on a steel table", label: "Body lotion" },
    facts: [
      { label: "Product", value: "Daily body lotion" },
      { label: "Format", value: "White 100 ml bottle with pump or spray collar (other sizes on request)" },
      { label: "Texture", value: "Light, easy to spread" },
      { label: "Use", value: "Daily body care, spa retail, hotel and gift sets" },
      { label: "Private label MOQ", value: "From 50 pieces with your brand name" },
    ],
    specs: { title: "Product Specifications", caption: "Body lotion, 100 ml bottle", head: ["Specification", "Details"], rows: [
        ["Texture", "Light lotion for daily use"],
        ["Net content", "100 ml (other sizes on request)"],
        ["Packaging", "White bottle with pump or spray cap, custom label"],
        ["Fragrance", "Unscented or scented, options discussed before production"],
        ["Ingredient list", "Full ingredient list (INCI) provided with the quote and printed on the label"],
        ["Documents", "Batch number, COA and MSDS on request"],
      ] },
    benefits: { title: "Why Launch Your Own Body Lotion", paragraphs: [
        "Body lotion is a repeat-purchase product: customers use it every day and buy it again. It also pairs naturally with oils and masks in a spa or shop range.",
        "A clean white bottle with a pump suits almost any brand style, and the label carries your design.",
      ], bulletsTitle: "Key points:", bullets: [
        "Repeat product: daily use means repeat orders.",
        "Clean packaging: white bottle with pump or spray cap.",
        "Easy to range: pairs with oils, masks and soaps.",
        "Your brand: label, scent and bottle options from 50 pieces.",
      ] },
    usageGuide: { title: "How to Use", text: "Press one or two pumps into the palm and massage into clean, dry skin after the shower. Use daily. Avoid contact with the eyes and stop use if irritation appears." },
    howToOrder: { title: "Wholesale & Private Label Steps", steps: [
        { title: "Choose bottle and cap", text: "Pump or spray collar, bottle size and colour." },
        { title: "Adjust the formula", text: "Texture and scent are discussed before production." },
        { title: "Brand labelling", text: "We apply your label with batch number." },
        { title: "Export and delivery", text: "Packed in export cartons and shipped by courier, air or sea." },
      ] },
    faq: { title: "Frequently Asked Questions", items: [
        { question: "Can you make the lotion under our brand?", answer: "Yes. We fill the bottles and apply your label from 50 pieces." },
        { question: "Which bottle sizes are available?", answer: "100 ml white bottles are our standard. Other sizes can be arranged on request." },
        { question: "Can I get samples?", answer: "Yes. Samples travel by express courier. Tell us the product and your country." },
      ], relatedText: "See also:", relatedLinks: [
        { label: "Moroccan Nila Powder", href: "/products/nila-powder" },
        { label: "Ghassoul Clay", href: "/products/ghassoul-clay" },
        { label: "Moroccan Black Soap", href: "/products/moroccan-black-soap" },
      ] },
};
