'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { Expense } from '@/types'
import { formatRupiah } from '@/lib/currency'
import { Clock, Edit2, Trash2, Mail } from 'lucide-react'
import Navbar from '@/components/layout/navbar'
import TopBar from '@/components/layout/topbar'
import { toast } from '@/hooks/use-toast'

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
    return () => { mounted = false }
  }, [router, id])

  async function handleDelete() {
    if (!window.confirm(`Hapus catatan "${expense?.title}"?`)) return
    const { error: err } = await supabase
      .from('expenses')
      .delete()
      .eq('id', id)
    if (err) {
      toast('Gagal menghapus', { description: err.message })
      return
    }
    toast('Catatan dihapus')
    router.push('/dashboard')
  }

  if (loading) {
    return (
      <div className="app-shell min-h-screen bg-canvas flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary animate-pulse-soft">
            <Clock size={24} strokeWidth={2} />
          </div>
          <p className="text-label text-ink-muted">Memuat catatan…</p>
        </div>
      </div>
    )
  }

  if (error || !expense) {
    return (
      <div className="app-shell min-h-screen bg-canvas flex items-center justify-center p-6">
        <div className="max-w-md bg-surface rounded-xl p-8 text-center animate-fade-in-up shadow-level-2">
          <div className="w-12 h-12 rounded-full bg-surface-chip flex items-center justify-center text-rose-600 mx-auto mb-4">
            <Mail size={28} strokeWidth={2} />
          </div>
          <h3 className="text-heading text-ink mb-2">{error}</h3>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary rounded-full font-medium transition shadow-sm"
          >
            Kembali ke Dashboard
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="app-shell min-h-screen bg-canvas">
      <Navbar />
      <div className="main-area relative">
        <TopBar />
        <div className="canvas-content max-w-lg mx-auto px-6 py-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-label text-ink-muted hover:text-link mb-6"
          >
            <span>←</span> Kembali
          </Link>

          <div className="bg-surface rounded-xl p-6 md:p-8 shadow-level-1 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-heading text-ink">{expense.title}</h1>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-tighter ${
                expense.category === 'Tagihan' ? 'bg-primary text-on-primary' :
                expense.category === 'Makan' ? 'bg-emerald-100 text-emerald-600' :
                expense.category === 'Transport' ? 'bg-amber-100 text-amber-600' :
                expense.category === 'Belanja' ? 'bg-rose-100 text-rose-600' :
                expense.category === 'Hiburan' ? 'bg-purple-100 text-purple-600' :
                expense.category === 'Kesehatan' ? 'bg-teal-100 text-teal-600' :
                'bg-surface-chip text-ink-black'
              }`}
              >
                {expense.category}
              </span>
            </div>

            <div className="text-4xl font-light text-ink mb-8">
              - {formatRupiah(expense.amount)}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="p-4 rounded-lg bg-surface-chip">
                <p className="text-label text-ink-muted uppercase tracking-wider mb-2">Tanggal</p>
                <p className="text-body text-ink">
                  {new Date(expense.date).toLocaleDateString('id-ID', {
                    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
                  })}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface-chip">
                <p className="text-label text-ink-muted uppercase tracking-wider mb-2">Dibuat</p>
                <p className="text-body text-ink text-sm">
                  {new Date(expense.created_at).toLocaleString('id-ID')}
                </p>
              </div>
            </div>

            {expense.note && (
              <div className="mb-8 p-4 rounded-lg bg-surface-chip">
                <p className="text-label text-ink-muted uppercase tracking-wider mb-2">Catatan</p>
                <p className="text-body text-ink">{expense.note}</p>
              </div>
            )}

            {expense.image_url && (
              <div className="mb-8">
                <p className="text-label text-ink-muted uppercase tracking-wider mb-3">Bukti Pembayaran</p>
                <div className="relative rounded-xl overflow-hidden shadow-level-1 group">
                  <img
                    src={expense.image_url}
                    alt="bukti pembayaran"
                    className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
                  />
                  <a
                    href={expense.image_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-3 right-3 px-3 py-1.5 bg-surface/90 backdrop-blur text-xs font-semibold text-primary rounded-full hover:bg-surface transition shadow-sm"
                  >
                    Lihat Penuh
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={`/expenses/${id}/edit`}
              className="flex-1 py-4 bg-primary text-on-primary text-center rounded-full font-semibold transition shadow-sm"
            >
              <Edit2 size={18} strokeWidth={2} className="mr-2" />
              Ubah Catatan
            </Link>
            <button
              onClick={handleDelete}
              className="px-6 py-4 text-rose-600 hover:bg-rose-50 hover:text-rose-700 rounded-full font-semibold transition border-none"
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
