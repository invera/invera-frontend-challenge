import { useQuery } from '@tanstack/react-query'
import { statisticsApi } from '../api/statistics'
import { QUERY_KEYS } from '../constants'

export function useUserTypes() {
  return useQuery({
    queryKey: [QUERY_KEYS.USER_TYPES],
    queryFn: () => statisticsApi.getUserTypes(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}

