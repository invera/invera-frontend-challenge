export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export const ROWS_PER_PAGE_OPTIONS = [10, 20, 50] as const

export const DEFAULT_PAGE_SIZE = 10

export const DEBOUNCE_DELAY = 500

export const QUERY_KEYS = {
  USERS: 'users',
  STATISTICS: 'statistics',
  USER_TYPES: 'userTypes',
} as const

export const CHART_COLORS = {
  Organic: '#3B82F6', // blue
  Social: '#8B5CF6',  // purple
  Direct: '#10B981',  // green
} as const

