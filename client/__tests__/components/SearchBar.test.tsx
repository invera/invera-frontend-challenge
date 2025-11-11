import { render, screen, fireEvent } from '@testing-library/react'
import { SearchBar } from '@/components/features/users/SearchBar'

describe('SearchBar', () => {
  it('renders input with placeholder', () => {
    render(<SearchBar value="" onChange={() => {}} />)
    
    expect(screen.getByPlaceholderText('Search for...')).toBeInTheDocument()
  })

  it('displays current value', () => {
    render(<SearchBar value="John" onChange={() => {}} />)
    
    const input = screen.getByPlaceholderText('Search for...') as HTMLInputElement
    expect(input.value).toBe('John')
  })

  it('calls onChange when user types', () => {
    const handleChange = jest.fn()
    render(<SearchBar value="" onChange={handleChange} />)
    
    const input = screen.getByPlaceholderText('Search for...')
    fireEvent.change(input, { target: { value: 'test' } })
    
    expect(handleChange).toHaveBeenCalledWith('test')
  })

  it('renders search icon', () => {
    const { container } = render(<SearchBar value="" onChange={() => {}} />)
    
    const icon = container.querySelector('svg')
    expect(icon).toBeInTheDocument()
  })

  it('uses custom placeholder when provided', () => {
    render(<SearchBar value="" onChange={() => {}} placeholder="Custom search" />)
    
    expect(screen.getByPlaceholderText('Custom search')).toBeInTheDocument()
  })
})

