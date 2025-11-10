import { apiClient } from './client'
import type { Statistics, UserType } from '../types/statistics'

interface UserTypesResponse {
  totalUsers: number
  distribution: Array<{
    type: string
    percentage: number
  }>
}

export const statisticsApi = {
  getStatistics: async (): Promise<Statistics> => {
    const response = await apiClient.get<Statistics>('/statics')
    return response.data
  },

  getUserTypes: async (): Promise<UserType[]> => {
    const response = await apiClient.get<UserTypesResponse>('/userTypes')
    return response.data.distribution.map((item) => ({
      type: item.type,
      value: item.percentage,
    }))
  },
}

