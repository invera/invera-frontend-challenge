import { render, screen } from '@testing-library/react'
import { StatusBadge } from '@/components/features/users/StatusBadge'

describe('StatusBadge', () => {
  it('renders Online status correctly', () => {
    render(<StatusBadge status="Online" />)
    
    expect(screen.getByText('Online')).toBeInTheDocument()
  })

  it('renders Offline status correctly', () => {
    render(<StatusBadge status="Offline" />)
    
    expect(screen.getByText('Offline')).toBeInTheDocument()
  })

  it('applies correct styling for Online status', () => {
    const { container } = render(<StatusBadge status="Online" />)
    
    const badge = container.firstChild
    expect(badge).toHaveClass('bg-green-500/10')
    expect(badge).toHaveClass('text-green-500')
  })

  it('applies correct styling for Offline status', () => {
    const { container } = render(<StatusBadge status="Offline" />)
    
    const badge = container.firstChild
    expect(badge).toHaveClass('bg-muted')
    expect(badge).toHaveClass('text-muted-foreground')
  })

  it('renders status indicator dot', () => {
    const { container } = render(<StatusBadge status="Online" />)
    
    const dots = container.querySelectorAll('.rounded-full')
    expect(dots.length).toBeGreaterThan(0)
  })
})

