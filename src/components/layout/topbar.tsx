'use client'

import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { LogOut, Download } from 'lucide-react'

export default function TopBar() {
  const router = useRouter()
  const pathname = usePathname()

  async function signOut() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const showLinks = pathname === '/images' || pathname === '/download'

  return (
    <div className="top-bar px-6">
      <div className="flex items-center gap-4 ml-auto">
        {showLinks && (
          <>
            <Link
              href="/about"
              className="pill-text-link"
            >
              About KasKita
            </Link>
            <Link
              href="/business"
              className="pill-text-link"
            >
              For Business
            </Link>
            <Link
              href="/subscriptions"
              className="pill-text-link"
            >
              Subscriptions
            </Link>
          </>
        )}
        <Link
          href="/add"
          className="pill-get-app"
        >
          <Download size={16} strokeWidth={2} /> Tambah
        </Link>
        <button
          onClick={signOut}
          className="pill-sign-in"
        >
          Keluar
        </button>
      </div>
    </div>
  )
}
