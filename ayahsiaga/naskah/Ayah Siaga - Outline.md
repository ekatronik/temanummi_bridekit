# Ayah Siaga — Draf Outline Isi

*Draf 0.3 · mengikuti skill `minibook-infografis-kirim` · minibook pendamping Mom & Baby Kit · Teman Ummi*

Outline ini menyusun ulang `Ayah Siaga - Kerangka.md` mengikuti pola minibook **Untuk Calon Suami**
(Bride Kit). Ada tiga perubahan besar:

1. Ayah Siaga menjadi **buku terpisah** di dalam Mom & Baby Kit. Buku ini bisa dibuka sendiri
   lewat tautan `?baca=ayah`, punya tema warnanya sendiri, dan tidak menampilkan bab Mom & Baby Kit.
2. Setiap bagian punya **2–4 infografis atau diagram** dan **alur langkah bergambar**, supaya isinya
   cepat ditangkap Ayah.
3. Ada **pop-up Kirim** (WhatsApp, Telegram, Email, Salin) dan **kata sandi** minimal 6 karakter.
   Bunda mengirim minibook ini ke suaminya sendiri.

Suara buku tetap **Ummi**. Ummi bicara langsung kepada Ayah dan menyebut dirinya “Ummi”.
Suara seorang ayah hanya muncul di cerita pembuka, sebagai kutipan.

---

## A. Variabel buku

| Variabel | Ayah Siaga | Catatan |
| --- | --- | --- |
| `BOOK` (id) | `ayah` | tautan `…/index.html?baca=ayah&untuk=<nama>&kunci=…#ayah-pembuka` |
| prefiks file | `ayah-` | `content/ayah-pembuka.md`, `ayah-1.md` … `ayah-7.md`, `ayah-penutup.md` |
| pengirim → penerima | Bunda (istri) → suami | Bunda pembeli Mom & Baby Kit, suami menerima tautan |
| sapaan penerima | `{Ayah}` → “Ayah Fajar” | **perlu keputusan:** “Ayah + nama”, atau sapaan lain seperti “Mas” atau “Abang” |
| sapaan di kit induk | `Bunda` | tidak boleh tertimpa sapaan minibook |
| label bab | `prefix: "Bagian"` | Bagian 1–7, ditambah Pembuka dan Penutup |
| kotak tugas | `### Tugas Ayah` | menjadi checklist; menggabungkan “Alat untuk Ayah” dan “Misi Ayah” |
| pesan penutup bagian | `## Pesan Ummi di Akhir Bagian` | sama dengan Calon Suami |

### Palet usulan: “Zaitun & Kayu”

Palet ini berbeda dari Senja Lavender (Mom & Baby Kit) dan dari Biru Dongker & Pasir (Calon Suami).
Warnanya teduh dan maskulin, tapi tetap hangat untuk rumah yang baru punya bayi.

| Peran | Nama | Hex | Alasan |
| --- | --- | --- | --- |
| Utama | Hijau zaitun | `#5a7a62` | tenang, kokoh, “penjaga rumah” |
| Utama gelap | Hutan | `#36503f` | judul dan teks aksen, kontras tinggi |
| Aksen hangat | Kayu tembaga | `#b07a4a` | hangat, seperti perabot rumah; untuk angka dan sorotan |
| Latar lembut | Linen | `#f2ede3` | tidak putih menyilaukan saat dibaca malam |
| Pendamping | Biru kabut | `#6f93a8` | benang merah dengan Mom & Baby Kit |
| Bahaya | Merah bata | `#b5523b` | **hanya** untuk tanda bahaya |

### Teks kirim dan layar kunci (draf)

- **Pesan kirim (`shareText`):** “{Ayah}, ini buku kecil dari Ummi untuk Ayah. Satu bagian cukup
  sepuluh menit. Baca pelan-pelan, ya. 🤍”
- **Layar kunci:** “Assalamu’alaikum, {Ayah}. Buku ini dikirim istrimu. Masukkan kata sandi yang
  ia berikan untuk membukanya.”
- **`tagline`:** “Bekal singkat untuk Ayah di tahun pertama si kecil.”
- **`bonusFoot`:** “Alat ini hadiah dari istrimu, Yah. Mohon tidak disebarluaskan, ya. 🤍”

---

## B. Pola setiap bagian

