---
name: ecourse-teman-ummi
description: Mengubah naskah ebook seri Teman Ummi (Bride Kit, Mom & Baby Kit, Mom To Be Kit, Smart Kids Kit, minibook Ayah, dsb.) menjadi web e-course satu file HTML memakai mesin Bride Kit di repo temanummi_bridekit — lengkap dengan palet warna baru sesuai persona pembaca, ilustrasi SVG orisinal di kepala subbab dan di tengah teks, infografis, alur langkah bergambar, checklist, peta perjalanan, Lembar Review berisi pertanyaan reflektif, lalu build, cek visual dengan Playwright, commit, push, dan pratinjau. Gunakan skill ini setiap kali pengguna mengunggah atau menyebut naskah ebook baru untuk "dikerjakan seperti Bride Kit / Mom Kit", meminta palet warna baru untuk kit, menambah ilustrasi/diagram/infografis ke e-course, membuat pertanyaan isian atau lembar refleksi per bab, atau membuat minibook pendamping (misalnya untuk Ayah) dalam format e-course — walaupun kata "e-course" atau "skill" tidak disebut.
---

# E-course Teman Ummi

Skill ini merekam cara kerja yang sudah terbukti saat membuat **Mom & Baby Kit** dari naskah
markdown penulis. Hasil akhirnya satu file `dist/index.html` mandiri (tanpa server, tanpa login,
data pembaca di localStorage) yang bisa diunggah ke hosting statis mana pun.

Untuk menulis naskahnya sendiri (gaya bahasa Ummi, struktur bab, sumber resmi), pakai skill
`penulisan-ebook-teman-ummi`. Skill ini mulai bekerja **setelah** naskah ada.

Bahasa dengan pengguna: **Bahasa Indonesia**, hangat, ringkas.

## Peta repo

```
temanummi_bridekit/          Bride Kit (kit pertama; mesin versi lama)
mombabykit/                  Mom & Baby Kit — TEMPLAT TERBARU, salin dari sini
  naskah/                    naskah induk penulis + "Lembar Review.md"
  tools/convert.py           naskah induk → content/*.md
  tools/recolor.py           geser rona warna CSS/SVG
  content/                   *.md per bab, tata-letak.js, peta.js, bonus.js, disclaimer.md
  src/                       config.js, app.js, magazine.js, illustrations.js,
                             illus-baby.js, infographics.js, style.css, index.html
  build.py                   gabung semuanya → dist/index.html
ayahsiaga/                   minibook Ayah (masih naskah)
.claude/skills/ecourse-teman-ummi/scripts/   skrip cek (lihat Langkah 7)
```

Selalu salin mesin dari **kit terbaru** (saat ini `mombabykit/`), bukan dari root Bride Kit:
fitur seperti sisipan `spots`, ikon alur `flows`, infografis, jangkar `"awal"`, Lembar Review,
dan peta berdasarkan tanggal hanya ada di versi terbaru.

## Alur kerja

### 1. Pahami naskah dan persona

Baca naskah utuh. Catat: jumlah bagian/bab, pola heading (`## Bab N.`, `###`), kotak khusus
(Mitos vs fakta, Kapan ke dokter, Pesan Ummi, Alat untuk …, Informasi lanjutan), tabel, daftar
`- [ ]`, catatan penulis `&#91;Catatan penulis: …\]`, tautan. Tentukan persona pembaca
(usia, kondisi, perangkat, apa yang ia cemaskan) — ini menentukan palet, sapaan, dan peta.

### 2. Siapkan folder kit

Salin `mombabykit/` ke folder baru (mis. `smartkidskit/`), kosongkan `content/*.md` dan
`naskah/`, taruh naskah baru di `naskah/`. Sesuaikan `tools/convert.py` dengan pola naskah
(nama file sumber, regex bab, kotak khusus, nama bagian penutup/lampiran). Jalankan, lalu cek
`content/`. Konverter MENIMPA file bab, jadi semua tambahan (mis. pertanyaan review) disimpan
di `naskah/` dan disisipkan oleh konverter — jangan sunting `content/*.md` dengan tangan bila
konversi ulang masih mungkin.

### 3. Palet warna sesuai persona

