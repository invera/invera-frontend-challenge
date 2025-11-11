'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Plus, ArrowUpDown } from 'lucide-react'
import { useUsers, useDeleteUser } from '@/lib/hooks/useUsers'
import { useDebounce } from '@/lib/hooks/useDebounce'
import { SearchBar } from './SearchBar'
import { FilterDropdown } from './FilterDropdown'
import { Pagination } from './Pagination'
import { UserTableRow } from './UserTableRow'
import { UserModal } from './UserModal'
import type { User } from '@/lib/types/user'
import { DEFAULT_PAGE_SIZE } from '@/lib/constants'
import { toast } from 'sonner'

export function UsersTable() {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [sortBy, setSortBy] = useState('')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())
  const [selectAll, setSelectAll] = useState(false)

  const debouncedSearch = useDebounce(search)

  const { data, isLoading, isFetching, error } = useUsers({
    page,
    limit: pageSize,
    search: debouncedSearch,
    status: status as any,
    sortBy,
    sortOrder,
  })

  const deleteUserMutation = useDeleteUser()

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(column)
      setSortOrder('asc')
    }
  }

  const handleEdit = (user: User) => {
    setSelectedUser(user)
    setIsModalOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this user?')) {
      try {
        await deleteUserMutation.mutateAsync(id)
        toast.success('User deleted successfully')
      } catch (error) {
        toast.error('Failed to delete user')
      }
    }
  }

  const handleAdd = () => {
    setSelectedUser(null)
    setIsModalOpen(true)
  }

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize)
    setPage(1)
  }

  const handleSelectAll = (checked: boolean) => {
    setSelectAll(checked)
    if (checked && data?.data) {
      const allIds = new Set(data.data.map(user => user.id))
      setSelectedRows(allIds)
    } else {
      setSelectedRows(new Set())
    }
  }

  const handleSelectRow = (id: string, checked: boolean) => {
    const newSelected = new Set(selectedRows)
    if (checked) {
      newSelected.add(id)
    } else {
      newSelected.delete(id)
    }
    setSelectedRows(newSelected)
    setSelectAll(newSelected.size === data?.data.length)
  }

  if (error) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="text-center text-destructive">
            Failed to load users. Please try again.
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <Card className="animate-slide-in">
        <CardHeader className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">All Users</h2>
            <div className="text-xs text-muted-foreground">
              {((page - 1) * pageSize + 1)}-{Math.min(page * pageSize, data?.totalCount || 0)} of {data?.totalCount || 0}
            </div>
          </div>
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <SearchBar value={search} onChange={setSearch} />
            <FilterDropdown value={status} onChange={setStatus} />
          </div>
        </CardHeader>
        <CardContent className="px-0">
          {isLoading ? (
            <div className="space-y-4 px-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-16 bg-muted animate-pulse rounded"></div>
              ))}
            </div>
          ) : data?.data.length === 0 ? (
            <div className="text-center py-12 px-6">
              <p className="text-muted-foreground">No users found</p>
            </div>
          ) : (
            <>
              <div className="relative">
                {isFetching && !isLoading && (
                  <div className="absolute inset-0 bg-background/30 backdrop-blur-[2px] z-10 flex items-center justify-center rounded-lg transition-all duration-300">
                    <div className="h-5 w-5 border-2 border-primary/70 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
                <div className={`transition-all duration-500 ease-out ${isFetching && !isLoading ? 'opacity-50 scale-[0.99]' : 'opacity-100 scale-100'}`}>
                  <Table>
                    <TableHeader>
                    <TableRow>
                      <TableHead className="w-6 md:w-8 lg:w-12">
                        <Checkbox 
                          checked={selectAll}
                          onCheckedChange={handleSelectAll}
                        />
                      </TableHead>
                      <TableHead>
                        <button
                          onClick={() => handleSort('name')}
                          className="flex items-center gap-0.5 hover:text-foreground text-[9px] md:text-[10px] lg:text-xs font-medium"
                        >
                          Name
                          <ArrowUpDown className="h-2.5 w-2.5 md:h-3 md:w-3 lg:h-3.5 lg:w-3.5" />
                        </button>
                      </TableHead>
                      <TableHead className="hidden md:table-cell">
                        <button
                          onClick={() => handleSort('phone')}
                          className="flex items-center gap-0.5 md:gap-1 hover:text-foreground text-[10px] md:text-xs font-medium"
                        >
                          Phone
                          <ArrowUpDown className="h-3 w-3 md:h-3.5 md:w-3.5" />
                        </button>
                      </TableHead>
                      <TableHead className="hidden md:table-cell">
                        <button
                          onClick={() => handleSort('location')}
                          className="flex items-center gap-0.5 md:gap-1 hover:text-foreground text-[10px] md:text-xs font-medium"
                        >
                          Location
                          <ArrowUpDown className="h-3 w-3 md:h-3.5 md:w-3.5" />
                        </button>
                      </TableHead>
                      <TableHead className="hidden md:table-cell">
                        <button
                          onClick={() => handleSort('company')}
                          className="flex items-center gap-0.5 md:gap-1 hover:text-foreground text-[10px] md:text-xs font-medium"
                        >
                          Company
                          <ArrowUpDown className="h-3 w-3 md:h-3.5 md:w-3.5" />
                        </button>
                      </TableHead>
                      <TableHead>
                        <button
                          onClick={() => handleSort('status')}
                          className="flex items-center gap-0.5 hover:text-foreground text-[9px] md:text-[10px] lg:text-xs font-medium"
                        >
                          Status
                          <ArrowUpDown className="h-2.5 w-2.5 md:h-3 md:w-3 lg:h-3.5 lg:w-3.5" />
                        </button>
                      </TableHead>
                      <TableHead className="text-right text-[9px] md:text-[10px] lg:text-xs font-medium">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data?.data.map((user) => (
                      <UserTableRow
                        key={user.id}
                        user={user}
                        selected={selectedRows.has(user.id)}
                        onSelect={(checked) => handleSelectRow(user.id, checked)}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                      />
                    ))}
                  </TableBody>
                  </Table>
                </div>
              </div>

              <div className="mt-0">
                <Pagination
                  currentPage={page}
                  totalCount={data?.totalCount || 0}
                  pageSize={pageSize}
                  onPageChange={setPage}
                  onPageSizeChange={handlePageSizeChange}
                />
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {selectedUser && (
        <UserModal
          user={selectedUser}
          open={isModalOpen}
          onOpenChange={setIsModalOpen}
        />
      )}
    </>
  )
}

