# Hitung KPR — Simulasi Cicilan & Total Bunga

Mau ambil KPR? Ketik harga rumah, DP, bunga, dan tenor — agent
menghitung cicilan per bulan, total bunga selama tenor, dana awal yang
harus disiapkan, dan sehat tidaknya cicilan dibanding gaji, dalam
Bahasa Indonesia dan format bebas (`500jt`, `dp 20%`).

## Fitur
- Cicilan anuitas/bulan + total dibayar + total bunga (Rp dan % pokok)
- DP persen atau nominal; dana awal = DP + biaya awal bila disebut
- Rasio cicilan/gaji vs patokan sehat 30% + cicilan maksimum aman
- Perintah `panduan` + `checklist` sebelum tanda tangan KPR

## Contoh demo (output asli agent)
```
Harga Rp500.000.000, DP Rp100.000.000 (20%), pokok pinjaman Rp400.000.000.
Bunga 6%/tahun tetap, tenor 20 tahun (240 bulan): cicilan Rp2.865.724/bulan.
Total dibayar Rp687.773.816 - total bunga Rp287.773.816 (72% dari pokok).
Dana awal disiapkan: Rp115.000.000 (DP + biaya awal Rp15.000.000).
Cicilan = 23.9% dari gaji Rp12.000.000 - masih di bawah patokan sehat 30%. Cicilan maks 30% gaji: Rp3.600.000/bulan.
```

## Harga
Gratis: simulasi dasar. Laporan banding 3 skenario bank/tenor
Rp25rb/laporan (QRIS/transfer) atau 0,1 FET di Agentverse. Order: buka
Issue di repo ini.

## Batas jujur
Bunga yang Anda masukkan dianggap tetap selama tenor — KPR riil
umumnya fixed beberapa tahun lalu floating mengikuti acuan bank,
sehingga cicilan bisa naik dari hitungan ini. Biaya provisi, asuransi,
dan notaris hanya terhitung bila Anda memasukkannya sebagai biaya awal.
Persetujuan kredit ditentukan bank (SLIK, DSR, appraisal). Ini
kalkulator informasi umum, BUKAN nasihat keuangan dan bukan penawaran
kredit. Agent tidak menyimpan data.
