import { z } from 'zod'

export const expenseSchema = z.object({
  title: z.string().min(1, 'Judul harus diisi').max(100, 'Judul maksimal 100 karakter'),
  amount: z.number().positive('Jumlah harus lebih dari 0'),
  category: z.string().min(1, 'Kategori harus dipilih'),
  date: z.string().min(1, 'Tanggal harus diisi'),
  note: z.string().max(500, 'Catatan maksimal 500 karakter').optional().nullable(),
})

export type ExpenseFormValues = z.infer<typeof expenseSchema>

export const loginSchema = z.object({
  email: z.string().email('Format email tidak valid').min(1, 'Email harus diisi'),
  password: z.string().min(6, 'Kata sandi minimal 6 karakter'),
})

export type LoginFormValues = z.infer<typeof loginSchema>

export const registerSchema = z.object({
  email: z.string().email('Format email tidak valid').min(1, 'Email harus diisi'),
  password: z.string().min(6, 'Kata sandi minimal 6 karakter'),
})

export type RegisterFormValues = z.infer<typeof registerSchema>
