'use client'

import * as React from 'react'
import {
  ToastProvider,
  ToastViewport,
  ToastTitle,
  ToastDescription,
  ToastAction,
  ToastClose,
} from '@/components/ui/sonner'
import { cn } from '@/lib/utils'

export { ToastProvider, ToastViewport }

export function Toast() {
  return (
    <ToastProvider>
      <ToastViewport
        className={cn(
          'top-0 right-0 z-[100] max-w-[420px] p-4 pointer-events-none sm:bottom-0 sm:right-0 sm:top-auto',
        )}
      />
    </ToastProvider>
  )
}

export { ToastAction, ToastClose, ToastTitle, ToastDescription }
