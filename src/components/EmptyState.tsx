'use client'

import { CreditCard } from 'lucide-react'
import Link from 'next/link'

interface EmptyStateProps {
  title: string
  subtitle: string
  actionLabel?: string
  actionHref?: string
}

export default function EmptyState({ title, subtitle, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-20 h-20 rounded-2xl bg-gray-100 flex items-center justify-center mb-6 text-gray-400">
        <CreditCard size={24} strokeWidth={1.5} />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 mb-6 max-w-sm">{subtitle}</p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition shadow-sm"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  )
}
