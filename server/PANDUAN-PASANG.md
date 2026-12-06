# Panduan pasang Teman Ummi di sebarin.my.id/temanummi/

Hasil akhirnya:

| Alamat | Isi |
|---|---|
| `sebarin.my.id/temanummi/bridekit/` | Bride Kit (khusus pembeli) |
| `sebarin.my.id/temanummi/all/` | daftar semua kit milik pembeli (paket bundling) |
| `sebarin.my.id/temanummi/masuk.php` | masuk lewat email |
| `sebarin.my.id/temanummi/admin.php` | halaman admin (cek pemasangan, catatan, tambah/cabut akses) |
| `sebarin.my.id/temanummi/api/webhook.php` | penerima webhook dari Sebarin |
| `sebarin.my.id/temanummi/api/login.php?token=…` | auto-login dari Sebarin |

## Cara kerjanya

1. Pembeli membayar di Sebarin. Sebarin mengirim **webhook** ke server: "email X membeli BRIDEKIT". Server mencatatnya.
2. Setelah bayar, atau saat pembeli mengklik produk di member area, Sebarin membuka
   `…/api/login.php?token=…`. Server memeriksa token itu, lalu memberi **tiket masuk** yang berlaku
   **7 hari** di perangkat itu. Pembeli langsung masuk ke Bride Kit.
3. Kalau tiket habis atau pembeli memakai HP lain, halaman Bride Kit menampilkan dua pilihan:
   - **Masuk lewat member area Sebarin**: login di Sebarin, klik Bride Kit, lalu masuk otomatis.
   - **Kirim link masuk ke email**: pembeli mengetik emailnya dan menerima link (berlaku 30 menit, sekali pakai).
4. Bonus PDF hanya bisa diunduh pembeli.
5. Tombol "Kirim ke calon suami" membuat tautan khusus. Tautan itu hanya membuka **minibook**
   (tanpa isi Bride Kit) dan tetap memakai kata sandi dari calon istri.

## Langkah 1 · Siapkan email pengirim (cPanel)

cPanel → **Email Accounts** → **Create**. Buat `noreply@sebarin.my.id` dan simpan kata sandinya untuk Langkah 3.
Di **Connect Devices** pada akun itu, catat *Outgoing Server* (biasanya `mail.sebarin.my.id`, port SSL **465**).

## Langkah 2 · Unggah file

1. cPanel → **File Manager** → buka `public_html`.
2. **Upload** `temanummi-server.zip`, klik kanan → **Extract**. Akan muncul folder `public_html/temanummi/`.
3. Pastikan folder `temanummi/_data` berizin **755** (klik kanan → Change Permissions).

> Saat memperbarui isi e-course nanti, cukup ekstrak zip versi baru di tempat yang sama dan pilih timpa.
> `config.php` dan database pembeli tidak ada di dalam zip, jadi tidak akan tertimpa.

## Langkah 3 · Isi konfigurasi

1. Di `temanummi/_data/`, salin `config.sample.php` menjadi **`config.php`** (klik kanan → Copy).
2. Klik kanan `config.php` → **Edit**. Isi semua nilai yang diawali `ISI_`:
   - `webhook_secret`: dari Sebarin → Konfigurasi → Integrasi Webhook.
   - `redirect_secret`: rahasia token auto-login Averion. **Buat ulang (regenerate) dulu di Sebarin**,
     karena rahasia yang lama pernah ikut terkirim di dokumen panduan. Pakai yang baru.
   - `admin_key`: buat sendiri, minimal 16 karakter acak. Simpan di tempat aman.
   - `mail.pass`: kata sandi `noreply@sebarin.my.id` dari Langkah 1.
   - `member_url`: alamat login / member area Sebarin.
3. Simpan. **Jangan kirim isi `config.php` ke siapa pun**, termasuk lewat chat.

## Langkah 4 · Cek di halaman admin

