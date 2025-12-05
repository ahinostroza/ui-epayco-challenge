'use client'

import { PostDetail } from '@/components/organisms'
import type { Post } from '@/types'

interface PostDetailTemplateProps {
  post: Post
}

export function PostDetailTemplate({ post }: PostDetailTemplateProps) {
  return (
    <main className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PostDetail post={post} />
      </div>
    </main>
  )
}
