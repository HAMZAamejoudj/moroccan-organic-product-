export type BlogBlock =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] };

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  readMinutes: number;
  image: { src: string; alt: string };
  excerpt: string;
  blocks: BlogBlock[];
  /** Slugs of related posts. */
  related: string[];
}

export interface BlogTranslation {
  title: string;
  description: string;
  category: string;
  excerpt: string;
  imageAlt: string;
  blocks: BlogBlock[];
}
