'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Expense } from '@/lib/supabase'
import Navbar from '@/components/Navbar'
import ExpenseList from '@/components/ExpenseList'
import { formatRupiah } from '@/lib/currency'
import { Clock, Calendar } from 'lucide-react'
import EmptyState from '@/components/EmptyState'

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
    return () => {
      mounted = false
    }
  }, [router])

  async function handleDelete(id: string) {
    const { error: err } = await supabase.from('expenses').delete().eq('id', id)
    if (err) {
      alert('Gagal menghapus: ' + err.message)
      return
    }
    setExpenses((prev) => prev.filter((e) => e.id !== id))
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

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <EmptyState
          title="Gagal Memuat"
          subtitle={error}
          actionLabel="Coba Lagi"
          actionHref="#"
        />
      </div>
    )
  }

  if (expenses.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-2xl mx-auto px-6 py-12">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 font-display">Dashboard</h1>
            <p className="text-gray-500 mt-2">Ringkasan pengeluaran harianmu</p>
          </div>

          <EmptyState
            title="Belum ada catatan pengeluaran"
            subtitle="Mulai mencatat pengeluaran pertama kamu dan lampirkan bukti pembayarannya."
            actionLabel="Tambah Catatan Pertama"
            actionHref="/add"
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 font-display">Dashboard</h1>
            <p className="text-gray-500 mt-2">
              Ringkasan pengeluaran harianmu
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar size={16} strokeWidth={2} />
            <span>
              {new Date().toLocaleDateString('id-ID', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
          </div>
        </div>

        <ExpenseList expenses={expenses} onDelete={handleDelete} />
      </div>
    </div>
  )
}
