import { apiClient } from './client'
import type { User, UsersResponse, CreateUserDto, UpdateUserDto, UsersQueryParams } from '../types/user'

export const usersApi = {
  getUsers: async (params: UsersQueryParams = {}): Promise<UsersResponse> => {
    const queryParams: Record<string, any> = {
      _page: params.page || 1,
      _limit: params.limit || 10,
    }

    if (params.search) {
      queryParams.q = params.search
    }

    if (params.status && params.status !== 'All') {
      queryParams.status = params.status
    }

    if (params.sortBy) {
      queryParams._sort = params.sortBy
      queryParams._order = params.sortOrder || 'asc'
    }

    const response = await apiClient.get<User[]>('/users', { params: queryParams })
    
    const totalCount = parseInt(response.headers['x-total-count'] || '0', 10)

    return {
      data: response.data,
      totalCount,
    }
  },

  getUserById: async (id: string): Promise<User> => {
    const response = await apiClient.get<User>(`/users/${id}`)
    return response.data
  },

  createUser: async (data: CreateUserDto): Promise<User> => {
    const response = await apiClient.post<User>('/users', data)
    return response.data
  },

  updateUser: async (id: string, data: UpdateUserDto): Promise<User> => {
    const response = await apiClient.put<User>(`/users/${id}`, data)
    return response.data
  },

  deleteUser: async (id: string): Promise<void> => {
    await apiClient.delete(`/users/${id}`)
  },
}

