# Smart Kids Kit — Teman Ummi (e-course)

Web e-course satu halaman untuk Bunda yang mendampingi ananda usia 4–10 tahun. Isinya buku utama
*Teman Ummi: Panduan Mendampingi Ananda 4–10 Tahun* (Bab 1–12, Penutup, Lampiran) ditambah tiga minibook
dalam satu file: **Ananda dan Gawai**, **Ayah, Teladan Pertama Ananda**, dan **Lindungi Ananda dari Bullying**.
Checklist interaktif, progres belajar, Lembar Review, peta perjalanan menurut usia, cetak checklist —
semua tersimpan di browser (tanpa server, tanpa login). Mesinnya disalin dari `mombabykit/`.

## Pakai

- Buka `dist/index.html` langsung di browser, atau unggah file itu ke hosting statis mana pun.
- Setelah mengubah naskah atau tata letak, jalankan `python3 build.py` (dari folder `smartkidskit/`).

## Struktur

```
naskah/                 4 naskah induk dari penulis + "Lembar Review.md"
tools/convert.py        pecah naskah induk → content/*.md   (MENIMPA file bab!)
content/*.md            isi per bab: bab-1..12, penutup, lampiran, gawai(-1..5), ayah(-1..5), bullying(-1..6)
content/tata-letak.js   ilustrasi per subbab, infografis sisipan, ikon alur langkah
content/peta.js         Peta perjalanan Bunda (usia 4–10 tahun, dari tabel naskah)
content/bonus.js        13 alat kit (planner, template, checklist): isi link di `url`
src/illus-kids.js       motif ilustrasi anak 4–10 tahun, Ayah, sekolah, gawai (±65 motif)
src/infographics.js     infografis (21) dan ikon langkah
src/config.js           daftar bab, bagian, minibook (`books`), checklist tambahan
```

## Minibook di dalam e-course

- Bab minibook punya `book` di `src/config.js`; labelnya "Gawai · Bab 2", "Ayah · Bab 3", dst.
- Tulisan "Bab 3" di dalam minibook menaut ke bab minibook itu; "Bab 3 ebook utama" menaut ke buku utama.
- Minibook Ayah menyapa "Ayah" (petunjuk checklist, kolom jawaban, Lembar Review "Tentang Ayah").

## Palet "Kebun Pagi"

| Peran | Warna | Hex |
| --- | --- | --- |
| Utama (tombol, aksen) | Hijau toska | `#3e8a84` |
| Utama gelap | Toska tua | `#2a6461` |
| Pendamping | Biru krayon | `#5b8ec4` |
| Aksen ceria | Kuning pensil | `#e0a93b` |
| Aksen hangat | Koral | `#ec8b6e` |
| Latar | Krem kertas | `#faf7ef` |
| Teks | Hijau arang | `#23302f` |
| Tanda bahaya saja | Merah bata | `#b5533c` |

## Palet per minibook

Setiap minibook punya warna utamanya sendiri (diatur di akhir `src/style.css`, blok `[data-book="…"]`).
Warna ini aktif saat bab minibook dibuka, dan bab minibook di sidebar ikut diberi warnanya.
Merah bata tetap sama di semua buku.

| Buku | Nama palet | Utama | Utama gelap | Pendamping |
| --- | --- | --- | --- | --- |
| Buku utama | Kebun Pagi | `#3e8a84` | `#2a6461` | `#5b8ec4` |
| Ananda dan Gawai | Layar Biru | `#3d6fb6` | `#2a4f85` | `#3e8a84` |
| Ayah, Teladan Pertama Ananda | Kayu Jati | `#8a6538` | `#634725` | `#4f7a8c` |
| Lindungi Ananda dari Bullying | Ungu Pelindung | `#7a5fa6` | `#58437f` | `#5b8ec4` |

## Sebelum rilis

- `showEditorNotes: false` di `src/config.js`.
- Isi `url` setiap alat di `content/bonus.js`.
- Cek ulang nomor layanan (SAPA 129, 110, 119), aturan SPMB, PP Tunas, dan angka yang ditandai catatan penulis.
