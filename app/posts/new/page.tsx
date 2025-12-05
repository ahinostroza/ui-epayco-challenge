import { PostFormTemplate } from '@/components/templates';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Create New Post | PostsApp',
  description: 'Create a new post',
};

/**
 * NewPostPage - Page for creating a new post
 */
export default function NewPostPage() {
  return <PostFormTemplate mode="create" />;
}

