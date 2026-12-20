# Pantau Harga Pesaing Tokopedia untuk UMKM

Jualan di Tokopedia tapi bingung pasang harga? Jasa ini memetakan harga
produk sejenis dari listing publik: harga terendah–tertinggi, median,
kuartil, posisi harga Anda dibanding pasar, dan rekomendasi rentang
harga jual kompetitif — dalam laporan Bahasa Indonesia yang siap dibaca.

## Yang Anda terima
- Laporan 1 kategori/produk: jumlah listing dianalisis, rentang harga,
  median + Q1/Q3, contoh listing termurah/termahal (nama produk + toko publik)
- Posisi harga Anda: berapa persen pasar yang lebih murah
- Rekomendasi rentang harga jual (sekitar median pasar)
- Opsi pantauan mingguan: laporan ulang tiap minggu, lihat harga pesaing bergerak

## Contoh format laporan (data contoh sintetis, bukan data live)
```
Jumlah listing publik dianalisis: 5
Harga terendah: Rp12.000 | Harga tertinggi: Rp22.000
Median: Rp15.000 | Q1: Rp13.500 | Q3: Rp18.000
Rekomendasi rentang harga jual kompetitif: Rp14.250–Rp15.000
Harga Anda Rp16.000: lebih mahal dari 3 dari 5 listing (60% pasar lebih murah).
```

## Harga
Rp49.000 per laporan 1 kategori, atau Rp149.000/bulan pantauan mingguan
(4 laporan). Order: buka Issue di repo ini, sebut kategori produk + harga
Anda saat ini. Pembayaran QRIS/transfer.

## Batas jujur
Data berasal dari listing publik sesaat; harga bisa berubah, dan belum
termasuk ongkir, promo, voucher, serta fee marketplace. Rekomendasi adalah
patokan pasar, bukan jaminan laku — margin dan biaya Anda tetap penentu.
Sumber data rencana memakai endpoint publik pencarian produk Tokopedia
via Panggil (`tokopedia.search`, tercantum Rp0/permintaan di simulasi
publik panggil.net per 21 Des 2026); kuota gratis dan field hasil aktual
sedang diverifikasi, jadi laporan pertama dikirim setelah sumber data
terkonfirmasi — bila gagal, pembayaran dikembalikan penuh. Tidak
mengumpulkan data pribadi pembeli/penjual; hanya harga listing publik.
