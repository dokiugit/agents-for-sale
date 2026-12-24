# Radar Produk Naik Daun — Pantau Gerak Kompetitor Marketplace

Produk kompetitor mana yang sedang naik daun minggu ini, mana yang
baru masuk, dan siapa yang diam-diam menurunkan harga? Jasa ini
membandingkan 2 snapshot hasil pencarian marketplace publik untuk
1 kata kunci produk dan merangkum geraknya jadi laporan Bahasa
Indonesia yang siap ditindaklanjuti seller/UMKM.

## Yang Anda terima
- Laporan banding 2 snapshot 1 kata kunci: lonjakan jumlah terjual
  terbesar, produk baru masuk (terjual terbanyak), gerak harga
  terbesar (naik/turun %), produk yang hilang dari hasil pencarian
- Median harga snapshot lama → baru, sesudah deduplikasi
- Opsi pantauan mingguan: snapshot diambil tiap minggu, laporan gerak
  dikirim tiap minggu untuk kata kunci yang sama

## Contoh format laporan (data contoh sintetis, bukan data live)
```
Snapshot lama: 4 produk unik · snapshot baru: 4 produk unik
Median harga: Rp70.500 → Rp65.500
Lonjakan terjual: Kopi Arabika Gayo 200g (TokoContohA) 1.200 → 1.800 (+600)
Produk baru masuk: Kopi Susu Gula Aren Botol 250ml (TokoContohF) Rp18.000, terjual ±5.000
Gerak harga: Kopi Arabika Gayo 200g Rp65.000 → Rp59.000 (turun 9,2%)
```

## Harga
Rp39.000 per laporan banding 1 kata kunci (2 snapshot), atau
Rp99.000/bulan pantauan mingguan (4 laporan). Order: buka Issue di
repo ini, sebut kata kunci produk + kategori target bila ada.
Pembayaran QRIS/transfer.

## Batas jujur
Data berasal dari hasil pencarian marketplace publik sesaat; angka
terjual sebagaimana tampil di marketplace (sering dibulatkan, mis.
"1,2rb") sehingga selisih adalah estimasi arah, bukan data penjualan
persis toko, dan produk "hilang" bisa berarti stok habis/iklan turun,
bukan pasti tutup. Sumber data memakai endpoint pencarian Tokopedia
publik via Panggil — halaman publik panggil.net per 25 Des 2026
menyebut 457 endpoint gratis termasuk harga Tokopedia dan demo
`tokopedia.search` berlabel "8 API · Rp0"; estimator publik kategori
Perbandingan harga Rp4,15/panggilan berhasil. Harga katalog
terautentikasi dan eksekusi live sedang diverifikasi — login
25 Des terhalang Cloudflare Turnstile ("Verifikasi belum tersedia")
sebelum kode masuk diminta, belum ada endpoint yang dieksekusi —
bila laporan gagal dibuat, pembayaran dikembalikan penuh. Hanya data
publik; tidak mengumpulkan data pribadi.
