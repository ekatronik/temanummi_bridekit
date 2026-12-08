# Opsi config, tata letak, peta, bonus, profil

Contoh nyata lengkap: `examples/momtobekit/` (config.js, tata-letak.js, peta.js, bonus.js, README.md).

## `src/config.js` → `window.BOOK_CONFIG`
| Kunci | Isi |
| --- | --- |
| `title`, `subtitle`, `tagline` | Nama ebook & merek (title tab, eyebrow, ekspor). |
| `storageKey` | Kunci localStorage UNIK per ebook, mis. `teman-ummi-<slug>-v1`. Jangan diubah setelah terbit. |
| `version`, `updated` | "0.1", "3 Desember 2026" → footer, sidebar, disclaimer. |
| `honorific` | Sapaan di naskah ("Bun") → dipersonalisasi "Bun {nama}". |
| `showEditorNotes` | `true` selama draf (catatan penulis tampil kuning); `false` untuk rilis. |
| `searchSuggest` | Chip saran di dialog cari. |
| `callouts.tip` / `callouts.warn` | Awalan judul `###` → kotak Tips / Penting. |
| `parts` | `[{ title, chapters: ["bab-1", …] }]` → label "Bagian N" di sidebar & eyebrow. |
| `chapters` | Urutan sidebar. Lihat di bawah. |

Konstanta teks yang dipakai berulang (mis. `DARURAT`, `HEALING` untuk `alert`) ditaruh di atas file.

### Entri `chapters`
```js
{ id: "bab-5", file: "bab-5.md", checklists: [
    { heading: "Judul ### persis", hint: "Centang yang sudah kamu lakukan." },
    { heading: "Kapan …", kind: "self", tone: "danger", hint: "Cek diri: …", alert: DARURAT },
    { heading: "Judul", nth: 2 },
] }
{ id: "bab-8", num: 8, comingSoon: true }            // belum ada naskah → "Segera hadir"
{ id: "pembuka", file: "pembuka.md", num: 0, label: "Pembuka", navLabel: "Mulai di sini",
  navTitle: "Surat, cara membaca & peta", deck: "Kalimat di hero." }
{ id: "lampiran", file: "lampiran.md", label: "Lampiran", icon: "≡", heroIcon: "A–F", navTitle: "…" }
{ id: "untuk-ayah", file: "untuk-ayah.md", label: "Untuk Ayah", name: "Minibook untuk Ayah",
  part: "Bonus · Minibook untuk Ayah", theme: "ayah", sideHead: { kicker: "Bonus", title: "Minibook untuk Ayah" } }
```
- `label` = halaman tanpa nomor bab. `navLabel` teks kecil sidebar, `icon` simbol bulat sidebar, `heroIcon` simbol besar hero,
  `name` judul pengganti, `part` eyebrow bila tidak ada di `parts`, `sideHead` label pemisah sidebar di atasnya,
  `theme` → `body[data-theme="…"]` saat halaman itu dibuka (tulis variabel CSS-nya di style.css).
- `deck` = kalimat ringkas di hero (dipakai juga untuk bab bernomor).

## `content/tata-letak.js` → `window.BOOK_LAYOUT`
```js
"bab-5": { hero: "fruit", tone: "sage",                 // tone: rose | sage | gold | cream
  art: { "5.1": "ultrasound", "Judul ## tanpa nomor": "map" },
  quotes: { "0": "kalimat di intro", "5.1": "kalimat persis di subbab 5.1" } }
```
Motif ilustrasi yang tersedia ada di komentar atas file ini dan di `src/illustrations.js` (±69 motif SVG orisinal:
umum + kehamilan). Tambah motif baru di `illustrations.js` (gaya garis tebal, warna dari konstanta INK/R/S/G…).
Gambar sendiri: `content/images/bab-4.jpg` (hero) atau `bab-4-1.jpg` (subbab) otomatis menggantikan ilustrasi.

## `content/peta.js` → `window.BOOK_JOURNEY` (opsional)
Tahapan `{ when, weeks: [dari, sampai), title, items, chapters }`. `weeks` dipakai menandai "Kamu di sini" dari tanggal
di profil. `draft: true` menampilkan catatan editor; set `false` setelah semua bab masuk dan isi tahapan dicocokkan.

## `content/bonus.js` → `window.BOOK_BONUS`
`categories` + `items: [{ id, category, type: pdf|canva|video|foto|link|kupon, title, desc, url, chapter, cover, code,
placeholder, icon, read, button, note }]`. `url: ""` → "Segera tersedia". `read: "<id bab>"` → tombol "Baca di sini"
ke halaman di e-course. `chapter` → kartu juga muncul di akhir bab itu.

## Profil & tanggal (bagian yang paling spesifik tema)
- Dialog profil ada di `src/index.html` (`#profile-dialog`): nama panggilan, tanggal lahir, dan field tanggal tema.
  Mom To Be Kit: HPHT + HPL (`#pf-hpht`, `#pf-hpl`; HPL otomatis dari HPHT, rumus Naegele) → usia kehamilan di chip profil
  & peta. Bride Kit (repo `ekatronik/temanummi_bridekit`): tanggal akad.
- Logika ada di `src/app.js` blok "peta perjalanan (Pembuka) & hitungan kehamilan" dan "profil". Untuk tema lain,
  ganti field & perhitungannya di dua tempat itu, juga `pack/unpack` link pindah perangkat (kunci `k`, `l`, `la`).

## Build
`python3 build.py` menggabungkan `content/*.md` (sebagai `window.BOOK_SOURCES`), bonus/tata-letak/peta, config,
ilustrasi, magazine, app, dan CSS ke `dist/index.html`. Font dari Google Fonts (Fraunces, Plus Jakarta Sans, Amiri).
