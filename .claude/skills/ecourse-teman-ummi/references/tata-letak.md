# Format content/tata-letak.js (window.BOOK_LAYOUT)

Satu entri per id bab (`"pembuka"`, `"bab-1"`, …, `"penutup"`, `"lampiran"`).

```js
"bab-3": {
  hero: "nursing",            // motif ilustrasi pembuka bab
  tone: "rose",               // latar ilustrasi: rose | sage | gold | cream
  art: {                      // ilustrasi kepala subbab; kunci = nomor subbab,
    "3.1": "nursing",         // atau judul persis untuk bagian tanpa nomor
    "Peta perjalanan Bunda": "footprints",
  },
  quotes: {                   // kutipan pilihan; teks harus PERSIS ada di naskah
    "0": "Bunda dan si kecil sama-sama sedang belajar.",   // "0" = pembuka bab
  },
  spots: {                    // sisipan di tengah teks, per subbab
    "3.6": [
      { at: "awal", art: "pump", tone: "sage" },            // ilustrasi kecil mengapung
      { at: "Berapa lama ASIP bisa disimpan?",               // setelah judul ### ini
        info: "simpanASIP",                                  // infografis selebar kolom
        caption: "Makin dingin tempatnya, makin lama ASIP bisa disimpan." },
    ],
  },
  flows: {                    // ikon alur langkah; kunci = awal teks langkah pertama
    "Duduk atau berbaring": ["sit", "belly", "nose", "mouth", "bring"],
  },
},
```

## Jangkar `at`

- `"awal"` — sebelum paragraf pertama subbab.
- `"akhir"` — di akhir subbab.
- teks lain — setelah blok (paragraf, daftar, tabel, kutipan) yang teks polosnya **memuat** teks
  itu, atau setelah judul `###` yang **sama persis / diawali** teks itu.
- Jangkar yang tidak ketemu → `console.warn("[tata letak] sisipan … tidak ditemukan")` dan
  sisipan dipindah ke akhir subbab. `scripts/cek-bab.js` menampilkan peringatan ini.

## Kunci `flows`

Dicocokkan dengan teks polos langkah pertama (`startsWith`); bila tidak ada yang cocok, dipakai
judul `###` terakhir atau kunci subbab. Jumlah ikon sebaiknya sama dengan jumlah langkah.

## Menambah motif / infografis

- Motif: fungsi tanpa argumen yang mengembalikan isi SVG 240×180, didaftarkan ke `ILLUS.M`
  (lihat `src/illus-baby.js`; helper ada di `ILLUS.h`).
- Infografis: tambahkan ke objek `F` di `src/infographics.js`; pakai `svg(680, tinggi, isi, label)`,
  `T()` untuk teks, `card()`, `check()`, `cross()`, `arrow()`. Lebar 680, tinggi secukupnya.
- Ikon langkah: tambahkan ke `ICONS` (64×64) di file yang sama.
- Gambar sendiri: `content/images/bab-4.jpg` (pembuka bab) atau `bab-4-1.jpg` (subbab) otomatis
  menggantikan ilustrasi.
