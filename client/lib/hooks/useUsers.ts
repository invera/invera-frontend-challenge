import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { usersApi } from '../api/users'
import type { UsersQueryParams, CreateUserDto, UpdateUserDto } from '../types/user'
import { QUERY_KEYS } from '../constants'

export function useUsers(params: UsersQueryParams = {}) {
  return useQuery({
    queryKey: [QUERY_KEYS.USERS, params],
    queryFn: () => usersApi.getUsers(params),
    staleTime: 1000 * 60, // 1 minute
    placeholderData: (previousData) => previousData, // Mantiene datos anteriores mientras carga
  })
}

export function useCreateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateUserDto) => usersApi.createUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USERS] })
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.STATISTICS] })
    },
  })
}

export function useUpdateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserDto }) =>
      usersApi.updateUser(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USERS] })
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.STATISTICS] })
    },
  })
}

export function useDeleteUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => usersApi.deleteUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USERS] })
      queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.STATISTICS] })
    },
  })
}

