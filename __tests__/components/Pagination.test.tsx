import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { Pagination, PaginationInfo } from '@/components/molecules'

describe('Pagination', () => {
  it('renders nothing when totalPages is 1 or less', () => {
    const { container } = render(
      <Pagination currentPage={1} totalPages={1} onPageChange={() => {}} />
    )
    expect(container.firstChild).toBeNull()
  })

  it('renders page buttons correctly', () => {
    render(<Pagination currentPage={1} totalPages={5} onPageChange={() => {}} />)
    
    expect(screen.getByRole('button', { name: 'Page 1' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Page 5' })).toBeInTheDocument()
  })

  it('highlights current page', () => {
    render(<Pagination currentPage={3} totalPages={5} onPageChange={() => {}} />)
    
    const currentPageButton = screen.getByRole('button', { name: 'Page 3' })
    expect(currentPageButton).toHaveAttribute('aria-current', 'page')
  })

  it('calls onPageChange when page button is clicked', () => {
    const handleChange = vi.fn()
    render(<Pagination currentPage={1} totalPages={5} onPageChange={handleChange} />)
    
    fireEvent.click(screen.getByRole('button', { name: 'Page 3' }))
    expect(handleChange).toHaveBeenCalledWith(3)
  })

  it('disables previous button on first page', () => {
    render(<Pagination currentPage={1} totalPages={5} onPageChange={() => {}} />)
    expect(screen.getByLabelText('Go to previous page')).toBeDisabled()
  })

  it('disables next button on last page', () => {
    render(<Pagination currentPage={5} totalPages={5} onPageChange={() => {}} />)
    expect(screen.getByLabelText('Go to next page')).toBeDisabled()
  })

  it('calls onPageChange when previous button is clicked', () => {
    const handleChange = vi.fn()
    render(<Pagination currentPage={3} totalPages={5} onPageChange={handleChange} />)
    
    fireEvent.click(screen.getByLabelText('Go to previous page'))
    expect(handleChange).toHaveBeenCalledWith(2)
  })

  it('calls onPageChange when next button is clicked', () => {
    const handleChange = vi.fn()
    render(<Pagination currentPage={3} totalPages={5} onPageChange={handleChange} />)
    
    fireEvent.click(screen.getByLabelText('Go to next page'))
    expect(handleChange).toHaveBeenCalledWith(4)
  })
})

describe('PaginationInfo', () => {
  it('displays correct range information', () => {
    render(
      <PaginationInfo
        currentPage={2}
        itemsPerPage={10}
        totalItems={45}
      />
    )
    
    expect(screen.getByText('11')).toBeInTheDocument()
    expect(screen.getByText('20')).toBeInTheDocument()
    expect(screen.getAllByText('45').length).toBeGreaterThan(0)
  })

  it('handles last page with fewer items', () => {
    render(
      <PaginationInfo
        currentPage={5}
        itemsPerPage={10}
        totalItems={45}
      />
    )
    
    expect(screen.getByText('41')).toBeInTheDocument()
    expect(screen.getAllByText('45').length).toBe(2)
  })
})
