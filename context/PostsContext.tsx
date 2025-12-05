'use client'

import {
  createContext,
  useContext,
  useCallback,
  useState,
  type ReactNode,
} from 'react'
import { postsRepository } from '@/lib/api'
import type { Post, CreatePostDTO, UpdatePostDTO, ApiError } from '@/types'

interface PostsState {
  posts: Post[]
  isLoading: boolean
  error: ApiError | null
}

interface PostsContextValue extends PostsState {
  fetchPosts: () => Promise<void>
  createPost: (data: CreatePostDTO) => Promise<Post>
  updatePost: (id: number, data: UpdatePostDTO) => Promise<Post>
  deletePost: (id: number) => Promise<void>
  getPostById: (id: number) => Post | undefined
  setInitialPosts: (posts: Post[]) => void
}

const PostsContext = createContext<PostsContextValue | undefined>(undefined)

export function PostsProvider({
  children,
  initialPosts = [],
}: {
  children: ReactNode
  initialPosts?: Post[]
}) {
  const [state, setState] = useState<PostsState>({
    posts: initialPosts,
    isLoading: false,
    error: null,
  })

  const [nextId, setNextId] = useState(
    initialPosts.length > 0 ? Math.max(...initialPosts.map((p) => p.id)) + 1 : 101
  )

  const fetchPosts = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }))

    try {
      const posts = await postsRepository.getAll()
      setState({ posts, isLoading: false, error: null })
      setNextId(Math.max(...posts.map((p) => p.id)) + 1)
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: error as ApiError,
      }))
    }
  }, [])

  const createPost = useCallback(
    async (data: CreatePostDTO): Promise<Post> => {
      const response = await postsRepository.create(data)

      const newPost: Post = {
        ...response,
        id: nextId,
      }

      setState((prev) => ({
        ...prev,
        posts: [newPost, ...prev.posts],
      }))

      setNextId((prev) => prev + 1)

      return newPost
    },
    [nextId]
  )

  const updatePost = useCallback(
    async (id: number, data: UpdatePostDTO): Promise<Post> => {
      const response = await postsRepository.update(id, data)

      const updatedPost: Post = {
        ...response,
        id,
      }

      setState((prev) => ({
        ...prev,
        posts: prev.posts.map((post) =>
          post.id === id ? { ...post, ...updatedPost } : post
        ),
      }))

      return updatedPost
    },
    []
  )

  const deletePost = useCallback(async (id: number): Promise<void> => {
    await postsRepository.delete(id)

    setState((prev) => ({
      ...prev,
      posts: prev.posts.filter((post) => post.id !== id),
    }))
  }, [])

  const getPostById = useCallback(
    (id: number): Post | undefined => {
      return state.posts.find((post) => post.id === id)
    },
    [state.posts]
  )

  const setInitialPosts = useCallback((posts: Post[]) => {
    setState((prev) => ({
      ...prev,
      posts,
    }))
    setNextId(Math.max(...posts.map((p) => p.id)) + 1)
  }, [])

  const value: PostsContextValue = {
    ...state,
    fetchPosts,
    createPost,
    updatePost,
    deletePost,
    getPostById,
    setInitialPosts,
  }

  return (
    <PostsContext.Provider value={value}>{children}</PostsContext.Provider>
  )
}

export function usePosts(): PostsContextValue {
  const context = useContext(PostsContext)

  if (!context) {
    throw new Error('usePosts must be used within a PostsProvider')
  }

  return context
}