Urutannya mengikuti Untuk Calon Suami. Komponen dari kerangka lama tetap ada, tapi posisinya
diatur ulang.

```
## Bagian N: Judul
*cerita pembuka seorang ayah, miring, bertanda kutip*
2 paragraf pengantar dari Ummi: kenapa bagian ini penting dan apa hasilnya setelah membaca

### N.1 Subbab
  #### sub-judul praktis (langkah, tabel, perbandingan)
  [infografis / alur langkah]
  #### Kalimat yang bisa Ayah ucapkan      ← di SETIAP subbab, bukan satu kartu di akhir
### N.2 … N.4/N.5
### Mitos vs fakta
### Kapan harus bertindak cepat?          ← hanya di bagian yang menyangkut kesehatan
### Pesan Ummi
### Tugas Ayah                            ← checklist: alat + misi minggu ini
### Lembar Review                         ← 6 pertanyaan reflektif (Bayangkan jika … / Tentang Ayah)
### Catatan penulis (hapus sebelum terbit)
```

Target panjang: 1.500–2.000 kata per bagian, sekitar 10 menit baca.

---

## C. Outline isi

### Pembuka: Surat dari Ummi — *sudah ditulis, tinggal disesuaikan*

| Subbab | Isi | Infografis / alur |
| --- | --- | --- |
| Buku kecil ini dari istrimu | Bunda yang mengirim buku ini; bukan karena Ayah kurang, tapi karena ingin berjalan berdua. | — |
| Surat Ummi untuk Ayah | Teks yang sudah ada: apa yang dibutuhkan istri di minggu-minggu pertama. | — |
| Cara membaca buku kecil ini | Tujuh bagian, 10 menit per bagian, Tugas Ayah tiap minggu, boleh dibaca bersama istri. | alur `["age","calendar","note","talk"]` (sudah ada) |
| Jadwal membaca | Bagian mana dibaca kapan (hamil 8–9 bulan → 12 bulan). | **`petaBacaAyah`**: garis waktu hamil 8 bulan → 12 bulan, tiap titik menunjuk nomor bagian |

### Bagian 1: Menjelang Hari H, Ayah Siaga

*“Ketuban istriku pecah jam satu malam. Aku baru sadar tas persalinan masih di lemari…”*

| Subbab | Isi pokok | Infografis / alur |
| --- | --- | --- |
| 1.1 Tiga minggu sebelum HPL | Tas persalinan (istri, bayi, Ayah), dokumen, kendaraan, bensin, uang tunai, penjaga rumah. | **`tigaTas`**: tiga tas berdampingan dengan isi masing-masing · **`mapDokumen`**: KTP, KK, Buku KIA, BPJS/asuransi, surat rujukan dalam satu map |
| 1.2 Rute dan rencana cadangan | Waktu tempuh siang dan malam, pintu IGD, rencana kalau tengah malam, macet, atau Ayah di luar kota. | **`rencanaABC`**: tiga jalur (A mobil sendiri, B taksi daring, C ambulans/tetangga) dari rumah ke RS |
| 1.3 Tanda persalinan: kapan berangkat | Kontraksi teratur, ketuban pecah, perdarahan, gerak janin berkurang (merujuk Buku KIA). | **`kapanBerangkat`**: lampu hijau (siapkan diri), kuning (berangkat), merah (IGD sekarang) |
| 1.4 Mendampingi di ruang bersalin | Yang membantu dan yang sebaiknya tidak; peran Ayah saat persalinan caesar. | **`peranRuangBersalin`**: dilakukan vs dihindari · alur “10 menit pertama saat ketuban pecah” (bernomor) |
| 1.5 Menyambut si kecil | Azan, tahnik, doa, nama yang baik, rencana aqiqah. | alur bergambar 4 langkah sambutan |
| 1.6 Urusan administrasi | Surat keterangan lahir → akta → KK → BPJS si kecil; cuti pendampingan. | **`alurDokumenLahir`**: urutan dokumen beserta tempat mengurusnya |

**Tugas Ayah:** checklist tas Ayah · kartu rencana hari H · uji coba rute di dua jam berbeda.
**Catatan penulis:** cuti pendampingan (UU No. 4/2024 tentang KIA), tenggat pelaporan kelahiran di Dukcapil, tanda persalinan dicocokkan dengan Buku KIA.

