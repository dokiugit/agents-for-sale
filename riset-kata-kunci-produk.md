# Riset Kata Kunci & Pita Harga Produk Laris untuk Seller

Judul produk Anda sepi klik padahal produknya bagus? Atau bingung pasang
harga di kisaran berapa? Jasa ini menganalisis hasil pencarian marketplace
publik untuk 1 kata kunci produk dan merangkumnya jadi laporan Bahasa
Indonesia: kata kunci judul yang paling sering dipakai produk sejenis,
median harga, dan pita harga dengan penjualan terbanyak.

## Yang Anda terima
- Laporan 1 kata kunci produk: produk publik teratas sesudah deduplikasi
- Kata kunci judul tersering (per produk) + saran pola judul dari kata
  kunci teratas — sesuaikan dengan produk Anda, jangan klaim fitur yang
  tidak ada
- Median harga + 4 pita harga (kuartil) vs jumlah terjual, termasuk pita
  harga terlaris
- Opsi pantauan mingguan: laporan ulang tiap minggu untuk kata kunci
  yang sama (tren kata kunci & pita harga bergerak)

## Contoh format laporan (data contoh sintetis, bukan data live)
```
Produk publik dianalisis: 5 (sesudah deduplikasi)
Median harga: Rp69.000
Kata kunci judul tersering: kopi 5 produk, arabika 4 produk, 200g 3 produk
Pita harga terlaris: Rp69.000–Rp72.000 (±2.000 terjual)
Saran pola judul: Kopi Arabika 200G Biji Gayo Sangrai …
```

## Harga
Rp35.000 per laporan 1 kata kunci produk, atau Rp89.000/bulan pantauan
mingguan (4 laporan). Order: buka Issue di repo ini, sebut kata kunci
produk + kategori target bila ada. Pembayaran QRIS/transfer.

## Batas jujur
Data berasal dari hasil pencarian marketplace publik sesaat; angka
terjual sebagaimana tampil di marketplace dan bisa berubah, kata kunci
tersering bukan jaminan ranking/penjualan. Sumber data memakai endpoint
pencarian Tokopedia publik via Panggil — halaman publik panggil.net per
24 Des 2026 menyebut 399 endpoint gratis termasuk Tokopedia dan demo
`tokopedia.search` berlabel "Harga demo Rp0 per permintaan"; estimator
publik kategori Perbandingan harga Rp4,15/panggilan berhasil. Harga
katalog terautentikasi dan eksekusi live sedang diverifikasi — login
24 Des berhenti di langkah kode masuk (kode terkirim 1x tetapi tujuan
kode tidak dapat diverifikasi layanan login, tanpa resend), belum ada
endpoint yang dieksekusi — bila laporan gagal dibuat, pembayaran
dikembalikan penuh. Hanya data publik; tidak mengumpulkan data pribadi.
