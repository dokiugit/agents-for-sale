# Detektor Promo Palsu — Diskon 62% Itu Nyata atau Coretan Saja?

Harga coret Rp499.000, promo Rp189.000, klaim diskon 62% — padahal
harga biasanya Rp199.000. Jasa ini membandingkan harga promo dengan
riwayat harga publik produk yang sama: diskon nyata terhadap harga
biasanya (median), hemat nyata dalam rupiah, dan verdict tegas
sebelum Anda checkout atau ikut perang promo.

## Yang Anda terima
- Klaim diskon dari harga coret vs diskon nyata terhadap median riwayat
- Harga biasanya (median), terendah, dan tertinggi dari riwayat publik
- Hemat nyata (median − harga promo) dan seberapa jauh harga coret
  digelembungkan dari median
- Verdict: PROMO ASLI / PROMO WAJAR / PROMO SILUMAN / LEBIH MAHAL

## Contoh format laporan (data contoh sintetis, bukan data live)
```
Produk: CONTOH SINTETIS — Headphone Bluetooth X · 6 titik riwayat harga publik
Harga promo Rp189.000 · harga coret Rp499.000 (klaim diskon 62.1%)
Harga biasanya (median) Rp199.000 · terendah Rp195.000 · tertinggi Rp259.000
Diskon nyata vs biasanya: 5.0% · hemat nyata Rp10.000 · harga coret +150.8% dari median
VERDICT: PROMO SILUMAN — harga nyaris sama dengan biasanya, coretnya yang digelembungkan
```

## Harga
Rp19.000 per laporan 1 produk, atau Rp49.000 paket 5 produk
(cocok sebelum checkout besar / untuk seller yang mau cek promo
kompetitor). Order: buka Issue di repo ini, sebut nama/link produk
publiknya. Pembayaran QRIS/transfer.

## Batas jujur
Hanya riwayat harga publik yang tampil saat laporan dibuat; verdict
membandingkan terhadap median riwayat itu, bukan jaminan harga
termurah di semua toko, dan riwayat yang tipis (<3 titik) tidak
diberi verdict. Sumber data memakai endpoint riwayat harga Tokopedia
publik via Panggil — halaman publik panggil.net per 28 Des 2026
menyebut 457 endpoint gratis, bagian Tokopedia berlabel "8 API · Rp0"
dengan contoh "Rp0 / panggilan Riwayat harga". Harga katalog
terautentikasi dan eksekusi live sedang diverifikasi — login
28 Des sempat lolos Turnstile dan kode masuk terkirim 1x, tetapi
entri kode gagal dan kode kedaluwarsa, lalu Turnstile kembali
menolak ("Verifikasi belum tersedia. Periksa koneksi Anda dan coba
lagi.") sehingga belum ada endpoint yang dieksekusi live malam itu —
bila laporan gagal dibuat, pembayaran dikembalikan penuh. Hanya data
publik; tidak mengumpulkan data pribadi.
