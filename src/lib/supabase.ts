'use client'

import { createBrowserClient } from '@supabase/ssr'
import { Expense } from '@/types'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

export const supabase = createBrowserClient(supabaseUrl!, supabaseKey!)

export type { Expense }
