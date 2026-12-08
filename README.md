# Bride Kit — Teman Ummi (e-course)

> Ebook kedua, **Mom & Baby Kit**, ada di folder [`mombabykit/`](mombabykit/README.md) (mesin sama, palet & ilustrasi sendiri).

Web e-course satu halaman: daftar bab di sidebar kiri, checklist interaktif, Lembar Refleksi yang bisa diisi, progres belajar, dan cetak checklist. Semua isian tersimpan di browser pengguna (localStorage), tanpa server dan tanpa login.

## Pakai

- Buka `dist/index.html` langsung di browser, atau unggah file itu ke hosting statis mana pun (Netlify, GitHub Pages, Vercel, cPanel).
- File ini sudah mandiri: semua bab, CSS, dan JS ada di dalamnya.

## Struktur

```
content/      naskah bab (.md), sumber isi
content/bonus.js  daftar bonus (link Canva, video, PDF, dll.)
content/tata-letak.js  ilustrasi per bab/subbab & kutipan pilihan (pull quote)
content/images/   (opsional) gambar sendiri pengganti ilustrasi
src/illustrations.js  ilustrasi SVG orisinal
src/magazine.js   aturan tata letak majalah
src/config.js daftar bab + judul subbagian yang dijadikan checklist
src/app.js    logika (parser markdown, penyimpanan, progres, cetak)
src/style.css tampilan
build.py      gabungkan semuanya → dist/index.html
```

## Menambah / mengubah bab

1. Taruh file baru, misalnya `content/bab-3.md`, dengan format yang sama (`# Bab 3: Judul`, `## 3.1 ...`, `### ...`, `## Lembar Refleksi`).
2. Di `src/config.js`, tambahkan
   `{ id: "bab-12", file: "bab-12.md", checklists: ["Judul ### yang daftarnya jadi checklist"] }`.
   Bab yang belum ada naskahnya bisa ditulis `{ id: "bab-12", num: 12, comingSoon: true }` (tampil "Segera hadir").
3. Jalankan `python3 build.py`.

Aturan otomatis:
- Daftar bernomor di bawah `## Lembar Refleksi` menjadi kolom isian.
- Paragraf tebal (`**Tentang ...**`) di Lembar Refleksi menjadi subjudul kelompok pertanyaan.
- Daftar pertama setelah judul `###` yang tercantum di `checklists` menjadi checklist. Tambahkan `kind: "self"` untuk "Cek Diri" (tidak dihitung ke progres).

- Paragraf tebal di luar Lembar Refleksi (mis. `**Tentang uang**`) juga bisa dipakai sebagai judul checklist.
- `nth: 2` memakai daftar ke-2 setelah judul (kalau daftar pertama hanya informasi).
- `alert: "..."` menampilkan pesan bila ada item dicentang; `tone: "danger"` untuk warna peringatan.
- Baris `*Bride Kit — Bagian 3: ...*` tampil di atas judul bab.
- Catatan miring yang berisi "ditinjau" (mis. `*(Bagian ini perlu ditinjau ustadz sebelum terbit.)*`) tampil sebagai kotak kuning "Catatan editor". **Sebelum rilis, ubah `showEditorNotes: false` di `src/config.js`** agar catatan ini tersembunyi; kalimat "Rujukan: ..." tetap tampil.

Catatan: jangan mengganti `id` bab atau judul `###` yang sudah dipakai, karena centang pengguna disimpan berdasarkan id tersebut.

## Bonus & Template

Semua bonus diatur di `content/bonus.js`:
1. Tempel link ke kolom `url` (bonus yang `url`-nya kosong tampil "Segera tersedia").
2. `chapter: "bab-8"` membuat bonus ikut tampil di akhir Bab 8.
3. `placeholder: "tautan template undangan"` mengganti teks `**\[tautan template undangan\]**` di naskah dengan tombol link.
4. Jalankan `python3 build.py`.

## Tata letak majalah

Otomatis dari naskah:
- Pembuka bab: nomor bab besar, ilustrasi, paragraf pembuka dengan huruf awal besar (drop cap), kartu "Dalam bab ini".
- Kepala subbab: nomor (mis. 4.2), judul, subjudul (bagian setelah tanda titik dua), ilustrasi bergantian kiri/kanan.
- Kotak **Tips Ummi**: judul `###` yang diawali "Tips", "Saran Ummi", "Latihan", "Satu kebiasaan/peringatan/ekspektasi…", serta paragraf "Tips kecil dari Ummi…", "Satu bisikan/ide kecil dari Ummi…".
- Kotak **Penting**: "Batas yang tidak boleh dibuat", "Bedakan konflik dengan kekerasan", "Kalau kamu melihat lampu merah", "Kalau sudah telanjur tertipu", "Kapan perlu meminta bantuan profesional".
- Kartu **doa**: baris transliterasi miring yang diikuti terjemahan dalam tanda kutip.
- Kartu istilah: ≥3 paragraf berurutan yang diawali kata tebal (mis. Sakinah/Mawaddah/Rahmah).
- Kartu fitur: daftar 3–6 butir yang semuanya diawali kata tebal (mis. Lima bahasa kasih).

