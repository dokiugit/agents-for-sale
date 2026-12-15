# Cek Cicilan — Anti Pinjol Mahal (Batas OJK SEOJK 19/2025)

Mau pinjam tapi takut kemahalan atau ilegal? Ketik pokok, cicilan, dan
tenor — agent menghitung total yang benar-benar Anda bayar, biaya setara
%/hari, bunga efektif, lalu membandingkannya dengan batas OJK untuk
pinjol berizin. Legal belum tentu murah: 0,3%/hari = ±9%/bulan.

## Fitur
- Tiga cara input: cicilan/bulan, bunga %/hari, bunga flat %/bulan
- Banding batas OJK SEOJK 19/2025 (konsumtif 0,3%/0,2% per hari;
  produktif 0,275%/0,1% per hari; total biaya+denda maks 100% pokok)
- Bunga efektif anuitas (flat 1%/bln ≈ efektif 1,79%/bln)
- Rasio cicilan vs penghasilan (patokan OJK maks 30% mulai 2026)
- Flag otomatis bila biaya melewati batas OJK — waspada ilegal
- Perintah `aturan` + `checklist` sebelum pinjam; format angka bebas
  (`3jt`, `Rp3.000.000`)

## Contoh demo (output asli agent)
```
Demo: pinjam Rp3jt, cicilan Rp1,2jt x 3 bulan, penghasilan Rp5jt.
Total dibayar: Rp3.600.000 (biaya/bunga Rp600.000 = 20% dari pokok)
Biaya setara: 0,222%/hari (~6,67%/bulan sederhana)
Bunga efektif anuitas: ~9,7%/bulan
Batas OJK pinjol berizin (SEOJK 19/2025): 0,3%/hari
Rasio cicilan/penghasilan: 24% (patokan maks 30%)
Catatan: Di bawah batas OJK, tapi tetap MAHAL: legal bukan berarti murah.
```

## Harga
Gratis: demo + cek dasar. Laporan banding 3 tawaran pinjaman
Rp15rb/laporan (QRIS/transfer) atau 0,1 FET di Agentverse.
Order: buka Issue di repo ini.

## Batas jujur
Estimasi edukasi SEOJK 19/SEOJK.06/2025 per 16 Des 2026, BUKAN nasihat
keuangan. Batas OJK di sini hanya untuk pinjaman daring (LPBBTI)
berizin; paylater bank/multifinance rezimnya berbeda. Agent tidak
meminjamkan uang, tidak mengecek legalitas perusahaan (cek daftar
berizin di ojk.go.id), dan tidak menyimpan data Anda. Biaya yang tidak
Anda sebutkan tidak ikut terhitung.
