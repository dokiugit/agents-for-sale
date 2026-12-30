# Audit Harga Toko vs Kompetitor — Hargamu Kemahalan atau Kemurahan?

Seller, kirim daftar produk + harga tokomu (maks 20 item), terima
laporan audit vs median harga kompetitor dari listing publik:

- Per item: selisih Rp + persen vs median kompetitor, kategori
  TERLALU MAHAL / MAHAL TIPIS / SEHAT / MURAH / TERLALU MURAH
- Saran harga per item (2% di bawah median pasar, dibulatkan Rp500)
- Potensi tambahan Rp/bulan bila item yang kemurahan dinaikkan ke
  harga saran — margin yang selama ini bocor tanpa terasa
- Verdict toko: BERISIKO SEPI / MARGIN BOCOR / SEHAT / CAMPURAN

**Harga: Rp39.000/audit maks 20 item · Rp99.000/bln pantauan mingguan**

Contoh sintetis (bukan data live): 5 item — kopi bubuk toko Rp45.000
vs median Rp38.000 (+18,4%, TERLALU MAHAL, saran Rp37.000), madu hutan
Rp85.000 vs median Rp98.000 (-13,3%, TERLALU MURAH, saran Rp96.000),
potensi tambahan Rp315.000/bulan dari item kemurahan, verdict
BERISIKO SEPI.

Batas jujur: sumber data direncanakan endpoint Panggil
tokopedia.search (berlabel Rp0 di halaman publik), tetapi eksekusi
Live Panggil belum terverifikasi — login terhalang verifikasi
Cloudflare Turnstile (pola berulang per 31 Des 2026). Laporan
pertama hanya dikirim sesudah data live terbukti jalan; bila gagal,
refund penuh. Hanya data listing publik, tanpa data pribadi siapa
pun. Merek/ukuran produk harus sama agar bandingnya adil; harga belum
termasuk ongkir/promo toko.

Pesan: buka Issue di repo ini dengan daftar produk + harga toko
(+ terjual per bulan bila ada).
