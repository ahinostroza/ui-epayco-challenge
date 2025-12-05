'use client'

import { motion } from 'framer-motion'

type LoaderSize = 'sm' | 'md' | 'lg'
type LoaderColor = 'primary' | 'white' | 'neutral'

interface LoaderProps {
  size?: LoaderSize
  color?: LoaderColor
  className?: string
  label?: string
}

const sizeStyles: Record<LoaderSize, string> = {
  sm: 'h-5 w-5',
  md: 'h-8 w-8',
  lg: 'h-12 w-12',
}

const colorStyles: Record<LoaderColor, string> = {
  primary: 'text-primary-500',
  white: 'text-white',
  neutral: 'text-neutral-400',
}

export function Loader({
  size = 'md',
  color = 'primary',
  className = '',
  label = 'Loading...',
}: LoaderProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={`inline-flex items-center justify-center ${className}`}
    >
      <motion.svg
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className={`${sizeStyles[size]} ${colorStyles[color]}`}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </motion.svg>
      <span className="sr-only">{label}</span>
    </div>
  )
}

export function FullPageLoader({ label = 'Loading...' }: { label?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex items-center justify-center min-h-[50vh]"
    >
      <div className="flex flex-col items-center gap-4">
        <Loader size="lg" label={label} />
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-text-secondary text-sm font-medium"
        >
          {label}
        </motion.span>
      </div>
    </motion.div>
  )
}
