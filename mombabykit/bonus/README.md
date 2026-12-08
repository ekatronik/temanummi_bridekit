# Bonus siap cetak — Mom & Baby Kit & Ayah Siaga

PDF di folder `pdf/` dibuat oleh `build.js` dari isi naskah (`content/*.md`). Pembeli mengunduhnya lewat server temanummi.my.id.

```bash
node bonus/build.js            # buat ulang semua PDF
node bonus/build.js tanda      # satu bonus saja (cocokkan dengan id)
HTML=1 node bonus/build.js     # sekalian simpan versi HTML untuk diperiksa
```

Jalankan dari folder `mombabykit/`. Setiap PDF terhubung ke `content/bonus.js` lewat kolom `file`. Jangan mengganti `id` bonus yang sudah dirilis.

| id di `content/bonus.js` | File PDF | Hlm | Sumber naskah |
|---|---|---|---|
| checklist-perlengkapan-bayi | MomBabyKit-Checklist-Perlengkapan-Bayi.pdf | 2 | Bab 1.2: Perlengkapan inti |
| planner-40-hari-pertama | MomBabyKit-Planner-40-Hari-Pertama.pdf | 2 | Bab 1.3–1.5 |
| checklist-perawatan-harian | MomBabyKit-Checklist-Perawatan-Harian.pdf | 1 | Bab 2: Perawatan harian bayi baru lahir |
| kotak-kapan-ke-dokter | MomBabyKit-Kotak-Kapan-ke-Dokter.pdf | 1 | Bab 1 dan Bab 2 (usia 0–3 bulan) |
| template-jurnal-menyusui | MomBabyKit-Template-Jurnal-Menyusui.pdf | 8 | Bab 3: Menyusui dan ASI tanpa drama |
| tabel-penyimpanan-asip | MomBabyKit-Tabel-Penyimpanan-ASIP.pdf | 1 | Bab 3.6: Memerah dan menyimpan ASI |
| template-catatan-tidur | MomBabyKit-Template-Catatan-Tidur.pdf | 1 | Bab 4: Tidur bayi · Bab 5: Memahami tangisan bayi |
| contoh-rutinitas-tidur | MomBabyKit-Contoh-Rutinitas-Tidur.pdf | 1 | Bab 4.4: Membangun rutinitas tidur |
| checklist-bayi-menangis-cek-apa-dulu | MomBabyKit-Checklist-Bayi-Menangis-Cek-Apa-Dulu.pdf | 1 | Bab 5: Memahami tangisan bayi |
| planner-jadwal-imunisasi | MomBabyKit-Planner-Jadwal-Imunisasi.pdf | 2 | Bab 6 · Lampiran B |
| checklist-tanda-bahaya | MomBabyKit-Checklist-Tanda-Bahaya.pdf | 1 | Bab 7.7 (dan 7.1–7.6) |
| template-catatan-sakit | MomBabyKit-Template-Catatan-Sakit.pdf | 2 | Bab 7: Saat si kecil sakit |
| tracker-berat-dan-tinggi-badan | MomBabyKit-Tracker-Berat-dan-Tinggi-Badan.pdf | 1 | Bab 8: Memantau tumbuh kembang |
| tabel-milestone-0-36-bulan | MomBabyKit-Tabel-Milestone-0-36-Bulan.pdf | 2 | Bab 8.6 · Lampiran C |
| checklist-baby-proofing-rumah | MomBabyKit-Checklist-Baby-Proofing-Rumah.pdf | 3 | Bab 9: Rumah aman untuk si kecil |
| planner-menu-mpasi-mingguan | MomBabyKit-Planner-Menu-MPASI-Mingguan.pdf | 3 | Bab 10: MPASI pertama |
| template-catatan-makanan-baru-dan-reaksi | MomBabyKit-Template-Catatan-Makanan-Baru-dan-Reaksi.pdf | 1 | Bab 10.6: Mengenalkan makanan baru dan mengenali alergi |
| checklist-jadwal-makan-harian-toddler | MomBabyKit-Checklist-Jadwal-Makan-Harian-Toddler.pdf | 1 | Bab 11.2: Jadwal makan, camilan, dan susu setelah 1 tahun |
| planner-menyapih-bertahap | MomBabyKit-Planner-Menyapih-Bertahap.pdf | 2 | Bab 12: Menyapih dengan cinta |
| kalender-aktivitas-stimulasi | MomBabyKit-Kalender-Aktivitas-Stimulasi.pdf | 7 | Bab 13.2: Ide bermain sesuai usia |
| template-kesepakatan-keluarga-soal-gawai | MomBabyKit-Template-Kesepakatan-Keluarga-Soal-Gawai.pdf | 2 | Bab 14.7: Kesepakatan keluarga soal gawai |
| checklist-kesiapan-toilet-training | MomBabyKit-Checklist-Kesiapan-Toilet-Training.pdf | 1 | Bab 15.5: Toilet training |
| tracker-toilet-training | MomBabyKit-Tracker-Toilet-Training.pdf | 1 | Bab 15.5 |
| kartu-doa-harian-anak | MomBabyKit-Kartu-Doa-Harian-Anak.pdf | 3 | Bab 16.3: Doa harian pertama untuk si kecil — **DRAF** |
| jurnal-perasaan-bunda | MomBabyKit-Jurnal-Perasaan-Bunda.pdf | 2 | Bab 17: Pemulihan dan kesehatan mental Bunda |
| template-pembagian-tugas-rumah-tangga | MomBabyKit-Template-Pembagian-Tugas-Rumah-Tangga.pdf | 2 | Bab 18.3: Membagi tugas rumah tangga dengan adil |
| checklist-tas-hari-h-ayah | AyahSiaga-Checklist-Tas-Hari-H.pdf | 1 | Bagian 1.1: Tiga minggu sebelum HPL |
| kartu-rencana-hari-h | AyahSiaga-Kartu-Rencana-Hari-H.pdf | 2 | Bagian 1.2–1.3 |
| kartu-lima-keterampilan | AyahSiaga-Kartu-Lima-Keterampilan-Dasar.pdf | 1 | Bagian 2.2 |
| jadwal-jaga-malam | AyahSiaga-Jadwal-Jaga-Malam.pdf | 1 | Bagian 2.3: Membagi jaga malam |
| kartu-ayah-saat-menyusui | AyahSiaga-Kartu-Yang-Bisa-Ayah-Lakukan-Saat-Istri-Menyusui.pdf | 1 | Bagian 3.2–3.3 |
| checklist-perlengkapan-asip | AyahSiaga-Checklist-Perlengkapan-ASIP.pdf | 1 | Bagian 3.4 · Bab 3.6 Mom & Baby Kit |
| kartu-tanda-bahaya-jiwa | AyahSiaga-Kartu-Tanda-Bahaya-Kesehatan-Jiwa.pdf | 1 | Bagian 4.3: Tanda bahaya |
| daftar-layanan-bantuan | AyahSiaga-Daftar-Layanan-Bantuan.pdf | 1 | Bagian 4.5: Ke mana mencari bantuan |
| template-anggaran-keluarga-baru | AyahSiaga-Template-Anggaran-Keluarga-Baru.pdf | 2 | Bagian 5.1, 5.2, 5.4 |
| checklist-dokumen-perlindungan | AyahSiaga-Checklist-Dokumen-Perlindungan.pdf | 1 | Bagian 5.3 · Bagian 1 |
| kalender-main-0-12-bulan | AyahSiaga-Kalender-Main-0-12-Bulan.pdf | 2 | Bagian 6.3 · Bab 13 Mom & Baby Kit |
| kartu-check-in-mingguan | AyahSiaga-Kartu-Check-in-Mingguan.pdf | 2 | Bagian 7: Tetap menjadi suami, bukan hanya ayah — **DRAF** |
| lembar-kulkas-ayah | AyahSiaga-Lembar-Kulkas-Ayah.pdf | 1 | Penutup · Bab 1, 7, 17 Mom & Baby Kit |

**DRAF:** Kartu Doa Harian Anak (teks Arab ditambahkan Ummi; cek ulang harakat dan sumbernya ke ustadz) dan Kartu Check-in Mingguan (5 pertanyaannya disusun Ummi). Setelah ditinjau, hapus baris `draft:` pada bonus itu, lalu buat ulang.

Lembar untuk Ayah ada di `ayah.js` (tema hijau, nama file `AyahSiaga-*`), dan lembar Bunda di `build.js`. Mesin lembar yang dipakai bersama ada di `lembar.js`.
