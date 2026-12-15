import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, Droplets, FlaskConical, Tag } from 'lucide-react';
import PhotoSlot from './PhotoSlot';
import { slotVisible } from '@/lib/images';

export interface BuyCardData {
  name: string;
  get: string;
  for: string;
  href: string;
  linkLabel: string;
}

/** Three equal cards. The middle one has the emerald gradient. */
export function BuyCards({ cards }: { cards: BuyCardData[] }) {
  const icons = [Droplets, FlaskConical, Tag];
  return (
    <div className="mop-buy-cards">
      {cards.map((card, index) => {
        const Icon = icons[index % icons.length];
        return (
          <article className={`mop-buy-card${index === 1 ? ' mop-buy-card--accent' : ''}`} key={card.name}>
            <span className="mop-buy-card__icon" aria-hidden="true">
              {index === 0 ? (
                <Image src="/images/icon-bulk-oil.png" alt="" width={28} height={28} style={{ objectFit: 'contain' }} />
              ) : (
                <Icon size={24} strokeWidth={1.5} />
              )}
            </span>
            <h3 className="mop-buy-card__name">{card.name}</h3>
            <div className="mop-buy-card__group">
              <p className="mop-buy-card__label">What you get</p>
              <p className="mop-buy-card__value">{card.get}</p>
            </div>
            <div className="mop-buy-card__group">
              <p className="mop-buy-card__label">For</p>
              <p className="mop-buy-card__value">{card.for}</p>
            </div>
            <Link className="mop-card__link" href={card.href}>
              <span>{card.linkLabel}</span>
              <ChevronRight className="mop-arch-card__arrow" size={15} aria-hidden="true" />
            </Link>
          </article>
        );
      })}
    </div>
  );
}

export interface ColumnItem {
  title: string;
  text: string;
}

/** Equal columns (3, or 4 when four items) with a thin top line. */
export function Columns({ items }: { items: ColumnItem[] }) {
  return (
    <div className="mop-cols" style={{ ['--mop-cols' as string]: Math.min(Math.max(items.length, 1), 4) }}>
      {items.map((item) => (
        <div className="mop-col" key={item.title}>
          <h3 className="mop-h3">{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  );
}

export interface LaunchCardData {
  name: string;
  text: string;
  tag: string;
  image?: { src: string; alt: string };
}

/** Product cards in a 2x2 grid: large name, short text, a "From 50 pieces" tag. */
export function LaunchCards({ cards }: { cards: LaunchCardData[] }) {
  return (
    <div className="mop-launch">
      {cards.map((card) => (
        <article className="mop-launch-card" key={card.name}>
          {card.image && slotVisible(card.image.src) && (
            <div className="mop-launch-card__media">
              <PhotoSlot
                src={card.image.src}
                alt={card.image.alt}
                label={card.name}
                ratio="4:3"
                sizes="(max-width: 700px) 100vw, 540px"
              />
            </div>
          )}
          <div className="mop-launch-card__body">
            <h3 className="mop-launch-card__name">{card.name}</h3>
            <p>{card.text}</p>
            <span className="mop-tag">{card.tag}</span>
          </div>
        </article>
      ))}
    </div>
  );
}
