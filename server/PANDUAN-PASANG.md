# Panduan pasang Teman Ummi di temanummi.my.id

Toko dan member area tetap di **sebarin.my.id**. Isi e-course ada di domain sendiri, **temanummi.my.id**:

| Alamat | Isi |
|---|---|
| `temanummi.my.id/bridekit/` | Bride Kit (khusus pembeli) |
| `temanummi.my.id/momtobekit/` · `/mombabykit/` · `/smartkidskit/` | kit berikutnya (menyusul) |
| `temanummi.my.id/all/` | semua kit milik pembeli (paket bundling) |
| `temanummi.my.id/masuk.php` | masuk lewat email |
| `temanummi.my.id/admin.php` | admin: cek pemasangan, catatan, tambah/cabut akses |
| `temanummi.my.id/api/webhook.php` | penerima webhook dari Sebarin |
| `temanummi.my.id/api/login.php?token=…` | auto-login dari Sebarin |

## Cara kerjanya

1. Pembeli membayar di Sebarin. Sebarin mengirim **webhook** ke temanummi.my.id: "email X membeli BRIDEKIT".
2. Setelah bayar, Sebarin mengarahkan pembeli ke `temanummi.my.id/api/login.php?token=…`. Token itu
   diperiksa, lalu pembeli mendapat **tiket masuk 7 hari** di perangkatnya dan langsung masuk ke Bride Kit.
3. Bila tiket habis atau ganti HP, halaman Bride Kit menawarkan dua cara:
   - **Masuk lewat member area Sebarin**: login di Sebarin, klik Bride Kit, lalu masuk otomatis.
   - **Kirim link masuk ke email**: link berlaku 30 menit dan sekali pakai.
4. Bonus PDF dan tautan minibook untuk calon suami hanya bisa dibuat atau diunduh pembeli.

## Langkah 1 · Tambahkan domain di cPanel

1. Pastikan **nameserver** temanummi.my.id (di tempat membeli domain) sama dengan nameserver hosting sebarin.my.id.
2. cPanel → **Domains** → **Create A New Domain** → `temanummi.my.id`.
   Catat **Document Root**-nya (mis. `/home/akun/temanummi.my.id` atau `public_html/temanummi.my.id`).
3. cPanel → **SSL/TLS Status** → centang temanummi.my.id → **Run AutoSSL**.
   Tunggu sampai `https://temanummi.my.id` terbuka dengan gembok. **Wajib https.**

## Langkah 2 · Email pengirim milik temanummi.my.id

1. cPanel → **Email Accounts** → **Create** → `noreply@temanummi.my.id`. Simpan kata sandinya untuk Langkah 4.
2. cPanel → **Email Deliverability** → temanummi.my.id → **Repair** sampai SPF dan DKIM hijau.
3. cPanel → **Zone Editor** → temanummi.my.id → tambah TXT `_dmarc` berisi `v=DMARC1; p=none;`.

> **Jangan** memakai SMTP/sender Sebarin (Mailketing) untuk Teman Ummi. Email dengan nama sebarin.my.id
> yang dikirim dari server lain gagal SPF/DKIM, dan Mailketing menghapus sender sebarin.my.id karenanya.
> Dengan email sendiri, nama baik Sebarin tidak ikut terbawa. (Hasil uji mail-tester: 10/10.)

## Langkah 3 · Unggah file

1. cPanel → **File Manager** → buka **Document Root** temanummi.my.id dari Langkah 1.
   (Klik ⚙ Settings → centang *Show Hidden Files* supaya file `.htaccess` terlihat.)
2. **Upload** `temanummi-server.zip`, klik kanan → **Extract** di folder itu juga.
   Hasilnya langsung `bridekit/`, `api/`, `_data/`, `all/`, `index.php`, `masuk.php`, `admin.php`, `.htaccess`
   (tidak ada subfolder tambahan).
3. Folder `_data` berizin **755** (klik kanan → Change Permissions).

> Saat memperbarui isi e-course nanti, ekstrak zip versi baru di tempat yang sama dan pilih timpa.
> `config.php` dan database pembeli tidak ada di dalam zip, jadi tidak akan tertimpa.

## Langkah 4 · Isi konfigurasi

1. Di `_data/`, salin `config.sample.php` menjadi **`config.php`** (klik kanan → Copy).
2. Klik kanan `config.php` → **Edit**. Isi semua nilai yang diawali `ISI_`:

   | Isian | Ambil dari |
   |---|---|
   | `webhook_secret` | Secret webhook yang dibuat di Langkah 6 |
   | `redirect_secret` | Rahasia penanda tangan token auto-login (lihat catatan di bawah) |
   | `admin_key` | Buat sendiri, minimal 16 karakter acak |
   | `mail.pass` | Kata sandi `noreply@temanummi.my.id` (Langkah 2) |
   | `member_url` | Alamat login / member area Sebarin |

3. Simpan. **Jangan kirim isi `config.php` ke siapa pun**, termasuk lewat chat.