### Bagian 2: 40 Hari Pertama, Tugas yang Bisa Ayah Ambil Alih — *sudah ditulis, perlu diformat ulang*

*“Istriku menyusui, ibu mertua memasak, tamu datang silih berganti…”*

| Subbab | Isi pokok | Infografis / alur |
| --- | --- | --- |
| 2.1 Kenapa Ayah dibutuhkan | Istri pulih dari persalinan sambil menyusui 8–12 kali sehari; hampir semua hal lain bisa Ayah ambil alih. | **`bebanNifas`**: 24 jam istri (menyusui 8–12×, pemulihan, tidur terpotong) vs tugas yang bisa pindah ke Ayah |
| 2.2 Lima keterampilan dasar | Menggendong, menyendawakan, mengganti popok, menyeka dan memandikan, menenangkan. | **`limaKeterampilan`**: lima kartu ikon dan satu kalimat kunci per kartu · alur yang sudah ada (popok, mandi, sendawa) |
| 2.3 Membagi jaga malam | Bergiliran supaya masing-masing tidur 4–5 jam; disepakati siang hari; aturan tidur aman. | **`shiftMalam`**: jam 21.00–07.00 dibagi warna Istri/Ayah (dari tabel naskah) · **`posMalam`**: isi pos malam di dekat kasur |
| 2.4 Ayah sebagai penjaga pintu | Jam berkunjung, cuci tangan, tamu sakit tidak masuk, menjaga istirahat istri. | **`gerbangTamu`**: pintu dengan tiga syarat masuk |
| 2.5 Saat Ayah merasa kikuk | Wajar; mulai dari satu tugas yang utuh. | — |

Kartu kalimat yang sekarang ada di akhir bab dipecah menjadi **Kalimat yang bisa Ayah ucapkan** di 2.1–2.5. Alat dan Misi digabung menjadi **Tugas Ayah**.

### Bagian 3: Ayah dan Keberhasilan Menyusui

*“Ibuku bilang ASI istriku encer, makanya bayinya rewel terus…”*

| Subbab | Isi pokok | Infografis / alur |
| --- | --- | --- |
| 3.1 Kenapa dukungan Ayah menentukan | Menyusui butuh rasa tenang dan percaya diri; komentar negatif membuat istri ragu. | **`lingkaranTenang`**: istri tenang → ASI mengalir → bayi kenyang → istri percaya diri; komentar negatif memutus lingkaran |
| 3.2 Di setiap sesi menyusu | Antar si kecil, air minum, bantal, sendawa, popok sesudahnya. | alur bergambar 5 langkah “satu sesi menyusu bersama Ayah” |
| 3.3 Menjadi tameng dari komentar | “ASI-mu kurang”, “kasih formula saja”, “bayinya lapar terus”. | **`tamengKomentar`**: komentar di kiri → jawaban santun Ayah di kanan |
| 3.4 Saat istri kembali bekerja | Stok ASIP, cooler bag, label tanggal, cara memberi ASIP. | **`alurASIP`**: perah → label → simpan → hangatkan → berikan (batas simpan memakai `simpanASIP` dari Bab 3 Mom & Baby Kit) |
| 3.5 Kapan mencari bantuan | Puting lecet berat, payudara bengkak merah dan demam, berat si kecil tidak naik. | **`lampuLaktasi`**: kuning (konselor laktasi) vs merah (bidan/dokter) |

**Tugas Ayah:** kartu “yang bisa Ayah lakukan saat istri menyusui” · checklist perlengkapan ASIP · pos menyusui setiap malam.

### Bagian 4: Saat Istri Tidak Baik-baik Saja, dan Saat Ayah Juga Tidak

*“Istriku bilang ia merasa seperti ibu yang buruk. Aku jawab, ‘Ah, perasaanmu saja’…”*

