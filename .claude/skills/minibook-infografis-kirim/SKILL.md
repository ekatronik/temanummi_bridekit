---
name: minibook-infografis-kirim
description: "minibook+infografis+kirim — Menggabungkan minibook pendamping Teman Ummi (Untuk Calon Suami, Ayah Siaga, Untuk Nenek, dsb.) ke dalam e-course kit induk (Bride Kit, Mom & Baby Kit, Smart Kids Kit …) sebagai buku terpisah yang bisa dibuka sendiri lewat tautan ?baca=<id>, lengkap dengan tema warna sendiri, infografis & diagram SVG supaya mudah dicerna (terutama pembaca laki-laki), alur langkah bergambar, ketuk-untuk-memperbesar, pop-up Kirim (WhatsApp, Telegram, Email, Salin + kolom nama untuk sapaan) dan kata sandi wajib minimal 6 karakter (PBKDF2 di browser) sehingga hanya penerima yang bisa membuka, plus pratinjau artifact untuk HP. Gunakan setiap kali pengguna meminta minibook baru 'seperti Untuk Calon Suami', meminta minibook digabung ke kit, meminta tombol/pop-up kirim minibook ke pasangan/keluarga, meminta kata sandi pada tautan minibook, atau meminta diagram/infografis untuk minibook — walau kata 'skill' tidak disebut."
---

# minibook + infografis + kirim (Teman Ummi)

Resep ini merekam cara minibook **"Untuk Calon Suami"** digabung ke **Bride Kit**
(repo `ekatronik/temanummi_bridekit`, commit `e7ee3f1` … `33c3108`). Kode acuan yang sudah jadi ada di
repo itu; **salin dari sana**, lalu ganti nama buku, sapaan, dan palet.

Pakai bersama skill `ecourse-teman-ummi` (mesin e-course, palet, ilustrasi, build, cek) dan
`penulisan-ebook-teman-ummi` (menulis naskah). Skill ini hanya menambah tiga hal: **minibook di
dalam kit**, **infografis**, dan **Kirim + kata sandi**.

Bahasa dengan pengguna: Bahasa Indonesia, hangat, ringkas.

## Variabel yang ditetapkan di awal

Isi tabel ini dulu (tanya pengguna hanya bila tidak bisa disimpulkan dari naskah):

| Variabel | Contoh (Calon Suami) | Dipakai di |
|---|---|---|
| `BOOK` (id, huruf kecil) | `suami` | `?baca=suami`, `book: "suami"`, `body[data-book]`, `unlock_suami` |
| prefiks file | `cs-` | `content/cs-*.md`, id bab |
| pengirim → penerima | calon istri → calon suami | teks pop-up, layar kunci |
| sapaan penerima | `Bang` / `{Bang}` → "Bang Fajar" | `shareText`, `personalize()`, layar kunci |
| sapaan di kit induk | `Dik` | tidak boleh menimpa sapaan minibook |
| palet minibook | Biru Dongker & Pasir (`#3f6e8c`, `#2c4f68`, `#b98c4c`, `#f3e9d7`) | `body[data-book=…]` di style.css, konstanta infographics.js |

Contoh lain: Ayah Siaga (Mom & Baby Kit) → `BOOK=ayah`, sapaan `Ayah`; minibook untuk nenek →
`BOOK=nenek`, sapaan `Nek`. Satu kit boleh punya beberapa buku di `CFG.books`.

## Alur kerja

### 1. Naskah → konten

- Simpan ekspor naskah di `naskah/<nama>.md` (dari Claude Docs: `export` markdown).
- Buat `tools/convert_<nama>.py` meniru `tools/convert_calon_suami.py`: satu file per bagian,
  heading digeser naik satu tingkat, `Catatan penulis` dibuang kecuali kalimat "… ditinjau … sebelum
  terbit" yang jadi catatan editor, "Pesan Ummi" → `## Pesan Ummi di Akhir Bagian`, kotak tugas
  (mis. "Tugas Abang") tetap `###` supaya jadi checklist. Hasilnya **ditimpa** tiap kali dijalankan;
  sunting naskah, bukan `content/`.

### 2. Daftarkan buku di kit induk

