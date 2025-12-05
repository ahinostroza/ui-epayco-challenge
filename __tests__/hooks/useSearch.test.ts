import { renderHook, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { useSearch } from '@/hooks/useSearch'

interface TestItem {
  id: number
  title: string
  description: string
}

const mockItems: TestItem[] = [
  { id: 1, title: 'Apple', description: 'A red fruit' },
  { id: 2, title: 'Banana', description: 'A yellow fruit' },
  { id: 3, title: 'Cherry', description: 'A small red fruit' },
  { id: 4, title: 'Date', description: 'A sweet fruit' },
]

describe('useSearch', () => {
  it('returns all items when search query is empty', () => {
    const { result } = renderHook(() =>
      useSearch({ items: mockItems, searchFields: ['title'] })
    )

    expect(result.current.filteredItems).toHaveLength(4)
    expect(result.current.searchQuery).toBe('')
  })

  it('filters items by search query', () => {
    const { result } = renderHook(() =>
      useSearch({ items: mockItems, searchFields: ['title'] })
    )

    act(() => {
      result.current.setSearchQuery('Apple')
    })

    expect(result.current.filteredItems).toHaveLength(1)
    expect(result.current.filteredItems[0].title).toBe('Apple')
  })

  it('searches across multiple fields', () => {
    const { result } = renderHook(() =>
      useSearch({ items: mockItems, searchFields: ['title', 'description'] })
    )

    act(() => {
      result.current.setSearchQuery('red')
    })

    expect(result.current.filteredItems).toHaveLength(2)
  })

  it('is case insensitive', () => {
    const { result } = renderHook(() =>
      useSearch({ items: mockItems, searchFields: ['title'] })
    )

    act(() => {
      result.current.setSearchQuery('APPLE')
    })

    expect(result.current.filteredItems).toHaveLength(1)
  })

  it('clears search query', () => {
    const { result } = renderHook(() =>
      useSearch({ items: mockItems, searchFields: ['title'] })
    )

    act(() => {
      result.current.setSearchQuery('Apple')
    })

    expect(result.current.filteredItems).toHaveLength(1)

    act(() => {
      result.current.clearSearch()
    })

    expect(result.current.searchQuery).toBe('')
    expect(result.current.filteredItems).toHaveLength(4)
  })

  it('returns hasResults correctly', () => {
    const { result } = renderHook(() =>
      useSearch({ items: mockItems, searchFields: ['title'] })
    )

    expect(result.current.hasResults).toBe(true)

    act(() => {
      result.current.setSearchQuery('nonexistent')
    })

    expect(result.current.hasResults).toBe(false)
  })

  it('trims whitespace from search query', () => {
    const { result } = renderHook(() =>
      useSearch({ items: mockItems, searchFields: ['title'] })
    )

    act(() => {
      result.current.setSearchQuery('  Apple  ')
    })

    expect(result.current.filteredItems).toHaveLength(1)
  })

  it('returns empty array when items is empty', () => {
    const { result } = renderHook(() =>
      useSearch({ items: [], searchFields: ['title'] })
    )

    expect(result.current.filteredItems).toHaveLength(0)
  })
})

