import { renderHook, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { usePagination } from '@/hooks/usePagination'

const mockItems = Array.from({ length: 25 }, (_, i) => ({ id: i + 1, name: `Item ${i + 1}` }))

describe('usePagination', () => {
  it('returns first page items by default', () => {
    const { result } = renderHook(() =>
      usePagination({ items: mockItems, itemsPerPage: 10 })
    )

    expect(result.current.currentPage).toBe(1)
    expect(result.current.paginatedItems).toHaveLength(10)
    expect(result.current.paginatedItems[0].id).toBe(1)
  })

  it('calculates total pages correctly', () => {
    const { result } = renderHook(() =>
      usePagination({ items: mockItems, itemsPerPage: 10 })
    )

    expect(result.current.totalPages).toBe(3)
  })

  it('navigates to specific page', () => {
    const { result } = renderHook(() =>
      usePagination({ items: mockItems, itemsPerPage: 10 })
    )

    act(() => {
      result.current.goToPage(2)
    })

    expect(result.current.currentPage).toBe(2)
    expect(result.current.paginatedItems[0].id).toBe(11)
  })

  it('navigates to next page', () => {
    const { result } = renderHook(() =>
      usePagination({ items: mockItems, itemsPerPage: 10 })
    )

    act(() => {
      result.current.goToNextPage()
    })

    expect(result.current.currentPage).toBe(2)
  })

  it('navigates to previous page', () => {
    const { result } = renderHook(() =>
      usePagination({ items: mockItems, itemsPerPage: 10, initialPage: 2 })
    )

    act(() => {
      result.current.goToPreviousPage()
    })

    expect(result.current.currentPage).toBe(1)
  })

  it('does not go below page 1', () => {
    const { result } = renderHook(() =>
      usePagination({ items: mockItems, itemsPerPage: 10 })
    )

    act(() => {
      result.current.goToPage(0)
    })

    expect(result.current.currentPage).toBe(1)
  })

  it('does not go above total pages', () => {
    const { result } = renderHook(() =>
      usePagination({ items: mockItems, itemsPerPage: 10 })
    )

    act(() => {
      result.current.goToPage(100)
    })

    expect(result.current.currentPage).toBe(3)
  })

  it('resets to page 1', () => {
    const { result } = renderHook(() =>
      usePagination({ items: mockItems, itemsPerPage: 10, initialPage: 3 })
    )

    act(() => {
      result.current.resetPage()
    })

    expect(result.current.currentPage).toBe(1)
  })

  it('returns correct start and end indices', () => {
    const { result } = renderHook(() =>
      usePagination({ items: mockItems, itemsPerPage: 10 })
    )

    expect(result.current.startIndex).toBe(0)
    expect(result.current.endIndex).toBe(10)

    act(() => {
      result.current.goToPage(3)
    })

    expect(result.current.startIndex).toBe(20)
    expect(result.current.endIndex).toBe(25)
  })

  it('handles last page with fewer items', () => {
    const { result } = renderHook(() =>
      usePagination({ items: mockItems, itemsPerPage: 10 })
    )

    act(() => {
      result.current.goToPage(3)
    })

    expect(result.current.paginatedItems).toHaveLength(5)
  })
})

