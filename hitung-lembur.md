# Hitung Lembur — Upah Lembur PP 35/2021

Lemburmu dibayar bener nggak? Ketik gaji sebulan dan jam lembur —
agent menghitung hak upah lemburmu menurut PP 35/2021: upah sejam
1/173 x upah sebulan, hari kerja jam pertama 1,5x lalu 2x, hari
istirahat/libur 2x/3x/4x untuk sistem 5 dan 6 hari kerja.
Bahasa Indonesia, format bebas (`gaji 6jt lembur 3 jam`).

## Fitur
- Hari kerja: 1,5x jam pertama, 2x jam berikutnya
- Hari istirahat/libur: 2x/3x/4x (tier 5 hari kerja: jam 1-8,
  ke-9, ke-10-11; 6 hari kerja: jam 1-7, ke-8, ke-9-10)
- Estimasi sebulan (`20 hari sebulan`) + peringatan batas
  4 jam/hari & 18 jam/minggu
- Perintah `panduan` + `checklist` cek slip gaji

## Contoh demo (output asli agent)
```
Upah Rp6.000.000/bulan -> upah sejam 1/173 x upah = Rp34.682.
Lembur 3 jam di hari kerja biasa: jam pertama 1,5x, jam berikutnya 2x upah sejam; total pengali 5.5x.
Upah lembur hari itu: Rp190.751.
```
Hari libur: `gaji 6jt lembur 9 jam hari libur 5 hari kerja`
→ Rp658.960.

## Harga
Gratis: hitung dasar. Paket rekap lembur sebulan + template
protes slip gaji Rp25rb/laporan (QRIS/transfer) atau 0,1 FET di
Agentverse. Order: buka Issue di repo ini.

## Batas jujur
Kalkulator PP 35/2021, BUKAN nasihat hukum/ketenagakerjaan.
Dasar upah sesuai angka yang kamu ketik (upah pokok + tunjangan
tetap, atau 75% dari total upah bila jumlah itu <75% total);
PKB/perjanjian kerjamu bisa mengatur lebih baik dari minimum
ini. Agent tidak menyimpan data.
