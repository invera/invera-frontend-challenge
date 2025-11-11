import { render, screen } from '@testing-library/react'
import { StatCard } from '@/components/features/statistics/StatCard'
import { Users } from 'lucide-react'

describe('StatCard', () => {
  it('renders title and value correctly', () => {
    render(
      <StatCard
        title="Total Users"
        value={250}
        icon={<Users className="h-5 w-5 text-primary" />}
      />
    )

    expect(screen.getByText('Total Users')).toBeInTheDocument()
    expect(screen.getByText('250')).toBeInTheDocument()
  })

  it('shows loading skeleton when loading prop is true', () => {
    const { container } = render(
      <StatCard
        title="Total Users"
        value={250}
        icon={<Users className="h-5 w-5 text-primary" />}
        loading
      />
    )

    const skeleton = container.querySelector('.animate-pulse')
    expect(skeleton).toBeInTheDocument()
  })

  it('renders icon correctly', () => {
    const { container } = render(
      <StatCard
        title="Total Users"
        value={250}
        icon={<Users data-testid="user-icon" className="h-5 w-5 text-primary" />}
      />
    )

    expect(screen.getByTestId('user-icon')).toBeInTheDocument()
  })

  it('displays menu button', () => {
    const { container } = render(
      <StatCard
        title="Total Users"
        value={250}
        icon={<Users className="h-5 w-5 text-primary" />}
      />
    )

    const menuButton = container.querySelector('button')
    expect(menuButton).toBeInTheDocument()
  })
})

