import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'KasKita — Catatan Pengeluaran',
  description: 'Catat pengeluaran harian dengan bukti pembayaran gambar',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  )
}
