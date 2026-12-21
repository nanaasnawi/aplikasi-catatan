'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { parseRupiah, formatRupiah } from '@/lib/currency'
import ImageUpload from './ImageUpload'
import CategoryChip from './CategoryChip'
import { Expense } from '@/lib/supabase'

const CATEGORIES = [
  'Makan',
  'Transport',
  'Tagihan',
  'Belanja',
  'Hiburan',
  'Kesehatan',
  'Lainnya',
]

interface ExpenseFormProps {
  userId: string
  initial?: Expense
  onSuccess?: () => void
}

export default function ExpenseForm({ userId, initial, onSuccess }: ExpenseFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [title, setTitle] = useState(initial?.title ?? '')
  const [amountRaw, setAmountRaw] = useState(initial ? String(initial.amount) : '')
  const [category, setCategory] = useState(initial?.category ?? 'Lainnya')
  const [date, setDate] = useState(initial?.date ?? new Date().toISOString().slice(0, 10))
  const [note, setNote] = useState(initial?.note ?? '')
  const [imageUrl, setImageUrl] = useState(initial?.image_url ?? null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSubmitting(true)

    const amount = parseRupiah(amountRaw)

    const payload = {
      title,
      amount,
      category,
      date,
      note,
      image_url: imageUrl,
    }

    if (initial) {
      const { error } = await supabase
        .from('expenses')
        .update(payload)
        .eq('id', initial.id)
        .eq('user_id', userId)

      if (error) {
        alert('Gagal memperbarui catatan: ' + error.message)
        setIsSubmitting(false)
        return
      }
    } else {
      const { error } = await supabase.from('expenses').insert([
        { ...payload, user_id: userId },
      ])

      if (error) {
        alert('Gagal menyimpan catatan: ' + error.message)
        setIsSubmitting(false)
        return
      }
    }

    setIsSubmitting(false)
    onSuccess?.()
    router.push('/dashboard')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Judul Pengeluaran
        </label>
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Contoh: Wifi Rumah"
          className="w-full px-5 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition bg-gray-50"
        />
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Jumlah (Rp)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-3.5 text-gray-400">Rp</span>
            <input
              required
              type="text"
              value={amountRaw}
              onChange={(e) => setAmountRaw(e.target.value)}
              placeholder="267000"
              className="w-full pl-10 pr-4 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition bg-gray-50"
            />
          </div>
          {amountRaw && (
            <p className="text-xs text-gray-400 mt-1.5">
              {formatRupiah(parseRupiah(amountRaw))}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Kategori</label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <CategoryChip
                key={c}
                value={c}
                selected={category}
                onSelect={setCategory}
              />
            ))}
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tanggal
        </label>
        <input
          required
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-5 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition bg-gray-50"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Catatan Tambahan
        </label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
          placeholder="Catatan tambahan mengenai pengeluaran ini…"
          className="w-full px-5 py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition bg-gray-50"
        />
      </div>

      <ImageUpload userId={userId} value={imageUrl} onChange={setImageUrl} />

      <div className="pt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => router.push('/dashboard')}
          className="flex-1 px-5 py-3.5 text-gray-700 hover:bg-gray-100 rounded-xl font-medium transition"
        >
          Batal
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 px-5 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Menyimpan…' : initial ? 'Perbarui' : 'Simpan Catatan'}
        </button>
      </div>
    </form>
  )
}
