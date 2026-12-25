import { supabase } from '@/lib/supabase'
import { Expense, ExpenseInsert, ExpenseUpdateType } from '@/types'

export const expenseApi = {
  async list(userId: string): Promise<Expense[]> {
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error
    return (data ?? []) as Expense[]
  },

  async get(id: string, userId: string): Promise<Expense | null> {
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .single()

    if (error) {
      if (error.code === 'PGRST116') return null
      throw error
    }
    return data as Expense
  },

  async create(data: ExpenseInsert): Promise<Expense> {
    const { data: inserted, error } = await supabase
      .from('expenses')
      .insert([data])
      .select()
      .single()

    if (error) throw error
    return inserted as Expense
  },

  async update(id: string, data: ExpenseUpdateType): Promise<Expense> {
    const { data: updated, error } = await supabase
      .from('expenses')
      .update(data)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return updated as Expense
  },

  async delete(id: string): Promise<void> {
    const { error } = await supabase.from('expenses').delete().eq('id', id)
    if (error) throw error
  },

  async deleteImage(imagePath: string): Promise<void> {
    const { error } = await supabase.storage
      .from('expense-images')
      .remove([imagePath])
    if (error) throw error
  },
}
