import type { ReactNode } from 'react';
import JsonLd from './JsonLd';
import { SITE_URL } from '@/config/site';
import { ORG_ID } from '@/lib/schema';

interface VideoShowcaseProps {
  /** Path under /public, for example /videos/prickly-pear-seed-oil-cold-pressing-morocco.mp4 */
  src: string;
  /** Poster image under /public, shown before the video plays. */
  poster: string;
  posterAlt: string;
  /** Short title for the player and the VideoObject (read by Google). */
  name: string;
  description: string;
  /** ISO 8601 duration, for example PT22S. */
  duration: string;
  /** ISO 8601 date the video was first published on the site. */
  uploadDate: string;
  children: ReactNode;
}

/** Portrait video beside its text. Adds VideoObject structured data so Google can index the video. */
export default function VideoShowcase({
  src,
  poster,
  posterAlt,
  name,
  description,
  duration,
  uploadDate,
  children,
}: VideoShowcaseProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name,
    description,
    thumbnailUrl: [`${SITE_URL}${poster}`],
    uploadDate,
    duration,
    contentUrl: `${SITE_URL}${src}`,
    publisher: { '@id': ORG_ID },
  };

  return (
    <div className="mop-video">
      <JsonLd data={schema} />
      <div className="mop-video__player">
        <video
          controls
          playsInline
          preload="metadata"
          poster={poster}
          aria-label={posterAlt}
          width={464}
          height={832}
        >
          <source src={src} type="video/mp4" />
        </video>
      </div>
      <div className="mop-video__copy">{children}</div>
    </div>
  );
}