Detail kode: `references/kode.md` §1–2.

- `src/config.js`
  - `books.<BOOK>`: `title, subtitle, kind, mark, tagline, bonusIntro, bonusFoot, shareText`
    (`shareText` memakai placeholder sapaan, mis. `"{Bang}, ini buku kecil dari Ummi untukmu. …"`).
  - `parts`: satu part `{ title, book, chapters: [...] }`.
  - `chapters`: tiap bab `book: "<BOOK>"`, `prefix: "Bagian"`, `label` untuk Pembuka/Penutup,
    `navTitle`, `checklists` (heading persis judul `###`).
- `src/app.js` (sudah generik, salin bila kit belum punya): `MODE` dari
  `window.BOOK_FORCE_MODE || ?baca=`, `inScope/scoped`, `bonusItems()` dengan `book`/`alsoFor`,
  sidebar `#book-nav`, pager per buku, `last_<BOOK>`, `guest_<BOOK>` dari `?untuk=`,
  `personalize()` yang memakai sapaan minibook dalam MODE dan **tidak** menyentuh bab minibook di
  mode kit induk.
- `content/bonus.js`: kartu `type: "minibook"` (membuka buku + tombol Kirim) dan bonus milik buku
  (`book: "<BOOK>"`). Bonus kit induk yang relevan untuk penerima → `alsoFor: ["<BOOK>"]`.
- `src/style.css`: tema `body[data-book="<BOOK>"]` (variabel warna saja) + `body.mode-<BOOK>`.
- **Urutan init penting:** `store.load()` harus dipanggil **sebelum** blok `if (MODE)` yang
  menyimpan `guest_`, jika tidak data lama (termasuk status terbuka) tertimpa dan buku terkunci
  lagi setelah reload. Lalu `unlockBook().then(() => checkIncomingLink()).finally(render…)`.

### 3. Infografis & diagram (supaya mudah dicerna)

Pembaca minibook laki-laki lebih cepat menangkap **skema, perbandingan, angka, tahapan** daripada
paragraf. Tiap bagian minimal 2–4 infografis di titik yang padat konsep.

- `src/infographics.js` → `window.INFO = { render(nama), icon(nama), names, icons }`.
  Helper siap pakai: `T`, `TL`, `wrap`, `svg`, `card`, `arrow`, `check`, `cross`, `badge`,
  `heart`, `person`, `place` (ikon di dalam infografis), `bezY` (titik di atas kurva). Daftarkan
  di `build.py` setelah `illustrations.js`: `opt(SRC / "infographics.js")`.
- Pola yang terbukti (contoh nama di Calon Suami):
  - **Diagram konsep**: 4 sisi peran (`empatSisi`), gunung es (`gunungEs`), jembatan dua keluarga
    (`jembatan`), dual SIM (`dualSim`).
  - **Lampu/skala**: lampu indikator, lampu jalan hijau-kuning-merah (`lampuIndikator`, `lampuJalan`).
  - **Do vs don't / perbandingan**: gaya marah (`gayaMarah`), uji jujur (`ujiJujur`), saringan.
  - **Tahapan & jadwal**: persimpangan (`limaPersimpangan`), jadwal KUA (`jadwalKUA`), waktu
    vaksin, 3 hari pertama (`tigaHari`), ritme ijab qabul (`ritmeQabul`).
  - **Angka/anggaran**: RAB nikah (`rabNikah`), pos dompet (`dompet`).
- Pasang lewat `content/tata-letak.js`:
  `spots: { "2.2": [{ at: "Ukurannya sederhana", info: "ujiJujur" }] }` (jangkar = teks polos
  paragraf/judul `###`, atau `"awal"`/`"akhir"`), dan daftar bernomor jadi alur bergambar:
  `flows: { "Dengarkan sampai selesai": ["ear", "repeat", "ask", "speak"] }` (jumlah ikon = jumlah
  langkah).
- **Ketuk untuk memperbesar**: `figure.info` di HP terlalu kecil → klik membuka `#zoom-dialog`
  layar penuh yang bisa digeser (`references/kode.md` §4).