Buka `https://sebarin.my.id/temanummi/admin.php` dan masukkan `admin_key`. Semua baris **Pemeriksaan** harus ✅.
Lalu kirim **email uji** ke email pribadimu. Kalau email masuk ke Spam, tandai "Bukan spam".

Pastikan folder data tertutup: buka `https://sebarin.my.id/temanummi/_data/config.php`. Hasilnya harus
**403 Forbidden** atau halaman kosong, bukan isi file.

## Langkah 5 · Hubungkan Sebarin

1. **Webhook**: Sebarin → Konfigurasi → Integrasi Webhook → **+ Tambah Webhook**:
   `https://sebarin.my.id/temanummi/api/webhook.php` → simpan → **Tes Kirim**.
   Di admin.php, bagian Catatan, harus muncul baris `webhook`. Tes dari Sebarin bisa ditolak dengan
   "kode program tidak dikenal" kalau kodenya contoh; itu tanda koneksinya sudah benar.
2. **Kode program**: Sebarin → Produk → Edit Bride Kit → tab **Lanjutan** → **Kode Program Eksternal** = `BRIDEKIT`.
   Untuk kit lain: `MOMTOBEKIT`, `MOMBABYKIT`, `SMARTKIDSKIT`, dan paket bundling `TEMANUMMI_ALL`.
3. **Redirect Setelah Bayar** (dan link Member Akses) produk Bride Kit:
   `https://sebarin.my.id/temanummi/api/login.php?token={token}`
   Tulis `{token}` persis seperti itu; Sebarin menggantinya dengan token pembeli.

## Langkah 6 · Uji pembelian

1. Beli Bride Kit dengan email lain (atau buat pesanan uji di Sebarin).
2. Setelah bayar, kamu harus langsung masuk ke Bride Kit. Cek juga: unduh satu bonus PDF, lalu coba
   "Kirim ke calon suami" dan buka tautannya di HP lain.
3. Buka Bride Kit di jendela penyamaran (incognito) → harus muncul "Halaman ini khusus pembeli".
   Coba **Kirim link masuk ke email** → buka email → **Masuk sekarang**.
4. Di member area Sebarin, klik Bride Kit sekali lagi. Kalau alamatnya berisi `?token=`, pola
   "masuk lewat member area" sudah berjalan. Kalau tidak, pembeli tetap bisa memakai link email.

## Sehari-hari

- **Refund / cabut akses**: admin.php → Cari / tambah / cabut akses → isi email + kode → **Cabut akses**.
- **Pembeli bilang tidak bisa masuk**: cari emailnya di admin.php. Kalau belum ada, berarti webhook
  belum masuk; tambahkan manual dengan **Tambah akses**, lalu minta pembeli memakai link email.
- **Pembeli ganti HP**: cukup masuk lagi lewat member area Sebarin atau link email.
- **Bonus DRAF** (Doa-Doa Pilihan, Naskah Bicara): setelah ditinjau, hapus baris `draft:` di
  `bonus/build.js`, buat ulang PDF, buka komentar `// file:` di `content/bonus.js`, lalu buat paket baru.

## Memperbarui isi (untuk pengembang)

```bash
node bonus/build.js          # bila ada PDF bonus yang berubah
python3 server/paket.py      # → dist/temanummi-server.zip
```

Uji lokal sebelum diunggah (pakai rahasia uji, bukan rahasia asli):

```bash
# ekstrak zip ke folder uji, buat _data/config.php dari sampel dengan site_url http://127.0.0.1:8099 dan mail.mode 'log'
php -S 127.0.0.1:8099 -t <folder-uji>
node server/uji-server.js http://127.0.0.1:8099/temanummi/ <webhook-uji> <redirect-uji> <folder-uji>/temanummi/_data
```

Kit baru (mis. Mom To Be Kit): buat folder `server/temanummi/momtobekit/` berisi salinan 4 file PHP Bride Kit
dengan nama kit diganti, lalu sesuaikan `server/paket.py` supaya isi kit itu ikut ke `_data/momtobekit/`.
