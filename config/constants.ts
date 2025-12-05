import { env } from './env'

export const API_BASE_URL = env.NEXT_PUBLIC_API_BASE_URL

export const POSTS_PER_PAGE = env.NEXT_PUBLIC_POSTS_PER_PAGE

export const TOAST_DURATION = env.NEXT_PUBLIC_TOAST_DURATION

export const API_TIMEOUT = env.NEXT_PUBLIC_API_TIMEOUT

export const ENABLE_ANIMATIONS = env.NEXT_PUBLIC_ENABLE_ANIMATIONS

export const APP_NAME = env.NEXT_PUBLIC_APP_NAME

export const VALIDATION = {
  TITLE_MIN_LENGTH: 3,
  TITLE_MAX_LENGTH: 100,
  BODY_MIN_LENGTH: 10,
  BODY_MAX_LENGTH: 1000,
} as const

export const ROUTES = {
  HOME: '/',
  POSTS: '/posts',
  POST_NEW: '/posts/new',
  POST_DETAIL: (id: number | string) => `/posts/${id}`,
  POST_EDIT: (id: number | string) => `/posts/${id}/edit`,
} as const

export const API_ENDPOINTS = {
  POSTS: '/posts',
  POST: (id: number | string) => `/posts/${id}`,
} as const
