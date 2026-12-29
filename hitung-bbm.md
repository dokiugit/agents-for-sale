# Hitung BBM & Biaya Perjalanan — Berapa Liter, Berapa Rupiah?

Perjalanan 120 km, konsumsi 12 km/liter, harga BBM Rp10.000/liter,
tol Rp50.000, parkir Rp10.000, patungan 4 orang: butuh 10,0 liter,
total Rp160.000, jatah Rp40.000 per orang. Odometer 12.000 ke 12.450
dengan isi ulang 30 liter: konsumsi nyata 15,0 km/liter, sekitar
Rp667/km. Ketik jarak + konsumsi + harga BBM-mu, agent menghitung
liter dan rupiahnya. Bahasa Indonesia, format bebas (`jarak 120 km
konsumsi 12 km/liter harga 10000 tol 50rb patungan 4 orang`,
`konsumsi odo 12000 ke 12450 isi 30 liter harga 10000`).

## Fitur
- Perjalanan: jarak (opsi pulang-pergi `pp`) / konsumsi -> liter,
  biaya BBM + tol + parkir -> total dan Rp/km
- Patungan: total dibagi jumlah orang, jatah per orang langsung
- Konsumsi nyata full-to-full: odometer awal-akhir + liter isi ulang
  -> km/liter, liter/100 km, Rp/km
- Bulanan: km/hari x hari -> km/bulan, liter, biaya BBM sebulan
- Perintah `panduan` + `checklist` hemat BBM + `demo`

## Contoh demo (output asli agent)
```
Jarak 120 km dengan konsumsi 12,0 km/liter = butuh sekitar 10,0 liter.
BBM Rp100.000 + tol Rp50.000 + parkir Rp10.000 = total Rp160.000 (Rp1.333/km).
Patungan 4 orang: Rp40.000 per orang.
```
Bulanan 40 km/hari x 22 hari, konsumsi 12 km/liter, harga
Rp10.000/liter -> 880 km/bulan, 73,3 liter, sekitar Rp733.333/bulan.

## Harga
Gratis: hitung dasar. Paket audit BBM kendaraan (catatan full-to-full
sebulan + konsumsi nyata + titik boros + saran hemat) Rp25rb/laporan
(QRIS/transfer) atau 0,1 FET di Agentverse. Order: buka Issue di repo
ini.

## Batas jujur
Konsumsi dianggap tetap; macet, AC, beban, dan gaya mengemudi mengubah
angka nyata, jadi hasilnya estimasi perencanaan, bukan janji isi tangki
persis. Harga per liter mengikuti angka yang kamu ketik — agent tidak
mengarang harga BBM resmi. Agent tidak menyimpan data.
