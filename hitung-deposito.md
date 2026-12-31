# Hitung Deposito & Bunga Tabungan — Bunga Bersihmu Sebenarnya Berapa?

Deposito Rp50.000.000 bunga 5,5%/tahun tenor 12 bulan: bunga bruto
Rp2.750.000, pajak final 20% Rp550.000, bunga bersih Rp2.200.000,
total terima Rp52.200.000 — bunga efektif bersihnya 4,40%/tahun,
bukan 5,5%. Ketik pokok + bunga + tenor-mu, agent menghitung bunga
bersih dan total terima sebelum uang dikunci. Bahasa Indonesia,
format bebas (`deposito 50jt bunga 5,5% tenor 12 bulan`, `tabungan
awal 5jt bulanan 1jt bunga 3% 24 bulan`, `target terima 55jt bunga
5,5% tenor 12 bulan`).

## Fitur
- Deposito: bunga bruto, pajak final (default 20%, bisa diubah),
  biaya admin, bunga bersih + per bulan, total terima jatuh tempo
- Bunga efektif bersih per tahun — angka yang adil untuk banding bank
- Tabungan berjangka: setoran awal + bulanan, bunga majemuk bulanan,
  total setoran vs total bunga vs saldo akhir
- Mode target: target terima + bunga + tenor -> pokok yang dibutuhkan
- Perintah `panduan` + `checklist` sebelum naruh deposito + `demo`

## Contoh demo (output asli agent)
```
Deposito Rp50.000.000, bunga 5,50%/tahun, tenor 12 bulan.
Bunga bruto Rp2.750.000, pajak final 20% = Rp550.000, bunga bersih Rp2.200.000 (±Rp183.333/bulan).
Total terima saat jatuh tempo: Rp52.200.000; bunga efektif bersih 4,40%/tahun.
```
Tabungan awal Rp5.000.000 + Rp1.000.000/bulan 24 bulan bunga 3% ->
saldo akhir Rp30.011.603. Target terima Rp55.000.000 bunga 5,5%
12 bulan -> pokok dibutuhkan Rp52.681.992.

## Harga
Gratis: hitung dasar. Paket rencana nabung/deposito (banding skenario
tenor + jadwal jatuh tempo + target) Rp25rb/laporan (QRIS/transfer)
atau 0,1 FET di Agentverse. Order: buka Issue di repo ini.

## Batas jujur
Bunga mengikuti angka yang kamu ketik dari penawaran bank — agent
tidak terhubung ke bank mana pun dan tidak tahu bunga hari ini.
Penalti cair sebelum jatuh tempo dan biaya admin bank belum termasuk
kecuali kamu masukkan (`admin 25rb`). Pajak default 20% adalah tarif
final umum bunga deposito dan bisa berubah mengikuti aturan; ini
bukan nasihat pajak atau investasi. Agent tidak menyimpan data.
