# Mom To Be Kit — Teman Ummi (e-course)

Web e-course satu halaman dengan pola yang sama seperti Bride Kit: daftar bab di sidebar, tata letak majalah,
checklist interaktif, Lembar Refleksi yang bisa diisi, progres belajar, pencarian, penanda, dan cetak checklist.
Semua isian tersimpan di browser pengguna (localStorage), tanpa server dan tanpa login.

## Pakai

- Buka `dist/index.html` langsung di browser, atau unggah file itu ke hosting statis (Netlify, GitHub Pages, Vercel, cPanel).
- File ini sudah mandiri: semua bab, CSS, dan JS ada di dalamnya.

## Struktur

```
content/               naskah bab (.md), sumber isi
content/bonus.js       daftar bonus (planner, lembar cetak, template Canva, kalkulator HPL, Untuk Ayah)
content/tata-letak.js  ilustrasi per bab/subbab & kutipan pilihan (pull quote)
content/peta.js        Peta Perjalanan 6 tahap (masih DRAF)
content/images/        (opsional) gambar sendiri pengganti ilustrasi
src/config.js          judul, sapaan, bagian buku, daftar bab, checklist, kotak tips/penting
src/illustrations.js   ilustrasi SVG orisinal (termasuk motif kehamilan: testpack, bump, fruit, ultrasound, …)
src/magazine.js        aturan tata letak majalah
src/app.js             logika (parser markdown, penyimpanan, progres, profil, cetak)
src/style.css          tampilan
build.py               gabungkan semuanya → dist/index.html
```

## Status naskah

Pembuka, Bab 1–11, Penutup, Lampiran, dan Minibook untuk Ayah (halaman sendiri di sidebar, tema warna Greige & Taupe) sudah masuk, dan Peta Perjalanan sudah final. Sebelum terbit: isi `url` bonus di `content/bonus.js`.

## Menambah atau mengganti bab

1. Simpan naskahnya sebagai `content/bab-N.md` (format sama: `# Bab N: Judul`, `*Bagian 3 — …*`, `## N.1 …`, `### …`,
   `## Pesan Ummi`, `## Lembar Refleksi`, lalu `## Catatan untuk penulis (hapus sebelum terbit)`).
2. Di `src/config.js`, daftarkan `{ id: "bab-N", file: "bab-N.md", checklists: [ … ] }`
   (bab yang belum siap bisa ditulis `{ id: "bab-N", num: N, comingSoon: true }`).
3. Tambahkan ilustrasi & kutipan di `content/tata-letak.js`.
4. Jalankan `python3 build.py`.

Catatan: jangan mengganti `id` bab atau judul `###` yang sudah dipakai checklist, karena centang pengguna disimpan berdasarkan id tersebut.

## Aturan otomatis dari naskah

- Daftar bernomor di bawah `## Lembar Refleksi` menjadi kolom isian.
- Judul `###` yang tercantum di `checklists` → daftar pertamanya menjadi checklist.
  `kind: "self"` = "Cek Diri" (tidak dihitung ke progres), `tone: "danger"` + `alert` = peringatan merah.
- Judul `###` yang awalnya tercantum di `callouts.tip` / `callouts.warn` (`src/config.js`) → kotak **Tips Ummi** / **Penting**.
- Kutipan `>` berisi `**teks Arab**`, `*transliterasi*`, `"terjemahan"` → **kartu doa** (teks Arab kanan-ke-kiri).
  Tanpa baris Arab pun tetap menjadi kartu doa.
- Bagian `## Kapan Harus Segera ke Bidan atau Dokter` dengan kutipan `>` berisi judul tebal + daftar → kotak **Tanda bahaya** merah.
- Daftar setelah kalimat "Di bab ini…", "Isinya:", "akan kita obrolkan" → kartu "Dalam bab ini" yang tertaut ke tiap subbab.
- Di tabel, sel yang isinya persis "Bab N" menjadi tombol menuju bab itu (bila babnya sudah terbit).
- Link markdown `[teks](https://…)` menjadi tautan.

## Versi & disclaimer

- Nomor versi dan tanggal pembaruan diatur di `src/config.js` (`version`, `updated`); tampil di footer, sidebar, dan popup disclaimer.
  Naikkan nomornya setiap kali menerbitkan perubahan (mis. 0.1 → 0.2).
