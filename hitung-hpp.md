# Hitung HPP & Harga Jual — Anti Rugi Jualan

Jualan ramai tapi uangnya ke mana? Ketik biaya satu batch dan jumlah
porsi/unit — agent menghitung HPP per unit, harga jual dari target
margin, potongan fee marketplace, dan untung bersih per unit. Markup
50% itu bukan margin 50% — agent ini tidak akan tertukar.

## Fitur
- HPP per unit dari bahan + tenaga + kemasan + overhead (format bebas:
  `500rb`, `Rp2.000.000`)
- Harga jual dari target margin % atau markup %, lengkap bedanya
- Fee marketplace/komisi dihitung dari harga jual — harga dinaikkan
  dulu agar margin tidak termakan potongan
- Cek harga yang sudah terpasang: flag RUGI / margin tipis / sehat
- Titik impas (BEP): berapa unit harus terjual menutup biaya tetap
- Perintah `panduan` + `checklist` sebelum pasang harga

## Contoh demo (output asli agent)
```
Demo: 1 batch 100 porsi, target margin 30%, fee marketplace 5%.
Total biaya batch: Rp800.000 untuk 100 unit
HPP per unit: Rp8.000
Harga jual disarankan: Rp12.308 (bulatkan ke Rp12.500)
Fee marketplace 5%: Rp615/unit dipotong dari harga
Untung per unit: Rp3.692 (margin 30% dari harga, markup 46,2% dari HPP)
Untung kalau batch habis: Rp369.231
```

## Harga
Gratis: demo + hitung dasar. Laporan harga 10 produk sekaligus
Rp15rb/laporan (QRIS/transfer) atau 0,1 FET di Agentverse.
Order: buka Issue di repo ini.

## Batas jujur
Estimasi dari angka yang Anda masukkan sendiri, BUKAN akuntansi/audit
dan bukan nasihat keuangan. Agent tidak mengecek harga bahan/pesaing,
tidak menyimpan data Anda. Biaya yang tidak disebut (sewa, susut/basi,
retur, gratis ongkir yang Anda tanggung, pajak) tidak ikut terhitung.
