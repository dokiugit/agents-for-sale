# Skor Peluang Reseller — Modal Supplier vs Harga Pasar, Layak Digas atau Skip?

Dapat tawaran modal dari supplier tapi ragu harga pasarnya masih
meninggalkan margin? Jasa ini membandingkan harga modal Anda dengan
snapshot hasil pencarian marketplace publik untuk 1 kata kunci produk
dan memberi skor peluang 0–100 plus verdict tegas: LAYAK DIGAS,
HATI-HATI, atau SKIP.

## Yang Anda terima
- Harga pasar kompetitor unik (deduplikasi): minimum, kuartil bawah
  (Q1), median, maksimum + total terjual sebagaimana tampil
- Margin bersih per unit sesudah fee marketplace pada harga median
  dan pada Q1 (skenario perang harga), dalam rupiah dan persen
- Harga jual saran untuk margin bersih target Anda (default 20%)
- Skor 0–100 dari 3 faktor: margin di median (50), permintaan dari
  total terjual tampil (30), kepadatan kompetitor (20)

## Contoh format laporan (data contoh sintetis, bukan data live)
```
Kompetitor unik: 6 · total terjual tampil ±8.250
Harga pasar: min Rp39.000 · Q1 Rp45.000 · median Rp58.500 · maks Rp89.000
Modal Rp28.000 + fee 8% → margin bersih di median Rp25.820 (44,1%), di Q1 Rp13.400
Harga jual saran (margin bersih 20%): Rp38.889
SKOR 86/100 — LAYAK DIGAS
```

## Harga
Rp35.000 per laporan 1 kata kunci + 1 harga modal, atau
Rp89.000/bulan pantauan mingguan (4 laporan, kata kunci sama, modal
boleh diperbarui). Order: buka Issue di repo ini, sebut kata kunci
produk + harga modal per unit + fee marketplace bila tahu.
Pembayaran QRIS/transfer.

## Batas jujur
Data berasal dari hasil pencarian marketplace publik sesaat; angka
terjual sebagaimana tampil di marketplace (sering dibulatkan, mis.
"2,1rb") sehingga skor permintaan adalah estimasi arah, bukan data
penjualan persis toko, dan skor bukan jaminan laku — ongkir, iklan,
retur, dan kualitas supplier di luar hitungan kecuali Anda sebutkan
sebagai biaya lain. Sumber data memakai endpoint pencarian Tokopedia
publik via Panggil — halaman publik panggil.net per 26 Des 2026
menyebut 457 endpoint gratis termasuk harga Tokopedia dan contoh
`tokopedia.search` berlabel "8 API · Rp0". Harga katalog
terautentikasi dan eksekusi live sedang diverifikasi — login
26 Des terhalang Cloudflare Turnstile ("Verifikasi belum tersedia")
sebelum kode masuk diminta, belum ada endpoint yang dieksekusi —
bila laporan gagal dibuat, pembayaran dikembalikan penuh. Hanya data
publik; tidak mengumpulkan data pribadi.
