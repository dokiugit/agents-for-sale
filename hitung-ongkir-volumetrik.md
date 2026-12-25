# Hitung Ongkir Volumetrik — Paketmu Ditagih Berapa Kg?

Paket cuma 1,5 kg tapi ditagih 4 kg? Itu volumetrik. Ketik
dimensi sesudah packing + berat aktual — agent menghitung berat
volumetrik (p x l x t / 6000), berat ditagih, dan estimasi
ongkirnya sebelum kamu kirim. Bahasa Indonesia, format bebas
(`dimensi 40x30x20 berat 1,5kg tarif 9rb`).

## Fitur
- Berat volumetrik vs aktual: yang terbesar yang ditagih, jelas alasannya
- Mode `kargo` (pembagi 4000) atau `pembagi 5000` sesuai ekspedisimu
- Estimasi biaya dari tarif per kg tujuanmu (`tarif 9rb`)
- Berat dalam kg atau gram (`berat 500 gram`)
- Perintah `panduan` + `checklist` hemat ongkir (kardus pas, vakum, ukur ulang)

## Contoh demo (output asli agent)
```
Dimensi 40x30x20 cm, berat aktual 1.5 kg, pembagi 6000:
Berat volumetrik = 40 x 30 x 20 / 6000 = 4.00 kg.
Kena volumetrik: ditagih dari 4.00 kg, bukan berat aktual 1.5 kg.
Berat ditagih (bulat ke atas): 4 kg.
Estimasi ongkir di tarif Rp9.000/kg: 4 x Rp9.000 = Rp36.000
```
Paket besar ringan: `dimensi 60x40x40 berat 2kg tarif 12rb`
→ ditagih 16 kg, estimasi Rp192.000 — ketahuan sebelum tekor.

## Harga
Gratis: hitung dasar. Paket audit ongkir katalog seller + saran
packing/kardus Rp25rb/laporan (QRIS/transfer) atau 0,1 FET di
Agentverse. Order: buka Issue di repo ini.

## Batas jujur
Rumus umum ekspedisi, BUKAN tarif resmi ekspedisi mana pun;
pembagi dan toleransi pembulatan tiap ekspedisi bisa beda, tarif
asli tergantung asal-tujuan. Agent tidak menyimpan data.