**Catatan `redirect_secret`:** di form produk Sebarin tertulis *"Signing secret {sig} = …"*. Kemungkinan besar
itu rahasia yang sama dengan `AVERION_REDIRECT_SECRET` yang menandatangani `{token}`. Kalau di Langkah 8
admin.php mencatat **"tanda tangan token tidak cocok"**, berarti rahasianya beda: tanyakan ke developer Averion
nilai `AVERION_REDIRECT_SECRET` yang benar. Rahasia ini sudah dua kali terlihat di luar server (dokumen panduan
dan tangkapan layar). Bila Sebarin/developer Averion bisa membuatnya ulang, buat ulang lalu pakai yang baru.

## Langkah 5 · Cek di halaman admin

Buka `https://temanummi.my.id/admin.php` → masukkan `admin_key`. Semua baris **Pemeriksaan** harus ✅
(kecuali `webhook_secret` bila Langkah 6 belum selesai). Kirim **email uji** ke email pribadimu. Kalau gagal, lihat Catatan (jenis `email`): periksa kata sandi akun noreply.
Bila tertulis gagal terhubung, ganti `mode` menjadi `'mail'`. cPanel → Track Delivery menunjukkan nasib tiap email.
Uji nilai kiriman sekali di mail-tester.com (target 8/10 ke atas).

Cek folder data tertutup: buka `https://temanummi.my.id/_data/config.php`. Hasilnya harus
**403 Forbidden** atau halaman kosong, bukan isi file.

## Langkah 6 · Webhook di Sebarin (sekali saja)

Sebarin → **Integrasi Webhook** → **+ Tambah Webhook**:

| Kolom | Isi |
|---|---|
| Nama | `Teman Ummi Grant Akses` |
| URL Tujuan | `https://temanummi.my.id/api/webhook.php` |
| Event | order.paid (pembelian lunas) |
| Status | Aktif |
| Secret | **kosongkan** (dibuat otomatis) |

Simpan. Salin secret yang muncul di daftar webhook → tempel ke `webhook_secret` di `config.php`.
Lalu klik **Tes Kirim**, dan lihat di admin.php → Catatan: harus ada baris `webhook`.

## Langkah 7 · Pengaturan produk Bride Kit di Sebarin

Produk → Edit Bride Kit → **Integrasi & Otomasi**:

| Kolom | Isi |
|---|---|
| Kode Program Eksternal | `BRIDEKIT` |
| Redirect Setelah Bayar | `https://temanummi.my.id/api/login.php?token={token}` |

Tulis `{token}` persis seperti itu. **Jangan pakai `{sig}` atau `{email}`**: link dengan `{sig}` tidak pernah
kedaluwarsa, jadi bisa disebar dan dipakai orang lain. `{token}` hanya berlaku 15 menit dan sekali pakai.

Kit lain nanti: `MOMTOBEKIT`, `MOMBABYKIT`, `SMARTKIDSKIT`; paket bundling `TEMANUMMI_ALL`.
Redirect Setelah Bayar untuk semuanya sama (`…/api/login.php?token={token}`); server mengarahkan ke kit yang dibeli.

## Langkah 8 · Uji pembelian

1. Beli Bride Kit dengan email lain (atau pesanan uji di Sebarin).
2. Setelah bayar, kamu harus langsung masuk ke `temanummi.my.id/bridekit/`. Unduh satu bonus PDF, lalu coba
   "Kirim ke calon suami" dan buka tautannya di HP lain.
3. Buka `temanummi.my.id/bridekit/` di jendela penyamaran (incognito) → harus muncul "Halaman ini khusus pembeli".
   Coba **Kirim link masuk ke email** → buka email → **Masuk sekarang**.
4. Di member area Sebarin, klik Bride Kit sekali lagi. Kalau alamatnya menuju `temanummi.my.id/api/login.php?token=`,
   pola "masuk lewat member area" berjalan. Kalau tidak, pembeli tetap bisa memakai link email.

## Sehari-hari

- **Refund / cabut akses**: admin.php → Cari / tambah / cabut akses → email + kode → **Cabut akses**.
- **Pembeli tidak bisa masuk**: cari emailnya di admin.php. Kalau belum ada, webhook belum masuk;
  tambahkan dengan **Tambah akses**, lalu minta pembeli memakai link email.
- **Bonus DRAF** (Doa-Doa Pilihan, Naskah Bicara): setelah ditinjau, hapus baris `draft:` di
  `bonus/build.js`, buat ulang PDF, buka komentar `// file:` di `content/bonus.js`, lalu buat paket baru.

## Memperbarui isi (untuk pengembang)

```bash
node bonus/build.js          # bila ada PDF bonus yang berubah
python3 server/paket.py      # → dist/temanummi-server.zip (diekstrak di root domain)
```

Uji lokal sebelum diunggah (pakai rahasia uji, bukan rahasia asli):

```bash
# ekstrak zip ke folder uji, buat _data/config.php dari sampel dengan site_url http://127.0.0.1:8099 dan mail.mode 'log'
php -S 127.0.0.1:8099 -t <folder-uji>
node server/uji-server.js http://127.0.0.1:8099/ <webhook-uji> <redirect-uji> <folder-uji>/_data
```

Kit baru (mis. Mom To Be Kit): buat folder `server/temanummi/momtobekit/` berisi salinan 4 file PHP Bride Kit
dengan nama kit diganti, lalu sesuaikan `server/paket.py` supaya isi kit itu ikut ke `_data/momtobekit/`.
