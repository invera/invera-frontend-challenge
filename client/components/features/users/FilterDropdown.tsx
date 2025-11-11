import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface FilterDropdownProps {
  value: string
  onChange: (value: string) => void
}

export function FilterDropdown({ value, onChange }: FilterDropdownProps) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-[140px] h-9 text-sm">
        <SelectValue placeholder="Filter by status" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="All">All Status</SelectItem>
        <SelectItem value="Online">Online</SelectItem>
        <SelectItem value="Offline">Offline</SelectItem>
      </SelectContent>
    </Select>
  )
}

