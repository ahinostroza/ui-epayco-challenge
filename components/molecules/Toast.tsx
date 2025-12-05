'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Text, XIcon, CheckIcon, AlertCircleIcon } from '@/components/atoms'

export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface ToastData {
  id: string
  type: ToastType
  title: string
  message?: string
  duration?: number
}

interface ToastProps extends ToastData {
  onClose: (id: string) => void
}

const typeStyles: Record<ToastType, { bg: string; icon: string; border: string }> = {
  success: {
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    icon: 'text-emerald-500',
    border: 'border-emerald-200 dark:border-emerald-800',
  },
  error: {
    bg: 'bg-red-50 dark:bg-red-900/20',
    icon: 'text-red-500',
    border: 'border-red-200 dark:border-red-800',
  },
  warning: {
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    icon: 'text-amber-500',
    border: 'border-amber-200 dark:border-amber-800',
  },
  info: {
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    icon: 'text-blue-500',
    border: 'border-blue-200 dark:border-blue-800',
  },
}

const TypeIcon = ({ type }: { type: ToastType }) => {
  switch (type) {
    case 'success':
      return <CheckIcon size="md" />
    default:
      return <AlertCircleIcon size="md" />
  }
}

const toastVariants = {
  initial: { opacity: 0, x: 100, scale: 0.9 },
  animate: { opacity: 1, x: 0, scale: 1 },
  exit: { opacity: 0, x: 100, scale: 0.9 },
}

export function Toast({
  id,
  type,
  title,
  message,
  duration = 4000,
  onClose,
}: ToastProps) {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        onClose(id)
      }, duration)

      return () => clearTimeout(timer)
    }
  }, [id, duration, onClose])

  const styles = typeStyles[type]

  return (
    <motion.div
      layout
      variants={toastVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      role="alert"
      aria-live="polite"
      className={`
        flex items-start gap-3 w-full max-w-sm p-4 rounded-xl border-2
        shadow-lg backdrop-blur-sm
        ${styles.bg} ${styles.border}
      `}
    >
      <div className={`flex-shrink-0 mt-0.5 ${styles.icon}`}>
        <TypeIcon type={type} />
      </div>

      <div className="flex-1 min-w-0">
        <Text variant="body-sm" className="font-semibold">
          {title}
        </Text>
        {message && (
          <Text variant="caption" color="secondary" className="mt-1">
            {message}
          </Text>
        )}
      </div>

      <button
        onClick={() => onClose(id)}
        className="flex-shrink-0 p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
        aria-label="Close notification"
      >
        <XIcon size="sm" />
      </button>
    </motion.div>
  )
}

export function ToastContainer({
  toasts,
  onClose,
}: {
  toasts: ToastData[]
  onClose: (id: string) => void
}) {
  return (
    <div
      aria-label="Notifications"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-3 max-h-screen overflow-hidden"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <Toast key={toast.id} {...toast} onClose={onClose} />
        ))}
      </AnimatePresence>
    </div>
  )
}
