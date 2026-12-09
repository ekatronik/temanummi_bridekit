# Panduan Teman Ummi · model KUNCI HARIAN

Toko dan member area tetap di **sebarin.my.id**. E-book ada di **temanummi.my.id**.

| Alamat | Isi |
|---|---|
| `temanummi.my.id` | Halaman depan: 4 seri, tombol **AKSES** dan **CARI TAU** |
| `temanummi.my.id/bridekit/` | Bride Kit, terbuka dengan **kunci hari ini** |
| `temanummi.my.id/admin.php` | Admin: kunci hari ini & besok, HTML Halaman Kunci siap tempel, ganti kunci/token, catatan |
| `temanummi.my.id/api/kunci-bingkai.php` | "Kunci hari ini" yang tampil di dalam Halaman Kunci Sebarin (cadangan: `kunci-gambar.php`) |

## Cara kerjanya

1. Pembeli membeli Bride Kit di Sebarin. Di member area ada materi **Halaman Kunci Bride Kit**.
2. Halaman Kunci mengambil **kunci hari ini** dari temanummi.my.id dan menampilkannya, lengkap dengan
   tombol **Salin kunci** dan **Buka Bride Kit**. Tidak ada daftar kunci di halaman itu.
3. Pembeli membuka temanummi.my.id → **AKSES** → menempel kunci. Server memeriksa kuncinya;
   bila benar, perangkat itu terbuka **7 hari**. Setelah itu pembeli mengambil kunci baru di Sebarin.
4. Kunci berganti setiap hari pukul **00.00 WIB**, berbeda untuk tiap seri, dan berbentuk kata yang mudah
   dibaca, misalnya `melatiteduh27`. Kunci kemarin masih diterima sampai pukul 06.00 WIB.
5. Bila kunci tersebar, ganti semua kunci dari admin.php. Halaman Kunci di Sebarin otomatis ikut berganti.

## Memperbarui server yang sudah terpasang

1. cPanel → **File Manager** → Document Root temanummi.my.id.
2. Upload `temanummi-server.zip` → klik kanan → **Extract** → timpa semua.
   `config.php` dan database tidak ada di zip, jadi aman.
3. (Opsional) Edit `_data/config.php`: isi `sales_url` tiap seri untuk tombol **CARI TAU**, misalnya
   `'sales_url' => 'https://sebarin.my.id/…halaman-jual-bride-kit…'`.
4. Buka `https://temanummi.my.id/admin.php` → bagian **Kunci harian** harus menampilkan kunci hari ini dan besok.

## Memasang Halaman Kunci di Sebarin

1. Sebarin → Produk **Bride Kit** → materi / konten member → tambah materi **HTML**.
   Judul materi, misalnya: **Halaman Kunci Bride Kit**.
2. Buka `https://temanummi.my.id/admin.php` → bagian **Halaman Kunci untuk Sebarin** → buka
   **Halaman Kunci Bride Kit** → **Salin HTML**. Tempel ke materi HTML itu (ganti **seluruh** isi lama), lalu simpan.
   (Paket bundling: pakai **Halaman Kunci paket bundling**, yang menampilkan kunci semua seri.)
   HTML ini berisi **token Halaman Kunci** milik server Anda. Jangan memakai file Halaman Kunci versi lama.
3. Buka materi itu sebagai pembeli. Harus tampil tanggal hari ini dan sebuah kunci.
4. Klik **Salin kunci** → **Buka Bride Kit** → tempel → Bride Kit terbuka.

**Cara Halaman Kunci menampilkan kunci:** Sebarin melarang skrip di halaman member menghubungi domain lain
(aturan keamanan `connect-src 'self'`). Karena itu kunci ditampilkan lewat **bingkai** (iframe) dari temanummi.my.id.
Bingkai ini hanya mau tampil di dalam halaman sebarin.my.id (dijaga browser lewat `frame-ancestors`).
Bila bingkai pun diblokir (seperti di Sebarin saat ini), kunci tampil sebagai **gambar** (pembeli mengetik kuncinya).
Sebarin tidak mengirim alamat asal (Referer), jadi gambar kunci hanya diberikan bila: diminta **sebagai gambar** di dalam
halaman (alamatnya dibuka langsung → ditolak) **dan** membawa token Halaman Kunci yang benar.

