# Papan Foto
Edit foto otomatis di browser. Foto tidak diunggah ke server.

## Struktur
- index.html: tampilan
- css/style.css: gaya
- js/app.js: galeri dan editor
- js/meta.js: tanggal, kamera, lokasi dari EXIF
- js/filters.js: preset dan koreksi warna
- js/ai.js: hapus background (Transformers.js + MODNet)
- vercel.json: alamat lain diarahkan ke halaman utama

## Jalankan lokal
    npx serve .
Jangan buka index.html dengan klik dua kali, modul JS butuh server.

## Deploy
    npx vercel --prod

## Filter
Preset ada di js/filters.js, bisa diubah angkanya.
