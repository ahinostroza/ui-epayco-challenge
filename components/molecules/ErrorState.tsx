'use client'

import { motion } from 'framer-motion'
import { Text, Button, AlertCircleIcon } from '@/components/atoms'
import type { ApiError } from '@/types'

interface ErrorStateProps {
  error: ApiError | Error | string
  onRetry?: () => void
  className?: string
}

export function ErrorState({ error, onRetry, className = '' }: ErrorStateProps) {
  const errorMessage =
    typeof error === 'string'
      ? error
      : 'message' in error
      ? error.message
      : 'An unexpected error occurred'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      role="alert"
      className={`flex flex-col items-center justify-center py-16 px-4 text-center ${className}`}
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
        className="w-20 h-20 rounded-2xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center mb-5 text-red-500"
      >
        <AlertCircleIcon size="xl" />
      </motion.div>

      <Text variant="h4" className="mb-2">
        Something went wrong
      </Text>

      <Text variant="body" color="secondary" className="max-w-md mb-6">
        {errorMessage}
      </Text>

      {onRetry && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Button variant="primary" onClick={onRetry}>
            Try again
          </Button>
        </motion.div>
      )}
    </motion.div>
  )
}
