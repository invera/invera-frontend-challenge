'use client'

import { Users, UserPlus, Star, UsersRound } from 'lucide-react'
import { useStatistics } from '@/lib/hooks/useStatistics'
import { StatCard } from './StatCard'

export function StatisticsGrid() {
  const { data: statistics, isLoading } = useStatistics()

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 animate-in">
      <StatCard
        title="Total Users"
        value={statistics?.totalUsers || 0}
        icon={<Users className="h-5 w-5 text-primary" />}
        loading={isLoading}
      />
      <StatCard
        title="New Users"
        value={statistics?.newUsers || 0}
        icon={<UserPlus className="h-5 w-5 text-primary" />}
        loading={isLoading}
      />
      <StatCard
        title="Top Users"
        value={statistics?.topUsers || 0}
        icon={<Star className="h-5 w-5 text-primary" />}
        loading={isLoading}
      />
      <StatCard
        title="Other Users"
        value={statistics?.otherUsers || 0}
        icon={<UsersRound className="h-5 w-5 text-primary" />}
        loading={isLoading}
      />
    </div>
  )
}

