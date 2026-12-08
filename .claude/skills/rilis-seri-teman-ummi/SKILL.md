---
name: rilis-seri-teman-ummi
description: "Resep lengkap dari naskah sampai dijual untuk seri e-course Teman Ummi (Bride Kit, Mom To Be Kit, Mom & Baby Kit, Smart Kids Kit, dan seri berikutnya), meniru cara Bride Kit dikerjakan: e-book web, minibook pendamping, bonus PDF siap cetak yang hanya bisa diunduh pembeli, lalu pengiriman lewat server temanummi.my.id dengan KUNCI HARIAN. Pembeli Sebarin melihat kunci hari ini di materi 'Halaman Kunci' (HTML bertoken dari admin.php), lalu membuka seri itu di temanummi.my.id selama 7 hari per perangkat. Gunakan setiap kali pengguna ingin mengerjakan atau merilis seri baru 'seperti Bride Kit', memasang seri ke temanummi.my.id, membuat Halaman Kunci Sebarin, menambah bonus atau PDF bonus, membangun paket zip server, mengurus kunci harian/admin.php, atau memecahkan masalah kunci yang tidak tampil di member area Sebarin, walau kata 'skill' tidak disebut."
---

# Rilis seri Teman Ummi (resep Bride Kit)

Repo acuan: `ekatronik/temanummi_bridekit` (branch `main`). Semua yang disebut di bawah **sudah jadi dan teruji** di
sana. **Salin dari repo itu, jangan menulis ulang.** Bahasa dengan pengguna: Bahasa Indonesia, hangat, ringkas,
tanpa istilah teknis yang tidak perlu (pengguna bukan programmer; ia mengunggah lewat cPanel dan menempel HTML di Sebarin).

Skill ini merangkai tiga skill lain. Panggil skill itu untuk tahapnya masing-masing:

| Tahap | Skill / acuan |
|---|---|
| Naskah | `penulisan-ebook-teman-ummi` |
| Naskah → e-book web (palet, ilustrasi, infografis, Lembar Review, build, cek) | `ecourse-teman-ummi` |
| Minibook pendamping + pop-up Kirim + kata sandi | `minibook-infografis-kirim` |
| Bonus PDF siap cetak, mode server, paket zip, kunci harian, Sebarin | **skill ini** |

## Gambaran sistem (jelaskan dengan bahasa sederhana bila ditanya)

```
Sebarin (toko + member area)            temanummi.my.id (cPanel, PHP 8, server milik pengguna)
  produk Bride Kit                         /                 halaman depan: 4 kotak seri, AKSES + CARI TAU
   └ materi HTML "Halaman Kunci"   ──▶     /api/kunci-gambar.php   kunci hari ini sebagai gambar (bertoken)
        (disalin dari admin.php)           /<slug>/          e-book; minta "kunci hari ini" → tiket 7 hari
                                           /admin.php        kunci hari ini & besok, HTML Halaman Kunci, ganti kunci/token, catatan
```

- **Kunci harian** = HMAC(rahasia server, "slug|tanggal") → kata yang mudah dibaca, mis. `sungaisemi15`. Berganti 00.00 WIB,
  beda per seri, kunci kemarin diterima sampai 06.00 WIB. Tidak ada daftar kunci di mana pun.
- Kunci benar → cookie tiket bertanda tangan, seri itu terbuka **7 hari** di perangkat tersebut.
- **Halaman Kunci** di Sebarin: CSP Sebarin memblokir fetch dan iframe, dan Sebarin **tidak mengirim Referer**. Karena itu
  kunci tampil sebagai **gambar SVG** yang hanya diberikan bila diminta sebagai gambar (`Sec-Fetch-Dest: image`) **dan** membawa
  token Halaman Kunci (`&tk=`). Token ada di HTML yang disalin dari admin.php. Bingkai (iframe) tetap dicoba lebih dulu.
- Detail berkas, keamanan, dan riwayat masalah: `references/server.md`. **Baca sebelum mengubah kode server.**

## Alur kerja seri baru

### 1. E-book & minibook
Kerjakan dengan `ecourse-teman-ummi` (dan `minibook-infografis-kirim` bila ada minibook) di repo/folder seri itu.
Hasil: `dist/index.html` (+ `dist/minibook-<book>.html`).

### 2. Mode server di app.js seri itu
Mesin seri lain bisa lebih tua dari Bride Kit. Pastikan potongan **mode server** ada (bonus lewat server, tombol
🏠 ke halaman depan, tautan minibook lewat server). Salin persis dari `references/mode-server-app.md`, lalu
`node --check src/app.js` dan build ulang. Tanpa `window.TU_SERVER` (file dibuka langsung) e-book tetap berjalan seperti biasa.

