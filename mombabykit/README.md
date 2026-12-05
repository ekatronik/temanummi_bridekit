# Mom & Baby Kit — Teman Ummi (e-course)

Web e-course satu halaman untuk ibu muda, dari masa menanti kelahiran sampai si kecil berusia 3 tahun.
Memakai mesin yang sama dengan Bride Kit (folder induk repo ini): daftar bab di sidebar, checklist
interaktif, progres belajar, cetak checklist, semua tersimpan di browser (tanpa server, tanpa login).

## Pakai

- Buka `dist/index.html` langsung di browser, atau unggah file itu ke hosting statis mana pun.
- Setelah mengubah naskah atau tata letak, jalankan `python3 build.py` (dari folder `mombabykit/`).

## Struktur

```
naskah/                 naskah induk dari penulis (satu file utuh)
naskah/Lembar Review.md pertanyaan reflektif di akhir tiap bab (6 per bab + Penutup)
tools/convert.py        pecah naskah induk → content/*.md   (MENIMPA file bab!)
tools/recolor.py        alat bantu menggeser rona warna (dipakai saat membuat palet)
content/*.md            isi per bab (boleh disunting langsung)
content/tata-letak.js   ilustrasi per subbab, infografis sisipan, ikon alur langkah, kutipan
content/peta.js         Peta perjalanan Bunda (tahap usia, termasuk masa menanti HPL)
content/bonus.js        alat kit (planner, tracker, template, checklist): isi link di `url`
content/disclaimer.md   disclaimer kesehatan
src/illustrations.js    motif ilustrasi dasar + palet ilustrasi
src/illus-baby.js       motif ilustrasi ibu & bayi (±90 motif)
src/infographics.js     infografis (28) dan ikon langkah (93)
src/magazine.js         aturan tata letak majalah (alur langkah, linimasa, mitos vs fakta, dsb.)
src/config.js           daftar bab, bagian, checklist tambahan
src/app.js, style.css   logika & tampilan
```

## Palet "Senja Lavender"

| Peran | Warna | Hex |
| --- | --- | --- |
| Utama (tombol, aksen) | Lavender mauve | `#8e6c9f` |
| Utama gelap (judul, teks aksen) | Plum lembut | `#6a4c7c` |
| Latar lembut | Lavender kabut | `#eee7f2` / `#f6f1f7` |
| Pendamping | Biru kabut (misty blue) | `#6f93a8` / `#e3edf2` |
| Aksen hangat | Sampanye | `#c4a170` |
| Aksen kulit/pelukan | Aprikot | `#e3a487` / `#fbece4` |
| Latar halaman | Krem susu | `#f9f6f4` |
| Teks | Plum arang | `#2f2838` |

Warna diatur di `:root` pada `src/style.css` dan konstanta di awal `src/illustrations.js`.

## Menambah ilustrasi di tengah teks

Di `content/tata-letak.js`, bagian `spots` per subbab:

```js
"3.6": [
  { at: "awal", art: "pump", tone: "sage" },                       // ilustrasi kecil mengapung
  { at: "Berapa lama ASIP bisa disimpan?", info: "simpanASIP",      // infografis selebar kolom
    caption: "Makin dingin tempatnya, makin lama ASIP bisa disimpan." },
],
```

`at` = teks di naskah (setelah paragraf/daftar/tabel yang memuatnya, atau setelah judul `###` yang sama),
`"awal"`, atau `"akhir"`. Sisipan yang teksnya tidak ditemukan muncul sebagai peringatan di konsol browser.

Daftar bernomor di naskah otomatis tampil sebagai **alur langkah**; ikonnya diatur di `flows`
(kunci = awal teks langkah pertama). Tabel usia/jam otomatis tampil sebagai linimasa.

## Lembar Review (pertanyaan isian)

Pertanyaan ditulis di `naskah/Lembar Review.md` (bagian `## Bab N` / `## Penutup`).
`python3 tools/convert.py` menyisipkannya ke tiap bab sebagai `## Lembar Review`, tepat setelah kartu
checklist "Alat untuk Bunda". Jawaban pembaca tersimpan di browser, ikut dihitung di progres,
dan bisa dicetak (Cetak Checklist → "Sertakan jawaban Lembar Review").

## Minibook (Ayah Siaga)

Naskah minibook ada di `../ayahsiaga/naskah/` (`Ayah Siaga - Kerangka.md` = rencana lengkap,
`Ayah Siaga - Naskah.md` = bab yang sudah ditulis). `tools/convert.py` (daftar `MINIBOOKS`) mengubahnya
menjadi `content/ayah-0.md` (Pengantar) dan `content/ayah-N.md`. Di `src/config.js` minibook tampil
sebagai bagian bertag "Minibook"; bab yang belum ditulis diberi `comingSoon: true` ("segera hadir").
`CFG.minibooks` membuat tautan "Bab N" di dalam minibook menunjuk ke bab minibook itu sendiri;
tulis "Bab N Mom & Baby Kit" untuk merujuk buku utama.

## Sebelum rilis

- `showEditorNotes: false` di `src/config.js` (menyembunyikan kotak "Catatan penulis").
- Isi `url` di `content/bonus.js`.
- Cek ulang nomor layanan di `content/disclaimer.md` dan Lampiran D.
