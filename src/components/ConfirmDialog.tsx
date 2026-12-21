'use client'

import { useState, useCallback } from 'react'
import { Trash2 } from 'lucide-react'

interface ConfirmDialogProps {
  isOpen: boolean
  onConfirm: () => void
  onCancel: () => void
  title?: string
  message?: string
  confirmLabel?: string
  cancelLabel?: string
  destructive?: boolean
}

export default function ConfirmDialog({
  isOpen,
  onConfirm,
  onCancel,
  title = 'Hapus catatan?',
  message = 'Tindakan ini tidak dapat dibatalkan.',
  confirmLabel = 'Hapus',
  cancelLabel = 'Batal',
  destructive = true,
}: ConfirmDialogProps) {
  const handleConfirm = useCallback(() => {
    onConfirm()
    onCancel()
  }, [onConfirm, onCancel])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel} />
      <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 w-full max-w-md animate-fade-in-up">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-rose-50 text-rose-600">
          <Trash2 size={20} strokeWidth={2} />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
        <p className="text-gray-500 mb-6">{message}</p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 px-6 rounded-xl font-medium text-gray-600 hover:bg-gray-100 transition"
          >
            {cancelLabel}
          </button>
          <button
            onClick={handleConfirm}
            className={`flex-1 py-3 px-6 rounded-xl font-medium transition shadow-sm ${
              destructive
                ? 'bg-rose-600 hover:bg-rose-700 text-white'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
