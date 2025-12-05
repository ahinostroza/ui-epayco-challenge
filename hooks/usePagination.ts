'use client'

import { useState, useMemo, useCallback } from 'react'
import { POSTS_PER_PAGE } from '@/config/constants'

interface UsePaginationOptions<T> {
  items: T[]
  itemsPerPage?: number
  initialPage?: number
}

interface UsePaginationReturn<T> {
  currentPage: number
  totalPages: number
  paginatedItems: T[]
  goToPage: (page: number) => void
  goToNextPage: () => void
  goToPreviousPage: () => void
  resetPage: () => void
  startIndex: number
  endIndex: number
}

export function usePagination<T>({
  items,
  itemsPerPage = POSTS_PER_PAGE,
  initialPage = 1,
}: UsePaginationOptions<T>): UsePaginationReturn<T> {
  const [currentPage, setCurrentPage] = useState(initialPage)

  const totalPages = Math.ceil(items.length / itemsPerPage)

  const validatedPage = useMemo(() => {
    if (currentPage > totalPages && totalPages > 0) {
      return totalPages
    }
    return currentPage
  }, [currentPage, totalPages])

  const startIndex = (validatedPage - 1) * itemsPerPage
  const endIndex = Math.min(startIndex + itemsPerPage, items.length)

  const paginatedItems = useMemo(() => {
    return items.slice(startIndex, endIndex)
  }, [items, startIndex, endIndex])

  const goToPage = useCallback(
    (page: number) => {
      const clampedPage = Math.max(1, Math.min(page, totalPages))
      setCurrentPage(clampedPage)
    },
    [totalPages]
  )

  const goToNextPage = useCallback(() => {
    goToPage(currentPage + 1)
  }, [currentPage, goToPage])

  const goToPreviousPage = useCallback(() => {
    goToPage(currentPage - 1)
  }, [currentPage, goToPage])

  const resetPage = useCallback(() => {
    setCurrentPage(1)
  }, [])

  return {
    currentPage: validatedPage,
    totalPages,
    paginatedItems,
    goToPage,
    goToNextPage,
    goToPreviousPage,
    resetPage,
    startIndex,
    endIndex,
  }
}