Usulkan satu palet bernama (contoh: "Senja Lavender" untuk ibu hamil/baru melahirkan: mauve
`#8e6c9f`, plum `#6a4c7c`, biru kabut `#6f93a8`, sampanye `#c4a170`, aprikot `#e3a487`,
krem `#f9f6f4`, teks plum arang `#2f2838`). Aturan yang terbukti:

- Elegan = sedikit rona, saturasi lembut, satu aksen hangat. Hindari pink bayi yang manis.
- Merah bata dipakai **hanya** untuk tanda bahaya.
- Terapkan di `:root` `src/style.css` dan konstanta warna di awal `src/illustrations.js`
  (INK, R, RD, S, SD, G, GD, P, PD, TONES). `tools/recolor.py` membantu menggeser rona massal.
- Di jawaban akhir, sajikan palet sebagai tabel: peran · nama · hex · alasan untuk persona.

### 4. Adaptasi mesin

- `src/config.js`: judul, `storageKey` unik per kit, bagian (`parts`), bab (`navTitle`),
  checklist tambahan (`heading` harus persis judul `###`), `showEditorNotes: true` selama draf.
- `src/app.js` & `index.html`: sapaan (Bunda/Ayah/kamu), saran pencarian, teks profil.
- `content/peta.js`: tahap perjalanan dengan `from`/`to` dalam bulan relatif terhadap tanggal
  acuan (lahir/HPL/akad). Tambah tahap sebelum hari-H bila persona bisa masih menunggu
  (mis. "Menanti hari kelahiran", bulan negatif).
- `content/bonus.js`: alat kit dari lampiran, `url` dikosongkan untuk diisi pengguna.
- `content/disclaimer.md`: sesuai topik (kesehatan → bukan tenaga kesehatan, nomor darurat).

### 5. Ilustrasi di mana teks membutuhkannya

Pengguna eksplisit meminta ilustrasi **tidak hanya di awal bab**. Isi `content/tata-letak.js`
(format lengkap: `references/tata-letak.md`):

- `hero` tiap bab dan `art` untuk **setiap** subbab bernomor.
- `spots`: ilustrasi kecil mengapung (`art`) di subbab yang panjang, dan **infografis** (`info`)
  untuk tabel/angka/perbandingan — mis. batas simpan, jadwal, skala suhu, do & don't, tahapan.
- Setiap daftar bernomor otomatis menjadi **alur langkah**; beri ikon lewat `flows`
  (kunci = awal teks langkah pertama, jumlah ikon = jumlah langkah). Petunjuk step-by-step yang
  rumit (mis. pertolongan tersedak) layak mendapat infografis posisi tangan juga.
- Motif baru → `src/illus-<tema>.js` (SVG 240×180, ditambahkan ke `ILLUS.M`), infografis &
  ikon → `src/infographics.js`. Daftarkan file baru di `build.py` setelah `illustrations.js`.
- **Angka dan label infografis harus diambil dari naskah**; cocokkan dengan grep sebelum
  menulis. Jangan menambah fakta medis yang tidak ada di naskah.

### 6. Lembar Review: pertanyaan reflektif, bukan soal ujian

Ini koreksi langsung dari pengguna: pertanyaan yang jawabannya tersalin dari teks terasa
seperti ujian sekolah. Yang diinginkan:

- 6 pertanyaan per bab (+ penutup), di `naskah/Lembar Review.md`, disisipkan konverter sebagai
  `## Lembar Review` tepat **setelah kartu checklist "Alat untuk …"**.
- Dua kelompok: **"Bayangkan jika …"** (3 skenario nyata yang sedang/akan dihadapi, diakhiri
  "apa yang akan Bunda lakukan?") dan **"Tentang Bunda"** (3 pertanyaan terbuka tentang perasaan,
  pengalaman, keadaan keluarga — jawabannya tidak ada di teks).
- Ambil skenario dari cerita pembuka bab dan situasi khas persona (jam dua pagi, mertua memberi
  saran, tamu ramai). Topik sensitif (depresi, emosi memuncak) ditulis lembut dan menyebut siapa
  yang bisa dihubungi.