| Subbab | Isi pokok | Infografis / alur |
| --- | --- | --- |
| 4.1 Baby blues atau depresi? | Hari 2–5 dan membaik dalam 2 minggu, dibanding lebih dari 2 minggu dan mengganggu keseharian. | **`bluesVsDepresi`**: dua kolom dengan garis waktu 0–4 minggu |
| 4.2 Mendampingi tanpa menghakimi | Dengar dulu, jangan buru-buru memberi solusi; kalimat yang menguatkan dan yang melukai. | **`dengarDulu`**: 4 langkah mendengar · **`kalimatObatRacun`**: kalimat yang menguatkan vs kalimat yang melukai |
| 4.3 Tanda bahaya yang tidak boleh ditunggu | Pikiran menyakiti diri atau si kecil, tidak makan atau tidur berhari-hari. | **`lampuJiwa`**: kuning (bicarakan, temani ke puskesmas) vs merah (IGD/layanan darurat sekarang) |
| 4.4 Ayah juga bisa tidak baik-baik saja | Tanda pada ayah: mudah marah, menarik diri, lembur terus, lari ke HP, rokok, atau game. | **`gunungEsAyah`**: yang tampak di atas air vs yang dirasakan di bawahnya |
| 4.5 Ke mana mencari bantuan | Puskesmas, dokter, psikolog, Healing119 (119 ekstensi 8). | **`petaBantuan`**: lingkaran dari keluarga ke layanan profesional |

**Tugas Ayah:** satu pertanyaan terbuka setiap malam · simpan nomor layanan bantuan.
**Catatan penulis:** sumber angka depresi pada ayah; seluruh bagian ditinjau psikolog atau psikiater.

### Bagian 5: Keuangan Keluarga Baru

*“Bulan pertama aku diam-diam pinjam uang ke teman, dan tidak bilang ke istriku.”*

| Subbab | Isi pokok | Infografis / alur |
| --- | --- | --- |
| 5.1 Biaya tahun pertama yang sering terlupa | Popok, imunisasi tambahan, kontrol, aqiqah, MPASI, pengasuh atau daycare. | **`biayaTersembunyi`**: gunung es pengeluaran (yang direncanakan vs yang sering terlupa) |
| 5.2 Anggaran bulanan keluarga baru | Wajib / bisa ditunda / bisa lungsuran; pos dalam persen. | **`posDompet`**: dompet dibagi pos dalam persen (persen dari naskah, bukan rupiah) |
| 5.3 Dana darurat dan perlindungan | Dana darurat kesehatan, BPJS seluruh keluarga, asuransi bila perlu, satu map dokumen. | **`tigaLapis`**: tiga lapis payung: dana darurat → BPJS → asuransi |
| 5.4 Rapat keuangan berdua | 30 menit sebulan: pemasukan, pengeluaran, rencana. | **`rapat30Menit`**: jam 30 menit dibagi agenda · alur bernomor agenda rapat |
| 5.5 Saat penghasilan berubah | Istri berhenti bekerja atau cuti tanpa gaji; hitung ulang bersama. | — |

**Tugas Ayah:** template anggaran · checklist dokumen perlindungan · rapat keuangan pertama.
**Catatan penulis:** hindari angka rupiah; bila dipakai, beri tanggal. Pertimbangkan tinjauan perencana keuangan.

### Bagian 6: Pemimpin, Teladan, dan Teman Bermain

*“Kalau menangis, ia selalu mencari ibunya. Aku ingin jadi ayah yang dicari saat senang dan saat susah.”*

| Subbab | Isi pokok | Infografis / alur |
| --- | --- | --- |
| 6.1 Makna *qawwam* | Melindungi, menanggung, melayani, bukan sekadar memerintah. | **`tigaPeranQawwam`**: atap rumah dengan tiga tiang |
| 6.2 Teladan ibadah di rumah | Shalat berjamaah, doa harian yang terdengar si kecil, membaca Al-Qur’an di dekatnya. | — (ilustrasi saja) |
| 6.3 Cara Ayah bermain, sesuai usia | 0–3, 3–6, dan 6–12 bulan; bermain fisik yang aman. | **`mainSesuaiUsia`**: garis waktu tiga tahap · **`mainAman`**: boleh vs jangan (jangan melempar bayi ke udara) |
| 6.4 Hadir walau jam kerja panjang | Ritual 15 menit tanpa HP, “waktu Ayah”, video call saat dinas. | **`ritual15Menit`**: jam 15 menit dibagi kegiatan |

**Tugas Ayah:** kalender main 0–12 bulan · kartu doa harian · ritual 15 menit setiap hari kerja.

### Bagian 7: Tetap Menjadi Suami, Bukan Hanya Ayah

*“Suatu malam istriku bertanya, ‘Kapan terakhir kita ngobrol soal kita?’ Aku tidak bisa menjawab.”*

