# Kelola Stok — Kapan Harus Pesan Lagi?

Stok 120, jual 15/hari, supplier datang 4 hari lagi: titik
pesan ulangnya 90 unit — stokmu cukup 8 hari, pesan lagi dalam
2 hari, saran pesan 420 unit untuk target 30 hari. Ketik stok +
penjualan per hari + lead time, agent menghitung titik pesan
ulang, stok aman, status AMAN / PESAN SEKARANG / KRITIS, dan
saran jumlah pesan. Bahasa Indonesia, format bebas
(`stok 120 jual 15/hari lead time 4 hari stok aman 2 hari
target 30 hari`).

## Fitur
- Titik pesan ulang (reorder point) + stok aman (hari atau unit)
- Stok cukup berapa hari + proyeksi stok saat barang datang
- Status AMAN / PESAN SEKARANG / KRITIS + pesan lagi dalam
  berapa hari
- Saran jumlah pesan untuk target hari stok
- EOQ bila biaya pesan + biaya simpan disebutkan
  (`biaya pesan 50rb biaya simpan 2000`)
- Perintah `panduan` + `checklist` stok tidak kehabisan/numpuk

## Contoh demo (output asli agent)
```
Stok 120 unit, jual 15/hari: cukup 8 hari.
Stok aman 30 unit; titik pesan ulang 90 unit (jual/hari x lead time 4 hari + stok aman).
Status: AMAN — pesan lagi dalam 2 hari, saat stok turun ke 90 unit.
Saran jumlah pesan: 420 unit (cukup target 30 hari sejak barang datang + stok aman).
```
Kritis: `stok 25 jual 15/hari lead time 4 hari stok aman 30
unit` → KRITIS, proyeksi stok saat barang datang -35 unit
(kehabisan sebelum barang datang).

## Harga
Gratis: hitung dasar. Paket audit stok katalog (titik pesan
ulang semua SKU + jadwal pesan) Rp25rb/laporan (QRIS/transfer)
atau 0,1 FET di Agentverse. Order: buka Issue di repo ini.

## Batas jujur
Aritmetika dari angka yang kamu ketik; penjualan harian
dianggap rata — lonjakan musiman/promo, barang
rusak/kedaluwarsa, dan supplier telat di luar lead time yang
disebutkan tidak diprediksi agent ini. Agent tidak menyimpan
data.
