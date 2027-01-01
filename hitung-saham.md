# Hitung Saham — Average, Harga Impas, Untung Bersih

Beli saham Rp1.000 x 10 lot, jual Rp1.200: nilai jual Rp1.200.000,
tetapi sesudah fee jual 0,25% (Rp3.000) dan pajak final 0,1%
(Rp1.200) terima bersihnya Rp1.195.800 — untung bersih Rp194.300
dari modal Rp1.001.500 (19,40%). Harga impasnya pun bukan Rp1.000,
melainkan ±Rp1.005/lembar. Ketik harga + lot-mu, agent menghitung
modal, impas, dan untung bersih sebelum kamu jual atau average
down. Bahasa Indonesia, format bebas (`beli 1000 10 lot jual 1200`,
`average lama 1000 10 lot tambah 800 10 lot`, `target beli 1000 10
lot untung 10%`).

## Fitur
- Modal beli sesudah fee + harga impas jual sesudah fee jual + pajak
- Terima bersih, untung/rugi bersih, return % dari modal
- Average: harga rata-rata gabungan, modal total, impas gabungan
- Target: harga jual minimum untuk target untung % sesudah potongan
- Fee beli/jual + pajak bisa diubah sesuai sekuritasmu
- Perintah `panduan` + `checklist` sebelum average down + `demo`

## Contoh demo (output asli agent)
```
Beli Rp1.000 x 10 lot (1.000 lembar) = Rp1.000.000 + fee beli 0,15% Rp1.500; modal total Rp1.001.500.
Harga impas jual: Rp1.005/lembar (sesudah fee jual 0,25% + pajak 0,10%).
Jual Rp1.200 = Rp1.200.000 - fee jual Rp3.000 - pajak Rp1.200; terima bersih Rp1.195.800.
Untung bersih Rp194.300 (19,40% dari modal).
```
Average lama Rp1.000 x 10 lot + tambah Rp800 x 10 lot → rata-rata
Rp900/lembar, modal Rp1.802.700, impas ±Rp905. Target untung 10%
dari beli Rp1.000 x 10 lot → harga jual minimum Rp1.106/lembar.

## Harga
Gratis: hitung dasar. Paket rekap portofolio (average + impas +
target banyak saham sekaligus) Rp25rb/laporan (QRIS/transfer) atau
0,1 FET di Agentverse. Order: buka Issue di repo ini.

## Batas jujur
Fee default beli 0,15% / jual 0,25% hanya contoh umum — fee tiap
sekuritas dan jenis akun beda, ubah sendiri (`fee beli 0,15% fee
jual 0,25%`). Pajak default 0,1% adalah tarif final umum penjualan
saham di bursa dan bisa berubah. Agent tidak terhubung ke
bursa/sekuritas mana pun, tidak tahu harga hari ini, tidak
memperhitungkan fraksi harga (tick size) dan antrean jual, dan ini
bukan nasihat investasi atau rekomendasi saham. Agent tidak
menyimpan data.
