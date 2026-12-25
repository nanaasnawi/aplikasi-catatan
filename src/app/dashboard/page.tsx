'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { Expense } from '@/types'
import { formatRupiah } from '@/lib/currency'
import { Plus, Mic, Clock, Trash2, Edit3 } from 'lucide-react'
import Navbar from '@/components/layout/navbar'
import TopBar from '@/components/layout/topbar'
import { toast } from '@/hooks/use-toast'

export default function DashboardPage() {
  const router = useRouter()
  const [expenses, setExpenses] = useState<Expense[]>([])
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
        .eq('user_id', session.user.id)
        .order('created_at', { ascending: false })

      if (!mounted) return
      setLoading(false)
      if (err) {
        setError(err.message)
        return
      }
      setExpenses(data ?? [])
    }
    load()
    return () => { mounted = false }
  }, [router])

  const total = expenses.reduce((sum, e) => sum + e.amount, 0)

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`Hapus catatan "${title}"?`)) return
    const { error: err } = await supabase.from('expenses').delete().eq('id', id)
    if (err) {
      toast('Gagal menghapus', { description: err.message })
      return
    }
    setExpenses((prev) => prev.filter((e) => e.id !== id))
    toast('Catatan dihapus')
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

  if (error) {
    return (
      <div className="app-shell min-h-screen bg-canvas flex items-center justify-center p-6">
        <div className="max-w-md bg-surface rounded-xl p-8 text-center animate-fade-in-up shadow-level-2">
          <div className="w-12 h-12 rounded-full bg-surface-chip flex items-center justify-center text-rose-600 mx-auto mb-4">
            <Trash2 size={28} strokeWidth={2} />
          </div>
          <h3 className="text-heading text-ink mb-2">{error}</h3>
          <button
            onClick={() => window.location.reload()}
            className="pill-sign-in mt-4"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    )
  }

  if (expenses.length === 0) {
    return (
      <div className="app-shell min-h-screen bg-canvas">
        <Navbar />
        <div className="main-area relative">
          <TopBar />
          <div className="canvas-content flex flex-col items-center justify-center min-h-[calc(100vh-48px)] px-6">
            <div className="glow-backdrop" />
            <div className="relative z-20 text-center max-w-md">
              <h1 className="text-display text-ink mb-6">
                Belum ada catatan pengeluaran
              </h1>
              <p className="text-body-lg text-ink-muted mb-8">
                Mulai mencatat pengeluaran pertama kamu dan lampirkan bukti pembayarannya.
              </p>
              <Link
                href="/add"
                className="pill-sign-in inline-block"
              >
                Tambah Catatan Pertama
              </Link>
            </div>
            <div className="legal-footer text-center mt-12">
              Data pengeluaran disimpan dengan aman milik Anda sendiri.
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app-shell min-h-screen bg-canvas">
      <Navbar />
      <div className="main-area relative">
        <TopBar />
        <div className="canvas-content flex flex-col items-center min-h-[calc(100vh-48px)] px-6">
          <div className="glow-backdrop visible" />
          <div className="relative z-20 w-full max-w-2xl">
            <h1 className="text-display text-ink mb-8 text-center">
              Selamat datang di KasKita
            </h1>

            <div className="prompt-pill mb-8 flex flex-col items-center justify-center gap-4 p-4">
              <div className="flex w-full items-center gap-3">
                <button
                  onClick={() => router.push('/add')}
                  className="icon-btn icon-upload"
                >
                  <Plus size={24} strokeWidth={2} />
                </button>
                <span className="text-body text-ink-quiet">
                  Ketik pengeluaran Anda…
                </span>
                <button className="model-picker">Semua</button>
                <button
                  onClick={() => router.push('/add')}
                  className="icon-btn icon-dictate"
                >
                  <Mic size={24} strokeWidth={2} />
                </button>
              </div>
              <div className="flex w-full items-center justify-between px-4 py-2 border-t border-surface-chip">
                <span className="text-label text-ink-muted">
                  Total: {formatRupiah(total)}
                </span>
                <span className="text-label text-ink-muted">
                  {expenses.length} catatan
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {expenses.map((e) => (
                <div
                  key={e.id}
                  className="group flex items-center justify-between p-4 rounded-xl bg-surface shadow-level-1 border-none transition-colors hover:bg-surface-chip"
                >
                  <div className="flex items-center gap-4">
                    {e.image_url && (
                      <div className="relative shrink-0">
                        <img
                          src={e.image_url}
                          alt="bukti pembayaran"
                          className="w-12 h-12 object-cover rounded-lg border border-surface-chip"
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/expenses/${e.id}`}
                        className="text-card-title text-ink hover:text-link transition-colors"
                      >
                        {e.title}
                      </Link>
                      <p className="text-label text-ink-muted">
                        {e.category} · {new Date(e.date).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-card-title text-ink font-bold">
                      - {formatRupiah(e.amount)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Link
                        href={`/expenses/${e.id}`}
                        className="p-2 text-ink-icon hover:text-link transition rounded-full hover:bg-surface-chip"
                      >
                        <Edit3 size={16} strokeWidth={2} />
                      </Link>
                      <button
                        onClick={() => handleDelete(e.id, e.title)}
                        className="p-2 text-ink-icon hover:text-rose-600 transition rounded-full hover:bg-surface-chip"
                      >
                        <Trash2 size={16} strokeWidth={2} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="legal-footer text-center mt-12">
              Data pengeluaran disimpan dengan aman milik Anda sendiri.
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
