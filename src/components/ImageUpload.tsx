'use client'

import { useState, useCallback, useRef } from 'react'
import { supabase } from '@/lib/supabase'
import { Upload, X, Image as ImageIcon } from 'lucide-react'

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
        <ImageIcon className="w-4 h-4 text-indigo-500 shrink-0" />
        <label className="text-sm font-medium text-gray-700">Bukti Pembayaran</label>
      </div>

      {value ? (
        <div className="relative group">
          <img
            src={value}
            alt="bukti"
            className="w-32 h-32 object-cover rounded-xl border border-gray-200 shadow-sm"
          />
          <button
            onClick={handleRemove}
            className="absolute -top-2 -right-2 p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 transition shadow-sm"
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
          className={`image-drop-zone cursor-pointer aspect-video rounded-xl flex flex-col items-center justify-center gap-2 ${
            dragActive ? 'border-indigo-500 bg-indigo-50' : ''
          }`}
        >
          <Upload size={20} strokeWidth={1.5} className="text-gray-400" />
          <p className="text-sm text-gray-500">Seret atau klik untuk pilih gambar</p>
          <p className="text-xs text-gray-400">PNG, JPG, maksimal 5MB</p>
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
          <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-600" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-xs text-gray-500">Mengunggah… {progress}%</p>
        </div>
      )}
    </div>
  )
}
