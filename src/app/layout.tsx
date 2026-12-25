import type { Metadata } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import { ThemeProvider as NextThemesProvider } from 'next-themes'
import './globals.css'
import { SWRegistration } from '@/components/sw-registration'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'] })

export const metadata: Metadata = {
  title: 'KasKita — Catatan Pengeluaran',
  description: 'Catat pengeluaran harian dengan bukti pembayaran gambar',
  openGraph: {
    title: 'KasKita — Catatan Pengeluaran',
    description: 'Catat pengeluaran harian dengan bukti pembayaran gambar',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#9dd2ff" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="KasKita" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${jakarta.className} antialiased`}>
        <SWRegistration />
        <NextThemesProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="app-shell">
            {children}
          </div>
        </NextThemesProvider>
      </body>
    </html>
  )
}
