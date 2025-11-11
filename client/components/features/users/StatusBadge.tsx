import { Badge } from '@/components/ui/badge'

interface StatusBadgeProps {
  status: 'Online' | 'Offline'
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Badge
      variant={status === 'Online' ? 'default' : 'secondary'}
      className={
        status === 'Online'
          ? 'bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-500/20 transition-all duration-200 text-[10px] md:text-xs px-1.5 md:px-2 py-0.5'
          : 'bg-muted text-muted-foreground hover:bg-muted border-muted-foreground/20 transition-all duration-200 text-[10px] md:text-xs px-1.5 md:px-2 py-0.5'
      }
    >
      <span className="relative mr-0.5 md:mr-1 flex h-1 w-1 md:h-1.5 md:w-1.5">
        <span
          className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${
            status === 'Online' ? 'bg-green-500' : 'bg-muted-foreground'
          }`}
        ></span>
        <span
          className={`relative inline-flex h-1 w-1 md:h-1.5 md:w-1.5 rounded-full ${
            status === 'Online' ? 'bg-green-500' : 'bg-muted-foreground'
          }`}
        ></span>
      </span>
      <span className="hidden sm:inline">{status}</span>
      <span className="sm:hidden">{status.slice(0, 1)}</span>
    </Badge>
  )
}

