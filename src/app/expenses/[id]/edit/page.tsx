'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Expense } from '@/lib/supabase'
import Navbar from '@/components/Navbar'
import ExpenseForm from '@/components/ExpenseForm'

export default function ExpenseEditPage() {
  const router = useRouter()
  const params = useParams()
  const id = typeof params.id === 'string' ? params.id : ''
  const [userId, setUserId] = useState('')
  const [initial, setInitial] = useState<Expense | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    async function load() {
      const { data: { session }, error: err } = await supabase.auth.getSession()
      if (!mounted) return
      setLoading(false)
      if (err || !session) {
        setError('Sesi tidak valid. Silakan masuk kembali.')
        return
      }
      setUserId(session.user.id)

      const { data, error: fetchErr } = await supabase
        .from('expenses')
        .select('*')
        .eq('id', id)
        .eq('user_id', session.user.id)
        .single()

      if (!mounted) return
      if (fetchErr || !data) {
        setError(fetchErr?.message ?? 'Catatan tidak ditemukan')
        return
      }
      setInitial(data)
    }
    load()
    return () => {
      mounted = false
    }
  }, [router, id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 animate-pulse-soft">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v4m0 0v-4m0-4a2 2 0 10-4 0m4 8a2 2 0 10-4 0m4 0v4m0-4a2 2 0 10-4 0m4 0v4m0-4a2 2 0 10-4 0" />
            </svg>
          </div>
          <p className="text-gray-600 text-sm">Memuat catatan…</p>
        </div>
      </div>
    )
  }

  if (error || !initial) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-md bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 md:p-12 text-center animate-fade-in-up">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center text-rose-600 mx-auto mb-4">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3l-.268-1.339c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3" />
            </svg>
          </div>
          <h3 className="font-bold text-gray-900 mb-2">{error}</h3>
          <button
            onClick={() => router.push('/dashboard')}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition shadow-sm"
          >
            Kembali
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 font-display">Ubah Catatan</h1>
          <p className="text-gray-500 mt-2">
            Perbarui detail pengeluaran kamu.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-8">
          <ExpenseForm userId={userId} initial={initial} onSuccess={() => {}} />
        </div>
      </div>
    </div>
  )
}
