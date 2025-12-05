import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { Card, CardHeader, CardBody, CardFooter } from '@/components/molecules'

describe('Card', () => {
  it('renders children correctly', () => {
    render(<Card>Card content</Card>)
    expect(screen.getByText('Card content')).toBeInTheDocument()
  })

  it('applies border and rounded styles', () => {
    render(<Card data-testid="card">Content</Card>)
    const card = screen.getByTestId('card')
    expect(card).toHaveClass('rounded-2xl')
    expect(card).toHaveClass('border')
  })

  it('applies padding based on prop', () => {
    const { rerender } = render(<Card padding="sm" data-testid="card">Small padding</Card>)
    expect(screen.getByTestId('card')).toHaveClass('p-4')

    rerender(<Card padding="lg" data-testid="card">Large padding</Card>)
    expect(screen.getByTestId('card')).toHaveClass('p-6')
  })

  it('accepts custom className', () => {
    render(<Card className="custom-class" data-testid="card">Custom</Card>)
    expect(screen.getByTestId('card')).toHaveClass('custom-class')
  })
})

describe('CardHeader', () => {
  it('renders children correctly', () => {
    render(<CardHeader>Header content</CardHeader>)
    expect(screen.getByText('Header content')).toBeInTheDocument()
  })

  it('has bottom border', () => {
    render(<CardHeader>Header</CardHeader>)
    expect(screen.getByText('Header')).toHaveClass('border-b')
  })
})

describe('CardBody', () => {
  it('renders children correctly', () => {
    render(<CardBody>Body content</CardBody>)
    expect(screen.getByText('Body content')).toBeInTheDocument()
  })

  it('has vertical padding', () => {
    render(<CardBody>Body</CardBody>)
    expect(screen.getByText('Body')).toHaveClass('py-4')
  })
})

describe('CardFooter', () => {
  it('renders children correctly', () => {
    render(<CardFooter>Footer content</CardFooter>)
    expect(screen.getByText('Footer content')).toBeInTheDocument()
  })

  it('has top border', () => {
    render(<CardFooter>Footer</CardFooter>)
    expect(screen.getByText('Footer')).toHaveClass('border-t')
  })
})
