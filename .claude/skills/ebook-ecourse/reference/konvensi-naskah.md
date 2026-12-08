# Konvensi naskah markdown yang dikenali mesin

Naskah ditulis penulis dalam markdown biasa. Mesin (`src/app.js` → `parseBlocks`/`buildChapter`, lalu
`src/magazine.js` untuk tata letak majalah) mengenali pola berikut. Kalau naskah memakai pola baru, lebih baik
menambah aturan generik di mesin daripada mengubah naskah penulis.

## Struktur bab
```
# Bab 5: Trimester Pertama (Minggu 1–13)      ← judul; "Bab N:" dibuang jadi nama bab
*Bagian 3 — Sembilan Bulan Bersama*            ← baris bagian (opsional; juga dari config.parts)
(paragraf pembuka = bagian "intro")
## 5.1 Judul Subbab: Anak Judul                 ← subbab bernomor → header besar + ilustrasi + nomor
### Judul kecil                                 ← h3 (bisa jadi checklist / kotak, lihat bawah)
## Pesan Ummi                                   ← gaya surat (regex /pesan ummi|surat dari ummi/)
## Lembar Refleksi                              ← daftar bernomor di dalamnya → kolom isian (textarea)
---
## Catatan untuk penulis (hapus sebelum terbit) ← kotak editor (hanya bila showEditorNotes) + hr di atasnya dibuang
```
Halaman tanpa nomor (Pembuka, Penutup, Lampiran, bonus) memakai `label` di config; judul `# Penutup: X` → nama "X".
Subbagian `##` tanpa nomor dipakai sebagai kunci tata letak memakai judul lengkapnya.

## Checklist interaktif
Daftar (`-` atau `1.`) PERTAMA setelah pemicu menjadi checklist, bila pemicunya terdaftar di `config.chapters[].checklists`:
- judul `### Judul` (tulis persis), atau
- paragraf yang seluruhnya tebal `**Judul**` (bisa diakhiri titik dua, dicocokkan tanpa `**`).
- `nth: 2` = pakai daftar ke-2. `kind: "self"` = cek diri (tidak dihitung progres). `tone: "danger"` = merah.
  `alert` = pesan yang muncul bila ada yang dicentang.
- Daftar tugas `- [ ] …` dikenali (penanda `[ ]` dibuang).
- Kutipan `>` yang berisi daftar tugas `- [ ]` (mis. kotak "Tugas Ayah — Bagian 1") DIBUKA jadi blok biasa
  sehingga judul tebal + daftarnya bisa jadi checklist.
- ID centang = `<bab>:<slug judul>` → JANGAN ganti judul/ID bab setelah terbit (centang pembaca hilang).

## Kotak (callout)
- Judul `###` yang diawali salah satu `config.callouts.tip` → kotak emas "Tips Ummi"; `callouts.warn` → kotak merah "Penting".
  Isinya: semua blok sampai `###`/`##` berikutnya. Boleh sekaligus jadi checklist.
- Kutipan `>` diawali `**🎁 …**` → kotak "Bonus" emas (+ tombol baca bila ada bonus `read`).
- Kutipan `>` dengan judul tebal + daftar, ATAU judul tebal diawali "Kapan Harus Segera…" → kotak merah "Tanda bahaya".
  Awalan emoji & "Kotak Penting:" di judul dibuang. Paragraf tebal sebelum daftar berikutnya ikut bergaya subjudul.
- `##` berjudul "Kapan Harus Segera …" → header kecil berikon detak jantung.

## Doa
Kutipan dengan urutan: `> **teks Arab**` (opsional), `> *transliterasi*`, `> "terjemahan" (sumber)` → kartu doa
(Arab RTL, font Amiri). Judul tebal di atas kutipan tetap paragraf biasa.

## Daftar & lainnya
- Daftar yang semua butirnya diawali `**Istilah.**` → kartu fitur (grid).
- Daftar di intro setelah kalimat "Di bab ini kita akan membahas:" (regex TOC_RE) ATAU yang semua butirnya diakhiri
  "(subbab x.y)" → kartu "Dalam bab ini" yang bisa diklik. Daftar `**Lampiran A** — Judul` → kartu "Isi lampiran".
- Tabel markdown → tabel responsif (kartu di HP). Sel berisi persis "Bab N" → tautan ke bab.
- `[teks](https://…)` → tautan keluar. `[nama bonus]` (placeholder di bonus.js) → tautan bonus.
- Tanda tangan surat: paragraf "Peluk hangat," / "Dengan sayang," lalu `**Ummi**` + `*Teman Ummi*`
  (dua baris atau satu baris `**Ummi** *Teman Ummi*`), atau satu baris `Dengan sayang, **Ummi — Teman Ummi**`.
- `[embedded content: peta perjalanan …]` → komponen Peta Perjalanan (content/peta.js).
- Ikon info: tulis `{{i: keterangan untuk pembaca}}` tepat setelah kalimat → tombol ⓘ, klik memunculkan gelembung.
  Tidak ikut tercetak & dibuang dari pencarian. Jangan taruh di kalimat yang dipakai sebagai pull quote.
- Sapaan `config.honorific` ("Bun") di teks tampil "Bun {nama}" bila pembaca mengisi profil.
