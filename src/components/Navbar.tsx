'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { LogOut, Plus } from 'lucide-react'

export default function Navbar() {
  const router = useRouter()

  async function signOut() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-lg supports-[backdrop-filter]:bg-white/60">
      <div className="flex items-center justify-between px-6 py-3">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 font-semibold text-lg tracking-tight text-gray-900"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-indigo flex items-center justify-center text-white shadow-sm">
            <Plus size={18} strokeWidth={2.5} />
          </div>
          <span className="font-display">Kas<span className="text-indigo-600">Kita</span></span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/add"
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition shadow-sm"
          >
            <Plus size={16} strokeWidth={2} /> Tambah
          </Link>
          <button
            onClick={signOut}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-900 rounded-xl transition"
          >
            <LogOut size={16} strokeWidth={2} /> Keluar
          </button>
        </div>
      </div>
    </nav>
  )
}
