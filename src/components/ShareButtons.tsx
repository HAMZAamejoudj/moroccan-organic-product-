'use client';

import { usePathname } from 'next/navigation';
import { SITE_URL } from '@/config/site';

const LABELS = {
  en: 'Share this page',
  fr: 'Partager cette page',
  ar: 'شارك هذه الصفحة',
  de: 'Diese Seite teilen',
} as const;

function localeFromPath(path: string): keyof typeof LABELS {
  const first = path.split('/')[1];
  return first === 'fr' || first === 'ar' || first === 'de' ? first : 'en';
}

export default function ShareButtons() {
  const pathname = usePathname() || '/';
  const url = encodeURIComponent(`${SITE_URL}${pathname === '/' ? '' : pathname}`);
  const label = LABELS[localeFromPath(pathname)];
  const links = [
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
    { name: 'X', href: `https://twitter.com/intent/tweet?url=${url}` },
    { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
    { name: 'WhatsApp', href: `https://wa.me/?text=${url}` },
    { name: 'Pinterest', href: `https://pinterest.com/pin/create/button/?url=${url}` },
  ];

  return (
    <div className="mop-share">
      <p className="mop-footer__title">{label}</p>
      <ul className="mop-share__list">
        {links.map((link) => (
          <li key={link.name}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${link.name}`}>
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
