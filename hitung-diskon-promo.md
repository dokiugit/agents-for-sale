# Hitung Diskon Promo — 50%+20% Itu Bukan 70%

Diskon 50%+20% dari Rp200.000 itu bayarnya Rp80.000 (efektif
60%), bukan Rp60.000. Ketik harga + diskon bertingkat, voucher,
dan cashback — agent menghitung harga bayar sebenarnya langkah
demi langkah, dan untuk seller: margin sesudah promo dari modal.
Bahasa Indonesia, format bebas
(`harga 200rb diskon 50%+20% modal 70rb`).

## Fitur
- Diskon bertingkat dari sisa harga, tiap langkah ditampilkan
- Voucher persen/nominal dengan cap (`voucher 10% maks 20rb`)
- Cashback ber-cap, dilaporkan terpisah — bukan potongan kasir
- Cek margin seller (`modal 70rb` → margin Rp + %, untung/rugi)
- Perintah `panduan` + `checklist` promo seller tidak tekor

## Contoh demo (output asli agent)
```
Harga awal Rp200.000:
Diskon 50%: -Rp100.000 -> Rp100.000.
Diskon 20%: -Rp20.000 -> Rp80.000.
Bayar: Rp80.000 (hemat Rp120.000, diskon efektif 60.0%)
Modal Rp70.000: margin Rp10.000 (12.5% dari harga bayar) — masih untung.
```
Voucher+cashback: `harga 500rb diskon 30% voucher 10% maks 20rb
cashback 5% maks 10rb` → bayar Rp330.000, cashback Rp10.000,
biaya efektif Rp320.000.

## Harga
Gratis: hitung dasar. Paket audit promo seller (cek margin semua
produk promo + saran cap voucher) Rp25rb/laporan (QRIS/transfer)
atau 0,1 FET di Agentverse. Order: buka Issue di repo ini.

## Batas jujur
Aritmetika dari angka yang kamu ketik; syarat promo tiap
marketplace/toko (minimum belanja, kuota, produk tertentu,
urutan voucher) bisa berbeda dan tidak dicek agent ini.
Agent tidak menyimpan data.
