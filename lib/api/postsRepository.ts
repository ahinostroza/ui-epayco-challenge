import { API_ENDPOINTS } from '@/config/constants'
import type { Post, CreatePostDTO, UpdatePostDTO } from '@/types'
import { httpClient } from './httpClient'

export const postsRepository = {
  async getAll(signal?: AbortSignal): Promise<Post[]> {
    return httpClient.get<Post[]>(API_ENDPOINTS.POSTS, { signal })
  },

  async getPaginated(
    page: number,
    limit: number,
    signal?: AbortSignal
  ): Promise<Post[]> {
    return httpClient.get<Post[]>(API_ENDPOINTS.POSTS, {
      params: {
        _page: page,
        _limit: limit,
      },
      signal,
    })
  },

  async getById(id: number | string, signal?: AbortSignal): Promise<Post> {
    return httpClient.get<Post>(API_ENDPOINTS.POST(id), { signal })
  },

  async create(data: CreatePostDTO): Promise<Post> {
    return httpClient.post<Post>(API_ENDPOINTS.POSTS, data)
  },

  async update(id: number | string, data: UpdatePostDTO): Promise<Post> {
    return httpClient.put<Post>(API_ENDPOINTS.POST(id), data)
  },

  async patch(id: number | string, data: Partial<UpdatePostDTO>): Promise<Post> {
    return httpClient.patch<Post>(API_ENDPOINTS.POST(id), data)
  },

  async delete(id: number | string): Promise<void> {
    await httpClient.delete(API_ENDPOINTS.POST(id))
  },

  searchByTitle(query: string, posts: Post[]): Post[] {
    const normalizedQuery = query.toLowerCase().trim()
    
    if (!normalizedQuery) {
      return posts
    }

    return posts.filter((post) =>
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.body.toLowerCase().includes(normalizedQuery)
    )
  },
}
