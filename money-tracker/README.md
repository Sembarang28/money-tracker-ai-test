# Money Tracker - Rupiah (IDR)

A simple web application for tracking your income and expenses in Indonesian Rupiah.

## Fitur

- ✅ Track pemasukan dan pengeluaran dalam Rupiah
- ✅ Simpan data otomatis di browser (localStorage)
- ✅ Lihat saldo total, total pemasukan, dan total pengeluaran
- ✅ Format Rupiah otomatis (Rp 150.000)
- ✅ Hapus transaksi yang tidak diinginkan

## Cara Menjalankan

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev

# Buka browser di http://localhost:5173
```

## Build untuk Production

```bash
npm run build
```

Data Anda tersimpan di localStorage browser, jadi tidak memerlukan database.

## Struktur File

```
money-tracker/
├── src/
│   ├── routes/
│   │   ├── +app.svelte      # Entry point HTML
│   │   ├── +layout.svelte   # Layout dengan styling
│   │   └── +page.svelte     # Halaman utama money tracker
│   └── css/
│       └── global.css       # Global styles
├── package.json
└── vite.config.js
```

## Tips Penggunaan

1. Tambahkan pemasukan (gaji, bonus, dll) sebagai positif
2. Tambahkan pengeluaran (belanja, bayar tagihan, dll) dengan nilai negatif atau pilih tipe expense
3. Data tersimpan otomatis - tidak perlu login/register

SELAMAT MENGATUR KEUANGAN! 💰