**Bila tertulis "Kunci hanya tampil di member area Sebarin":** lihat admin.php → Catatan (`kunci-api ✗`).
- "token Halaman Kunci salah/lama" → salin ulang HTML dari admin.php dan tempel ke materi Sebarin.
- "dipasang di https://…" → bila itu memang alamat Sebarin, tambahkan ke `key_origins`:

```php
'key_origins' => ['https://sebarin.my.id', 'https://www.sebarin.my.id'],
```

## Pengaturan produk di Sebarin

- **Redirect Setelah Bayar**: kosongkan, atau arahkan ke halaman member area produk, supaya pembeli langsung
  melihat Halaman Kunci.
- **Webhook** dan **Kode Program Eksternal** tidak dibutuhkan model ini. Boleh dibiarkan atau dihapus.

## Sehari-hari

- **Halaman Kunci (HTML-nya) tersebar di luar Sebarin?** admin.php → bagian Halaman Kunci → ketik `GANTI` →
  **Ganti token Halaman Kunci**, lalu salin ulang HTML-nya ke materi Sebarin.
- **Kunci tersebar?** admin.php → ketik `GANTI` → **Ganti semua kunci**. Kunci hari ini langsung tidak berlaku;
  perangkat yang sudah terbuka tetap terbuka sampai 7 harinya habis.
- **Pembeli bilang kuncinya ditolak:** pastikan ia memakai kunci **hari ini** (bukan hasil salinan kemarin),
  dan untuk seri yang benar. Kunci bisa diketik huruf besar/kecil, spasi diabaikan.
- **20 kali kunci salah** dari satu jaringan dalam satu jam → diblokir satu jam (mencegah tebak-tebakan).
- **Seri baru** (Mom To Be Kit, dst.): setelah isinya diunggah, tombol AKSES di halaman depan aktif sendiri,
  dan HTML Halaman Kunci-nya muncul di admin.php.

## Untuk pengembang

```bash
node bonus/build.js          # bila ada PDF bonus yang berubah
python3 server/paket.py      # → dist/temanummi-server.zip (Bride Kit)
python3 server/paket.py mombabykit=mombabykit     # + Mom & Baby Kit (folder mombabykit/ di repo ini)
python3 server/paket.py mombabykit=mombabykit smartkidskit=smartkidskit   # + Smart Kids Kit (folder smartkidskit/)
python3 server/paket.py momtobekit=momtobekit mombabykit=mombabykit smartkidskit=smartkidskit   # semua seri (paket lengkap)
```

Uji lokal (rahasia uji, bukan yang asli): ekstrak zip ke folder uji, buat `_data/config.php` dari sampel dengan
`site_url` `http://127.0.0.1:8090` dan `key_origins` `['http://127.0.0.1:8091']`, salin
`server/sebarin/simulasi-sebarin.php` (meniru CSP, iframe srcdoc, dan Referer kosong Sebarin) ke folder simulasi.
Skrip uji membuat sendiri `kunci-bridekit.html` & `kunci-all.html` (dengan token) di folder `SEBDIR`:

```bash
php -S 127.0.0.1:8090 -t <folder-uji> &  php -S 127.0.0.1:8091 -t <folder-simulasi> &
SEBDIR=<folder-simulasi> node server/uji-server.js http://127.0.0.1:8090/ "http://127.0.0.1:8091/simulasi-sebarin.php?f=kunci-bridekit.html" <folder-uji>/_data <admin_key-uji>
```

Cara masuk lama (webhook + token Averion + link email) masih ada di kode tetapi tidak dipakai.
Untuk mengaktifkan link email lagi: `'email_login' => true` di config.php.
