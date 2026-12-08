# Bonus siap cetak — Smart Kids Kit

PDF A4 di folder `pdf/` dibuat oleh `build.js` dari isi naskah (`content/*.md`), dengan palet Smart Kids Kit.
Di server temanummi.my.id, PDF ini hanya bisa diunduh pembeli yang sudah membuka e-book dengan kunci hari ini.

```bash
node bonus/build.js                 # buat ulang semua PDF
node bonus/build.js gawai           # satu bonus saja (cocokkan dengan id)
HTML=1 node bonus/build.js          # sekalian simpan versi HTML untuk diperiksa
```

Kalau naskah berubah, sunting teksnya di `build.js`, buat ulang, lalu buat ulang paket server
(`python3 server/paket.py mombabykit=mombabykit smartkidskit=smartkidskit` dari akar repo).

| id di `content/bonus.js` | File PDF | Hlm | Sumber naskah |
|---|---|---|---|
| planner-rutinitas-harian | SmartKidsKit-Planner-Rutinitas-Harian-Ananda.pdf | 2 | Bab 2.2, 6.4, 7.4, 11.5; minibook Ayah, Gawai, Bullying |
| jurnal-perasaan | SmartKidsKit-Jurnal-Perasaan-Ananda.pdf | 2 | Bab 1.1–1.6, Bab 8; minibook Bullying 1 |
| tracker-ibadah-hafalan | SmartKidsKit-Tracker-Ibadah-dan-Hafalan.pdf | 2 | Bab 3.3, 11.2–11.6 |
| reward-chart | SmartKidsKit-Reward-Chart-Kebiasaan-Baik.pdf | 1 | Bab 2.5; minibook Gawai 2.4 |
| kesepakatan-gawai | SmartKidsKit-Kesepakatan-Gawai-Keluarga.pdf | 3 | Bab 4.4, 9.6; minibook Gawai 2.2–2.5, 3.6, 5.4 |
| jadwal-belajar-mingguan | SmartKidsKit-Jadwal-Belajar-Mingguan.pdf | 1 | Bab 7.4, 7.5 |
| tugas-rumah-sesuai-usia | SmartKidsKit-Daftar-Tugas-Rumah-Sesuai-Usia.pdf | 1 | Bab 2.4, 2.5 (+ Bab 7, Gawai 5.4) |
| menu-bekal-sekolah | SmartKidsKit-Menu-Bekal-Sekolah.pdf | 1 | Bab 6.1, 6.3 |
| checklist-kesiapan-sd | SmartKidsKit-Checklist-Kesiapan-Masuk-SD.pdf | 2 | Bab 5.1–5.6 (Permendikdasmen 3/2025) |
| checklist-kemandirian | SmartKidsKit-Checklist-Kemandirian-Sesuai-Usia.pdf | 2 | Bab 2.3, Lampiran B |
| checklist-tanda-dirundung | SmartKidsKit-Checklist-Tanda-Ananda-Dirundung.pdf | 2 | Bab 10.1–10.3, 10.8; minibook Bullying 1.5 |
| checklist-keamanan-digital | SmartKidsKit-Checklist-Keamanan-Digital.pdf | 2 | Bab 9.2–9.6; minibook Gawai 3.2, 3.3, 4.2–4.6 |
| checklist-minta-bantuan-ahli | SmartKidsKit-Checklist-Kapan-Minta-Bantuan-Ahli.pdf | 5 | "Kapan minta bantuan ahli?" Bab 1–12 |

Semua teks diambil dari naskah; tidak ada teks doa atau ayat. Sebelum rilis, angka yang di naskah masih bertanda
catatan penulis ikut dicek ulang di sini juga: batas waktu layar (IDAI/WHO/AAP), jam tidur, aturan SPMB,
PP Tunas, label IGRS, dan nomor SAPA 129 (08111-129-129).
