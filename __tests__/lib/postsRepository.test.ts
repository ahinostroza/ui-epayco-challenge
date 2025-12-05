import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { postsRepository } from '@/lib/api/postsRepository'
import type { Post } from '@/types'

const mockPosts: Post[] = [
  { id: 1, title: 'First Post', body: 'First body content', userId: 1 },
  { id: 2, title: 'Second Post', body: 'Second body content', userId: 1 },
  { id: 3, title: 'Third Post', body: 'Third body content', userId: 2 },
]

const mockFetch = vi.fn()

beforeEach(() => {
  vi.stubGlobal('fetch', mockFetch)
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('postsRepository', () => {
  describe('getAll', () => {
    it('fetches all posts successfully', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockPosts),
      })

      const result = await postsRepository.getAll()

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('/posts'),
        expect.any(Object)
      )
      expect(result).toEqual(mockPosts)
    })

    it('throws error on failed request', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
        json: () => Promise.resolve({ message: 'Server error' }),
      })

      await expect(postsRepository.getAll()).rejects.toMatchObject({
        message: 'Server error',
        status: 500,
      })
    })
  })

  describe('getById', () => {
    it('fetches a single post by id', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockPosts[0]),
      })

      const result = await postsRepository.getById(1)

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('/posts/1'),
        expect.any(Object)
      )
      expect(result).toEqual(mockPosts[0])
    })

    it('throws error when post not found', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
        statusText: 'Not Found',
        json: () => Promise.resolve({ message: 'Post not found' }),
      })

      await expect(postsRepository.getById(999)).rejects.toMatchObject({
        status: 404,
      })
    })
  })

  describe('create', () => {
    it('creates a new post successfully', async () => {
      const newPost = { title: 'New Post', body: 'New body', userId: 1 }
      const createdPost = { ...newPost, id: 101 }

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(createdPost),
      })

      const result = await postsRepository.create(newPost)

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('/posts'),
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify(newPost),
        })
      )
      expect(result).toEqual(createdPost)
    })
  })

  describe('update', () => {
    it('updates an existing post successfully', async () => {
      const updateData = { title: 'Updated Title', body: 'Updated body', userId: 1 }
      const updatedPost = { id: 1, ...updateData }

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(updatedPost),
      })

      const result = await postsRepository.update(1, updateData)

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('/posts/1'),
        expect.objectContaining({
          method: 'PUT',
          body: JSON.stringify(updateData),
        })
      )
      expect(result).toEqual(updatedPost)
    })
  })

  describe('delete', () => {
    it('deletes a post successfully', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: () => Promise.resolve({}),
      })

      await expect(postsRepository.delete(1)).resolves.not.toThrow()

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('/posts/1'),
        expect.objectContaining({
          method: 'DELETE',
        })
      )
    })
  })

  describe('searchByTitle', () => {
    it('returns all posts when query is empty', () => {
      const result = postsRepository.searchByTitle('', mockPosts)
      expect(result).toEqual(mockPosts)
    })

    it('returns all posts when query is whitespace', () => {
      const result = postsRepository.searchByTitle('   ', mockPosts)
      expect(result).toEqual(mockPosts)
    })

    it('filters posts by title', () => {
      const result = postsRepository.searchByTitle('First', mockPosts)
      expect(result).toHaveLength(1)
      expect(result[0].title).toBe('First Post')
    })

    it('filters posts by body content', () => {
      const result = postsRepository.searchByTitle('Second body', mockPosts)
      expect(result).toHaveLength(1)
      expect(result[0].id).toBe(2)
    })

    it('is case insensitive', () => {
      const result = postsRepository.searchByTitle('FIRST', mockPosts)
      expect(result).toHaveLength(1)
      expect(result[0].title).toBe('First Post')
    })

    it('returns empty array when no matches', () => {
      const result = postsRepository.searchByTitle('nonexistent', mockPosts)
      expect(result).toHaveLength(0)
    })

    it('matches partial text', () => {
      const result = postsRepository.searchByTitle('Post', mockPosts)
      expect(result).toHaveLength(3)
    })
  })

  describe('getPaginated', () => {
    it('fetches paginated posts with correct params', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockPosts.slice(0, 2)),
      })

      const result = await postsRepository.getPaginated(1, 2)

      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringMatching(/\?.*_page=1.*_limit=2|_limit=2.*_page=1/),
        expect.any(Object)
      )
      expect(result).toHaveLength(2)
    })
  })
})

