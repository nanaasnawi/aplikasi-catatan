import Link from 'next/link'
import { Mail } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface p-6 text-center">
      <div className="w-16 h-16 rounded-full bg-rose-100 dark:bg-rose-900/20 flex items-center justify-center text-rose-600 dark:text-rose-400 mb-6">
        <Mail size={32} strokeWidth={2} />
      </div>
      <h1 className="text-3xl font-bold text-foreground mb-2">Halaman Tidak Ditemukan</h1>
      <p className="text-text-muted mb-8">Halaman yang kamu cari tidak tersedia.</p>
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition shadow-sm"
      >
        Kembali ke Dashboard
      </Link>
    </div>
  )
}
