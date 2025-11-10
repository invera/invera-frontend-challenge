'use client'

import { useState } from 'react'
import { Header } from '@/components/layout/Header'
import { PageContainer } from '@/components/layout/PageContainer'
import { StatisticsGrid } from '@/components/features/statistics/StatisticsGrid'
import { UserTypesChart } from '@/components/features/chart/UserTypesChart'
import { UsersTable } from '@/components/features/users/UsersTable'
import { UserModal } from '@/components/features/users/UserModal'

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <Header onAddUser={() => setIsModalOpen(true)} />
      <PageContainer>
        <div className="space-y-6">
          <StatisticsGrid />
          <UserTypesChart />
          <UsersTable />
        </div>
      </PageContainer>
      <UserModal user={null} open={isModalOpen} onOpenChange={setIsModalOpen} />
    </>
  )
}
