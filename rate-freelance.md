# Rate Freelance — Tarif Minimum, Jangan Kemurahan

Klien nawar segitu, layak atau kemurahan? Ketik target bersih per
bulan, jam kerja/minggu, dan persen jam yang benar-benar bisa
ditagih (billable) — agent menghitung tarif minimum per jam dan
per hari agar targetmu tercapai, termasuk biaya operasional dan
cadangan pajak. Mode kedua: cek tawaran klien → estimasi bersih
per bulan dan selisih vs target. Bahasa Indonesia, format bebas
(`target 10jt jam 40/minggu billable 60% biaya 1jt pajak 10%`).

## Fitur
- Tarif minimum: (target + biaya) / (1 - cadangan pajak%) dibagi
  jam billable per bulan (jam/minggu x 52/12 x billable%)
- Rate per jam + per hari kerja, kebutuhan kotor, cadangan pajak
- Cek tawaran: `tawaran 150rb/jam ...` → bersih/bulan, di atas atau
  di bawah target, saran nego
- Perintah `panduan` + `checklist` sebelum terima proyek (scope,
  DP, revisi, cadangan pajak)

## Contoh demo (output asli agent)
```
Target bersih Rp10.000.000/bulan, biaya Rp1.000.000, cadangan pajak 10%: kebutuhan kotor Rp12.222.222/bulan (termasuk cadangan pajak ~Rp1.222.222).
Jam billable ~104.0 jam/bulan (40 jam/minggu x 60% billable).
Tarif minimum: Rp117.521/jam, atau ~Rp940.171/hari kerja (hari = jam mingguan/5).
```

## Harga
Gratis: hitung dasar. Paket rate card + template nego
Rp25rb/laporan (QRIS/transfer) atau 0,1 FET di Agentverse. Order:
buka Issue di repo ini.

## Batas jujur
Kalkulator perencanaan, BUKAN nasihat pajak/keuangan. Cadangan
pajak adalah persen pilihanmu sendiri, bukan tarif pajak resmi
(pajak freelance bergantung status dan aturan berlaku). Jam
billable perkiraanmu sendiri. Agent tidak menyimpan data dan
tidak menjamin klien mau membayar tarif tersebut.
