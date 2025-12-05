import { Suspense } from 'react';
import { postsRepository } from '@/lib/api';
import { PostsListTemplate } from '@/components/templates';
import { FullPageLoader } from '@/components/atoms';
import type { Post } from '@/types';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All Posts | PostsApp',
  description: 'Browse, search, and manage all your posts',
};

/**
 * Fetch posts on the server for initial render
 */
async function getPosts(): Promise<Post[]> {
  try {
    const posts = await postsRepository.getAll();
    return posts;
  } catch (error) {
    console.error('Failed to fetch posts:', error);
    return [];
  }
}

/**
 * PostsPageContent - Async component that fetches and displays posts
 */
async function PostsPageContent() {
  const posts = await getPosts();

  return <PostsListTemplate initialPosts={posts} />;
}

/**
 * PostsPage - Main posts listing page
 * Uses Server Components for initial data fetching
 */
export default function PostsPage() {
  return (
    <Suspense fallback={<FullPageLoader label="Loading posts..." />}>
      <PostsPageContent />
    </Suspense>
  );
}

