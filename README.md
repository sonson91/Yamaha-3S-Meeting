# Yamaha 3S Meeting - Website Registrasi dan Kehadiran

Paket MVP berbasis HTML/CSS/JavaScript, GitHub Pages, Firebase Authentication dan Firebase Realtime Database.

## Halaman

- `index.html`: registrasi nama, Area/Company, dealer bergantung area, email, HP.
- `status.html`: cek status dan tampilkan QR setelah admin menyetujui.
- `admin.html`: login, verifikasi, nomor meja, master area/dealer, ekspor CSV.
- `scanner.html`: scan QR lewat kamera atau input manual, cegah check-in ulang.
- `display.html`: nama, dealer, nomor meja realtime selama 15 detik setelah check-in.

## Instalasi langkah demi langkah

1. Buat project Firebase di https://console.firebase.google.com/.
2. Tambahkan Web App melalui **Project settings > Your apps > Web**. Salin konfigurasi ke `firebase-config.js`. Pastikan `databaseURL` adalah URL Realtime Database yang benar, bukan URL Firestore.
3. Di **Build > Realtime Database**, buat database (mode locked). Buka tab **Rules**, salin seluruh isi `database.rules.json`, klik **Publish**.
4. Di **Build > Authentication > Sign-in method**, aktifkan **Email/Password**.
5. Di **Authentication > Users**, buat akun admin menggunakan email dan password yang kuat. Salin **User UID**.
6. Di **Realtime Database > Data**, buat node `admins` dengan child bernama UID tersebut dan nilai boolean `true` (bukan string "true"). Contoh: `admins/abc123 = true`. Aturan database melarang browser menambahkan admin sendiri.
7. Upload seluruh file ke root repository GitHub. Buka **Settings > Pages > Build and deployment > Deploy from a branch > main / (root)** lalu simpan. URL publik akan berakhiran `/nama-repository/`.
8. Di Firebase **Authentication > Settings > Authorized domains**, tambahkan `namauser.github.io` bila belum ada.
9. Buka `admin.html`, login, tambah Area/Company lalu Dealer di Master Data.
10. Buka `index.html` untuk registrasi. Simpan **ID registrasi** dan **token** yang ditampilkan. Kode ini merupakan kredensial peserta untuk cek status dan QR, jangan dibagikan.
11. Di `admin.html`, pilih peserta, klik **Setujui** dan input **Nomor Meja**, lalu klik **Simpan Meja**.
12. Di `status.html`, masukkan ID dan token. QR tampil setelah disetujui. Jika QR tidak tampil, periksa koneksi ke penyedia gambar QR.
13. Buka `display.html` di TV/laptop terhubung TV. Buka `scanner.html` di smartphone panitia, login admin, izinkan kamera, pindai QR. Kehadiran tercatat dan TV menampilkan peserta.
14. Gunakan **Ekspor CSV** pada dashboard untuk laporan; file CSV dapat dibuka dengan Excel.

## Uji minimal sebelum acara

- Registrasi dengan Area A hanya memperlihatkan dealer milik Area A.
- Admin menyetujui dan menentukan meja, peserta melihat QR di status.
- Scan pertama mencatat hadir, scan kedua ditolak.
- TV menampilkan nama, dealer dan meja yang benar.
- Uji setidaknya dua smartphone dan laptop TV pada koneksi venue.

## Catatan keamanan dan batasan MVP

- `publicStatus` menggunakan token acak sebagai path untuk membatasi akses berdasarkan kepemilikan token. **Token harus dirahasiakan**. Tidak ada email otomatis dalam paket ini.
- Layanan pembuat gambar QR (`api.qrserver.com`) dan scanner (`unpkg.com`) adalah layanan pihak ketiga. Payload QR memuat ID dan token. Untuk penggunaan perusahaan yang mengharuskan data tetap internal, ganti generator QR dengan library lokal dan audit dependensi.
- Display TV (`live`) dapat dibaca publik melalui Firebase; hanya menampilkan nama, dealer dan meja. Jika privasi acara memerlukan akses tertutup, lindungi display dengan login dan ubah Rules.
- Validasi pendaftaran ganda belum tersedia. Perlu Cloud Functions atau backend server untuk pemeriksaan email/HP secara aman dan atomik. Perlu CAPTCHA/App Check/rate limiting untuk mengurangi spam pada formulir publik.
- Data di Firebase perlu kebijakan retensi, persetujuan privasi, kontrol akses admin, dan pengujian aturan sebelum dipakai dengan data nyata.
- Pengiriman QR melalui email, impor Excel master data, pembatasan kapasitas meja, dan pengaturan role panitia belum termasuk MVP.
- Firebase dan pustaka eksternal memerlukan koneksi internet. Pengujian end-to-end belum dilakukan karena konfigurasi Firebase pengguna belum tersedia.
