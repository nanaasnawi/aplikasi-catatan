'use client'

import { cn } from '@/lib/utils'

interface CategoryChipProps {
  value: string
  selected: string
  onSelect: (value: string) => void
}

export default function CategoryChip({ value, selected, onSelect }: CategoryChipProps) {
  const isActive = selected === value

  return (
    <button
      onClick={() => onSelect(value)}
      className={cn(
        'category-chip px-4 py-2 rounded-lg text-sm font-medium border transition',
        isActive
          ? 'bg-indigo-50 text-indigo-600 border-indigo-100 dark:bg-indigo-900/20 dark:text-indigo-400 dark:border-indigo-800'
          : 'border-border bg-background text-text-muted hover:border-indigo-200 hover:text-indigo-600 dark:border-border dark:bg-surface dark:text-text-light dark:hover:border-indigo-500',
      )}
    >
      {value}
    </button>
  )
}