| Subbab | Isi pokok | Infografis / alur |
| --- | --- | --- |
| 7.1 Beban yang tidak terlihat | *Mental load*: mengingat jadwal, stok popok, menu, acara keluarga. | **`bebanTakTerlihat`**: gunung es tugas yang dikerjakan vs tugas yang “dipikirkan” |
| 7.2 Bicara saat sama-sama lelah | Jangan berdebat jam 2 pagi; satu topik; “aku”, bukan “kamu selalu”; jeda 20 menit. | **`empatAturanBicara`**: empat rambu · alur jeda 20 menit |
| 7.3 Keintiman setelah masa nifas | Menunggu pulih dan siap; KB diputuskan berdua bersama tenaga kesehatan. | — (teks saja, halus) |
| 7.4 Di antara istri dan orang tua sendiri | Keputusan pengasuhan adalah keputusan suami istri; Ayah yang bicara ke orang tuanya sendiri. | **`jembatanKeluarga`**: Ayah sebagai jembatan (pola `jembatan` dari Calon Suami) |
| 7.5 Ayah yang bekerja jauh | Jadwal video call, urusan yang bisa dikerjakan dari jauh, bantuan di dekat istri. | **`hadirDariJauh`**: peta rumah ↔ kota tugas dengan tiga “tali” penghubung |

**Tugas Ayah:** kartu check-in mingguan · pembagian tugas (Bab 18 Mom & Baby Kit) · satu kencan di rumah.

### Penutup: Satu Tahun Pertama

| Subbab | Isi | Infografis |
| --- | --- | --- |
| Menoleh ke belakang | Refleksi Ummi tentang tahun pertama keluarga. | **`tahunPertamaAyah`**: garis waktu hari H → 12 bulan, satu peran Ayah per titik |
| Surat untuk si kecil | Ajakan Ayah menulis surat untuk si kecil (kolom isian). | — |
| Doa untuk keluarga | Doa penutup (teks Arab ditinjau). | — |

### Bonus milik buku (`book: "ayah"`)

Kartu rencana hari H · checklist tas Ayah · jadwal jaga malam · kartu lima keterampilan ·
checklist ASIP · kartu tanda bahaya kesehatan jiwa · template anggaran · kalender main 0–12 bulan ·
kartu check-in mingguan · **satu halaman untuk ditempel di kulkas** (nomor darurat, tanda bahaya,
jadwal jaga malam). Dari bonus Mom & Baby Kit yang relevan diberi `alsoFor: ["ayah"]`, misalnya
pembagian tugas rumah dan tracker imunisasi.

---

## D. Rekap

| | Jumlah |
| --- | --- |
| Bagian | Pembuka + 7 bagian + Penutup |
| Infografis baru (usulan) | ±38 (2–4 per bagian, ditambah peta baca dan garis waktu penutup) |
| Infografis dipakai ulang dari Mom & Baby Kit | `simpanASIP`, dan bila cocok `tidurAman`, `sendawa`, `babyBlues` |
| Alur langkah bergambar | ±12 (minimal satu per bagian) |
| Pertanyaan Lembar Review | 6 per bagian (draf sudah ada di kerangka) |

## E. Yang perlu diputuskan Bunda

1. **Sapaan penerima:** “Ayah Fajar”, “Mas Fajar”, atau “Abang”? Sapaan ini dipakai di pesan kirim,
   layar kunci, dan di seluruh isi buku.
2. **Palet “Zaitun & Kayu”**: setuju, atau ingin warna lain?
3. **Lembar Review** dipertahankan di setiap bagian? (Untuk Calon Suami tidak memakainya; Mom & Baby Kit memakainya.)
4. Urutan menulis: Bagian 1, lalu format ulang Bagian 2, lalu Bagian 3 dan 4.

## F. Catatan teknis untuk tahap berikutnya

- Mesin Mom & Baby Kit belum punya fitur `books`, `?baca=`, pop-up Kirim, dan kata sandi. Kodenya
  disalin dari Bride Kit di `main` (`references/kode.md` skill). Bagian “Minibook” yang sekarang
  ada di sidebar diganti menjadi `book: "ayah"`.
- Konverter baru `tools/convert_ayah_siaga.py`, meniru `convert_calon_suami.py`.
- Batas keamanan kata sandi perlu dijelaskan ke Bunda: kuncinya hanya di browser. File HTML tetap
  berisi semua teks, jadi perlindungan sungguhan butuh hosting dengan login.
