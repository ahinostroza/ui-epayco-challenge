'use client'

import { type ReactNode, type ReactElement, cloneElement, isValidElement, useId } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Text } from '@/components/atoms'

interface FormFieldProps {
  label: string
  error?: string
  hint?: string
  required?: boolean
  children: ReactElement<{ id?: string; error?: boolean; 'aria-describedby'?: string }>
}

export function FormField({ label, error, hint, required, children }: FormFieldProps) {
  const generatedId = useId()
  const inputId = isValidElement(children) && children.props.id ? children.props.id : generatedId
  const errorId = `${inputId}-error`
  const hintId = `${inputId}-hint`

  const enhancedChild = isValidElement(children)
    ? cloneElement(children, {
        id: inputId,
        error: !!error,
        'aria-describedby': error ? errorId : hint ? hintId : undefined,
      })
    : children

  return (
    <div className="space-y-2">
      <Text
        variant="label"
        as="label"
        className="flex items-center gap-1"
      >
        <span>{label}</span>
        {required && (
          <span className="text-red-500">*</span>
        )}
      </Text>

      {enhancedChild}

      <AnimatePresence mode="wait">
        {error && (
          <motion.p
            key="error"
            initial={{ opacity: 0, y: -5, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -5, height: 0 }}
            id={errorId}
            className="text-sm text-red-500 flex items-center gap-1.5"
            role="alert"
          >
            <svg
              className="w-4 h-4 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
            {error}
          </motion.p>
        )}

        {hint && !error && (
          <motion.p
            key="hint"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            id={hintId}
            className="text-sm text-text-muted"
          >
            {hint}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