- **Semua angka & label diambil dari naskah**; grep dulu. Jangan menambah fakta medis/hukum/biaya.
- Cek dengan `scripts/galeri-infografis.js` (screenshot tiap infografis + deteksi teks keluar
  kanvas), lalu **lihat gambarnya**. Masalah yang pernah muncul: teks diamond/bullet bertumpuk,
  label jembatan menabrak gambar, kotak angka terlalu sempit, titik tidak menempel di jalan
  (pakai `bezY`).

### 4. Pop-up Kirim

`#share-book-dialog` (HTML & JS lengkap: `references/kode.md` §3):

- Kolom **nama penerima** → sapaan "Bang {nama}" di pesan dan di dalam buku (`&untuk=`), disimpan
  di profil (`profile().partner`). `cleanName` membuang karakter selain huruf/spasi, maks 24.
- Kolom **kata sandi** (wajib), label dengan keterangan kecil `minimal 6 karakter`, placeholder
  sama, tombol Lihat/Sembunyikan, petunjuk dinamis "Kurang N karakter lagi (minimal 6)." → "✓ Tautan
  terkunci. Beri tahu kata sandinya langsung, jangan di pesan yang sama."
- Pesan bisa disunting (+ "Kembalikan pesan awal"), pratinjau tautan.
- Empat tombol saja: **WhatsApp** (`wa.me/?text=`), **Telegram** (`t.me/share/url`), **Email**
  (`mailto:`), **Salin** (clipboard, fallback `prompt`). Pakai **logo resmi** (SVG WA `#25D366`,
  Telegram `#26A5E4`). **Jangan** menambah tombol "Aplikasi lain…"/`navigator.share` — pengguna
  memintanya dihapus.
- Sebelum sandi valid, tombol diberi `.off` + `aria-disabled`; listener *capture* memblokir klik
  dan memunculkan toast "Isi kata sandi dulu (minimal 6 karakter), ya."

### 5. Kata sandi (kunci di sisi pembaca)

- Tautan: `…/index.html?baca=<BOOK>&untuk=<nama>&kunci=<salt>.<hash>#<bab-pertama>`.
  `kunci` = garam acak 9 byte + PBKDF2-SHA256 120.000 putaran, 16 byte, base64url. **Kata sandi
  tidak pernah ada di tautan.** `PASS_MIN = 6`.
- Layar `#book-lock`: sapaan, kolom sandi, pesan salah (diperlambat bertahap), `#lk-bad` bila
  tautan tanpa/rusak kunci (buku tetap terkunci). Sandi benar → `store.data["unlock_<BOOK>"] = kunci`
  sehingga tidak ditanya lagi di perangkat itu.
- WebCrypto hanya ada di https/file; tampilkan pesan bila `crypto.subtle` tidak tersedia.
- **Selalu jelaskan batasnya kepada pengguna**: ini kunci di browser. Orang yang menghapus
  `?baca=…` membuka kit induk utuh, dan file HTML-nya tetap berisi semua teks. Perlindungan
  sungguhan butuh membership/hosting dengan login di server.

### 6. Build, uji, pratinjau

```bash
python3 tools/convert_<nama>.py && python3 build.py
node --check src/*.js
SK=.claude/skills/minibook-infografis-kirim/scripts
node $SK/galeri-infografis.js . <scratchpad>/galeri          # lalu lihat PNG-nya
node $SK/uji-kirim-kunci.js dist/index.html <scratchpad>/uji # alur kirim + kunci, harus "LULUS"
python3 $SK/buat-pratinjau.py dist/index.html <BOOK> <sandi-contoh> <scratchpad>/preview/index.html "<Judul> — Teman Ummi (pratinjau)"
```

- Uji regresi kit induk juga (bab induk, bonus, cetak) supaya mode minibook tidak bocor.
- Screenshot HP (`devices['iPhone 13']`): layar kunci, bab dengan infografis, zoom.
- Pratinjau: penampil artifact claude.ai **membuang `?query`**, jadi terbitkan dua artifact privat
  dengan `publish_files`: (1) `dist/index.html` = kit induk (coba pop-up Kirim), (2) berkas dari
  `buat-pratinjau.py` yang menyuntikkan `window.BOOK_FORCE_MODE` + `BOOK_FORCE_KUNCI` (coba layar
  kunci dengan sandi contoh, mis. `bismillah`). Republish dengan `slug` + `base_version` tiap
  perubahan. Tombol cetak/unduh tidak berfungsi di penampil.
