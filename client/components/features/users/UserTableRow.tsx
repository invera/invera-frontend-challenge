import { TableRow, TableCell } from '@/components/ui/table'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { StatusBadge } from './StatusBadge'
import type { User } from '@/lib/types/user'

interface UserTableRowProps {
  user: User
  selected: boolean
  onSelect: (checked: boolean) => void
  onEdit: (user: User) => void
  onDelete: (id: string) => void
}

export function UserTableRow({ user, selected, onSelect, onEdit, onDelete }: UserTableRowProps) {
  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <TableRow className="hover:bg-muted/50 table-row-transition fade-in">
      <TableCell className="w-6 md:w-8 lg:w-12">
        <Checkbox checked={selected} onCheckedChange={onSelect} />
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-1.5 md:gap-2">
          <Avatar className="h-6 w-6 md:h-7 md:w-7 lg:h-9 lg:w-9">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback className="text-[9px] md:text-[10px] lg:text-xs">{initials}</AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <div className="font-medium text-[11px] md:text-xs lg:text-sm truncate">{user.name}</div>
            <div className="text-[9px] md:text-[10px] lg:text-xs text-muted-foreground truncate max-w-[120px] md:max-w-none">{user.email}</div>
          </div>
        </div>
      </TableCell>
      <TableCell className="hidden md:table-cell text-xs md:text-sm text-muted-foreground">{user.phone}</TableCell>
      <TableCell className="hidden md:table-cell text-xs md:text-sm text-muted-foreground">{user.location}</TableCell>
      <TableCell className="hidden md:table-cell">
        <div className="flex items-center gap-1.5 md:gap-2">
          <div className="h-4 w-4 md:h-5 md:w-5 rounded bg-muted flex items-center justify-center text-[9px] md:text-[10px] font-semibold flex-shrink-0">
            {user.company.slice(0, 1)}
          </div>
          <span className="text-xs md:text-sm text-muted-foreground truncate">{user.company}</span>
        </div>
      </TableCell>
      <TableCell>
        <StatusBadge status={user.status} />
      </TableCell>
      <TableCell className="text-right">
        <div className="flex items-center justify-end gap-0.5 opacity-100 lg:opacity-40 lg:group-hover:opacity-100 transition-opacity duration-200">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onEdit(user)}
            className="h-5 w-5 md:h-6 md:w-6 lg:h-7 lg:w-7 hover:bg-primary/10 transition-all duration-200 hover:scale-110"
          >
            <Pencil className="h-2.5 w-2.5 md:h-3 md:w-3 lg:h-3.5 lg:w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onDelete(user.id)}
            className="h-5 w-5 md:h-6 md:w-6 lg:h-7 lg:w-7 text-destructive hover:text-destructive hover:bg-destructive/10 transition-all duration-200 hover:scale-110"
          >
            <Trash2 className="h-2.5 w-2.5 md:h-3 md:w-3 lg:h-3.5 lg:w-3.5" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  )
}

