'use client'

import { useState, useMemo, useCallback } from 'react'

interface UseSearchOptions<T> {
  items: T[]
  searchFields: (keyof T)[]
}

interface UseSearchReturn<T> {
  searchQuery: string
  setSearchQuery: (query: string) => void
  filteredItems: T[]
  clearSearch: () => void
  hasResults: boolean
}

export function useSearch<T extends object>({
  items,
  searchFields,
}: UseSearchOptions<T>): UseSearchReturn<T> {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) {
      return items
    }

    const normalizedQuery = searchQuery.toLowerCase().trim()

    return items.filter((item) => {
      return searchFields.some((field) => {
        const value = item[field]
        if (typeof value === 'string') {
          return value.toLowerCase().includes(normalizedQuery)
        }
        if (typeof value === 'number') {
          return value.toString().includes(normalizedQuery)
        }
        return false
      })
    })
  }, [items, searchQuery, searchFields])

  const clearSearch = useCallback(() => {
    setSearchQuery('')
  }, [])

  const hasResults = filteredItems.length > 0

  return {
    searchQuery,
    setSearchQuery,
    filteredItems,
    clearSearch,
    hasResults,
  }
}
