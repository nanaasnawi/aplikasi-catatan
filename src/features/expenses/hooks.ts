'use client'

import { useState, useCallback, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { expenseApi } from '@/features/expenses/api'
import { Expense } from '@/types'
import { parseRupiah } from '@/lib/currency'

export function useExpenses(userId: string | null) {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    if (!userId) {
      setExpenses([])
      setLoading(false)
      return
    }
    setLoading(true)
    setError(null)
    try {
      const data = await expenseApi.list(userId)
      setExpenses(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat catatan')
    } finally {
      setLoading(false)
    }
  }, [userId])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load()
  }, [load])

  const create = useCallback(
    async (data: Omit<ExpenseInsertType, 'user_id'>) => {
      if (!userId) throw new Error('User not authenticated')
      const newExpense = await expenseApi.create({ ...data, user_id: userId })
      setExpenses((prev) => [newExpense, ...prev])
      return newExpense
    },
    [userId],
  )

  const update = useCallback(
    async (id: string, data: Omit<Partial<Expense>, 'id'>) => {
      const updated = await expenseApi.update(id, data as ExpenseUpdateType)
      setExpenses((prev) => prev.map((e) => (e.id === id ? updated : e)))
      return updated
    },
    [],
  )

  const remove = useCallback(
    async (id: string, imagePath?: string | null) => {
      if (imagePath) {
        try {
          await expenseApi.deleteImage(imagePath)
        } catch {
          // Image deletion failure should not block expense deletion
        }
      }
      await expenseApi.delete(id)
      setExpenses((prev) => prev.filter((e) => e.id !== id))
    },
    [],
  )

  const refetch = useCallback(() => {
    void load()
  }, [load])

  return {
    expenses,
    loading,
    error,
    create,
    update,
    remove,
    refetch,
  }
}

type ExpenseInsertType = {
  title: string
  amount: number
  category: string
  date: string
  note?: string | null
  image_url?: string | null
  image_path?: string | null
}

type ExpenseUpdateType = {
  title?: string
  amount?: number
  category?: string
  date?: string
  note?: string | null
  image_url?: string | null
}

export function useExpenseForm(defaults?: Partial<Expense>) {
  const [title, setTitle] = useState(defaults?.title ?? '')
  const [amountRaw, setAmountRaw] = useState(
    defaults ? String(defaults.amount) : '',
  )
  const [category, setCategory] = useState(defaults?.category ?? 'Lainnya')
  const [date, setDate] = useState(
    defaults?.date ?? new Date().toISOString().slice(0, 10),
  )
  const [note, setNote] = useState(defaults?.note ?? '')
  const [imageUrl, setImageUrl] = useState(defaults?.image_url ?? null)
  const [imagePath, setImagePath] = useState(defaults?.image_path ?? null)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

  const reset = useCallback(() => {
    setTitle(defaults?.title ?? '')
    setAmountRaw(defaults ? String(defaults.amount) : '')
    setCategory(defaults?.category ?? 'Lainnya')
    setDate(defaults?.date ?? new Date().toISOString().slice(0, 10))
    setNote(defaults?.note ?? '')
    setImageUrl(defaults?.image_url ?? null)
    setImagePath(defaults?.image_path ?? null)
    setFormError(null)
  }, [defaults])

  const amount = parseRupiah(amountRaw)

  return {
    title,
    setTitle,
    amountRaw,
    setAmountRaw,
    category,
    setCategory,
    date,
    setDate,
    note,
    setNote,
    imageUrl,
    setImageUrl,
    imagePath,
    setImagePath,
    submitting,
    setSubmitting,
    formError,
    setFormError,
    amount,
    reset,
  }
}
