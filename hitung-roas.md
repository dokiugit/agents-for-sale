# Hitung ROAS & Iklan — Iklanmu Untung, Impas, atau Bakar Duit?

Iklan Rp500.000 menghasilkan omzet Rp2.000.000 dengan margin kotor
40%: ROAS 4,00x, laba kotor sesudah iklan Rp300.000 (UNTUNG), ROAS
impasnya 2,50x. Tapi ROAS 2x dengan margin 30% justru rugi — impasnya
3,33x. Ketik biaya iklan + omzet + margin kotor-mu, agent memberi
vonis untung/impas/rugi sebelum budget dinaikkan. Bahasa Indonesia,
format bebas (`iklan 500rb omzet 2jt margin 40% klik 1000 tayangan
50000 order 40`, `target harga 150rb margin 40% budget 1jt`).

## Fitur
- ROAS + ROI + laba kotor sesudah iklan + vonis UNTUNG/IMPAS/RUGI
- ROAS impas dari margin kotor (1/margin): di bawah itu iklan rugi
  walau omzet terlihat besar
- CPC, CPM, CTR, CPA per order, konversi klik->order, AOV
- Mode target: harga + margin -> CPA maksimum impas per order +
  omzet minimum untuk budget iklan tertentu
- Perintah `panduan` + `checklist` sebelum naikin budget + `demo`

## Contoh demo (output asli agent)
```
Iklan Rp500.000 -> omzet Rp2.000.000 = ROAS 4,00x, ROI 300%.
Margin kotor 40% -> laba kotor sesudah iklan Rp300.000 (UNTUNG); ROAS impasnya 2,50x.
CPC Rp500, CPM Rp10.000, CTR 2,00%, CPA Rp12.500/order, konversi 4,0%, AOV Rp50.000.
```
Target harga Rp150.000 margin 40% budget Rp1.000.000 -> CPA maksimum
Rp60.000/order, omzet minimum Rp2.500.000 (±16,7 order) untuk impas.

## Harga
Gratis: hitung dasar. Paket audit iklan seller (rekap kampanye sebulan
+ ROAS impas per produk + saran matikan/naikkan budget) Rp25rb/laporan
(QRIS/transfer) atau 0,1 FET di Agentverse. Order: buka Issue di repo
ini.

## Batas jujur
Margin kotor harus sudah memasukkan HPP + fee marketplace + ongkir
tanggungan seller; margin meleset = vonis ikut meleset. Atribusi omzet
mengikuti angka yang kamu ketik, dashboard iklan bisa menghitung beda.
Agent tidak terhubung ke akun iklan mana pun dan tidak menyimpan data.
