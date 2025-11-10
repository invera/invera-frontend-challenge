export interface ApiError {
  message: string
  status?: number
}

export interface PaginationMeta {
  currentPage: number
  totalPages: number
  totalCount: number
  pageSize: number
}

