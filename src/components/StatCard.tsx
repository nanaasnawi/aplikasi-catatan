'use client'

import { formatRupiah } from '@/lib/currency'
import { TrendingUp, CreditCard, Calendar, Receipt } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  icon: React.ElementType
  gradient: 'indigo' | 'warm' | 'emerald' | 'rose'
  subtitle?: string
  trend?: string
}

const GRADIENT_MAP: Record<string, string> = {
  indigo: 'bg-gradient-indigo',
  warm: 'bg-gradient-warm',
  emerald: 'bg-gradient-emerald',
  rose: 'bg-gradient-rose',
}

export default function StatCard({ title, value, icon: Icon, gradient, subtitle, trend }: StatCardProps) {
  const gradientClass = GRADIENT_MAP[gradient]

  return (
    <div className="rounded-2xl p-6 shadow-soft border border-gray-100 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-10 mix-blend-multiply">
        <div className="w-24 h-24 rounded-full bg-white" />
      </div>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900 font-display">{formatRupiah(typeof value === 'number' ? value : 0)}</p>
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-md ${gradientClass}`}>
          <Icon size={20} strokeWidth={2} />
        </div>
      </div>
      {trend && (
        <div className="mt-4 flex items-center gap-1 text-sm">
          <span className={`flex items-center gap-1 ${trend.startsWith('-') ? 'text-rose-500' : 'text-emerald-500'}`}>
            {trend.startsWith('-') ? '▼' : '▲'} {Math.abs(Number(trend))}%
          </span>
          <span className="text-xs text-gray-400">dari bulan lalu</span>
        </div>
      )}
    </div>
  )
}
