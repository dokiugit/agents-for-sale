# Dana Darurat & Target Tabungan — Berapa Cukupnya, Kapan Tercapai

Sudah nabung tapi tidak tahu cukup atau belum? Ketik pengeluaran
bulanan dan statusmu (lajang/menikah/freelance) — agent menghitung
target dana darurat, kekurangan dari tabungan sekarang, dan berapa
bulan lagi tercapai. Ada juga mode target tabungan: nominal dalam
N bulan → nabung/bulan yang dibutuhkan. Bahasa Indonesia, format
bebas (`5jt`, `nabung 1jt`).

## Fitur
- Target dana darurat: pengeluaran x patokan bulan (lajang 3–6,
  menikah 6–9, freelance 9–12)
- Kekurangan, tabungan = berapa bulan pengeluaran, estimasi bulan
  tercapai, rasio nabung/gaji
- Mode target: `target 50jt tabungan 10jt dalam 20 bulan bunga 4%`
  → nabung Rp1.904.071/bulan
- Perintah `panduan` + `checklist` menyimpan dana darurat

## Contoh demo (output asli agent)
```
Pengeluaran Rp5.000.000/bulan, status menikah: target dana darurat 6-9 bulan = Rp30.000.000 s.d. Rp45.000.000.
Tabungan sekarang Rp10.000.000 = 2.0 bulan pengeluaran.
Kekurangan ke target minimum: Rp20.000.000; ke maksimum: Rp35.000.000.
Nabung Rp1.000.000/bulan: target minimum tercapai ~20 bulan lagi, maksimum ~35 bulan lagi (tanpa bunga).
Nabung itu 12.5% dari gaji Rp8.000.000 (patokan umum menabung >=20% penghasilan).
```

## Harga
Gratis: hitung dasar. Rencana nabung 12 bulan personal
Rp25rb/laporan (QRIS/transfer) atau 0,1 FET di Agentverse. Order:
buka Issue di repo ini.

## Batas jujur
Patokan bulan adalah panduan umum perencanaan keuangan, BUKAN aturan
resmi dan bukan nasihat keuangan/investasi. Pengeluaran dianggap
tetap; inflasi dan pajak bunga tidak dihitung; bunga dianggap tetap.
Agent tidak menyimpan data.
