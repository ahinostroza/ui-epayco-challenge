import { type ReactNode, type ElementType, type HTMLAttributes } from 'react'

type TextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'body-sm' | 'caption' | 'label'
type TextColor = 'primary' | 'secondary' | 'muted' | 'error' | 'success' | 'inherit' | 'gradient'

interface TextProps extends Omit<HTMLAttributes<HTMLElement>, 'color'> {
  variant?: TextVariant
  color?: TextColor
  as?: ElementType
  children: ReactNode
}

const variantStyles: Record<TextVariant, string> = {
  h1: 'text-4xl sm:text-5xl font-bold tracking-tight',
  h2: 'text-3xl sm:text-4xl font-bold tracking-tight',
  h3: 'text-2xl sm:text-3xl font-semibold',
  h4: 'text-xl font-semibold',
  body: 'text-base leading-relaxed',
  'body-sm': 'text-sm leading-relaxed',
  caption: 'text-xs',
  label: 'text-sm font-medium',
}

const colorStyles: Record<TextColor, string> = {
  primary: 'text-text-primary',
  secondary: 'text-text-secondary',
  muted: 'text-text-muted',
  error: 'text-error',
  success: 'text-success',
  inherit: 'text-inherit',
  gradient: 'gradient-text',
}

const defaultElements: Record<TextVariant, ElementType> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  body: 'p',
  'body-sm': 'p',
  caption: 'span',
  label: 'label',
}

export function Text({
  variant = 'body',
  color = 'primary',
  as,
  className = '',
  children,
  ...props
}: TextProps) {
  const Component = as || defaultElements[variant]

  return (
    <Component
      className={`${variantStyles[variant]} ${colorStyles[color]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  )
}
