'use client'

import Link from 'next/link'
import { CreditCard } from 'lucide-react'

interface EmptyStateProps {
  title: string
  subtitle: string
  actionLabel?: string
  actionHref?: string
}

export default function EmptyState({ title, subtitle, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-20 h-20 rounded-2xl bg-surface border border-border flex items-center justify-center mb-6 text-text-light">
        <CreditCard size={24} strokeWidth={1.5} />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-text-muted mb-6 max-w-sm">{subtitle}</p>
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
