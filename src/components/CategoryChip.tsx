'use client'

interface CategoryChipProps {
  value: string
  selected: string
  onSelect: (value: string) => void
}

const CATEGORIES = [
  'Makan',
  'Transport',
  'Tagihan',
  'Belanja',
  'Hiburan',
  'Kesehatan',
  'Lainnya',
]

export default function CategoryChip({ value, selected, onSelect }: CategoryChipProps) {
  const isActive = selected === value

  return (
    <button
      onClick={() => onSelect(value)}
      className={`category-chip px-4 py-2 rounded-lg text-sm font-medium border transition ${
        isActive
          ? ''
          : 'border-gray-200 bg-white text-gray-700 hover:border-indigo-200 hover:text-indigo-600'
      }`}
    >
      {value}
    </button>
  )
}
