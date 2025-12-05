'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Text,
  Button,
  Badge,
  ArrowLeftIcon,
  EditIcon,
  TrashIcon,
  UserIcon,
} from '@/components/atoms'
import { Card, ConfirmDialog } from '@/components/molecules'
import { usePosts, useToast } from '@/context'
import { ROUTES } from '@/config/constants'
import type { Post } from '@/types'

interface PostDetailProps {
  post: Post
}

export function PostDetail({ post }: PostDetailProps) {
  const router = useRouter()
  const { deletePost } = usePosts()
  const toast = useToast()

  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      await deletePost(post.id)
      toast.success('Post deleted', 'The post has been successfully deleted.')
      router.push(ROUTES.POSTS)
    } catch {
      toast.error('Delete failed', 'There was an error deleting the post.')
      setIsDeleting(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="max-w-3xl mx-auto"
    >
      <Link
        href={ROUTES.POSTS}
        className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary mb-6 transition-colors font-medium"
      >
        <ArrowLeftIcon size="sm" />
        <span>Back to posts</span>
      </Link>

      <Card padding="lg" animate={false}>
        <article>
          <header className="mb-8">
            <div className="flex items-start justify-between gap-4 mb-4">
              <Text variant="h1" className="flex-1">
                {post.title}
              </Text>
              <Badge variant="primary" size="md">
                #{post.id}
              </Badge>
            </div>

            <div className="flex items-center gap-4 text-text-muted">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-400 to-primary-500 flex items-center justify-center text-white">
                  <UserIcon size="sm" />
                </div>
                <div>
                  <Text variant="body-sm" className="font-semibold text-text-primary">User {post.userId}</Text>
                  <Text variant="caption" color="muted">Author</Text>
                </div>
              </div>
            </div>
          </header>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <Text variant="body" className="whitespace-pre-wrap leading-relaxed text-lg">
              {post.body}
            </Text>
          </motion.div>

          <footer className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-border-default">
            <Link href={ROUTES.POST_EDIT(post.id)} className="flex-1 sm:flex-none">
              <Button
                variant="primary"
                leftIcon={<EditIcon size="sm" />}
                fullWidth
              >
                Edit Post
              </Button>
            </Link>
            <Button
              variant="outline"
              leftIcon={<TrashIcon size="sm" />}
              onClick={() => setShowDeleteDialog(true)}
              className="text-red-500 border-red-300 hover:bg-red-50 dark:border-red-800 dark:hover:bg-red-900/20"
            >
              Delete Post
            </Button>
          </footer>
        </article>
      </Card>

      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDelete}
        title="Delete post?"
        description={
          <>
            Are you sure you want to delete &quot;<strong>{post.title}</strong>&quot;?
            This action cannot be undone.
          </>
        }
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        isLoading={isDeleting}
      />
    </motion.div>
  )
}
