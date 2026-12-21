'use client'

export default function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-4 w-3/4 skeleton mb-2" />
      <div className="h-4 w-full skeleton" />
      <div className="h-4 w-1/2 skeleton" />
    </div>
  )
}
