'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import Button from '@/components/ui/button'
import { Mail } from 'lucide-react'
import { toast } from '@/hooks/use-toast'

export default function ErrorPage({
  reset,
  error,
}: {
  reset: () => void
  error: Error
}) {
  const [user, setUser] = useState<{ email: string | null } | null>(null)

  useEffect(() => {
    let mounted = true
    async function load() {
      const { data: { session } } = await supabase.auth.getSession()
      if (!mounted) return
      setUser({ email: session?.user.email ?? null })
    }
    load()
    return () => { mounted = false }
  }, [])

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface p-6">
        <div className="max-w-md bg-background rounded-2xl shadow-xl border border-border p-8 md:p-12 text-center animate-fade-in-up">
          <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-900/20 flex items-center justify-center text-rose-600 dark:text-rose-400 mx-auto mb-4">
            <Mail size={28} strokeWidth={2} />
          </div>
          <h3 className="font-bold text-foreground mb-2">Terjadi Kesalahan</h3>
          <p className="text-text-muted mb-6">
            {error?.message ?? 'Terjadi kesalahan yang tidak diketahui'}
          </p>
          <Link href="/login" className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition shadow-sm">
            Masuk
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface p-6">
      <div className="max-w-md bg-background rounded-2xl shadow-xl border border-border p-8 md:p-12 text-center animate-fade-in-up">
        <div className="w-12 h-12 rounded-2xl bg-rose-100 dark:bg-rose-900/20 flex items-center justify-center text-rose-600 dark:text-rose-400 mx-auto mb-4">
          <Mail size={28} strokeWidth={2} />
        </div>
        <h3 className="font-bold text-foreground mb-2">Terjadi Kesalahan</h3>
        <p className="text-text-muted mb-6">
          Ada yang tidak sesuai. Silakan coba lagi atau reset halaman.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button onClick={() => reset()} className="flex-1">
            Coba Lagi
          </Button>
          <Link href="/dashboard" className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 font-medium transition">
            Kembali ke Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}
