'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { formatRupiah, parseRupiah } from '@/lib/currency'
import Navbar from '@/components/layout/navbar'
import TopBar from '@/components/layout/topbar'
import ImageUpload from '@/components/ImageUpload'
import { Mail, Clock } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

const CATEGORIES = [
  { value: 'Makan', label: 'Makan', color: 'emerald' },
  { value: 'Transport', label: 'Transport', color: 'amber' },
  { value: 'Tagihan', label: 'Tagihan', color: 'primary' },
  { value: 'Belanja', label: 'Belanja', color: 'rose' },
  { value: 'Hiburan', label: 'Hiburan', color: 'purple' },
  { value: 'Kesehatan', label: 'Kesehatan', color: 'teal' },
  { value: 'Lainnya', label: 'Lainnya', color: 'gray' },
]

export default function AddPage() {
  const router = useRouter()
  const [userId, setUserId] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [title, setTitle] = useState('')
  const [amountRaw, setAmountRaw] = useState('')
  const [category, setCategory] = useState('Lainnya')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [note, setNote] = useState('')
  const [imageUrl, setImageUrl] = useState<string | null>(null)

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
    }
    load()
    return () => { mounted = false }
  }, [router])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSubmitting(true)

    const amount = parseRupiah(amountRaw)

    if (!title.trim()) {
      setError('Judul harus diisi')
      setIsSubmitting(false)
      return
    }
    if (amount <= 0) {
      setError('Jumlah harus lebih dari 0')
      setIsSubmitting(false)
      return
    }

    const { error: err } = await supabase.from('expenses').insert([
      {
        title,
        amount,
        category,
        date,
        note,
        image_url: imageUrl,
        user_id: userId,
      },
    ])

    setIsSubmitting(false)
    if (err) {
      setError('Gagal menyimpan catatan: ' + err.message)
      toast('Gagal menyimpan', { description: err.message })
      return
    }

    toast('Catatan tersimpan')
    router.push('/dashboard')
  }

  if (loading) {
    return (
      <div className="app-shell min-h-screen bg-canvas flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary animate-pulse-soft">
            <Clock size={24} strokeWidth={2} />
          </div>
          <p className="text-label text-ink-muted">Memuat…</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="app-shell min-h-screen bg-canvas flex items-center justify-center p-6">
        <div className="max-w-md bg-surface rounded-xl p-8 text-center animate-fade-in-up shadow-level-2">
          <div className="w-12 h-12 rounded-full bg-surface-chip flex items-center justify-center text-rose-600 mx-auto mb-4">
            <Mail size={28} strokeWidth={2} />
          </div>
          <h3 className="text-heading text-ink mb-2">{error}</h3>
          <button
            onClick={() => router.push('/login')}
            className="pill-sign-in w-full"
          >
            Masuk
          </button>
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
          <div className="mb-8">
            <h1 className="text-heading text-ink mb-2">Tambah Catatan</h1>
            <p className="text-body text-ink-muted">
              Isi detail pengeluaran dan lampirkan bukti pembayaran.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 bg-surface rounded-xl p-6 md:p-8 shadow-level-1"
          >
            <div>
              <label className="text-label text-ink block mb-2">Judul Pengeluaran</label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Wifi Rumah"
                className="w-full px-5 py-3.5 rounded-lg bg-canvas border-none focus:outline-none focus:ring-2 focus:ring-primary text-ink text-body transition"
              />
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div>
                <label className="text-label text-ink block mb-2">Jumlah (Rp)</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-ink-muted text-body">Rp</span>
                  <input
                    required
                    type="text"
                    value={amountRaw}
                    onChange={(e) => setAmountRaw(e.target.value)}
                    placeholder="267000"
                    className="w-full pl-10 pr-4 py-3.5 rounded-lg bg-canvas border-none focus:outline-none focus:ring-2 focus:ring-primary text-ink text-body transition"
                  />
                </div>
                {amountRaw && (
                  <p className="text-xs text-ink-muted mt-1.5">
                    {formatRupiah(parseRupiah(amountRaw))}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-label text-ink">Kategori</label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c.value}
                      onClick={() => setCategory(c.value)}
                      className={`
                        py-2 px-4 rounded-full text-sm font-medium border-none transition-colors
                        ${category === c.value
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-chip text-ink-black hover:bg-surface'}
                      `}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="text-label text-ink block mb-2">Tanggal</label>
              <input
                required
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-5 py-3.5 rounded-lg bg-canvas border-none focus:outline-none focus:ring-2 focus:ring-primary text-ink text-body transition"
              />
            </div>

            <div>
              <label className="text-label text-ink block mb-2">Catatan Tambahan</label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                placeholder="Catatan tambahan mengenai pengeluaran ini…"
                className="w-full px-5 py-3.5 rounded-lg bg-canvas border-none focus:outline-none focus:ring-2 focus:ring-primary text-ink text-body transition"
              />
            </div>

            <ImageUpload userId={userId} value={imageUrl} onChange={setImageUrl} />

            {error && (
              <div className="p-4 rounded-lg bg-surface-chip text-sm text-rose-600">
                {error}
              </div>
            )}

            <div className="pt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => router.push('/dashboard')}
                className="flex-1 py-3.5 rounded-full text-ink-black hover:bg-surface-chip transition"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-3.5 bg-primary text-on-primary rounded-full font-medium transition shadow-sm disabled:opacity-60"
              >
                {isSubmitting ? 'Menyimpan…' : 'Simpan Catatan'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
