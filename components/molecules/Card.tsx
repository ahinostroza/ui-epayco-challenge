'use client'

import { type ReactNode } from 'react'
import { motion } from 'framer-motion'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
  animate?: boolean
  'data-testid'?: string
}

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
}

export function Card({
  children,
  className = '',
  hover = false,
  padding = 'md',
  animate = true,
  'data-testid': dataTestId,
}: CardProps) {
  const baseClasses = `
    bg-surface rounded-2xl border border-border-default
    shadow-sm
    transition-shadow duration-300
    ${paddingStyles[padding]}
    ${className}
  `

  if (animate) {
    return (
      <motion.div
        data-testid={dataTestId}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        whileHover={hover ? { y: -4, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)' } : undefined}
        className={baseClasses}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div data-testid={dataTestId} className={baseClasses}>
      {children}
    </div>
  )
}

export function CardHeader({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`pb-4 border-b border-border-default ${className}`}>
      {children}
    </div>
  )
}

export function CardBody({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={`py-4 ${className}`}>{children}</div>
}

export function CardFooter({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`pt-4 border-t border-border-default ${className}`}>
      {children}
    </div>
  )
}
