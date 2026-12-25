import Link from 'next/link'
import { Clock } from 'lucide-react'

export default function LoadingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-surface p-6">
      <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 animate-pulse-soft">
        <Clock size={24} strokeWidth={2} />
      </div>
      <p className="mt-4 text-sm text-text-muted">Memuat…</p>
    </div>
  )
}
