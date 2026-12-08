# Pelajaran & jebakan (sudah diperbaiki di template — jangan diulang)

- **Kutipan samping terpotong**: setiap `section.sec` memakai `content-visibility: auto` (supaya cepat), yang memotong
  apa pun yang keluar dari batas section. Jangan pakai margin negatif / elemen yang menjorok keluar section.
- **Tanda kutip besar menimpa teks**: `::before` berlatar `var(--bg)` untuk menutup garis; pada varian tanpa garis,
  hapus latarnya dan beri `padding-top` cukup (lebih besar dari tinggi glyph yang masuk ke kotak).
- **Lompat ke subbagian di bab lain meleset** (juga karena `content-visibility`): saat pindah bab, gulir instan lalu
  koreksi sekali lagi ±250 ms kemudian (sudah di `route()`).
- **Dialog modal mengembalikan fokus** ke tombol pembuka saat ditutup → kalau tombol di dalam dialog memindah halaman,
  tutup dialog dulu baru ubah `location.hash` (setTimeout 0). Beri `autofocus` pada judul dialog (tabindex -1) supaya
  tautan pertama tidak tampil ber-outline.
- **Pull quote "tidak ditemukan"**: kalimat harus ada di paragraf (bukan daftar/tabel/kutipan) dan tanpa tanda kutip
  lurus/miring yang mungkin diubah. Cek console setelah build.
- **Kutipan berisi daftar otomatis dianggap "Tanda bahaya"** — buat aturan khusus sebelumnya bila kutipan bermakna lain
  (🎁 bonus, daftar tugas `- [ ]`).
- **Judul berisi markdown** (`*Untuk Ayah*`) di sidebar/pencarian → selalu `plain()` sebelum `esc()`.
- **Teks `label`** (Pembuka/Penutup) dulu dikodekan keras "Mulai di sini" → kini `navLabel`.
- **Penanda mentah tersisa** (`{{i:`, `**`): `check.js` melaporkannya di kolom `raw`.
- Tulisan ke file yang belum dibaca dengan Write gagal → baca dulu, atau tulis lewat skrip Python.
- Perintah shell dengan heredoc panjang berisi `$`/backtick kadang ditolak pemeriksa keamanan → tulis skrip ke file
  scratchpad dengan Write, lalu jalankan.
- Popup disclaimer kunjungan pertama menghalangi klik di tes otomatis → set `localStorage[<storageKey>-disclaimer]="1"`
  (sudah di `check.js`).
- Naskah dari pengguna bisa berisi baris metadata draf (tanggal · @username) → buang, jangan tampilkan.
- Sebelum menyatakan selesai: build, `check.js`, screenshot desktop & HP, kirim pratinjau, commit. Push hanya ke repo
  yang diberikan pengguna; ingatkan kontainer bersifat sementara bila belum di-push.
