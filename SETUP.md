# Aplikasi Catatan Pengeluaran (Next.js + Supabase)

Aplikasi pencatat pengeluaran harian dengan dukungan unggah gambar bukti pembayaran.

## Tech Stack
- **Frontend:** Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript
- **Backend:** Supabase (Database + Auth + Storage)
- **Ikon:** lucide-react

## Langkah Awal Menjalankan

### 1. Install dependensi
```bash
npm install
```

### 2. Siapkan environment variables
Salin `.env.local.example` menjadi `.env.local`, lalu isi dengan kredensial Supabase Anda:

```bash
cp .env.local.example .env.local
```

Buka **Supabase Dashboard → Project Settings → API**, lalu salin:
- `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
- `Project API key` → `anon`/`public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 3. Siapkan database di Supabase
Buka **Supabase Dashboard → SQL Editor**, jalankan seluruh isi file `supabase.sql`.

Ini akan membuat:
- Tabel `expenses` dengan Row Level Security (RLS) — setiap pengguna hanya melihat/mengelola data sendiri.
- Bucket Storage `expense-images` untuk menyimpan gambar bukti pembayaran.

### 4. Jalankan secara development
```bash
npm run dev
```
Buka `http://localhost:3000`.

### 5. Build produksi
```bash
npm run build
npm start
```

## Fitur
- Daftar & masuk (email/kata sandi) via Supabase Auth
- Catat pengeluaran: judul, jumlah (Rp), kategori, tanggal, catatan
- Unggah gambar bukti pembayaran ke Supabase Storage
- Lihat daftar pengeluaran dikelompokkan per bulan dengan total
- Detail, edit, dan hapus catatan
- Format mata uang Rupiah Indonesia

## Contoh Data (Desember 2026)
Setelah login, tambahkan catatan contoh:

| Judul | Jumlah | Kategori | Tanggal |
|-------|--------|----------|---------|
| WIFI | Rp 267.000 | Tagihan | 2026-12-01 |
| AKI | Rp 150.000 | Transport | 2026-12-05 |
| WEBSITE | Rp 150.000 | Lainnya | 2026-12-10 |

**Total: Rp 567.000**

## Catatan Keamanan
- Semua permintaan ke tabel `expenses` dilindungi RLS berdasarkan `auth.uid()`.
- Bucket `expense-images` dapat dilihat secara umum (URL gambar publik), tetapi unggah/hapus hanya boleh dilakukan pengguna yang terautentikasi.
- Untuk aplikasi pribadi, kebijakan ini cukup. Untuk produksi dengan banyak pengguna, batasi storage berdasarkan `user_id` di nama berkas.
