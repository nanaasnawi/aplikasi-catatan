'use client'

import { useCallback } from 'react'
import {
  ToastAction,
  ToastClose,
  ToastProvider,
  ToastViewport,
  ToastTitle,
  ToastDescription,
} from '@/components/ui/toast'
import { cn } from '@/lib/utils'

export function useToast() {
  return {
    ToastProvider,
    ToastViewport,
    ToastAction,
    ToastClose,
    ToastTitle,
    ToastDescription,
  }
}

export function toast(
  message: string,
  options?: { description?: string; action?: React.ReactNode },
) {
  // Simple browser notification fallback; UI toasts are rendered via ToastProvider
  if (typeof window !== 'undefined' && 'Notification' in window) {
    if (Notification.permission === 'granted') {
      new Notification(message, { body: options?.description })
    }
  }
  return { id: Math.random().toString() }
}
