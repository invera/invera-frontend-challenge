import axios, { AxiosError } from 'axios'
import { API_BASE_URL } from '../constants'
import type { ApiError } from '../types/api'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    return response
  },
  (error: AxiosError) => {
    const apiError: ApiError = {
      message: error.response?.data
        ? (error.response.data as any).message || 'An error occurred'
        : error.message || 'Network error',
      status: error.response?.status,
    }
    return Promise.reject(apiError)
  }
)

