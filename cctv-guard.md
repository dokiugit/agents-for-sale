# CCTV Guard — AI Pengawas Kamera

Awasi CCTV tanpa menatap layar. CCTV Guard mendeteksi orang & gerakan,
mengirim alert seketika, dan merangkum kejadian (aman / perlu cek).
Frame kamera asli diproses lokal di mesin Anda — tidak diunggah.

## Fitur
- Alert orang terdeteksi (jam & kamera), anti-spam cooldown 60 detik
- Deteksi gerakan untuk kejadian non-orang
- Ringkasan harian: total kejadian, berapa orang, vonis aman/perlu cek
- Ringan: tanpa GPU, tanpa API berbayar (numpy+Pillow), VPS/PC kecil
- Bahasa Indonesia & English. Perintah: `demo`, `status`, `ringkasan`

## Contoh demo (output asli agent, simulasi)
```
Demo selesai.
🚨 [demo] orang terdeteksi (keyakinan 65%)
Ringkasan demo: PERLU CEK: ada orang.
```

## Harga
Gratis: demo/status kamera simulasi. Toko/gudang Rp50–150rb/bln/kamera
(QRIS/transfer) atau 0,1 FET/laporan di Agentverse.
Order: buka Issue di repo ini.

## Batas jujur
Deteksi orang berbasis bentuk+gerakan (blob analysis), bukan pengenalan
wajah dan bukan YOLO. Terbaik: kamera tetap, cahaya cukup, orang tegak
terlihat badan. Hewan/kendaraan/tirai bisa memicu "gerakan". Upgrade
YOLO bila mesin mendukung ultralytics. Bukan pengganti satpam/alarm resmi.