Diatur di `content/tata-letak.js`:
- `hero` & `art`: nama ilustrasi untuk pembuka bab dan tiap subbab.
- `quotes`: kutipan pilihan per subbab (teks harus persis ada di naskah).

Gambar sendiri: taruh di `content/images/` dengan nama `bab-4.jpg` (pembuka Bab 4) atau `bab-4-2.jpg` (subbab 4.2),
lalu `python3 build.py`. Gambar ikut tertanam di `dist/index.html`, jadi kompres dulu (idealnya < 300 KB).

## Minibook "Untuk Calon Suami"

Minibook bonus untuk calon suami ikut di file yang sama (`content/cs-*.md`), dengan tema warna sendiri (biru dongker & pasir).

- **Naskah induk**: `naskah/untuk-calon-suami.md` (ekspor dari Claude Docs). Ubah naskah di sana, lalu jalankan
  `python3 tools/convert_calon_suami.py` untuk menulis ulang `content/cs-*.md` (file itu jangan disunting langsung), lalu `python3 build.py`.
- **Di Bride Kit**: kotak "Minibook · Untuk Calon Suami" di sidebar (setelah Bonus) dan kartu di halaman Bonus.
  Tombol **Kirim** membuka pop-up: kolom nama panggilan calon suami, pesan yang bisa diubah, dan pilihan
  WhatsApp, Telegram, Email, Salin (plus "Aplikasi lain…" di ponsel). Tautannya `…/index.html?baca=suami&untuk=Fajar#cs-pembuka`;
  nama di `untuk` membuat sapaan "Bang" di minibook menjadi "Bang Fajar" ("Abang" tidak diubah). Teks pesan awal: `books.suami.shareText`.
- **Kata sandi**: calon istri wajib mengisi kata sandi (min. 6 karakter) sebelum tombol kirim aktif. Tautan membawa `&kunci=garam.hash`
  (PBKDF2-SHA256, 120.000 putaran), bukan kata sandinya. Calon suami harus mengetik kata sandi yang sama; setelah cocok,
  perangkatnya mengingat dan tidak bertanya lagi. Tautan tanpa `kunci` ditolak.
  Batasannya: ini kunci di sisi browser untuk mencegah orang lain yang menerima tautan terusan. Karena seluruh e-course ada di
  satu file, orang yang paham teknis tetap bisa membuka isinya (mis. menghapus `?baca=…` dari alamat membuka Bride Kit utuh).
  Perlindungan sungguhan butuh login/membership di server.
- **Mode baca calon suami** (`?baca=suami`): hanya bab minibook dan bonusnya yang tampil, tanpa profil/sapaan "Dik {nama}".
  Progres dan "bab terakhir dibuka" disimpan terpisah dari Bride Kit.
- **Pengaturan**: `books.suami` dan bab ber-`book: "suami"` di `src/config.js`; bonus ber-`book: "suami"`
  (atau `alsoFor: ["suami"]` untuk bonus Bride Kit yang juga relevan) di `content/bonus.js`; ilustrasi di `content/tata-letak.js`.
- **Diagram & infografis** (20 buah) dan **alur langkah bergambar** (5) untuk bagian yang paling padat:
  gambarnya di `src/infographics.js` (palet biru dongker & pasir, semua angka/label dari naskah),
  penempatannya lewat `spots` (jangkar teks) dan `flows` (ikon per langkah) di `content/tata-letak.js`.
  Di HP, infografis bisa diketuk untuk dibuka layar penuh. Bila naskah berubah, cocokkan ulang teks di infografis.
- Kalau nanti memakai sistem membership, pastikan tautan `?baca=suami` juga bisa dibuka calon suami.

## Pindah perangkat (tanpa server)

Data pengguna tersimpan di browser (localStorage). Untuk melanjutkan di perangkat lain:
**Data Saya → Kirim ke perangkat lain** membuat *link lanjutan* (`…/index.html#lanjut=…`) berisi centang & jawaban
yang dikompresi. Saat dibuka di perangkat lain, pengguna memilih **Gabungkan** atau **Ganti**.
- Data ada di bagian `#` link, jadi tidak pernah terkirim ke server hosting.
- Bila link terbuka di browser dalam aplikasi (WhatsApp/Instagram), salin linknya lalu tempel di
  **Data Saya → Terima dari perangkat lain** dari browser utama.
- Link baru bisa diklik antarperangkat bila web sudah di-hosting online; bila dibuka dari file lokal, pakai cara tempel.
- Cadangan file (.json) tetap tersedia di "Cadangan file & lainnya".

## Pembuka & Peta Perjalanan

- `content/pembuka.md` tampil sebagai halaman pertama ("Mulai di sini"), memakai label `Pembuka` dari `src/config.js` (bukan "Bab 0").
- "Surat dari Ummi" tampil sebagai kartu surat dengan tanda tangan (baris "Peluk hangat," + **Ummi** + *Teman Ummi*).
- Di tabel, sel yang isinya persis "Bab N" otomatis menjadi tombol menuju bab itu.
- Penanda `[embedded content: peta perjalanan …]` diganti komponen peta 6 tahap dari `content/peta.js`.
  Pengguna bisa mengisi tanggal akad: muncul hitung mundur (H-…) dan tanda "Kamu di sini" pada tahap yang sesuai.
  Isi peta diambil dari linimasa di dokumen Pembuka, dengan nomor bab mengikuti pergeseran 3 Des 2026.

