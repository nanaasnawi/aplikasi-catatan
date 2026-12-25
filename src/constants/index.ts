export const CATEGORIES = [
  { value: 'Makan', label: 'Makan', color: 'emerald' },
  { value: 'Transport', label: 'Transport', color: 'amber' },
  { value: 'Tagihan', label: 'Tagihan', color: 'indigo' },
  { value: 'Belanja', label: 'Belanja', color: 'rose' },
  { value: 'Hiburan', label: 'Hiburan', color: 'purple' },
  { value: 'Kesehatan', label: 'Kesehatan', color: 'teal' },
  { value: 'Lainnya', label: 'Lainnya', color: 'gray' },
] as const

export type CategoryValue = (typeof CATEGORIES)[number]['value']

export const CATEGORY_COLORS: Record<string, string> = {
  Makan: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  Transport: 'bg-amber-50 text-amber-600 border-amber-100',
  Tagihan: 'bg-indigo-50 text-indigo-600 border-indigo-100',
  Belanja: 'bg-rose-50 text-rose-600 border-rose-100',
  Hiburan: 'bg-purple-50 text-purple-600 border-purple-100',
  Kesehatan: 'bg-teal-50 text-teal-600 border-teal-100',
  Lainnya: 'bg-gray-50 text-gray-600 border-gray-100',
}

export const APP_NAME = 'KasKita'
export const APP_DESCRIPTION = 'Catat pengeluaran harian dengan bukti pembayaran gambar'
export const CURRENCY_LOCALE = 'id-ID'
export const CURRENCY = 'IDR'

export const MAX_IMAGE_SIZE = 5 * 1024 * 1024 // 5MB
export const ALLOWED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp']

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  ADD_EXPENSE: '/add',
  EXPENSE_DETAIL: (id: string) => `/expenses/${id}`,
  EXPENSE_EDIT: (id: string) => `/expenses/${id}/edit`,
  SETTINGS: '/settings',
} as const
