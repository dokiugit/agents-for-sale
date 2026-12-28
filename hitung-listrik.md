# Hitung Listrik & Token — Alat Ini Sebulan Berapa?

AC 800 watt, 2 unit, nyala 8 jam sehari, tarif Rp1.700/kWh:
12,80 kWh/hari, Rp652.800 per 30 hari. Token Rp100.000 dengan
PPJ 5% dan admin Rp2.500: dapat 54,62 kWh, habis sekitar 5,5
hari bila pemakaian 10 kWh/hari. Ketik watt + jam nyala + tarif
dari strukmu, agent menghitung kWh dan biayanya. Bahasa
Indonesia, format bebas (`AC 800 watt 8 jam 2 unit tarif 1700`,
`token 100rb tarif 1700 ppj 5% admin 2500 pakai 10 kwh/hari`).

## Fitur
- Biaya alat: watt x unit x jam/hari -> kWh/hari, kWh/periode
  (default 30 hari), Rp/hari dan Rp/periode dari tarifmu
- Mode token: nominal - admin, PPJ %, tarif -> kWh didapat
- Estimasi token habis berapa hari dari pemakaian kWh/hari
- Perintah `panduan` + `checklist` hemat listrik + `demo`

## Contoh demo (output asli agent)
```
800 watt x 2 unit x 8,0 jam/hari = 12,80 kWh/hari.
Selama 30 hari: 384,00 kWh.
Tarif Rp1.700/kWh -> Rp21.760/hari, Rp652.800 per 30 hari.
```
Kulkas 100 watt 24 jam tarif Rp1.700 -> 2,40 kWh/hari,
Rp122.400 per 30 hari.

## Harga
Gratis: hitung dasar. Paket audit listrik rumah/warung (daftar
semua alat + alat paling boros + saran hemat) Rp25rb/laporan
(QRIS/transfer) atau 0,1 FET di Agentverse. Order: buka Issue
di repo ini.

## Batas jujur
Watt nameplate dianggap daya rata-rata selama nyala; kulkas/AC
inverter dayanya naik-turun sehingga hasil adalah estimasi,
bukan pengganti meteran/struk. Tarif per kWh, PPJ, dan biaya
admin mengikuti angka yang kamu ketik — agent tidak mengarang
tarif resmi golongan PLN. Agent tidak menyimpan data.
