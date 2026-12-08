# Bonus siap cetak — Bride Kit & Untuk Calon Suami

PDF A4 di folder `pdf/` dibuat oleh `build.js` dari isi naskah (`content/*.md`).

```bash
node bonus/build.js            # buat ulang semua PDF
node bonus/build.js anggaran   # satu bonus saja (cocokkan dengan id)
HTML=1 node bonus/build.js     # sekalian simpan versi HTML untuk diperiksa
```

Kalau naskah berubah (mis. aturan KUA, urutan akad), sunting teksnya di `build.js`, lalu buat ulang.

| id di `content/bonus.js` | File PDF | Hlm | Sumber naskah |
|---|---|---|---|
| checklist-12-bulan | BrideKit-Checklist-12-Bulan-Menuju-Akad.pdf | 2 | Peta Perjalanan, Bab 7.1, 8.1, 9.4, 10.1 |
| lembar-anggaran | BrideKit-Lembar-Anggaran-Pernikahan.pdf | 4 | Bab 6.2, 6.3, 6.4, 6.6 |
| daftar-seserahan | BrideKit-Daftar-Seserahan.pdf | 1 | Bab 6.4 |
| pertanyaan-vendor | BrideKit-Lembar-Pertanyaan-untuk-Vendor.pdf | 2 | Bab 8.3 |
| rundown | BrideKit-Template-Rundown-Hari-H.pdf | 3 | Bab 10.2 |
| pertanyaan-sebelum-akad | BrideKit-Daftar-Pertanyaan-Sebelum-Akad.pdf | 4 | Bab 3.1 |
| riwayat-kesehatan | BrideKit-Riwayat-Kesehatan-dan-Pertanyaan-untuk-Dokter.pdf | 2 | Bab 4.1–4.3 |
| pohon-kesehatan | BrideKit-Pohon-Kesehatan-Keluarga.pdf | 2 | Bab 4.4 |
| checklist-kua | BrideKit-Checklist-Dokumen-KUA.pdf | 2 | Bab 7 (PMA 30/2024), Bagian 5.1 minibook |
| daftar-tamu | BrideKit-Daftar-Tamu.pdf | 4 (mendatar) | Bab 9.4, 6.5 |
| hitung-kesiapan | UntukCalonSuami-Lembar-Hitung-Kesiapan.pdf | 3 | Bagian 1.2, 4, 6.2; Bab 6.3, 6.6 |
| tracker-imam | UntukCalonSuami-Tracker-30-Hari-Latihan-Imam.pdf | 1 | Bagian 1.3 |
| kartu-qabul | UntukCalonSuami-Kartu-Latihan-Qabul.pdf | 2 | Bagian 5.2 |
| doa-istikharah | BrideKit-Doa-Doa-Pilihan.pdf | 3 | Bab 2.5, 9.3, 10.5, 11 · minibook 1.4, 5.3, 6, Penutup — **DRAF** |
| naskah-bicara | UntukCalonSuami-Naskah-Bicara.pdf | 3 | Bagian 4 (+ Bab 2.4, 6.4) — **DRAF**, teks disusun baru |

**DRAF:** Doa-Doa Pilihan dan Naskah Bicara memakai bingkai "DRAF, BELUM DITINJAU". Setelah ditinjau
ustadz/tokoh adat, hapus baris `draft:` pada bonus itu di `build.js`, lalu buat ulang.

Belum dibuat (bahan dari luar): template Canva undangan & kartu terima kasih, template video, ide pose foto,
kupon Mom To Be Kit.

Sebelum rilis: Checklist Dokumen KUA dicek ulang ke petugas KUA; urutan akad di Rundown dan bagian
wali/iddah ditinjau ustadz (sama seperti catatan di naskah).