### 3. Bonus
- **Link** (Canva, YouTube, Drive, kupon): isi `url` di `content/bonus.js`.
- **PDF khusus pembeli**: `type: "pdf"`, `url: ""`, `file: "<Seri>-<Nama>.pdf"`, file di `bonus/pdf/`.
  Lembar siap cetak dari naskah dibuat dengan `bonus/build.js` (Playwright → A4). Salin pola dari Bride Kit
  `bonus/build.js` + `bonus/README.md`, ambil angka/teks **dari naskah**, tandai `draft:` untuk isi yang belum ditinjau
  (doa, fikih, aturan resmi). Lihat galeri PDF sebelum menyerahkan.
- Panduan untuk pengguna: `PANDUAN-BONUS.md` di repo acuan. Jangan pernah mengganti `id` bonus yang sudah dirilis.

### 4. Paket server
Dari repo acuan (kode server hanya ada di sana):
```bash
python3 server/paket.py                                   # Bride Kit + seri yang foldernya ada di repo ini (momtobekit/, …)
python3 server/paket.py mombabykit=../mombabykit          # + seri dari repo lain (slug=folder repo seri)
```
`paket.py` menjalankan `build.py` tiap seri, menyalin `app.html`, minibook, PDF bonus, `manifest.json`, dan **membuat sendiri**
`<slug>/index.php`, `bonus.php`, `share.php`, `<book>.php`. Slug yang dikenal: `bridekit momtobekit mombabykit smartkidskit`
(seri baru di luar itu: tambah ke `SLUGS` di paket.py, `kits` di `config.sample.php` + config.php server, dan teks kotak di
`server/temanummi/index.php`). Zip tidak pernah berisi config.php, rahasia-*.php, atau database.

### 5. Uji lokal (wajib sebelum menyerahkan zip)
Lihat "Uji lokal" di `references/server.md`. Minimal:
`node server/uji-server.js …` → **LULUS**, lalu `scripts/uji-seri-baru.js` untuk seri baru → semua ✓.
(uji-server.js menghitung sendiri berapa seri aktif dari `_data/<slug>/app.html`.)
Seri yang dipasang di folder repo ini juga perlu `MINIBOOKS = {"<book>": "<awalan file>"}` di build.py-nya
supaya `dist/minibook-<book>.html` ikut dibuat (contoh: `momtobekit/build.py`).

### 6. Serahkan ke pengguna (langkah yang ia jalankan)
1. cPanel → File Manager → folder temanummi.my.id → upload `temanummi-server.zip` → **Extract**, timpa semua.
2. `temanummi.my.id/admin.php` → semua ✅, seri baru punya kunci hari ini.
3. admin.php → **Halaman Kunci untuk Sebarin** → seri baru → **Salin HTML** → Sebarin → produk seri itu → tambah materi
   **HTML** "Halaman Kunci <Seri>" → tempel seluruhnya → simpan. Paket bundling: "Halaman Kunci paket bundling".
4. Buka materi itu sebagai pembeli (Mode Pratinjau Admin) → kunci tampil sebagai gambar bergaris putus-putus →
   **Buka <Seri>** → ketik kunci → terbuka.
5. Isi `sales_url` seri itu di `_data/config.php` (tombol **CARI TAU**).

Kirim zip dengan SendUserFile; commit + push ke `main` (pesan commit berbahasa Indonesia, tanpa nama model).

## Bila kunci tidak tampil di Sebarin
Minta tangkapan layar **admin.php → Catatan** (baris `kunci-api ✗`) dan Console browser:
- "token Halaman Kunci salah/lama" → salin ulang HTML dari admin.php (token pernah diganti / HTML lama).
- "dibuka langsung, bukan sebagai gambar" → alamat gambar dibuka di tab; memang ditolak, abaikan.
- "dipasang di https://…" → bila itu domain Sebarin, tambahkan ke `key_origins` di config.php.
- Error `connect-src` / `frame-src` di Console → normal (CSP Sebarin); yang penting gambar kunci muncul.
- Pesan Console ke aws / conversionsapigateway / facebook → skrip pelacakan Sebarin, bukan dari kita.

## Aturan yang tidak boleh dilanggar
- Rahasia hanya ada di server (`_data/config.php`, `_data/rahasia-*.php`). Pengguna mengisinya sendiri; **jangan minta rahasia
  dikirim lewat chat**, jangan menulis ke kode/repo/log. Bila rahasia terlihat di tangkapan layar, sarankan menggantinya.
- **Jangan pernah** menyarankan mengirim email memakai pengirim/SMTP sebarin.my.id dari server temanummi
  (pernah membuat pengirim Mailketing pengguna dihapus). Email, bila dipakai, lewat akun email domain temanummi.my.id sendiri.
- Webhook Sebarin tidak andal untuk pembelian nyata; model resmi sekarang **kunci harian**. Kode webhook/link email masih ada
  tetapi nonaktif (`email_login` false).
- Email pengguna hanya untuk authorship git. Hapus file dengan path variabel memakai `"${S:?}"`.
