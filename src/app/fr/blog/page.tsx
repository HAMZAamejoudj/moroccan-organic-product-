import type { Metadata } from 'next';
import { blogIndexMetadata } from '@/content/blog/seo';
import BlogIndexView from '@/components/blog/BlogIndexView';

export const metadata: Metadata = blogIndexMetadata('fr');

export default function BlogPage() {
  return <BlogIndexView locale="fr" />;
}
