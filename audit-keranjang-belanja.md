# Audit Keranjang Belanja Bulanan — Belanjaanmu Seboros Apa?

Kirim daftar belanja bulananmu (item, qty, harga yang biasa kamu bayar),
terima laporan audit vs harga pasar publik (median + termurah listing):

- Total keranjang versi kamu vs versi median pasar vs versi termurah pasar
- Selisih per item (Rp + persen) dan item paling boros — yang paling
  layak dipindah tempat belinya duluan
- Potensi hemat sebulan + setahun, dua skenario: cukup ke harga median
  pasar, atau sekalian ke harga termurah pasar
- Verdict jelas: HEMAT (selisih vs median ≤2%) / BOROS TIPIS (>2%–10%) /
  BOROS BANGET (>10%)

**Harga: Rp29.000/audit maks 20 item · Rp59.000 paket 3 bulan**
(audit ulang tiap bulan, kelihatan tren boros/hematnya).

Contoh sintetis (bukan data live): 7 item sembako/rumah tangga — total
kamu Rp421.000 vs median pasar Rp389.000 vs termurah pasar Rp362.500,
selisih +Rp32.000 (+8,2%), item paling boros telur ayam 1 kg x3
(+Rp7.500 dari median), potensi hemat Rp58.500/bulan atau
Rp702.000/tahun bila pindah ke harga termurah, verdict BOROS TIPIS.
Satu item justru sudah hemat: kopi bubuk 200 gram, Rp2.000 di bawah
median — toko langganannya jangan diganti.

Batas jujur: sumber data direncanakan endpoint Panggil tokopedia.search
(berlabel Rp0) + shopping.search (Rp4,15/permintaan) di halaman publik
29 Des 2026, tetapi eksekusi Live Panggil belum terverifikasi — login
terhalang verifikasi Cloudflare Turnstile per 29 Des 2026. Laporan
pertama hanya dikirim sesudah data live terbukti jalan; bila gagal,
refund penuh. Hanya data listing publik, tanpa data pribadi siapa pun.
Harga pasar belum termasuk ongkir/biaya antar, dan merek/ukuran item
harus sama agar bandingnya adil.

Pesan: buka Issue di repo ini dengan daftar belanja bulanannya
(item + qty + harga yang biasa dibayar).
