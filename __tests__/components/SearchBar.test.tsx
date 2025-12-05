import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { SearchBar } from '@/components/molecules'

describe('SearchBar', () => {
  it('renders with placeholder', () => {
    render(<SearchBar value="" onChange={() => {}} placeholder="Search..." />)
    expect(screen.getByPlaceholderText('Search...')).toBeInTheDocument()
  })

  it('displays the current value', () => {
    render(<SearchBar value="test query" onChange={() => {}} />)
    expect(screen.getByDisplayValue('test query')).toBeInTheDocument()
  })

  it('calls onChange after debounce', async () => {
    const handleChange = vi.fn()
    render(<SearchBar value="" onChange={handleChange} debounceMs={100} />)

    const input = screen.getByRole('searchbox')
    fireEvent.change(input, { target: { value: 'test' } })

    await waitFor(() => {
      expect(handleChange).toHaveBeenCalledWith('test')
    }, { timeout: 200 })
  })

  it('shows clear button when there is a value', () => {
    render(<SearchBar value="test" onChange={() => {}} />)
    expect(screen.getByLabelText('Clear search')).toBeInTheDocument()
  })

  it('does not show clear button when value is empty', () => {
    render(<SearchBar value="" onChange={() => {}} />)
    expect(screen.queryByLabelText('Clear search')).not.toBeInTheDocument()
  })

  it('clears the input when clear button is clicked', () => {
    const handleChange = vi.fn()
    render(<SearchBar value="test" onChange={handleChange} />)

    fireEvent.click(screen.getByLabelText('Clear search'))
    expect(handleChange).toHaveBeenCalledWith('')
  })

  it('accepts custom className', () => {
    render(<SearchBar value="" onChange={() => {}} className="custom-class" />)
    expect(screen.getByRole('searchbox').closest('div')).toHaveClass('custom-class')
  })
})

