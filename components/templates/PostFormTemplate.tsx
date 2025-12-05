'use client'

import { PostForm } from '@/components/organisms'
import type { Post } from '@/types'

interface PostFormTemplateProps {
  post?: Post
  mode: 'create' | 'edit'
}

export function PostFormTemplate({ post, mode }: PostFormTemplateProps) {
  return (
    <main className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PostForm post={post} mode={mode} />
      </div>
    </main>
  )
}
