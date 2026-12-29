import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BLOG_SLUGS, getPost } from '@/content/blog';
import { blogPostMetadata } from '@/content/blog/seo';
import BlogPostView from '@/components/blog/BlogPostView';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return blogPostMetadata(slug, 'fr');
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug, 'fr');
  if (!post) notFound();
  return <BlogPostView post={post} locale="fr" />;
}
