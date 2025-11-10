import { useQuery } from '@tanstack/react-query'
import { statisticsApi } from '../api/statistics'
import { QUERY_KEYS } from '../constants'

export function useStatistics() {
  return useQuery({
    queryKey: [QUERY_KEYS.STATISTICS],
    queryFn: () => statisticsApi.getStatistics(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}

