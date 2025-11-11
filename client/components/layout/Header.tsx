import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { Plus } from 'lucide-react'

interface HeaderProps {
  onAddUser?: () => void
}

export function Header({ onAddUser }: HeaderProps) {
  return (
    <header className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 animate-in">
      <div className="container flex h-14 items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <span className="text-lg font-semibold">Users</span>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {onAddUser && (
            <Button onClick={onAddUser} size="sm" className="h-8 px-3">
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Add user
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}