- Teks disclaimer ada di `src/index.html` (`#disclaimer-dialog`). Popup muncul sekali di kunjungan pertama,
  lalu bisa dibuka lagi lewat tautan "Disclaimer" di footer atau di bawah sidebar.

## Ikon info (ⓘ), sumber, dan catatan penulis

- Tulis `{{i: keterangan}}` tepat setelah kalimat di naskah untuk memunculkan ikon info. Pembaca mengklik ikon
  untuk melihat keterangan (mis. "isi Buku KIA bisa berbeda antar edisi"). Ikon tidak ikut tercetak dan tidak masuk pencarian.
- Sumber dan tautan rujukan dikumpulkan di **Lampiran F: Daftar Sumber dan Rujukan** (`content/lampiran.md`).
- Catatan untuk penulis yang lama (daftar tinjauan, planner, rujukan silang) diarsipkan di `docs/catatan-penulis.md`
  dan tidak ikut dibangun. Bagian `## Catatan untuk penulis` yang ditambahkan lagi di naskah hanya tampil bila
  `showEditorNotes: true` di `src/config.js`.

## Profil, sapaan, dan hitungan kehamilan

- Sapaan pembaca diatur `honorific: "Bun"`. Bila nama panggilan diisi, setiap "Bun" di naskah tampil sebagai "Bun {nama}".
- Profil berisi nama panggilan, tanggal lahir, **HPHT**, dan **HPL**.
  - Mengisi HPHT otomatis mengisi HPL dengan rumus Naegele (subbab 4.2: tanggal + 7, bulan − 3, tahun + 1).
  - HPL boleh diganti sendiri (mis. HPL dari USG dokter). Bila HPL ada, usia kehamilan dihitung dari HPL.
  - Kartu profil menampilkan usia dan usia kehamilan (mis. "UK 10 mg 4 hr").
- Bila belum hamil dan usia ≥ 35 tahun, profil menampilkan patokan waktu periksa dari subbab 3.4.

## Peta Perjalanan (draf)

Penanda `[embedded content: peta perjalanan …]` di Pembuka diganti komponen peta dari `content/peta.js`.
Pembaca bisa mengisi HPHT/HPL langsung di peta; tahap yang sesuai usia kehamilan diberi tanda "Kamu di sini".
Isi peta masih **draf**. Finalisasi setelah semua bab lengkap, lalu ubah `draft: false`.

## Bonus & Template

Diatur di `content/bonus.js`: tempel link di `url` (kosong = "Segera tersedia"), `chapter: "bab-4"` menampilkan bonus
di akhir Bab 4, lalu `python3 build.py`.

## Pindah perangkat (tanpa server)

**Data Saya → Kirim ke perangkat lain** membuat link `…/index.html#lanjut=…` berisi centang, jawaban, penanda, profil,
HPHT, dan HPL (dikompresi, di bagian `#` sehingga tidak terkirim ke server). Cadangan file `.json` juga tersedia.
Data tersimpan dengan kunci `teman-ummi-momtobekit-v1`, terpisah dari Bride Kit.

## Minibook untuk Ayah (buku terpisah, kirim berkata sandi)

- Naskah induk: `naskah/untuk-ayah.md`. Setelah menyunting, jalankan `python3 tools/convert_ayah.py` lalu `python3 build.py`
  (file `content/ay-*.md` ditimpa — jangan disunting langsung).
- Di e-course, minibook tampil di kotak "Minibook untuk Ayah" di sidebar (palet C, Greige & Taupe) dan di halaman Bonus.
- Tombol **Kirim** (sidebar / kartu bonus): istri mengisi nama panggilan suami dan **kata sandi (min. 6 karakter)**, lalu
  mengirim lewat WhatsApp, Telegram, Email, atau Salin. Tautan `…?baca=ayah&untuk=<nama>&kunci=…` hanya membuka bab minibook;
  suami harus mengetik kata sandi (dicek di browser, PBKDF2). Kata sandi tidak ikut di tautan.
- Batasnya: kunci ini hanya di browser. Orang yang menghapus `?baca=…` tetap bisa membuka kit utuh, dan isi teks ada di
  file HTML. Perlindungan sungguhan butuh hosting/membership dengan login.
- Infografis: `src/infographics.js` (20 buah), dipasang lewat `spots` di `content/tata-letak.js`. Angkanya dari naskah;
  bila naskah berubah, sesuaikan juga infografisnya.
