'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'
import { toast } from '@/hooks/use-toast'

export default function RegisterPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { error: err } = await supabase.auth.signUp({
      email,
      password,
    })

    setLoading(false)
    if (err) {
      setError(err.message)
      toast('Pendaftaran gagal', { description: err.message })
      return
    }

    toast('Akun berhasil dibuat')
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-canvas p-6">
      <div className="max-w-md w-full">
        <div className="bg-surface rounded-xl p-8 md:p-12 shadow-level-1 animate-fade-in-up">
          <div className="relative text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-surface-chip flex items-center justify-center text-ink-black mx-auto mb-4 shadow-level-1">
              <User size={32} strokeWidth={2} />
            </div>
            <h2 className="text-heading text-ink font-bold mb-2">Buat Akun Baru</h2>
            <p className="text-body text-ink-muted">
              Mulai mencatat pengeluaran harianmu dengan KasKita.
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            <div className="space-y-2">
              <label className="text-label text-ink block">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-icon h-5 w-5" />
                <input
                  id="email"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full pl-10 pr-4 py-3.5 rounded-lg bg-canvas border-none focus:outline-none focus:ring-2 focus:ring-primary text-ink text-body transition"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-label text-ink block">Kata Sandi</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-icon h-5 w-5" />
                <input
                  id="password"
                  required
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3.5 rounded-lg bg-canvas border-none focus:outline-none focus:ring-2 focus:ring-primary text-ink text-body transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-icon hover:text-ink-black"
                >
                  {showPassword ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
                </button>
              </div>
              <p className="text-xs text-ink-muted">Minimal 6 karakter</p>
            </div>

            {error && (
              <div className="p-4 rounded-lg bg-surface-chip text-sm text-rose-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-primary text-on-primary rounded-full font-medium transition shadow-sm disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="animate-spin block h-5 w-5 border-b-2 border-on-primary" />
                  Memuat…
                </>
              ) : (
                <>
                  <User size={18} strokeWidth={2} />
                  Daftar
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-label text-ink-muted">
            Sudah punya akun?{' '}
            <Link
              href="/login"
              className="text-link font-medium hover:underline"
            >
              Masuk
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
