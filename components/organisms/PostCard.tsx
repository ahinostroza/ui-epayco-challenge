'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Text, Button, Badge, EyeIcon, EditIcon, TrashIcon, UserIcon } from '@/components/atoms'
import { ROUTES } from '@/config/constants'
import type { Post } from '@/types'

interface PostCardProps {
  post: Post
  onDelete?: (post: Post) => void
  className?: string
  index?: number
}

export function PostCard({ post, onDelete, className = '', index = 0 }: PostCardProps) {
  const bodyPreview =
    post.body.length > 100 ? `${post.body.substring(0, 100)}...` : post.body

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className={`
        group bg-surface rounded-2xl border border-border-default
        shadow-sm hover:shadow-xl
        transition-all duration-300
        overflow-hidden
        ${className}
      `}
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex-1 min-w-0">
            <Link
              href={ROUTES.POST_DETAIL(post.id)}
              className="group/link inline-block"
            >
              <Text
                variant="h4"
                className="line-clamp-2 group-hover/link:text-primary-600 transition-colors"
              >
                {post.title}
              </Text>
            </Link>
          </div>
          <Badge variant="primary" size="sm">
            #{post.id}
          </Badge>
        </div>

        <Text variant="body-sm" color="secondary" className="mb-5 line-clamp-2">
          {bodyPreview}
        </Text>

        <div className="flex items-center justify-between pt-4 border-t border-border-default">
          <div className="flex items-center gap-2 text-text-muted">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-400 to-primary-500 flex items-center justify-center text-white">
              <UserIcon size="sm" />
            </div>
            <Text variant="caption" className="font-medium">User {post.userId}</Text>
          </div>

          <div className="flex items-center gap-1">
            <Link href={ROUTES.POST_DETAIL(post.id)}>
              <Button variant="ghost" size="sm" aria-label={`View post: ${post.title}`}>
                <EyeIcon size="sm" />
              </Button>
            </Link>

            <Link href={ROUTES.POST_EDIT(post.id)}>
              <Button variant="ghost" size="sm" aria-label={`Edit post: ${post.title}`}>
                <EditIcon size="sm" />
              </Button>
            </Link>

            {onDelete && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(post)}
                aria-label={`Delete post: ${post.title}`}
                className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                <TrashIcon size="sm" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}
