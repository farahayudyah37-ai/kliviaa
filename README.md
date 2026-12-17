# KLIVIA – Versi Gabungan

Proyek ini menggabungkan:
- Beranda dan header dari KLIVIA versi pertama.
- Halaman layanan, formulir pemesanan, login/registrasi, antrean, dan dashboard admin dari versi revised.
- Aset gambar dari kedua versi.
- JavaScript versi revised, termasuk validasi formulir dan pengisian username terakhir.
- Perbaikan jalur gambar laboratorium dari `images/laboratorium.png` menjadi `images/lab.png`.
- Semua gambar kini berada di satu folder: `assets/images/` (logo dikecilkan, gambar lain dibatasi 900 px).

## Menjalankan
Buka `index.html` melalui Live Server di Visual Studio Code agar navigasi antarhalaman berjalan konsisten.

## Catatan penting
Versi ini masih menyimpan data akun dan antrean di `localStorage` browser, bukan database server. Data hanya tersedia pada browser/perangkat yang sama. Untuk penggunaan nyata dengan akun permanen dan keamanan yang lebih baik, sistem perlu dihubungkan ke backend dan database (misalnya PHP + MySQL).

Periksa akun admin demo dan alur login pada kode `js/script.js` sebelum dipublikasikan.

## Perbaikan terbaru
- Pemesanan: ada dialog konfirmasi sebelum data disimpan; jam yang sudah lewat pada hari ini tidak bisa dipilih; istilah "konsultasi" diganti "kunjungan".
- Antrean: nomor memakai penghitung yang hanya naik (tidak dipakai ulang setelah pembatalan); estimasi tunggu dihitung dari durasi layanan di depan dan ikut berubah saat status berubah; kartu "menunggu" hanya menghitung antrean milik pengguna sendiri.
- Tampilan: footer dan favicon seragam di semua halaman, link footer yang mati dihapus, nama merek diseragamkan, skrip inline beranda dipindah ke `js/script.js`.
- Struktur: folder gambar ganda digabung, `.vscode/` dihapus, penulisan `localStorage` tidak lagi membuat skrip mati bila diblokir.

## Keterbatasan yang diketahui
- `css/style.css` belum dirapikan (banyak selector ganda dari penggabungan versi); sebaiknya dibersihkan bertahap sambil menguji tiap halaman.
- Login admin dan kata sandi hanya simulasi sisi klien (tanpa backend); jangan dipakai untuk data nyata.
