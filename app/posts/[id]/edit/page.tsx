import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { postsRepository } from '@/lib/api';
import { PostFormTemplate } from '@/components/templates';
import { FullPageLoader } from '@/components/atoms';
import type { Post } from '@/types';
import type { Metadata } from 'next';

interface EditPostPageProps {
  params: Promise<{ id: string }>;
}

/**
 * Generate metadata for the edit page
 */
export async function generateMetadata({
  params,
}: EditPostPageProps): Promise<Metadata> {
  const { id } = await params;
  
  try {
    const post = await postsRepository.getById(id);
    return {
      title: `Edit: ${post.title} | PostsApp`,
      description: `Edit post: ${post.title}`,
    };
  } catch {
    return {
      title: 'Edit Post | PostsApp',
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
 * EditPostContent - Async component that fetches and displays edit form
 */
async function EditPostContent({ id }: { id: string }) {
  const post = await getPost(id);

  if (!post) {
    notFound();
  }

  return <PostFormTemplate post={post} mode="edit" />;
}

/**
 * EditPostPage - Page for editing an existing post
 */
export default async function EditPostPage({ params }: EditPostPageProps) {
  const { id } = await params;
  
  return (
    <Suspense fallback={<FullPageLoader label="Loading post..." />}>
      <EditPostContent id={id} />
    </Suspense>
  );
}

