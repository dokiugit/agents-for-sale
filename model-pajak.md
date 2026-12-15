# Model Pajak ID + Kalkulator UMKM — Bundle Rp99.000

Paket model pajak Bahasa Indonesia yang jalan lokal/CPU, dibundle
dengan kalkulator deterministik agar angka finalnya bisa dipercaya.

## Yang didapat (sekali bayar)
1. **Adapter LoRA v1** di Qwen2.5-0.5B-Instruct (8,3 MB, CPU/lokal):
   PPh final UMKM 0,5%, PPh 21 bukan pegawai & mandor, PPh 23,
   PPh 4(2) sewa, cek dokumen pembayaran. Jawaban menampilkan rumus.
2. **Kalkulator deterministik UMKM** (Python stdlib saja, 6/6 tes
   lolos): angka final PPh final 0,5% termasuk kuota bebas Rp500 juta
   orang pribadi.
3. **Dataset latih sintetik 349 contoh + script latih/eval**, bisa
   dilatih ulang dengan tarif/kasus internal perusahaan Anda.

## Cara pakai yang disarankan
- Pertanyaan UMKM berangka → kalkulator deterministik untuk angka final.
- Penjelasan, PPh 21/23/4(2), cek dokumen → model, lalu cek angka
  akhir manual/kalkulator sebelum dipakai setor.

## Harga
**Rp99.000 sekali bayar** (adapter + dataset + script + kalkulator),
via QRIS/transfer. Order: buka **Issue** di repo ini, sebut
"Model Pajak ID". File bundle dikirim setelah pembayaran terkonfirmasi.

## Batas jujur
- Eval model sendiri 40 soal: **29/40 = 72,5%** angka akhir persis;
  soal berangka 29/37 = 78,4%. Kelemahan utama: ambang kumulatif
  bebas Rp500 juta — karena itu model **bukan penghitung pajak
  mandiri**; pakai kalkulator untuk angka final, model untuk
  penjelasan/format jawaban.
- Estimasi edukasi, BUKAN nasihat pajak/konsultan pajak. Verifikasi
  ke pajak.go.id/Coretax sebelum setor.
- Data latih 100% sintetik, tanpa data proyek/perusahaan nyata.
