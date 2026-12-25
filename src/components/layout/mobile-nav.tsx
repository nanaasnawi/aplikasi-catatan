'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { X, Menu, LogOut, Sun, Moon, Mail } from 'lucide-react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { useThemeStore } from '@/store/use-theme-store'
import { cn } from '@/lib/utils'

export default function MobileNav() {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const { theme, setTheme } = useThemeStore()

  async function signOut() {
    await supabase.auth.signOut()
    router.push('/login')
    setOpen(false)
  }

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light')
    setOpen(false)
  }

  const ThemeIcon = theme === 'dark' ? Sun : Moon

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: Mail },
    { href: '/add', label: 'Tambah Catatan', icon: Mail },
    { href: '/settings', label: 'Pengaturan', icon: LogOut },
  ]

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label="Buka menu"
        className="md:hidden p-2 rounded-lg text-foreground hover:bg-surface transition"
      >
        <Menu size={24} strokeWidth={2} />
      </button>

      {open && (
        <div className="fixed inset-0 z-[60] flex flex-col lg:hidden">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="fixed right-0 top-0 h-full w-full sm:w-80 bg-surface border-l border-border shadow-2xl transform transition-transform duration-300 translate-x-0">
            <div className="p-6 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2 font-semibold text-lg tracking-tight text-foreground">
                <div className="w-8 h-8 rounded-xl bg-gradient-indigo flex items-center justify-center text-white shadow-sm">
                  <Mail size={18} strokeWidth={2.5} />
                </div>
                <span className="font-display">Kas<span className="text-indigo-600 dark:text-indigo-400">Kita</span></span>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-2 rounded-lg text-text-muted hover:text-foreground hover:bg-surface transition"
              >
                <X size={24} strokeWidth={2} />
              </button>
            </div>

            <div className="p-6 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition',
                    pathname === item.href
                      ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400'
                      : 'text-text-muted hover:text-foreground hover:bg-surface',
                  )}
                >
                  <item.icon size={20} strokeWidth={2} />
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="mt-auto p-6 border-t border-border">
              <button
                onClick={toggleTheme}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition"
              >
                <ThemeIcon size={20} strokeWidth={2} />
                {theme === 'dark' ? 'Mode Terang' : 'Mode Gelap'}
              </button>
              <button
                onClick={signOut}
                className="mt-3 w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition"
              >
                <LogOut size={20} strokeWidth={2} />
                Keluar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
