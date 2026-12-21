'use client'

import { createBrowserClient } from '@supabase/ssr'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

export const supabase = createBrowserClient(supabaseUrl!, supabaseKey!)

export type Expense = {
  id: string
  title: string
  amount: number
  category: string
  date: string
  note: string | null
  image_url: string | null
  image_path: string | null
  user_id: string
  created_at: string
}
