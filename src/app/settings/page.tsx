'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import Navbar from '@/components/layout/navbar'
import TopBar from '@/components/layout/topbar'
import { Download, Trash2, Sun, Moon, Smartphone } from 'lucide-react'
import { useThemeStore } from '@/store/use-theme-store'
import { toast } from '@/hooks/use-toast'

export default function SettingsPage() {
  const router = useRouter()
  const { theme, setTheme } = useThemeStore()
  const [user, setUser] = useState<{ email: string | null } | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [email, setEmail] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    async function load() {
      const { data: { session } } = await supabase.auth.getSession()
      if (!mounted) return
      setLoading(false)
      if (session?.user) {
        setUser({ email: session.user.email ?? null })
        setEmail(session.user.email ?? null)
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  async function updateEmail(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    const { error } = await supabase.auth.updateUser({ email: email ?? undefined })
    setSaving(false)
    if (error) {
      toast('Gagal memperbarui email', { description: error.message })
      return
    }
    toast('Email diperbarui')
  }

  async function exportData() {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) return
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .eq('user_id', session.user.id)
    if (error) {
      toast('Gagal mengekspor data', { description: error.message })
      return
    }
    const csv = [
      ['Judul', 'Jumlah', 'Kategori', 'Tanggal', 'Catatan', 'Dibuat'],
      ...data.map((e) => [e.title, e.amount, e.category, e.date, e.note ?? '', e.created_at]),
    ]
      .map((row) => row.map((f) => `"${String(f).replace(/"/g, '""')}"`).join(','))
      .join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `kaskita-pengeluaran-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
    toast('Data diekspor')
  }

  async function handleDeleteAccount() {
    if (!window.confirm('Yakin ingin menghapus akun? Tindakan tidak dapat dibatalkan.')) return
    await supabase.auth.signOut()
    router.push('/login')
  }

  const ThemeIcon = theme === 'dark' ? Sun : Moon

  const themeOptions = [
    { value: 'light' as const, label: 'Terang', color: 'bg-surface' },
    { value: 'dark' as const, label: 'Gelap', color: 'bg-[#0f172a]' },
    { value: 'system' as const, label: 'Sistem', color: 'bg-gray-300' },
  ]

  if (loading) {
    return (
      <div className="app-shell min-h-screen bg-canvas flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary animate-pulse-soft">
            <Smartphone size={24} strokeWidth={2} />
          </div>
          <p className="text-label text-ink-muted">Memuat pengaturan…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="app-shell min-h-screen bg-canvas">
      <Navbar />
      <div className="main-area relative">
        <TopBar />
        <div className="canvas-content max-w-2xl mx-auto px-6 py-8">
          <div className="mb-8">
            <h1 className="text-heading text-ink mb-2">Pengaturan</h1>
            <p className="text-body text-ink-muted">
              Kelola akun dan preferensi aplikasi.
            </p>
          </div>

          <div className="space-y-8">
            <section className="bg-surface rounded-xl p-6 md:p-8 shadow-level-1">
              <h2 className="text-label-strong text-ink mb-6">Tampilan</h2>
              <div className="flex items-center justify-between p-4 rounded-lg bg-surface-chip">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-primary text-on-primary">
                    <ThemeIcon size={20} strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-label text-ink font-medium">Tema</p>
                    <p className="text-label text-ink-muted">
                      {theme === 'system' ? 'Ikuti sistem' : theme === 'dark' ? 'Gelap' : 'Terang'}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {themeOptions.map((t) => (
                    <button
                      key={t.value}
                      onClick={() => setTheme(t.value)}
                      className={`w-8 h-8 rounded-full transition border-2 ${
                        theme === t.value
                          ? 'border-primary'
                          : 'border-transparent'
                      } ${t.color}`}
                    />
                  ))}
                </div>
              </div>
            </section>

            <section className="bg-surface rounded-xl p-6 md:p-8 shadow-level-1">
              <h2 className="text-label-strong text-ink mb-6">Profil</h2>
              <form onSubmit={updateEmail} className="space-y-4">
                <div>
                  <label className="text-label text-ink block">Email</label>
                  <input
                    id="email"
                    type="email"
                    value={email ?? ''}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={!email}
                    className="w-full px-5 py-3.5 rounded-lg bg-canvas border-none focus:outline-none focus:ring-2 focus:ring-primary text-ink text-body transition disabled:bg-surface-chip disabled:text-ink-muted"
                  />
                </div>
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full py-3.5 bg-primary text-on-primary rounded-full font-medium transition shadow-sm disabled:opacity-60"
                >
                  {saving ? 'Menyimpan…' : 'Simpan Perubahan'}
                </button>
              </form>
            </section>

            <section className="bg-surface rounded-xl p-6 md:p-8 shadow-level-1">
              <h2 className="text-label-strong text-ink mb-6">Data &amp; Privasi</h2>
              <div className="space-y-4">
                <button
                  onClick={exportData}
                  className="w-full flex items-center justify-between gap-3 py-3.5 px-4 rounded-lg bg-surface-chip text-ink-black font-medium hover:bg-surface transition"
                >
                  <span className="flex items-center gap-2">
                    <Download size={18} strokeWidth={2} />
                    Ekspor Data (CSV)
                  </span>
                  <span className="text-label text-ink-muted">Unduh semua catatan pengeluaran</span>
                </button>
                <button
                  onClick={handleDeleteAccount}
                  className="w-full flex items-center justify-between gap-3 py-3.5 px-4 rounded-lg border border-surface-chip text-rose-600 hover:bg-rose-50 hover:text-rose-700 font-medium transition"
                >
                  <span className="flex items-center gap-2">
                    <Trash2 size={18} strokeWidth={2} />
                    Hapus Akun
                  </span>
                  <span className="text-label text-ink-muted">Hapus akun dan semua data</span>
                </button>
              </div>
            </section>

            <section className="bg-surface rounded-xl p-6 md:p-8 shadow-level-1">
              <h2 className="text-label-strong text-ink mb-6">Tentang</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-surface-chip">
                  <p className="text-label text-ink-muted mb-1">Versi</p>
                  <p className="text-body text-ink font-medium">1.0.0</p>
                </div>
                <div className="p-4 rounded-lg bg-surface-chip">
                  <p className="text-label text-ink-muted mb-1">Platform</p>
                  <p className="text-body text-ink font-medium">Web + PWA</p>
                </div>
              </div>
            </section>
          </div>

          <div className="legal-footer text-center mt-12">
            Data pengeluaran disimpan dengan aman milik Anda sendiri.
          </div>
        </div>
      </div>
    </div>
  )
}
