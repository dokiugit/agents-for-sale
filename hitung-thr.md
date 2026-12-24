# Hitung THR — THR Keagamaanmu Seharusnya Berapa?

Baru kerja 7 bulan, THR-nya berapa? Ketik gaji + masa kerja —
agent menghitung hak THR keagamaanmu menurut Permenaker 6/2016 +
PP 36/2021: masa kerja 12 bulan ke atas THR penuh 1 bulan upah,
1 s.d. kurang dari 12 bulan proporsional (masa kerja/12 x upah),
termasuk karyawan kontrak (PKWT). Bahasa Indonesia, format
bebas (`gaji 6jt masa kerja 7 bulan`).

## Fitur
- THR penuh vs proporsional otomatis dari masa kerja
- Banding yang diterima: `... diterima 3jt` -> selisih persis
- Mode `telat`: denda keterlambatan 5% + total kewajiban perusahaan
- Pekerja harian lepas: ketik rata-rata upah sebulan sebagai gaji
- Perintah `panduan` + `checklist` hak THR (H-7, tidak boleh dicicil, lapor Posko THR)

## Contoh demo (output asli agent)
```
Upah Rp6.000.000/bulan, masa kerja 7 bulan: THR proporsional 7/12 x Rp6.000.000 = Rp3.500.000.
Wajib dibayar penuh paling lambat H-7 hari raya, tidak boleh dicicil.
```
Masa kerja 3 tahun + telat: `gaji 6jt masa kerja 3 tahun telat`
→ THR Rp6.000.000 + denda Rp300.000 = Rp6.300.000.

## Harga
Gratis: hitung dasar. Paket audit THR satu perusahaan + template
surat ke HRD/Disnaker Rp25rb/laporan (QRIS/transfer) atau 0,1 FET
di Agentverse. Order: buka Issue di repo ini.

## Batas jujur
Kalkulator rumus THR pekerja perusahaan, BUKAN nasihat hukum.
THR ASN/TNI/Polri/pensiunan diatur aturan tersendiri dan tidak
dihitung; PPh 21 atas THR tidak dihitung. Agent tidak menyimpan data.