- Commit berbahasa Indonesia, push. Tanpa PR kecuali diminta.

### 7. Laporan

Ringkas: apa yang dibangun (jumlah bab, infografis, alur bergambar), cara mengirim, tautan
pratinjau + sandi contoh, batas keamanan kata sandi, dan daftar "sebelum rilis": `url` bonus,
tinjauan ahli (ustadz/dokter/psikolog/petugas terkait), teks Arab doa, `showEditorNotes: false`,
keputusan hosting/membership.

## Keamanan & privasi

- Rahasia (mis. secret redirect/membership dari panduan hosting) hanya di pengaturan environment
  hosting. Jangan ditulis di kode, chat, repo, atau pratinjau; bila pengguna mengunggahnya,
  sarankan membuat ulang.
- Jangan commit `.env`. Email pengguna hanya untuk authorship git.

## Jebakan yang pernah terjadi

- Menyisipkan blok `spots`/`flows` dengan pencarian string `"  },\n"` ikut cocok di dalam
  `"    },\n"` → sisipan masuk ke objek `quotes`. Sunting tata-letak.js dengan Edit yang tepat.
- `store.save()` sebelum `store.load()` menimpa status terbuka → buku terkunci lagi setelah reload.
- Playwright menolak mengklik tombol `aria-disabled`; di uji pakai `{ force: true }` (perilaku
  memang diinginkan).
- Regex tanda tangan penutup surat perlu `Dengan sayang` di magazine.js agar tampil sebagai tanda
  tangan.
- `splitTerm` memisah judul tebal langkah pada `:` `.` `,`.

## Contoh kedua: "Minibook untuk Ayah" (Mom To Be Kit)

Diterapkan ulang di proyek Mom To Be Kit (`temanummi_momtobekit`, mesin turunan Bride Kit). Kode di sana
sudah **generik**: semua teks khusus penerima ada di `CFG.books.<id>`, bukan di app.js/index.html.

- Field buku tambahan: `hon` (sapaan di layar kunci & pesan: "Ayah" → "Ayah Fajar"), `textHon` (kata sapaan
  di naskah yang ikut diberi nama; kosongkan bila naskah tidak memakai sapaan vokatif yang aman),
  `recipient`, `shareLabel`, `nameLabel`, `shareIntro`, `lockText`, `lockBad`, `dcTitle`, `dcSource`
  (judul & kalimat sumber disclaimer versi minibook). `shareText` memakai placeholder `{hon}`.
- Kotak minibook di sidebar (`#bk-title`, `#bk-share`) diisi dari buku pertama di `CFG.books`.
- Penggabungan mesin dilakukan dengan `git merge-file` tiga arah per file (base = Bride Kit sebelum fitur
  minibook, theirs = Bride Kit terbaru, ours = kit tujuan), lalu konflik diselesaikan dengan skrip.
- Naskah satu file → `tools/convert_ayah.py` (Pembuka / Bagian 1–6 / Penutup + Lembar Refleksi).
- 20 infografis palet C di `src/infographics.js`: garis waktu (`scale()`), ✓/✕ (`row()`), kartu ikon (`tile()`).
- `uji-kirim-kunci.js` sekarang mulai dari `#bonus` dan menandai disclaimer sudah dibaca.

Jebakan baru:
- **Popup disclaimer kunjungan pertama muncul DI ATAS layar kunci** → penerima tidak bisa mengetik sandi.
  Panggil popup setelah `unlockBook()` selesai dan jangan buka saat `body.locked`.
- Disclaimer kit induk memakai sapaan & tautan kit induk (mis. "Bun", Lampiran F) → beri versi minibook.
- Eyebrow ganda "Minibook · Minibook untuk Ayah": `partName` melewati `kind` bila judul part sudah diawali kata itu.
- Pull quote yang sama dengan kalimat tepat di atasnya terasa mengulang → pilih kalimat lain.
