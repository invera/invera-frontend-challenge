export interface User {
  id: string
  name: string
  email: string
  phone: string
  location: string
  company: string
  status: 'Online' | 'Offline'
  avatar?: string
}

export interface UsersResponse {
  data: User[]
  totalCount: number
}

export interface CreateUserDto {
  name: string
  email: string
  phone: string
  location: string
  company: string
  status: 'Online' | 'Offline'
  avatar?: string
}

export type UpdateUserDto = Partial<CreateUserDto>

export interface UsersQueryParams {
  page?: number
  limit?: number
  search?: string
  status?: 'Online' | 'Offline' | 'All'
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

