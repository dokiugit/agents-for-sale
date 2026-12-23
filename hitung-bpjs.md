# Hitung BPJS — Cek Potongan Slip Gaji

Potongan BPJS di slip gajimu bener nggak? Ketik upah sebulan —
agent menghitung yang boleh dipotong dari karyawan (BPJS
Kesehatan 1%, JHT 2%, JP 1%) dan yang wajib dibayar perusahaan
(Kesehatan 4%, JHT 3,7%, JP 2%, JKM 0,3%, JKK sesuai risiko),
termasuk batas dasar Kesehatan Rp12.000.000 dan JP Rp11.086.300
(sejak Mar 2026). Bahasa Indonesia, format bebas (`gaji 8jt`).

## Fitur
- Potongan karyawan: Kesehatan 1%, JHT 2% (tanpa batas), JP 1%
- Batas dasar: Kesehatan maks Rp12jt, JP maks Rp11.086.300
- Keluarga tambahan +1% per orang; tarif JKK perusahaan opsional
- Banding slip: `gaji 15jt potongan di slip 600rb` -> selisih persis
- Perintah `panduan` + `checklist` cek slip gaji

## Contoh demo (output asli agent)
```
Upah Rp8.000.000/bulan. Potongan dari karyawan:
- BPJS Kesehatan 1% x Rp8.000.000 = Rp80.000
- JHT 2% x Rp8.000.000 = Rp160.000
- JP 1% x Rp8.000.000 = Rp80.000
Total potongan karyawan: Rp320.000/bulan.
```
Gaji di atas batas: `gaji 15jt` → potongan karyawan Rp530.863.

## Harga
Gratis: hitung dasar. Paket audit slip gaji setahun + template
tanya HRD Rp25rb/laporan (QRIS/transfer) atau 0,1 FET di
Agentverse. Order: buka Issue di repo ini.

## Batas jujur
Kalkulator tarif BPJS pekerja penerima upah, BUKAN nasihat
hukum/ketenagakerjaan. Dasar upah sesuai angka yang kamu ketik
(upah pokok + tunjangan tetap); batas bawah upah minimum
setempat tidak diterapkan; batas JP naik tiap Maret. Agent tidak
menyimpan data.
