# Audit Ulasan Produk & Toko — Ratingmu Sehat atau Berisiko?

Produk laris tapi rating pelan-pelan turun? Jasa ini mengaudit ulasan
publik 1 produk/toko marketplace: distribusi bintang, persen ulasan
negatif, kata keluhan dan pujian teratas, plus verdict tegas sebelum
Anda scale iklan.

## Yang Anda terima
- Rata-rata rating + distribusi 1–5★ dari ulasan publik yang tampil
- Persen positif (4–5★) vs negatif (1–2★)
- Keluhan teratas (rusak, bocor, lambat, palsu, refund, dst) dari
  ulasan bintang 1–3 dan pujian teratas dari bintang 4–5
- Verdict: SEHAT / CUKUP / BERISIKO / KRITIS + urutan perbaikan

## Contoh format laporan (data contoh sintetis, bukan data live)
```
Produk: CONTOH SINTETIS — Tumbler 500ml · 10 ulasan publik
Rata-rata 3.9/5 · positif (4-5★) 70.0% · negatif (1-2★) 20.0%
Distribusi: 5★ 5 · 4★ 2 · 3★ 1 · 2★ 1 · 1★ 1
Keluhan teratas: kecewa (1x), bocor (1x), rusak (1x), pecah (1x), lama (1x)
Pujian teratas: bagus (2x), cepat (2x), sesuai (2x)
VERDICT: BERISIKO — jangan scale iklan sebelum bereskan keluhan
```

## Harga
Rp29.000 per laporan 1 produk/toko, atau Rp79.000/bulan pantauan
mingguan (4 laporan, produk sama). Order: buka Issue di repo ini,
sebut nama/link produk publiknya. Pembayaran QRIS/transfer.

## Batas jujur
Hanya ulasan publik yang tampil di marketplace saat laporan dibuat;
kata keluhan/pujian terdeteksi dari daftar kata kunci, bukan membaca
maksud tiap ulasan secara sempurna, dan verdict adalah arahan
prioritas, bukan jaminan penjualan. Sumber data memakai endpoint
ulasan Tokopedia publik via Panggil — halaman publik panggil.net per
27 Des 2026 menyebut 457 endpoint gratis termasuk harga Tokopedia,
bagian Tokopedia berlabel "8 API · Rp0" dengan pilihan "Ulasan
produk". Harga katalog terautentikasi dan eksekusi live sedang
diverifikasi — login 27 Des terhalang Cloudflare Turnstile
("Verifikasi belum tersedia. Periksa koneksi Anda dan coba lagi.")
sebelum kode masuk diminta, belum ada endpoint yang dieksekusi —
bila laporan gagal dibuat, pembayaran dikembalikan penuh. Hanya data
publik; tidak mengumpulkan data pribadi.
