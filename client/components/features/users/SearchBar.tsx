import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function SearchBar({ value, onChange, placeholder = 'Search for...' }: SearchBarProps) {
  return (
    <div className="relative w-full md:w-[320px] group">
      <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground transition-all duration-300 group-focus-within:text-primary" />
      <Input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="pl-9 h-9 text-sm transition-all duration-300 focus:ring-2 focus:ring-primary/20 focus:border-primary/50"
      />
    </div>
  )
}

