import { Card, CardContent } from '@/components/ui/card'
import { MoreVertical } from 'lucide-react'
import { ReactNode } from 'react'

interface StatCardProps {
  title: string
  value: number
  icon: ReactNode
  loading?: boolean
}

export function StatCard({ title, value, icon, loading = false }: StatCardProps) {
  if (loading) {
    return (
      <Card>
        <CardContent className="p-3 md:p-5">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="h-10 w-10 md:h-12 md:w-12 rounded-full bg-muted animate-pulse flex-shrink-0"></div>
            <div className="flex-1 space-y-1.5 md:space-y-2">
              <div className="h-3 w-20 md:w-24 rounded bg-muted animate-pulse"></div>
              <div className="h-6 md:h-8 w-14 md:w-16 rounded bg-muted animate-pulse"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="smooth-transition overflow-hidden group">
      <CardContent className="p-3 md:p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-full bg-primary/10 transition-all duration-300 group-hover:bg-primary/15 flex-shrink-0">
              {icon}
            </div>
            <div className="space-y-0.5 md:space-y-1">
              <p className="text-xs md:text-sm text-muted-foreground transition-colors">{title}</p>
              <p className="text-xl md:text-2xl font-bold transition-all duration-300">{value}</p>
            </div>
          </div>
          <button className="text-muted-foreground hover:text-foreground transition-all duration-200 opacity-100 md:opacity-0 md:group-hover:opacity-100 p-0.5 md:p-1">
            <MoreVertical className="h-3.5 w-3.5 md:h-4 md:w-4" />
          </button>
        </div>
      </CardContent>
    </Card>
  )
}

