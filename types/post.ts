export interface Post {
  id: number
  title: string
  body: string
  userId: number
}

export interface CreatePostDTO {
  title: string
  body: string
  userId: number
}

export interface UpdatePostDTO {
  title?: string
  body?: string
  userId?: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface ApiError {
  message: string
  status: number
  code?: string
}

export interface AsyncState<T> {
  data: T | null
  isLoading: boolean
  error: ApiError | null
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>

export interface PostFormValues {
  title: string
  body: string
  userId: number
}
