import { render, screen, fireEvent } from '@testing-library/react'
import { Pagination } from '@/components/features/users/Pagination'

describe('Pagination', () => {
  const defaultProps = {
    currentPage: 1,
    totalCount: 50,
    pageSize: 10,
    onPageChange: jest.fn(),
    onPageSizeChange: jest.fn(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders pagination info correctly', () => {
    render(<Pagination {...defaultProps} />)
    
    expect(screen.getByText(/1-10 of 50/)).toBeInTheDocument()
  })

  it('displays correct page count info', () => {
    render(<Pagination {...defaultProps} currentPage={3} />)
    
    expect(screen.getByText(/21-30 of 50/)).toBeInTheDocument()
  })

  it('renders navigation controls', () => {
    const { container } = render(<Pagination {...defaultProps} />)
    
    const buttons = container.querySelectorAll('button')
    expect(buttons.length).toBeGreaterThan(0)
  })

  it('renders page size selector', () => {
    render(<Pagination {...defaultProps} />)
    
    expect(screen.getByText('10')).toBeInTheDocument()
  })

  it('handles last page count correctly', () => {
    render(<Pagination {...defaultProps} currentPage={5} totalCount={45} />)
    
    expect(screen.getByText(/41-45 of 45/)).toBeInTheDocument()
  })
})

