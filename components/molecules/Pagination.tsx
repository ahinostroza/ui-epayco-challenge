'use client'

import { motion } from 'framer-motion'
import { Button, ChevronLeftIcon, ChevronRightIcon, Text } from '@/components/atoms'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  className?: string
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className = '',
}: PaginationProps) {
  const canGoPrevious = currentPage > 1
  const canGoNext = currentPage < totalPages

  const getPageNumbers = (): (number | 'ellipsis')[] => {
    const pages: (number | 'ellipsis')[] = []
    const maxVisible = 5

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      pages.push(1)

      if (currentPage > 3) {
        pages.push('ellipsis')
      }

      const start = Math.max(2, currentPage - 1)
      const end = Math.min(totalPages - 1, currentPage + 1)

      for (let i = start; i <= end; i++) {
        pages.push(i)
      }

      if (currentPage < totalPages - 2) {
        pages.push('ellipsis')
      }

      pages.push(totalPages)
    }

    return pages
  }

  if (totalPages <= 1) return null

  return (
    <nav
      role="navigation"
      aria-label="Pagination"
      className={`flex items-center justify-center gap-2 ${className}`}
    >
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={!canGoPrevious}
        aria-label="Go to previous page"
      >
        <ChevronLeftIcon size="sm" />
        <span className="hidden sm:inline">Previous</span>
      </Button>

      <div className="flex items-center gap-1 mx-2">
        {getPageNumbers().map((page, index) =>
          page === 'ellipsis' ? (
            <span
              key={`ellipsis-${index}`}
              className="px-2 text-text-muted"
            >
              ...
            </span>
          ) : (
            <motion.button
              key={page}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onPageChange(page)}
              disabled={page === currentPage}
              aria-label={`Page ${page}`}
              aria-current={page === currentPage ? 'page' : undefined}
              className={`
                min-w-[40px] h-10 px-3 rounded-xl text-sm font-semibold
                transition-all duration-200
                ${
                  page === currentPage
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-md'
                    : 'text-text-secondary hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }
              `}
            >
              {page}
            </motion.button>
          )
        )}
      </div>

      <Button
        variant="ghost"
        size="sm"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={!canGoNext}
        aria-label="Go to next page"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRightIcon size="sm" />
      </Button>
    </nav>
  )
}

export function PaginationInfo({
  currentPage,
  itemsPerPage,
  totalItems,
  className = '',
}: {
  currentPage: number
  itemsPerPage: number
  totalItems: number
  className?: string
}) {
  const start = (currentPage - 1) * itemsPerPage + 1
  const end = Math.min(currentPage * itemsPerPage, totalItems)

  return (
    <Text variant="body-sm" color="secondary" className={className}>
      Showing <span className="font-semibold text-text-primary">{start}</span> to{' '}
      <span className="font-semibold text-text-primary">{end}</span> of{' '}
      <span className="font-semibold text-text-primary">{totalItems}</span> results
    </Text>
  )
}
