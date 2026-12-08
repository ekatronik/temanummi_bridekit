---
name: ebook-ecourse
description: Bangun ebook/e-course web interaktif satu file HTML (pola "Teman Ummi" — Bride Kit, Mom To Be Kit) dari naskah markdown per bab, untuk tema apa pun. Pakai saat pengguna ingin membuat ebook atau e-course baru dari file naskah (pembuka, bab, penutup, lampiran, bonus), menambah bab, mengganti palet warna, membuat halaman bonus/minibook, ikon info, disclaimer, atau nomor versi pada e-course jenis ini.
---

# Ebook e-course "pola Teman Ummi"

Hasil akhirnya satu file `dist/index.html` mandiri (bisa dibuka offline, di-host statis, atau dikirim) berisi:
sidebar bab bergrup "Bagian", hero bab bergaya majalah dengan ilustrasi SVG, checklist interaktif, kotak Tips/Penting,
kotak tanda bahaya, kartu doa Arab, pull quote, kolom Lembar Refleksi, pencarian, penanda, profil pembaca (sapaan
personal), cetak checklist, pindah data antar-perangkat lewat link, halaman Bonus, ikon info ⓘ, disclaimer, dan nomor versi.
Semua data pembaca tersimpan di `localStorage` browser.

Mesin siap pakai ada di `template/` (folder skill ini). Contoh lengkap satu ebook nyata (Mom To Be Kit) ada di
`examples/momtobekit/`. Baca `reference/` sebelum menulis config.

## Alur kerja

1. **Pahami permintaan & naskah.** Pengguna biasanya mengirim naskah bertahap (pembuka + 3 bab dulu, sisanya menyusul).
   Baca SEMUA naskah yang dikirim sampai habis sebelum membangun. Tanyakan hanya yang tidak bisa disimpulkan:
   nama repo (ebook baru = repo baru; pengguna yang membuatkan), persona pembaca (untuk palet), sapaan pembaca
   (mis. "Bun", "Kak", "Yah"), tanggal yang relevan di profil (mis. tanggal akad, HPHT/HPL), dan bab mana yang dibangun dulu.
2. **Siapkan proyek** (di luar repo lain, mis. `/home/user/<nama-proyek>`):
   ```
   cp -r <skill>/template/* <proyek>/      # build.py + src/
   mkdir -p <proyek>/content
   ```
   Salin naskah ke `content/` dengan nama tetap: `pembuka.md`, `bab-1.md` … `bab-N.md`, `penutup.md`, `lampiran.md`,
   bonus seperti `untuk-ayah.md`. Buang baris metadata draf (mis. "Dec 3, 2026 · @username") dari naskah.
3. **Tulis `src/config.js`** dari contoh `examples/momtobekit/src/config.js` (lihat `reference/config.md`):
   judul, `storageKey` unik per ebook, `honorific`, `version`, `updated`, `parts`, `chapters` (checklist per bab),
   `callouts`, `searchSuggest`. Bab yang belum dikirim → `{ id: "bab-8", num: 8, comingSoon: true }`.
4. **Tulis `content/tata-letak.js`** (ilustrasi hero/subbab + pull quote per subbab), `content/peta.js` (peta perjalanan,
   opsional; `draft: true` sampai semua bab ada), `content/bonus.js` (kartu bonus; `url: ""` = "segera tersedia").
   Pull quote HARUS kalimat yang persis ada di paragraf naskah (bukan di dalam daftar/tabel); pilih yang tanpa tanda kutip.
5. **Sesuaikan string merek** di `src/index.html` (title, footer, teks disclaimer, `meta theme-color`), field tanggal profil
   (lihat `reference/config.md` § Profil), dan palet di `src/style.css` (lihat `reference/palet.md`).
6. **Build & cek:** `python3 build.py` lalu `node <skill>/scripts/check.js dist/index.html` (Playwright sudah terpasang).
   Semua checklist yang dikonfigurasi harus muncul (angka `cl`), tidak ada peringatan "kutipan … tidak ditemukan",
   `raw` kosong, console bersih. Ambil screenshot bagian baru (desktop 1280 & HP 390) dan LIHAT sendiri.
7. **Kirim pratinjau** `dist/index.html` ke pengguna (SendUserFile), ringkas apa yang dibangun & keputusan yang diambil.
8. **Commit** di repo lokal; push hanya setelah pengguna memberi nama repo. Ingatkan bahwa kontainer bersifat sementara.

## Aturan isi yang sudah disepakati pengguna (terapkan dari awal di ebook baru)

- **Catatan untuk penulis** (`## Catatan untuk penulis (hapus sebelum terbit)`) TIDAK ditampilkan ke pembaca saat rilis:
  - tautan/sumber → kumpulkan di lampiran khusus "Daftar Sumber dan Rujukan" (per bab + rujukan utama, tanggal cek);
  - hal yang perlu dicek/berbeda pendapat/bisa berubah → ikon info `{{i: …}}` di kalimat terkait, ditulis untuk
    pembaca ("isi Buku KIA bisa berbeda antar edisi; cocokkan dengan milikmu"), bukan bahasa internal ("perlu ditinjau");
  - sisanya (planner, rujukan silang, tugas penulis) → arsip `docs/catatan-penulis.md` (tidak dibangun).
  Selama draf, `showEditorNotes: true` menampilkannya sebagai kotak kuning.
- **Disclaimer** popup sekali di kunjungan pertama + tautan di footer & sidebar: penulis bukan ahli, isi dari referensi
  + pengalaman pribadi, bukan pengganti tenaga ahli, ikuti arahan ahli, kotak darurat. Sesuaikan profesi dengan tema.
- **Nomor versi** di footer/sidebar/disclaimer dari `version` & `updated` di config.
- **Minibook untuk pasangan/keluarga** (mis. Minibook untuk Ayah) → buku terpisah di kit yang sama (`books` + `book`),
  dipecah per Bagian, bertema warna sendiri, dengan infografis dan tombol Kirim berkata sandi. Ikuti skill
  `minibook-infografis-kirim`. Bonus bacaan biasa yang pendek boleh tetap satu halaman (`sideHead`, `theme`, `read`).
- Selalu tulis ringkasan ke pengguna dalam Bahasa Indonesia yang santai-sopan; jelaskan keputusan desain singkat.

## Rujukan

- `reference/konvensi-naskah.md` — pola markdown yang dikenali mesin (checklist, kotak, doa, alarm, refleksi, ⓘ, dst).
- `reference/config.md` — semua opsi config, tata letak, peta, bonus, profil, tema per halaman.
- `reference/palet.md` — cara memilih & menerapkan palet (persona → warna), palet yang sudah dipakai.
- `reference/pelajaran.md` — jebakan yang pernah terjadi & solusinya. BACA sebelum mengubah CSS/JS.
- Skill `minibook-infografis-kirim` (folder sebelah) — minibook pendamping sebagai buku terpisah (`?baca=<id>`), infografis SVG, pop-up Kirim + kata sandi. Mesin di `template/` sudah mendukungnya (`books`, `book`, `prefix`, `spots`, `flows`); contoh lengkap: `examples/momtobekit` (bab `ay-*`, `src/infographics.js`, `tools/convert_ayah.py`).
- `scripts/check.js` — pemeriksa otomatis; `scripts/palettes.py` — membuat kartu perbandingan palet (PNG/HTML) untuk ditawarkan ke pengguna.
