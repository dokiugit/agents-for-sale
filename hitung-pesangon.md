# Hitung Pesangon PHK — PP 35/2021

Di-PHK atau kontrak habis? Ketik upah dan masa kerjamu — agent
menghitung uang pesangon, UPMK, dan total hakmu sesuai tabel
PP 35/2021 Pasal 40, dalam Bahasa Indonesia dan format bebas
(`6jt`, `5jt`).

## Fitur
- Karyawan tetap: uang pesangon (maks 9 bulan upah) x pengali alasan
  PHK + UPMK (mulai 3 tahun, maks 10 bulan) + penggantian hak
- Tanpa pengali: skenario 0,5x dan 1x ditampilkan, tidak ditebak
- Karyawan kontrak (PKWT): kompensasi = masa kerja/12 x upah
- Perintah `panduan` + `checklist` sebelum tanda tangan surat PHK

## Contoh demo (output asli agent)
```
Masa kerja 7 tahun, upah Rp6.000.000/bulan (tabel PP 35/2021 Pasal 40).
Pengali 1x: uang pesangon 8 bulan x Rp6.000.000 x 1 = Rp48.000.000; UPMK 3 bulan x Rp6.000.000 = Rp18.000.000; penggantian hak Rp2.000.000. TOTAL Rp68.000.000.

Uang kompensasi PKWT: 18/12 x Rp5.000.000 = Rp7.500.000 (PP 35/2021 Pasal 15-16, dibayar saat kontrak berakhir; masa kerja minimal 1 bulan).
```

## Harga
Gratis: cek dasar. Laporan hitung lengkap + banding tawaran perusahaan
Rp15rb/laporan (QRIS/transfer) atau 0,1 FET di Agentverse. Order: buka
Issue di repo ini.

## Batas jujur
Kalkulator dari angka yang Anda masukkan sendiri. Pengali pesangon
ditentukan alasan PHK (PP 35/2021 Pasal 41-57) dan tidak ditebak
agent. Upah = pokok + tunjangan tetap. PKB/perjanjian kerja bisa
lebih besar — yang lebih besar yang berlaku. Ini BUKAN nasihat hukum;
untuk sengketa hubungi Disnaker/serikat/LBH. Agent tidak menyimpan data.
