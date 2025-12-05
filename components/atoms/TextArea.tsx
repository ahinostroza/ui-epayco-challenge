'use client'

import { forwardRef, type TextareaHTMLAttributes } from 'react'

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean
  fullWidth?: boolean
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ error = false, fullWidth = true, className = '', rows = 4, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        rows={rows}
        className={`
          px-4 py-3
          text-base text-text-primary
          placeholder:text-text-muted
          bg-surface
          border-2 rounded-xl
          resize-y min-h-[120px]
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

TextArea.displayName = 'TextArea'
