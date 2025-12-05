import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Text } from '@/components/atoms'

describe('Text', () => {
  it('renders children correctly', () => {
    render(<Text>Hello World</Text>)
    expect(screen.getByText('Hello World')).toBeInTheDocument()
  })

  it('renders as paragraph by default', () => {
    render(<Text>Paragraph</Text>)
    expect(screen.getByText('Paragraph').tagName).toBe('P')
  })

  it('renders as correct heading element based on variant', () => {
    const { rerender } = render(<Text variant="h1">Heading 1</Text>)
    expect(screen.getByText('Heading 1').tagName).toBe('H1')

    rerender(<Text variant="h2">Heading 2</Text>)
    expect(screen.getByText('Heading 2').tagName).toBe('H2')

    rerender(<Text variant="h3">Heading 3</Text>)
    expect(screen.getByText('Heading 3').tagName).toBe('H3')
  })

  it('can override element with as prop', () => {
    render(<Text as="span">Span text</Text>)
    expect(screen.getByText('Span text').tagName).toBe('SPAN')
  })

  it('applies color styles correctly', () => {
    const { rerender } = render(<Text color="secondary">Secondary</Text>)
    expect(screen.getByText('Secondary')).toHaveClass('text-text-secondary')

    rerender(<Text color="error">Error</Text>)
    expect(screen.getByText('Error')).toHaveClass('text-error')
  })

  it('applies variant styles correctly', () => {
    render(<Text variant="h1">Large Heading</Text>)
    expect(screen.getByText('Large Heading')).toHaveClass('text-4xl')
  })

  it('accepts custom className', () => {
    render(<Text className="custom-class">Custom</Text>)
    expect(screen.getByText('Custom')).toHaveClass('custom-class')
  })
})