- Contoh baik: *"Suatu malam Bunda terjaga dan mendapati si kecil gelisah, mengisap tangannya.
  Apa yang akan Bunda lakukan?"* Contoh buruk: *"Tanda lapar awal bayi adalah …"*.

### 7. Build dan cek

```bash
cd <kit> && python3 build.py
node ../.claude/skills/ecourse-teman-ummi/scripts/cek-nama.js .        # nama motif/info/ikon valid
node ../.claude/skills/ecourse-teman-ummi/scripts/cek-bab.js .         # hitungan per bab + error/peringatan
node ../.claude/skills/ecourse-teman-ummi/scripts/galeri-infografis.js . <scratchpad>/galeri
```

Lihat gambar galeri: teks terpotong di tepi, label menimpa gambar, kalimat terlalu panjang untuk
kotak (masalah yang benar-benar muncul: footer infografis keluar kanvas, label tahap meluber,
teks tengah lingkaran menabrak tepi). Lalu screenshot beberapa halaman bab di konteks, termasuk
viewport ponsel (`devices['iPhone 13']`), dan uji peta perjalanan dengan beberapa tanggal.
`cek-bab.js` harus berakhir dengan "Tidak ada error/peringatan." Screenshot untuk pemeriksaan
sendiri cukup deviceScaleFactor 1.

### 8. Commit, push, pratinjau

- Commit di branch kerja sesi, pesan commit berbahasa Indonesia, push. Jangan buat PR kecuali diminta.
- Tawarkan (atau, bila pengguna setuju, terbitkan) `dist/index.html` sebagai artifact pribadi
  lewat `publish_files` supaya bisa dibuka di ponsel; republish dengan `slug` + `base_version`
  setiap ada perubahan. Beri tahu bahwa tombol **Cetak** dan **unduh data** tidak berfungsi di
  penampil claude.ai, hanya di file aslinya.

### 9. Laporan ke pengguna

Ringkas, dalam Bahasa Indonesia: palet (tabel), apa yang dibangun, jumlah ilustrasi/infografis/
alur, link pratinjau, dan daftar "sebelum rilis" (matikan `showEditorNotes`, isi `url` bonus,
cek ulang nomor layanan, angka yang ditandai catatan penulis).

## Minibook pendamping

Untuk minibook (mis. *Ayah Siaga*), mulai dari dokumen kerangka + satu bab contoh di
`<kit>/naskah/`, dengan format naskah yang sama supaya nanti bisa dikonversi. Tetapkan suara
(tetap tokoh "Ummi", yang kini bicara langsung kepada Ayah; suara ayah hanya di cerita pembuka), komponen tetap per bab (cerita pembuka, kartu kalimat, mitos vs fakta,
Pesan, Alat, Misi minggu ini, Lembar Review reflektif), dan rujuk bab buku utama untuk detail
medis alih-alih menyalinnya. Tandai fakta yang perlu dicek dengan `&#91;Catatan penulis: …\]`.

Integrasi ke e-course (contoh: Ayah Siaga di `mombabykit/`): pisahkan *Kerangka* (rencana) dan
*Naskah* (bab jadi); `MINIBOOKS` di `tools/convert.py` menulis `content/<prefix>0.md` (Pengantar) dan
`<prefix>N.md`; di `config.js` tambah `minibooks: [{ name, prefix }]` dan satu `part` bertag
"Minibook" (`unnumbered: true`), bab belum ditulis `comingSoon: true`, bab berlabel `label`.
Di dalam minibook "Bab N" menaut ke bab minibook; rujukan buku utama ditulis "Bab N <judul kit>".

## Jebakan yang pernah terjadi

- `rm -f content/*` diblokir pemeriksa keamanan; folder baru cukup dibuat kosong.
- Kurung kurawal hilang di satu infografis membuat **seluruh** `INFO` gagal dimuat (infografis
  dan ikon alur jadi 0). Selalu `node --check src/*.js` setelah menulis file besar.
- Jangkar `at` mencocokkan teks **polos** (tanpa `**`); judul `###` bernomor seperti
  "2. Bacakan buku …" harus ditulis lengkap dengan nomornya.
- `splitTerm` memisah judul tebal langkah; tanda baca setelah `**…**` (`,` `:` `.`) dibuang.
