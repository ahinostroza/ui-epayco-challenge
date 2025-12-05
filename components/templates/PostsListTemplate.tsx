'use client'

import { motion } from 'framer-motion'
import { Text } from '@/components/atoms'
import { PostList } from '@/components/organisms'
import type { Post } from '@/types'

interface PostsListTemplateProps {
  initialPosts?: Post[]
}

export function PostsListTemplate({ initialPosts = [] }: PostsListTemplateProps) {
  return (
    <main className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="mb-8 sm:mb-10"
        >
          <Text variant="h1" className="mb-2">
            All Posts
          </Text>
          <Text variant="body" color="secondary">
            Browse, search, and manage your posts
          </Text>
        </motion.header>

        <PostList initialPosts={initialPosts} />
      </div>
    </main>
  )
}
