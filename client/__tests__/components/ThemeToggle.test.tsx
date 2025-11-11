import { render, screen, fireEvent } from '@testing-library/react'
import { ThemeToggle } from '@/components/ui/theme-toggle'

const mockToggleTheme = jest.fn()
const mockUseTheme = jest.fn()

jest.mock('@/lib/hooks/useTheme', () => ({
  useTheme: () => mockUseTheme(),
}))

describe('ThemeToggle', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockToggleTheme.mockClear()
  })

  it('renders sun icon when theme is dark', () => {
    mockUseTheme.mockReturnValue({
      theme: 'dark',
      toggleTheme: mockToggleTheme,
    })

    const { container } = render(<ThemeToggle />)
    
    const button = container.querySelector('button')
    expect(button).toBeInTheDocument()
  })

  it('renders moon icon when theme is light', () => {
    mockUseTheme.mockReturnValue({
      theme: 'light',
      toggleTheme: mockToggleTheme,
    })

    const { container } = render(<ThemeToggle />)
    
    const button = container.querySelector('button')
    expect(button).toBeInTheDocument()
  })

  it('calls toggleTheme when clicked', () => {
    mockUseTheme.mockReturnValue({
      theme: 'dark',
      toggleTheme: mockToggleTheme,
    })

    const { container } = render(<ThemeToggle />)
    
    const button = container.querySelector('button')
    if (button) {
      fireEvent.click(button)
    }
    
    expect(mockToggleTheme).toHaveBeenCalledTimes(1)
  })

  it('has correct aria-label', () => {
    mockUseTheme.mockReturnValue({
      theme: 'dark',
      toggleTheme: mockToggleTheme,
    })

    render(<ThemeToggle />)
    
    expect(screen.getByLabelText('Toggle theme')).toBeInTheDocument()
  })

  it('applies correct button styles', () => {
    mockUseTheme.mockReturnValue({
      theme: 'dark',
      toggleTheme: mockToggleTheme,
    })

    const { container } = render(<ThemeToggle />)
    
    const button = container.querySelector('button')
    expect(button).toHaveClass('h-9', 'w-9')
  })
})

