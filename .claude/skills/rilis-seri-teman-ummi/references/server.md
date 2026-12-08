# Server temanummi.my.id: berkas, keamanan, uji, riwayat

## Berkas (repo acuan `server/`)

| Berkas | Isi |
|---|---|
| `temanummi/_data/lib.php` | Inti: config, tiket, kunci harian, token Halaman Kunci, gerbang, sajian e-book/bonus/minibook, log, batas percobaan |
| `temanummi/_data/kata-kunci.php` | Daftar kata (146 benda × 109 sifat × angka 10–99) |
| `temanummi/_data/config.sample.php` | Contoh config: `site_url`, `base_path '/'`, `admin_key`, `ticket_days 7`, `key_origins`, `key_grace_hour 6`, `kits` (+`sales_url`), `all_code` |
| `temanummi/index.php` | Halaman depan 4 kotak (emoji, warna, deskripsi per slug). AKSES aktif otomatis bila `_data/<slug>/app.html` ada |
| `temanummi/admin.php` | Pemeriksaan, kunci hari ini/besok, HTML Halaman Kunci siap salin, ganti kunci (`GANTI`), ganti token, catatan |
| `temanummi/api/kunci-gambar.php` | Kunci sebagai SVG (dipakai di Sebarin) |
| `temanummi/api/kunci-bingkai.php` | Kunci dalam iframe (`frame-ancestors` = key_origins), dicoba lebih dulu |
| `temanummi/api/kunci.php` | JSON CORS (diblokir CSP Sebarin, disimpan untuk tempat lain) |
| `temanummi/api/webhook.php`, `api/login.php`, `masuk.php` | Cara masuk lama (webhook/Averion/link email), nonaktif |
| `sebarin/halaman-kunci.html` | Templat Halaman Kunci; `{{SERVER}} {{KIT}} {{JUDUL}} {{BUKA}} {{TOKEN}}` diisi oleh `tu_key_page_html()` di admin.php |
| `sebarin/simulasi-sebarin.php` | UJI SAJA: meniru CSP Sebarin, materi di iframe srcdoc, `?blokir=bingkai`, `?polos` (tanpa Referer sama sekali) |
| `paket.py` | Zip server (lihat SKILL.md langkah 4) |
| `uji-server.js` | Uji ujung ke ujung (±52 cek) |
| `PANDUAN-PASANG.md` | Panduan pengguna: memasang/memperbarui server & Halaman Kunci |

Rahasia yang dibuat otomatis di server (tidak pernah di zip/repo): `rahasia-tiket.php`, `rahasia-kunci.php`
(ganti = semua kunci berganti), `rahasia-halaman.php` (token Halaman Kunci). Plus `config.php`, `temanummi.sqlite`.
`.gitignore` sudah mengecualikan semuanya.

## Kendala Sebarin yang sudah dipastikan (member area, Desember 2026)
- Materi HTML dirender di iframe `about:srcdoc`; skrip boleh berjalan.
- CSP `connect-src 'self' facebook tiktok…` → fetch/XHR ke domain lain **diblokir**.
- CSP `frame-src 'self' youtube vimeo facebook canva mediadelivery` → iframe kita **diblokir**.
- Gambar dari domain lain **boleh**.
- **Referer tidak terkirim**, bahkan dengan `referrerpolicy="unsafe-url"` di `<img>` → otorisasi lewat token.
- `Sec-Fetch-Dest: image` dikirim browser modern → alamat gambar yang dibuka langsung di tab bisa ditolak.

## Pengaman yang ada
- Kunci salah dihitung per IP: 20/jam lalu 429. Kunci benar tidak dihitung.
- Tiket: HMAC, HttpOnly, SameSite=Lax, per seri 7 hari. Isi e-book tidak terkirim sebelum kunci benar.
- Bonus PDF hanya lewat `bonus.php` (cek tiket + `manifest.json`). Minibook lewat `<book>.php?s=…` (izin dicatat di DB,
  berlaku 366 hari, bisa dicabut `shares.revoked = 1`) + kata sandi minimal 6 karakter di browser.
- Kunci bocor → admin "Ganti semua kunci". HTML Halaman Kunci tersebar → admin "Ganti token" lalu tempel ulang di Sebarin.

## Uji lokal
```bash
S=<scratchpad>
python3 server/paket.py [slug=folder …]
mkdir -p $S/srv $S/seb && unzip -oq dist/temanummi-server.zip -d $S/srv
cp server/sebarin/simulasi-sebarin.php $S/seb/
# $S/srv/_data/config.php dari config.sample.php, dengan nilai UJI (bukan rahasia asli):
#   site_url 'http://127.0.0.1:8092', base_path '/', admin_key 'kunci-admin-uji-12345',
#   key_origins ['http://127.0.0.1:8093'], sales_url Bride Kit 'https://example.com/bridekit'
php -S 127.0.0.1:8092 -t $S/srv &  php -S 127.0.0.1:8093 -t $S/seb &     # (jalankan ulang bila server berhenti)
SEBDIR=$S/seb node server/uji-server.js http://127.0.0.1:8092/ \
  "http://127.0.0.1:8093/simulasi-sebarin.php?f=kunci-bridekit.html" $S/srv/_data kunci-admin-uji-12345 $S/shot
node .claude/skills/rilis-seri-teman-ummi/scripts/uji-seri-baru.js http://127.0.0.1:8092/ $S/srv/_data <slug> kunci-admin-uji-12345
```
Ekstrak zip tidak menghapus apa pun: hapus `$S/srv/_data/<slug>` bila ingin menguji ulang dari nol;
hapus `temanummi.sqlite` uji agar batas percobaan tidak terbawa.

## Riwayat (supaya tidak mengulang kesalahan)
1. Webhook Sebarin → akses per email: tes kirim berhasil, tetapi pembelian nyata tidak mengirim webhook. Ditinggalkan.
2. Email link masuk lewat SMTP Sebarin dengan pengirim sebarin.my.id dari server lain → gagal SPF/DKIM, Mailketing
   menghapus pengirim pengguna. Email sendiri lewat cPanel temanummi.my.id mendapat 10/10 mail-tester.
3. Kunci harian: Halaman Kunci memakai fetch → diblokir CSP. Iframe → diblokir CSP. Gambar dengan cek Referer → Referer
   kosong di Sebarin. **Gambar + token** → berhasil (kunci tampil, sama dengan admin).
4. Tombol 🏠 / "‹ Semua seri Teman Ummi" di e-book (mode server) untuk pembeli beberapa seri.
