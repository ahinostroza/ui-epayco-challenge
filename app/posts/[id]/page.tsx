import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { postsRepository } from '@/lib/api';
import { PostDetailTemplate } from '@/components/templates';
import { FullPageLoader } from '@/components/atoms';
import type { Post } from '@/types';
import type { Metadata } from 'next';

interface PostDetailPageProps {
  params: Promise<{ id: string }>;
}

/**
 * Generate metadata for the post detail page
 */
export async function generateMetadata({
  params,
}: PostDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  
  try {
    const post = await postsRepository.getById(id);
    return {
      title: `${post.title} | PostsApp`,
      description: post.body.substring(0, 160),
    };
  } catch {
    return {
      title: 'Post Not Found | PostsApp',
    };
  }
}

/**
 * Fetch a single post by ID
 */
async function getPost(id: string): Promise<Post | null> {
  try {
    const post = await postsRepository.getById(id);
    return post;
  } catch (error) {
    console.error('Failed to fetch post:', error);
    return null;
  }
}

/**
 * PostDetailContent - Async component that fetches and displays post
 */
async function PostDetailContent({ id }: { id: string }) {
  const post = await getPost(id);

  if (!post) {
    notFound();
  }

  return <PostDetailTemplate post={post} />;
}

/**
 * PostDetailPage - Page for viewing a single post
 */
export default async function PostDetailPage({ params }: PostDetailPageProps) {
  const { id } = await params;
  
  return (
    <Suspense fallback={<FullPageLoader label="Loading post..." />}>
      <PostDetailContent id={id} />
    </Suspense>
  );
}