## Bagian buku

`parts` di `src/config.js` mengelompokkan bab menjadi lima bagian. Hasilnya: label bagian di sidebar,
label "Bagian N · Judul" di atas judul setiap bab, dan tombol "Masuk Bagian N" saat berpindah bagian.

## Pencarian & penanda

- **Pencarian**: kolom "Cari di ebook…" di atas sidebar, ikon 🔍 di bilah atas HP, atau tombol `/` / `Ctrl+K`.
  Mencari di semua bab (judul, paragraf, daftar, checklist, pertanyaan refleksi, tabel) dan bonus; tidak peka huruf besar,
  tanda baca, maupun huruf bergaris (rabbana = Rabbanā, taaruf = ta'aruf). Klik hasil → lompat ke kalimatnya + kata disorot.
- **Penanda**: tombol mengambang "🔖 Tandai" menandai paragraf yang sedang dibaca (ketuk lagi untuk menghapus).
  Daftar di "🔖 Penanda" (sidebar / bilah atas HP), bisa diberi catatan. Tersimpan di browser dan ikut terbawa lewat link pindah perangkat.

## Profil & sapaan nama

- Kartu profil di atas sidebar ("Isi profilmu" / "Halo, Dik Eka") membuka pop-up **Profil Saya**:
  nama panggilan, tanggal lahir (menampilkan usia sekarang & saat akad), dan rencana tanggal akad
  (sama dengan tanggal di Peta Perjalanan).
- Bila nama diisi, setiap kata "Dik" di naskah tampil sebagai "Dik {nama}" (termasuk kutipan, hasil pencarian, notifikasi).
  Bila kosong, tetap "Dik". Naskah asli tidak berubah; penggantian terjadi saat tampil.
- Di Pembuka muncul ajakan "Boleh Ummi tahu nama panggilanmu?" sampai profil diisi atau ditutup.
- Profil ikut tersimpan di browser dan terbawa lewat link pindah perangkat.

## Pergeseran nomor bab (3 Des 2026)

Bab 4 "Siap Sehat Berdua" disisipkan setelah Bab 3; bab lama 4–10 menjadi 5–11 (lihat catatan teknis penulis).
- File `content/bab-N.md`, id bab di `src/config.js`, kunci di `content/tata-letak.js` & `content/bonus.js` sudah mengikuti nomor baru.
- Data pengguna yang tersimpan dengan nomor lama (centang, jawaban, penanda, bab selesai) otomatis dipindah
  ke nomor baru saat web dibuka (`DATA_VERSION = 2` di `src/app.js`), termasuk dari link pindah perangkat & file cadangan lama.
- Bila ada bab yang disisipkan lagi: geser file dari nomor terbesar, naikkan `DATA_VERSION`, dan tambahkan aturan di `migrateData`.

## Kinerja

Diukur dengan simulasi HP kelas menengah (CPU 4× lebih lambat): pengolahan naskah di browser hanya ~40 ms,
jadi naskah tetap diolah di browser. Yang dioptimalkan adalah perhitungan tata letak:
- Subbab di luar layar memakai `content-visibility: auto` (dihitung saat digulir mendekat).
- Posisi baca untuk tombol "Tandai" dipantau dengan `IntersectionObserver`, bukan `getBoundingClientRect` berulang.
- Kolom refleksi diukur sekaligus dalam satu frame; posisi sidebar dibaca setelah halaman tergambar.

## Versi & disclaimer

- **Versi**: `version` di `src/config.js` (mis. `"0.1"`). Tampil di footer, bawah sidebar, dan hasil cetak checklist.
- **Disclaimer**: isi di `content/disclaimer.md` (format sama seperti naskah bab). Dibuka sebagai pop-up dari
  footer, bawah sidebar, dan tautan kecil di tempat yang relevan (`disclaimerLinks` di `src/config.js`:
  Pembuka "Siapa Ummi?" dan catatan awal Bab 4). Nama panggilan pembaca ikut tampil ("Dik Aisyah").
- Catatan editor (`*(... perlu ditinjau / perlu dicek / sebelum terbit ...)*`) disembunyikan dari pembaca dan
  dari hasil pencarian bila `showEditorNotes: false`.

## Seri lain di repo ini

| Folder | Seri | Keterangan |
| --- | --- | --- |
| (root) | Bride Kit | e-course + minibook "Untuk Calon Suami", server `server/` |
| `momtobekit/` | Mom To Be Kit | e-course 11 bab + Lampiran + "Minibook untuk Ayah". Build: `cd momtobekit && python3 build.py` (lihat `momtobekit/README.md`) |

Skill untuk seri berikutnya ada di `.claude/skills/` (`ebook-ecourse`, `minibook-infografis-kirim`, `rilis-seri-teman-ummi`).
