'use client'

import Link from 'next/link'
import { formatRupiah, monthLabel } from '@/lib/currency'
import { Expense } from '@/lib/supabase'
import { Trash2, Edit3, Image } from 'lucide-react'

interface ExpenseListProps {
  expenses: Expense[]
  onDelete: (id: string) => Promise<void>
}

export default function ExpenseList({ expenses, onDelete }: ExpenseListProps) {
  const groups = new Map<string, Expense[]>()
  expenses.forEach((e) => {
    const key = e.date.slice(0, 7)
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push(e)
  })
  const sortedKeys = Array.from(groups.keys()).sort((a, b) => b.localeCompare(a))

  const total = expenses.reduce((sum, e) => sum + e.amount, 0)

  async function handleDelete(id: string) {
    if (!confirm('Hapus catatan ini?')) return
    await onDelete(id)
  }

  return (
    <div>
      <div className="mb-8 px-6 py-5 rounded-2xl shadow-sm border border-gray-100 bg-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Total Bulan Ini</h2>
            <p className="text-sm text-gray-500">
              {expenses.length} catatan · Semua yang tersimpan
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900 font-display">
              {formatRupiah(total)}
            </p>
            <p className="text-xs text-gray-500">
              {expenses.length} catatan
            </p>
          </div>
        </div>
      </div>

      {sortedKeys.map((key) => {
        const items = groups.get(key)!
        const groupTotal = items.reduce((sum, e) => sum + e.amount, 0)
        return (
          <section key={key} className="mb-10">
            <div className="flex items-center gap-2 mb-5">
              <Image className="w-4 h-4 text-indigo-500" />
              <h3 className="font-semibold text-gray-800">
                {monthLabel(key + '-01')}
              </h3>
              <span className="ml-auto px-2.5 py-0.5 rounded-full bg-gray-100 text-xs font-bold text-gray-600">
                {formatRupiah(groupTotal)}
              </span>
            </div>
            <div className="space-y-3">
              {items.map((e) => (
                <div
                  key={e.id}
                  className="group flex items-center justify-between px-5 py-4 rounded-2xl border border-gray-100 bg-white shadow-sm hover:border-indigo-100 transition"
                >
                  <div className="flex items-center gap-3.5">
                    {e.image_url && (
                      <div className="relative shrink-0">
                        <img
                          src={e.image_url}
                          alt="bukti"
                          className="w-12 h-12 object-cover rounded-lg border border-gray-200"
                        />
                        <span className="absolute -right-1 -bottom-1 w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px]">
                          <Image size={12} strokeWidth={2} />
                        </span>
                      </div>
                    )}
                    <div>
                      <h4 className="font-semibold text-gray-900 leading-tight group-hover:text-indigo-600 transition">
                        {e.title}
                      </h4>
                      <p className="text-xs text-gray-400 mt-0.5">
                        {e.category} · {new Date(e.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                        {e.note ? ` · ${e.note}` : ''}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">
                      - {formatRupiah(e.amount)}
                    </p>
                    <div className="flex items-center gap-2 ml-3">
                      <Link
                        href={`/expenses/${e.id}`}
                        className="p-2 text-gray-400 hover:text-indigo-500 transition rounded-lg hover:bg-indigo-50"
                      >
                        <Edit3 size={16} strokeWidth={2} />
                      </Link>
                      <button
                        onClick={() => handleDelete(e.id)}
                        className="p-2 text-gray-400 hover:text-rose-500 transition rounded-lg hover:bg-rose-50"
                      >
                        <Trash2 size={16} strokeWidth={2} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
