export interface Expense {
  id: string
  user_id: string
  title: string
  amount: number
  category: string
  date: string
  note: string | null
  image_url: string | null
  image_path: string | null
  created_at: string
}

export interface ExpenseInsert {
  title: string
  amount: number
  category: string
  date: string
  note?: string | null
  image_url?: string | null
  image_path?: string | null
  user_id: string
}

export interface ExpenseUpdate extends Partial<ExpenseInsert> {
  id: string
}

export type ExpenseUpdateType = Partial<ExpenseInsert>

export interface CategoryStats {
  category: string
  total: number
  count: number
  color: string
}

export interface MonthlyStats {
  month: string
  total: number
  count: number
}

export interface AuthUser {
  id: string
  email: string | null
  name: string | null
  avatar_url: string | null
}

export type Theme = 'light' | 'dark' | 'system'

export interface PaginationParams {
  page: number
  pageSize: number
  sortBy: string
  sortOrder: 'asc' | 'desc'
}
