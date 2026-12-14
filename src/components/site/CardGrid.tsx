import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import PhotoSlot from './PhotoSlot';
import { slotVisible } from '@/lib/images';

export interface CardData {
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
  /** Photo slot (4:3). Shown only when the file exists (always in development). */
  slot?: { src: string; alt: string; label: string };
}

interface CardGridProps {
  cards: CardData[];
  /** Load the first photo right away (for grids at the top of the page). */
  priorityFirst?: boolean;
  /** Desktop column count (default 2). */
  columns?: 2 | 3 | 4;
  /** Use non-heading titles (home page grid). */
  plainTitles?: boolean;
  /** Visual card style ('arch' applies the Moroccan pointed-arch silhouette). */
  variant?: 'default' | 'arch';
}

export function ProductCard({
  card,
  showMedia,
  priority = false,
  plainTitle = false,
  variant = 'default',
}: {
  card: CardData;
  showMedia: boolean;
  priority?: boolean;
  /** Render the title as a styled div instead of an h3 (keeps long card grids from flooding the heading outline). */
  plainTitle?: boolean;
  variant?: 'default' | 'arch';
}) {
  const hasPhoto = Boolean(card.slot && slotVisible(card.slot.src));

  if (variant === 'arch') {
    return (
      <article className="mop-arch-card">
        {showMedia && (
          <div className="mop-arch-card__media">
            <div className="mop-arch-card__clip">
              {hasPhoto && card.slot && (
                <PhotoSlot
                  src={card.slot.src}
                  alt={card.slot.alt}
                  label={card.slot.label}
                  ratio="4:3"
                  priority={priority}
                  sizes="(max-width: 639px) 100vw, (max-width: 959px) 50vw, 420px"
                />
              )}
            </div>
            <svg
              className="mop-arch-card__outline"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 0.5,100 L 0.5,46 C 0.5,28 8,20 16,20 C 20,4 40,11 50,0.8 C 60,11 80,4 84,20 C 92,20 99.5,28 99.5,46 L 99.5,100"
                fill="none"
                stroke="#D9BD77"
                strokeWidth="1.2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        )}
        <div className="mop-arch-card__body">
          {plainTitle ? <div className="mop-h3 mop-arch-card__title">{card.title}</div> : <h3 className="mop-h3 mop-arch-card__title">{card.title}</h3>}
          <p className="mop-arch-card__text">{card.text}</p>
          {card.href && card.linkLabel && (
            <Link className="mop-arch-card__link" href={card.href}>
              <span>{card.linkLabel}</span>
              <ChevronRight className="mop-arch-card__arrow" size={15} aria-hidden="true" />
            </Link>
          )}
        </div>
      </article>
    );
  }

  return (
    <article className="mop-card">
      {showMedia && (
        <div className="mop-card__media">
          {hasPhoto && card.slot && (
            <PhotoSlot
              src={card.slot.src}
              alt={card.slot.alt}
              label={card.slot.label}
              ratio="4:3"
              priority={priority}
              sizes="(max-width: 700px) 100vw, 560px"
            />
          )}
        </div>
      )}
      <div className="mop-card__body">
        {plainTitle ? <div className="mop-h3">{card.title}</div> : <h3 className="mop-h3">{card.title}</h3>}
        <p>{card.text}</p>
        {card.href && card.linkLabel && (
          <Link className="mop-card__link" href={card.href}>
            <span>{card.linkLabel}</span>
            <ArrowRight className="mop-card__arrow" size={15} aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}

export default function CardGrid({
  cards,
  priorityFirst = false,
  columns = 2,
  plainTitles = false,
  variant = 'default',
}: CardGridProps) {
  // Reserve the 4:3 media area only when at least one card has a visible photo, so rows stay aligned.
  const showMedia = cards.some((card) => card.slot && slotVisible(card.slot.src));
  let firstPhotoUsed = false;

  return (
    <>
      {variant === 'arch' && (
        <svg width="0" height="0" style={{ position: 'absolute', pointerEvents: 'none' }} aria-hidden="true">
          <defs>
            <clipPath id="moroccan-product-arch" clipPathUnits="objectBoundingBox">
              <path d="M 0,1 L 0,0.46 C 0,0.28 0.08,0.20 0.16,0.20 C 0.20,0.04 0.40,0.11 0.50,0 C 0.60,0.11 0.80,0.04 0.84,0.20 C 0.92,0.20 1,0.28 1,0.46 L 1,1 Z" />
            </clipPath>
          </defs>
        </svg>
      )}
      <div className={`mop-cards${columns > 2 ? ` mop-cards--${columns}` : ''}${variant === 'arch' ? ' mop-cards--arch' : ''}`}>
        {cards.map((card) => {
          const hasPhoto = Boolean(card.slot && slotVisible(card.slot.src));
          const priority = priorityFirst && hasPhoto && !firstPhotoUsed;
          if (priority) firstPhotoUsed = true;
          return (
            <ProductCard
              key={card.title}
              card={card}
              showMedia={showMedia}
              priority={priority}
              plainTitle={plainTitles}
              variant={variant}
            />
          );
        })}
      </div>
    </>
  );
}
