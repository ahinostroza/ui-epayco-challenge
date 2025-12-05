'use client'

import { useState, useEffect, useCallback } from 'react'
import { postsRepository } from '@/lib/api'
import { usePosts } from '@/context'
import type { Post, ApiError, UpdatePostDTO } from '@/types'

interface UsePostOptions {
  useContextData?: boolean
}

interface UsePostReturn {
  post: Post | null
  isLoading: boolean
  error: ApiError | null
  refetch: () => Promise<void>
  updatePost: (data: UpdatePostDTO) => Promise<Post>
  deletePost: () => Promise<void>
}

export function usePost(
  id: number | string | undefined,
  options: UsePostOptions = {}
): UsePostReturn {
  const { useContextData = true } = options
  const postsContext = usePosts()

  const [post, setPost] = useState<Post | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<ApiError | null>(null)

  const numericId = id ? Number(id) : undefined

  const fetchPost = useCallback(async () => {
    if (!numericId) return

    setIsLoading(true)
    setError(null)

    try {
      if (useContextData) {
        const contextPost = postsContext.getPostById(numericId)
        if (contextPost) {
          setPost(contextPost)
          setIsLoading(false)
          return
        }
      }

      const data = await postsRepository.getById(numericId)
      setPost(data)
    } catch (err) {
      setError(err as ApiError)
    } finally {
      setIsLoading(false)
    }
  }, [numericId, useContextData, postsContext])

  const updatePost = useCallback(
    async (data: UpdatePostDTO): Promise<Post> => {
      if (!numericId) throw new Error('Post ID is required')

      const updated = await postsContext.updatePost(numericId, data)
      setPost(updated)
      return updated
    },
    [numericId, postsContext]
  )

  const deletePost = useCallback(async (): Promise<void> => {
    if (!numericId) throw new Error('Post ID is required')

    await postsContext.deletePost(numericId)
    setPost(null)
  }, [numericId, postsContext])

  useEffect(() => {
    fetchPost()
  }, [fetchPost])

  return {
    post,
    isLoading,
    error,
    refetch: fetchPost,
    updatePost,
    deletePost,
  }
}
