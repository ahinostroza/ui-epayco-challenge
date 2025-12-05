'use client'

import { forwardRef, type InputHTMLAttributes } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
  fullWidth?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ error = false, fullWidth = true, className = '', ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`
          px-4 py-3
          text-base text-text-primary
          placeholder:text-text-muted
          bg-surface
          border-2 rounded-xl
          transition-all duration-200
          focus:outline-none focus:ring-4
          disabled:bg-neutral-100 disabled:cursor-not-allowed disabled:text-text-muted
          dark:disabled:bg-neutral-800
          ${
            error
              ? 'border-error focus:border-error focus:ring-error/20'
              : 'border-border-default focus:border-primary-500 focus:ring-primary-500/20 hover:border-neutral-400'
          }
          ${fullWidth ? 'w-full' : ''}
          ${className}
        `}
        {...props}
      />
    )
  }
)

Input.displayName = 'Input'
