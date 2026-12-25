'use client'

import { useState, useCallback, useRef } from 'react'
import { supabase } from '@/lib/supabase'
import { Upload, X, Image as ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ImageUploadProps {
  userId: string
  value: string | null
  onChange: (url: string | null) => void
}

export default function ImageUpload({ userId, value, onChange }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement> | React.DragEvent<HTMLDivElement>) => {
      const files = e.type === 'drop' ? (e as React.DragEvent<HTMLDivElement>).dataTransfer.files : (e.target as HTMLInputElement)?.files
      const file = files?.[0]
      if (!file || !file.type.startsWith('image/')) return

      if (file.size > 5 * 1024 * 1024) {
        alert('File terlalu besar. Maksimal 5MB.')
        return
      }

      setUploading(true)
      setProgress(0)
      setDragActive(false)

      const fileExt = file.name.split('.').pop() ?? 'jpg'
      const fileName = `${userId}/receipt_${Date.now()}.${fileExt}`

      const { error: uploadError } = await supabase.storage
        .from('expense-images')
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false,
        })

      if (uploadError) {
        alert('Gagal mengunggah gambar: ' + uploadError.message)
        setUploading(false)
        setProgress(0)
        return
      }

      const { data } = supabase.storage.from('expense-images').getPublicUrl(fileName)
      onChange(data?.publicUrl ?? null)
      setUploading(false)
      setProgress(100)
    },
    [userId, onChange]
  )

  const handleRemove = () => {
    onChange(null)
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragActive(true)
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragActive(false)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragActive(false)
    handleUpload(e as unknown as React.ChangeEvent<HTMLInputElement>)
  }

  return (
    <div className="space-y-3">
      <div className="flex items-start gap-2">
        <ImageIcon className="w-4 h-4 text-ink-icon shrink-0" />
        <label className="text-label text-ink">Bukti Pembayaran</label>
      </div>

      {value ? (
        <div className="relative group">
          <img
            src={value}
            alt="bukti"
            className="w-32 h-32 object-cover rounded-lg border border-surface-chip shadow-sm"
          />
          <button
            onClick={handleRemove}
            className="absolute -top-2 -right-2 p-1.5 bg-rose-600 text-on-primary rounded-full hover:bg-rose-700 transition shadow-sm"
            title="Hapus gambar"
          >
            <X size={16} strokeWidth={2} />
          </button>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={cn(
            'aspect-video rounded-lg flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors',
            dragActive && 'bg-primary/10 border-primary',
            !dragActive && 'border-2 border-surface-chip bg-canvas',
          )}
        >
          <Upload size={20} strokeWidth={1.5} className="text-ink-icon" />
          <p className="text-label text-ink-muted">Seret atau klik untuk pilih gambar</p>
          <p className="text-[11px] leading-[13px] text-ink-muted">PNG, JPG, maksimal 5MB</p>
          <input
            ref={fileInputRef}
            id="image-input"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleUpload}
          />
        </div>
      )}

      {uploading && (
        <div className="flex flex-col items-center gap-2">
          <div className="w-full h-1 bg-surface-chip rounded-full overflow-hidden">
            <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-[11px] leading-[13px] text-ink-muted">Mengunggah… {progress}%</p>
        </div>
      )}
    </div>
  )
}
