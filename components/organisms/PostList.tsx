'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PostCard } from './PostCard'
import { SearchBar, Pagination, PaginationInfo, EmptyState, ConfirmDialog } from '@/components/molecules'
import { Button, PlusIcon, FullPageLoader, SearchIcon } from '@/components/atoms'
import { usePagination, useSearch } from '@/hooks'
import { usePosts, useToast } from '@/context'
import { ROUTES, POSTS_PER_PAGE } from '@/config/constants'
import Link from 'next/link'
import type { Post } from '@/types'

interface PostListProps {
  initialPosts?: Post[]
}

export function PostList({ initialPosts = [] }: PostListProps) {
  const { posts, isLoading, deletePost } = usePosts()
  const toast = useToast()

  const displayPosts = posts.length > 0 ? posts : initialPosts

  const { searchQuery, setSearchQuery, filteredItems } = useSearch({
    items: displayPosts,
    searchFields: ['title', 'body'],
  })

  const {
    currentPage,
    totalPages,
    paginatedItems,
    goToPage,
    resetPage,
  } = usePagination({
    items: filteredItems,
    itemsPerPage: POSTS_PER_PAGE,
  })

  const [deleteTarget, setDeleteTarget] = useState<Post | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    resetPage()
  }

  const handleDeleteClick = (post: Post) => {
    setDeleteTarget(post)
  }

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return

    setIsDeleting(true)
    try {
      await deletePost(deleteTarget.id)
      toast.success('Post deleted', 'The post has been successfully deleted.')
      setDeleteTarget(null)
    } catch {
      toast.error('Delete failed', 'There was an error deleting the post. Please try again.')
    } finally {
      setIsDeleting(false)
    }
  }

  const handleDeleteCancel = () => {
    setDeleteTarget(null)
  }

  if (isLoading && displayPosts.length === 0) {
    return <FullPageLoader label="Loading posts..." />
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
      >
        <SearchBar
          value={searchQuery}
          onChange={handleSearchChange}
          placeholder="Search posts..."
          className="w-full sm:max-w-sm"
        />

        <Link href={ROUTES.POST_NEW} className="hidden sm:block">
          <Button leftIcon={<PlusIcon size="sm" />}>
            Create Post
          </Button>
        </Link>
      </motion.div>

      {searchQuery && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <PaginationInfo
            currentPage={currentPage}
            itemsPerPage={POSTS_PER_PAGE}
            totalItems={filteredItems.length}
          />
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        {paginatedItems.length > 0 ? (
          <motion.div
            key="posts-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {paginatedItems.map((post, index) => (
              <PostCard
                key={post.id}
                post={post}
                onDelete={handleDeleteClick}
                index={index}
              />
            ))}
          </motion.div>
        ) : (
          <EmptyState
            key="empty-state"
            icon={<SearchIcon size="xl" />}
            title={searchQuery ? 'No posts found' : 'No posts yet'}
            description={
              searchQuery
                ? `No posts match "${searchQuery}". Try a different search term.`
                : 'Get started by creating your first post.'
            }
            action={
              !searchQuery && (
                <Link href={ROUTES.POST_NEW}>
                  <Button leftIcon={<PlusIcon size="sm" />}>
                    Create your first post
                  </Button>
                </Link>
              )
            }
          />
        )}
      </AnimatePresence>

      {totalPages > 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={goToPage}
            className="pt-4"
          />
        </motion.div>
      )}

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        title="Delete post?"
        description={
          <>
            Are you sure you want to delete &quot;<strong>{deleteTarget?.title}</strong>&quot;?
            This action cannot be undone.
          </>
        }
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
        isLoading={isDeleting}
      />
    </div>
  )
}
