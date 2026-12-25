import { create } from 'zustand'
import { Expense } from '@/types'

interface ExpenseState {
  expenses: Expense[]
  setExpenses: (expenses: Expense[]) => void
  addExpense: (expense: Expense) => void
  updateExpense: (id: string, data: Partial<Expense>) => void
  removeExpense: (id: string) => void
  selectedExpense: Expense | null
  setSelectedExpense: (expense: Expense | null) => void
  searchQuery: string
  setSearchQuery: (query: string) => void
  activeFilter: string
  setActiveFilter: (filter: string) => void
  sortBy: 'date' | 'amount' | 'title' | 'category'
  setSortBy: (sortBy: 'date' | 'amount' | 'title' | 'category') => void
  sortOrder: 'asc' | 'desc'
  setSortOrder: (sortOrder: 'asc' | 'desc') => void
}

export const useExpenseStore = create<ExpenseState>((set) => ({
  expenses: [],
  setExpenses: (expenses) => set({ expenses }),
  addExpense: (expense) =>
    set((state) => ({ expenses: [expense, ...state.expenses] })),
  updateExpense: (id, data) =>
    set((state) => ({
      expenses: state.expenses.map((e) =>
        e.id === id ? { ...e, ...data } : e,
      ),
    })),
  removeExpense: (id) =>
    set((state) => ({
      expenses: state.expenses.filter((e) => e.id !== id),
    })),
  selectedExpense: null,
  setSelectedExpense: (expense) => set({ selectedExpense: expense }),
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  activeFilter: 'all',
  setActiveFilter: (filter) => set({ activeFilter: filter }),
  sortBy: 'date',
  setSortBy: (sortBy) => set({ sortBy }),
  sortOrder: 'desc',
  setSortOrder: (sortOrder) => set({ sortOrder }),
}))
