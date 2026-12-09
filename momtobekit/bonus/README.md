# Bonus siap cetak — Mom To Be Kit

PDF di folder `pdf/` dibuat oleh `build.js` dari isi naskah (`content/*.md`). Pembeli mengunduhnya lewat server temanummi.my.id.

```bash
node bonus/build.js            # buat ulang semua PDF
node bonus/build.js tanda      # satu bonus saja (cocokkan dengan id)
HTML=1 node bonus/build.js     # sekalian simpan versi HTML untuk diperiksa
```

Jalankan dari folder `momtobekit/`. Setiap PDF terhubung ke `content/bonus.js` lewat kolom `file`. Jangan mengganti `id` bonus yang sudah dirilis.

| id di `content/bonus.js` | File PDF | Hlm | Sumber naskah |
|---|---|---|---|
| planner-pdf | MomToBeKit-Pregnancy-Planner.pdf | 19 | Bab 4–11 · Lampiran B |
| planner-goodnotes | MomToBeKit-Pregnancy-Planner-GoodNotes.pdf | 20 | Bab 4–11 · Lampiran B |
| bump-journal | MomToBeKit-Bump-Journal-per-Bulan.pdf | 10 | Bab 5.1, 6.1, 7.1 |
| tanda-bahaya | MomToBeKit-Checklist-Tanda-Bahaya.pdf | 1 | Bab 9 · Lampiran C |
| kartu-doa | MomToBeKit-Kartu-Doa.pdf | 3 | Lampiran D: Kumpulan Doa (Bab 2, 3, 7, 8) |
| checklist-bayi | MomToBeKit-Checklist-Perlengkapan-Bayi.pdf | 2 | Bab 11.1–11.2 |
| checklist-tas | MomToBeKit-Checklist-Tas-Rumah-Sakit.pdf | 1 | Bab 10.3: Koper yang selalu siap |
| checklist-dokumen | MomToBeKit-Checklist-Dokumen-Persalinan.pdf | 1 | Bab 10.3 · Bab 11.4 |
| nama-bayi | MomToBeKit-Daftar-Nama-Bayi-Islami.pdf | 2 | Bab 11.3: Mencari nama bayi dan maknanya — **DRAF** |

**DRAF:** Daftar Nama Bayi Islami. Naskah (Bab 11.3) hanya memuat tuntunan dan aturan Permendagri, tanpa daftar nama, jadi daftar dan maknanya disusun Ummi. Cek ke ustadz/ustadzah atau kamus bahasa Arab tepercaya, lalu hapus baris `draft:` dan buat ulang.

Pertanyaan Lembar Refleksi di Pregnancy Planner dibaca langsung dari `content/bab-*.md` saat build, jadi kalau naskah berubah cukup buat ulang PDF-nya. Versi GoodNotes memakai isi yang sama dengan ukuran halaman tablet (180 × 240 mm).

Belum dibuat (bahannya dari luar): template Canva (pengumuman hamil/lahir, aqiqah, hampers) dan kalkulator HPL (berupa tautan).
