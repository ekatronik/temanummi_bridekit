# Bonus siap cetak — Mom & Baby Kit & minibook Ayah Siaga

PDF A4 di folder `pdf/` dibuat oleh `build.js` dari isi naskah (`content/bab-*.md`, `content/ayah-*.md`).
Isi tiap lembar ada di `lembar/`: `bunda-1.js` (Bab 1–6), `bunda-2.js` (Bab 7–12), `bunda-3.js` (Bab 13–18), `ayah.js` (Ayah Siaga).

```bash
node bonus/build.js              # buat ulang semua PDF
node bonus/build.js imunisasi    # hanya bonus yang id-nya mengandung kata itu
HTML=1 node bonus/build.js       # sekalian simpan versi HTML untuk diperiksa
```

Nama file PDF sudah tercatat di kolom `file` pada `content/bonus.js`. Saat paket server dibuat
(`python3 server/paket.py mombabykit=mombabykit`), PDF ini ikut terbawa dan hanya bisa diunduh pembeli.
Lembar Ayah Siaga (dan alat Bunda yang bertanda `alsoFor: ["ayah"]`) juga bisa diunduh dari minibook Ayah.

| id di `content/bonus.js` | File PDF | Hlm | Sumber naskah |
|---|---|---|---|
| checklist-perlengkapan-bayi | MomBabyKit-Checklist-Perlengkapan-Bayi.pdf | 2 | Bab 1 |
| planner-40-hari-pertama | MomBabyKit-Planner-40-Hari-Pertama.pdf | 2 | Bab 1 |
| checklist-perawatan-harian | MomBabyKit-Checklist-Perawatan-Harian.pdf | 3 | Bab 2 |
| kotak-kapan-ke-dokter | MomBabyKit-Kotak-Kapan-ke-Dokter.pdf | 1 | Bab 2 — **DRAF** |
| template-jurnal-menyusui | MomBabyKit-Template-Jurnal-Menyusui.pdf | 5 | Bab 3 |
| tabel-penyimpanan-asip | MomBabyKit-Tabel-Penyimpanan-ASIP.pdf | 1 | Bab 3 — **DRAF** |
| template-catatan-tidur | MomBabyKit-Template-Catatan-Tidur.pdf | 2 (mendatar) | Bab 4 |
| contoh-rutinitas-tidur | MomBabyKit-Contoh-Rutinitas-Tidur.pdf | 1 | Bab 4 |
| checklist-bayi-menangis-cek-apa-dulu | MomBabyKit-Checklist-Bayi-Menangis-Cek-Apa-Dulu.pdf | 1 | Bab 5 |
| planner-jadwal-imunisasi | MomBabyKit-Planner-Jadwal-Imunisasi.pdf | 2 | Bab 6 — **DRAF** |
| checklist-tanda-bahaya | MomBabyKit-Checklist-Tanda-Bahaya.pdf | 1 | Bab 7 — **DRAF** |
| template-catatan-sakit | MomBabyKit-Template-Catatan-Sakit.pdf | 3 | Bab 7 |
| tracker-berat-dan-tinggi-badan | MomBabyKit-Tracker-Berat-dan-Tinggi-Badan.pdf | 2 | Bab 8 |
| tabel-milestone-0-36-bulan | MomBabyKit-Tabel-Milestone-0-36-Bulan.pdf | 2 (mendatar) | Bab 8 — **DRAF** |
| checklist-baby-proofing-rumah | MomBabyKit-Checklist-Baby-Proofing-Rumah.pdf | 2 | Bab 9 |
| planner-menu-mpasi-mingguan | MomBabyKit-Planner-Menu-MPASI-Mingguan.pdf | 2 (mendatar) | Bab 10 |
| template-catatan-makanan-baru-dan-reaksi | MomBabyKit-Template-Catatan-Makanan-Baru-dan-Reaksi-Alergi.pdf | 2 | Bab 10 |
| checklist-jadwal-makan-harian-toddler | MomBabyKit-Checklist-Jadwal-Makan-Harian-Toddler.pdf | 1 (mendatar) | Bab 11 |
| planner-menyapih-bertahap | MomBabyKit-Planner-Menyapih-Bertahap.pdf | 2 | Bab 12 |
| kalender-aktivitas-stimulasi | MomBabyKit-Kalender-Aktivitas-Stimulasi.pdf | 3 | Bab 13 |
| template-kesepakatan-keluarga-soal-gawai | MomBabyKit-Template-Kesepakatan-Keluarga-soal-Gawai.pdf | 2 | Bab 14 |
| checklist-kesiapan-toilet-training | MomBabyKit-Checklist-Kesiapan-Toilet-Training.pdf | 1 | Bab 15 |
| tracker-toilet-training | MomBabyKit-Tracker-Toilet-Training.pdf | 2 (mendatar) | Bab 15 |
| kartu-doa-harian-anak | MomBabyKit-Kartu-Doa-Harian-Anak.pdf | 2 | Bab 16 — **DRAF** |
| jurnal-perasaan-bunda | MomBabyKit-Jurnal-Perasaan-Bunda.pdf | 3 | Bab 17 |
| template-pembagian-tugas-rumah-tangga | MomBabyKit-Template-Pembagian-Tugas-Rumah-Tangga.pdf | 2 | Bab 18 |
| checklist-tas-hari-h-ayah | AyahSiaga-Checklist-Tas-Hari-H-Ayah.pdf | 1 | Ayah Bagian 1 |
| kartu-rencana-hari-h | AyahSiaga-Kartu-Rencana-Hari-H.pdf | 2 | Ayah Bagian 1 — **DRAF** |
| kartu-lima-keterampilan | AyahSiaga-Kartu-Lima-Keterampilan-Dasar.pdf | 1 | Ayah Bagian 2 |
| jadwal-jaga-malam | AyahSiaga-Jadwal-Jaga-Malam.pdf | 1 | Ayah Bagian 2 |
| kartu-ayah-saat-menyusui | AyahSiaga-Kartu-Yang-Bisa-Ayah-Lakukan-Saat-Istri-Menyusui.pdf | 1 | Ayah Bagian 3 |
| checklist-perlengkapan-asip | AyahSiaga-Checklist-Perlengkapan-ASIP.pdf | 1 | Ayah Bagian 3 |
| kartu-tanda-bahaya-jiwa | AyahSiaga-Kartu-Tanda-Bahaya-Kesehatan-Jiwa.pdf | 1 | Ayah Bagian 4 — **DRAF** |
| daftar-layanan-bantuan | AyahSiaga-Daftar-Layanan-Bantuan.pdf | 1 | Ayah Bagian 4 — **DRAF** |
| template-anggaran-keluarga-baru | AyahSiaga-Template-Anggaran-Keluarga-Baru.pdf | 2 | Ayah Bagian 5 |
| checklist-dokumen-perlindungan | AyahSiaga-Checklist-Dokumen-Perlindungan.pdf | 1 | Ayah Bagian 5 — **DRAF** |
| kalender-main-0-12-bulan | AyahSiaga-Kalender-Main-0-12-Bulan.pdf | 2 | Ayah Bagian 6 |
| kartu-check-in-mingguan | AyahSiaga-Kartu-Check-in-Mingguan.pdf | 1 | Ayah Bagian 7 — **DRAF** |
| lembar-kulkas-ayah | AyahSiaga-Lembar-Kulkas-Ayah.pdf | 1 | Ayah Penutup — **DRAF** |

**DRAF:** lembar bertanda DRAF memakai bingkai "DRAF, BELUM DITINJAU" dan tulisan merah di kaki halaman.
Isinya mengikuti naskah yang masih menunggu tinjauan ahli (bidan/dokter anak, psikolog, ustazah) atau
pencocokan dengan aturan resmi terbaru (Buku KIA, jadwal IDAI/Kemenkes, Dukcapil, BPJS, Healing119).
Setelah ditinjau, hapus baris `draft:` pada lembar itu di `lembar/*.js`, lalu buat ulang.

Catatan:
- **Kartu Check-in Mingguan**: naskah Bagian 7 belum memuat daftar pertanyaannya, jadi lima pertanyaan disusun Ummi dari isi Bagian 4 dan 7.
- **Kartu Doa Harian Anak**: teks Arab ditambahkan sesuai catatan penulis Bab 16.3; wajib diperiksa ustazah.
- **Kalender Main 0–12 Bulan**: ide mingguan dirangkai dari tabel Bagian 6.3 dan Bab 13.2, ditambah beberapa variasi sederhana sesuai tahapan di Bab 8.6.
