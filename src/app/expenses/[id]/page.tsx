'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { Expense } from '@/lib/supabase'
import Navbar from '@/components/Navbar'
import { formatRupiah, monthLabel } from '@/lib/currency'
import { Clock, Edit2, Trash2 } from 'lucide-react'

export default function ExpenseDetailPage() {
  const router = useRouter()
  const params = useParams()
  const id = typeof params.id === 'string' ? params.id : ''
  const [expense, setExpense] = useState<Expense | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    async function load() {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        router.push('/login')
        return
      }

      const { data, error: err } = await supabase
        .from('expenses')
        .select('*')
        .eq('id', id)
        .eq('user_id', session.user.id)
        .single()

      if (!mounted) return
      setLoading(false)
      if (err || !data) {
        setError(err?.message ?? 'Catatan tidak ditemukan')
        return
      }
      setExpense(data)
    }
    load()
    return () => {
      mounted = false
    }
  }, [router, id])

  async function handleDelete() {
    if (!confirm('Hapus catatan ini?')) return
    const { error: err } = await supabase
      .from('expenses')
      .delete()
      .eq('id', id)
    if (err) {
      alert('Gagal menghapus: ' + err.message)
      return
    }
    router.push('/dashboard')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 animate-pulse-soft">
            <Clock size={20} strokeWidth={2} />
          </div>
          <p className="text-gray-600 text-sm">Memuat catatan…</p>
        </div>
      </div>
    )
  }

  if (error || !expense) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-md bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 md:p-12 text-center animate-fade-in-up">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center text-rose-600 mx-auto mb-4">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3l-.268-1.339c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3" />
            </svg>
          </div>
          <h3 className="font-bold text-gray-900 mb-2">{error}</h3>
          <Link
            href="/dashboard"
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition shadow-sm"
          >
            Kembali ke Dashboard
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-6 py-8">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 mb-6"
        >
          <span>←</span> Kembali
        </Link>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-gray-900 font-display">{expense.title}</h1>
            <span className={`px-3 py-1 rounded-xl text-xs font-semibold uppercase tracking-tighter ${
              expense.category === 'Tagihan' ? 'bg-indigo-50 text-indigo-600' :
              expense.category === 'Makan' ? 'bg-emerald-50 text-emerald-600' :
              expense.category === 'Transport' ? 'bg-amber-50 text-amber-600' :
              expense.category === 'Belanja' ? 'bg-rose-50 text-rose-600' :
              expense.category === 'Hiburan' ? 'bg-purple-50 text-purple-600' :
              expense.category === 'Kesehatan' ? 'bg-teal-50 text-teal-600' :
              'bg-gray-100 text-gray-600'
            }`}
            >
              {expense.category}
            </span>
          </div>

          <div className="text-4xl font-bold text-gray-900 font-display mb-2">
            - {formatRupiah(expense.amount)}
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Tanggal</p>
              <p className="text-gray-800">{monthLabel(expense.date)}</p>
            </div>
            <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Dibuat</p>
              <p className="text-gray-800 text-sm">
                {new Date(expense.created_at).toLocaleString('id-ID')}
              </p>
            </div>
          </div>

          {expense.note && (
            <div className="mb-6 p-5 rounded-2xl border border-gray-100 bg-gray-50">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Catatan</p>
              <p className="text-gray-700">{expense.note}</p>
            </div>
          )}

          {expense.image_url && (
            <div className="mb-6">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Bukti Pembayaran</p>
              <div className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-sm group">
                <img
                  src={expense.image_url}
                  alt="bukti pembayaran"
                  className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
                />
                <a
                  href={expense.image_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-3 right-3 px-3 py-1.5 bg-white/90 backdrop-blur-sm text-xs font-semibold text-indigo-600 rounded-lg hover:bg-white transition shadow-sm"
                >
                  Lihat Penuh
                </a>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 pt-6">
            <Link
              href={`/expenses/${id}/edit`}
              className="flex-1 py-4 bg-indigo-600 hover:bg-indigo-700 text-white text-center rounded-2xl font-semibold transition shadow-sm"
            >
              <Edit2 size={18} strokeWidth={2} className="mr-2" />
              Ubah Catatan
            </Link>
            <button
              onClick={handleDelete}
              className="px-6 py-4 text-rose-600 hover:bg-rose-50 hover:text-rose-700 rounded-2xl font-semibold transition border border-rose-100"
            >
              <Trash2 size={18} strokeWidth={2} className="mr-2" />
              Hapus
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}