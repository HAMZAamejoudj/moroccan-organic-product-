import Link from 'next/link';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import ShareButtons from '@/components/ShareButtons';
import { businessFacts, formatAddress, phoneHref } from '@/config/businessFacts';

const socialLinks = [
  { label: 'Facebook', href: businessFacts.social.facebook },
  { label: 'Instagram', href: businessFacts.social.instagram },
  { label: 'LinkedIn', href: businessFacts.social.linkedin },
  { label: 'YouTube', href: businessFacts.social.youtube },
  { label: 'TikTok', href: businessFacts.social.tiktok },
].filter((item): item is { label: string; href: string } => Boolean(item.href));

const productLinks = [
  { href: '/products', label: 'All products' },
  { href: '/products/argan-oil-bulk', label: 'Bulk Argan Oil' },
  { href: '/products/prickly-pear-seed-oil-bulk', label: 'Prickly Pear Seed Oil' },
  { href: '/wholesale', label: 'Wholesale' },
  { href: '/private-label-moroccan-beauty-products', label: 'Private Label' },
];

const companyLinks = [
  { href: '/about-us', label: 'About Us' },
  { href: '/benefits', label: 'Benefits' },
  { href: '/blog', label: 'Blog' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact-us', label: 'Contact Us' },
];

export default function Footer() {
  const { email, phone, address, openingHours } = businessFacts;
  const tel = phoneHref(phone);
  const addressLine = formatAddress(address);

  return (
    <footer className="mop-footer">
      <div className="mop-container">
        <div className="footer-gold-arch-divider" aria-hidden="true">
          <span className="footer-gold-arch-divider__line footer-gold-arch-divider__line--left" />
          <div className="footer-gold-arch-divider__center">
            <svg className="footer-gold-arch-divider__arch" viewBox="0 0 220 56" fill="none">
              <path
                d="M0 54 H24 C32 38 48 34 62 34 C72 16 94 18 110 3 C126 18 148 16 158 34 C172 34 188 38 196 54 H220"
                stroke="#E8D19A"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <svg className="footer-gold-arch-divider__star" viewBox="0 0 36 36" fill="none">
              <path
                d="M18 3 L21.4 11.6 L30 8.2 L25.6 16.2 L33 18 L25.6 19.8 L30 27.8 L21.4 24.4 L18 33 L14.6 24.4 L6 27.8 L10.4 19.8 L3 18 L10.4 16.2 L6 8.2 L14.6 11.6 Z"
                stroke="#E8D19A"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
              <circle cx="18" cy="18" r="3.2" stroke="#E8D19A" strokeWidth="1.2" />
            </svg>
          </div>
          <span className="footer-gold-arch-divider__line footer-gold-arch-divider__line--right" />
        </div>

          <div className="mop-footer__grid">
            <div className="mop-footer__col">
              <p className="mop-footer__title">Moroccan Organic Products</p>
              <p>
                Argan oil and prickly pear seed oil manufacturer in Morocco. Bulk oils, and private label face oils,
                hair serums and beard oils from 50 pieces.
              </p>
            </div>

            <nav className="mop-footer__col" aria-label="Products">
              <p className="mop-footer__title">Products</p>
              <ul>
                {productLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav className="mop-footer__col" aria-label="Company">
              <p className="mop-footer__title">Company</p>
              <ul>
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mop-footer__col">
              <p className="mop-footer__title">Contact</p>
              <ul className="mop-footer__contact-list">
                {email && (
                  <li className="mop-footer__contact-item">
                    <Mail className="mop-footer__contact-icon" size={16} strokeWidth={1.6} aria-hidden="true" />
                    <a href={`mailto:${email}`}>
                      {email.includes('@') ? (
                        <>
                          {email.split('@')[0]}@<wbr />
                          {email.split('@')[1]}
                        </>
                      ) : (
                        email
                      )}
                    </a>
                  </li>
                )}
                {phone && tel && (
                  <li className="mop-footer__contact-item">
                    <Phone className="mop-footer__contact-icon" size={16} strokeWidth={1.6} aria-hidden="true" />
                    <a href={`tel:${tel}`}>{phone}</a>
                  </li>
                )}
                {addressLine && (
                  <li className="mop-footer__contact-item">
                    <MapPin className="mop-footer__contact-icon" size={16} strokeWidth={1.6} aria-hidden="true" />
                    <span>{addressLine}</span>
                  </li>
                )}
                {openingHours && (
                  <li className="mop-footer__contact-item">
                    <Clock className="mop-footer__contact-icon" size={16} strokeWidth={1.6} aria-hidden="true" />
                    <span>{openingHours}</span>
                  </li>
                )}
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} target="_blank" rel="noopener noreferrer">
                      {item.label}
                    </a>
                  </li>
                ))}
                {!email && !phone && !addressLine && socialLinks.length === 0 && (
                  <li>
                    <Link href="/contact-us">Request a quote</Link>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="footer-gold-divider" aria-hidden="true" />

          <ShareButtons />

          <div className="footer-gold-divider" aria-hidden="true" />

          <p className="mop-footer__legal">
            &copy; {new Date().getFullYear()} Moroccan Organic Products. All rights reserved.
          </p>
        </div>
      </footer>
  );
}
