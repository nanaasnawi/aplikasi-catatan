'use client'

import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'
import { Mail, Plus, LogOut, Sun, Moon, Settings, Image, MessageCircle } from 'lucide-react'
import { useThemeStore } from '@/store/use-theme-store'

const RAIL_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: MessageCircle },
  { href: '/add', label: 'Tambah', icon: Plus },
  { href: '/images', label: 'Images', icon: Image },
  { href: '/settings', label: 'Pengaturan', icon: Settings },
] as const

export default function Navbar() {
  const router = useRouter()
  const pathname = usePathname()
  const { theme, setTheme } = useThemeStore()

  const isAuthRoute = pathname === '/login' || pathname === '/register'

  async function signOut() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  const ThemeIcon = theme === 'dark' ? Sun : Moon

  if (isAuthRoute) return null

  return (
    <nav className="nav-rail">
      <div className="flex items-center justify-between px-4 mb-8">
        <Link
          href="/dashboard"
          className="flex items-center gap-2"
        >
          <div className="w-8 h-8 rounded-full bg-surface-chip flex items-center justify-center text-ink-black">
            <Plus size={18} strokeWidth={2.5} />
          </div>
          <span className="text-label font-bold text-ink-black">Kas<span className="text-primary">Kita</span></span>
        </Link>
        <button
          onClick={toggleTheme}
          aria-label="Ubah tema"
          className="p-2 rounded-full text-ink-quiet hover:text-ink-black hover:bg-surface-chip transition"
        >
          <ThemeIcon size={18} strokeWidth={2} />
        </button>
      </div>

      <div className="flex flex-col gap-1 px-2">
        {RAIL_ITEMS.map((item) => {
          const isActive = pathname === item.href
          return (
            <button
              key={item.href}
              onClick={() => router.push(item.href)}
              className={`
                rail-item transition-colors ${isActive ? 'rail-item-active' : ''}
              `}
            >
              <item.icon size={20} strokeWidth={2} />
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-auto px-2 pb-4">
        <div className="flex items-center gap-2 px-2 mb-4">
          <span className="rail-location-footer">Indonesia</span>
        </div>
        <div className="text-[13px] leading-[17px] text-ink-quiet text-center mb-6">
          Dari alamat IP Anda
        </div>

        <div className="rail-sign-in-notice">
          <span className="w-4 h-4 rounded-full bg-surface-chip flex items-center justify-center text-[10px] text-ink-muted flex-shrink-0">
            <i>i</i>
          </span>
          <span>Masuk untuk menyimpan aktivitas</span>
        </div>

        <div className="mt-4">
          <button className="pill-sign-in-rail">Masuk</button>
          <button className="pill-get-app-rail mt-2">
            <span>Unduh Aplikasi</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
