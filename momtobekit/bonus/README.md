# Bonus siap cetak — Mom To Be Kit & Minibook untuk Ayah

PDF A4 di folder `pdf/` dibuat oleh `build.js` dari isi naskah (`content/*.md`).
Pembeli mengunduhnya lewat server temanummi.my.id (`bonus.php`), setelah memasukkan kunci hari ini.

```bash
node bonus/build.js              # buat ulang semua PDF
node bonus/build.js planner      # hanya bonus yang id-nya mengandung "planner"
HTML=1 node bonus/build.js       # sekalian simpan versi HTML untuk diperiksa
python3 bonus/kalkulator_hpl.py  # buat ulang sheets/MomToBeKit-Kalkulator-HPL.xlsx
```

Lembar Refleksi di Planner dibaca langsung dari naskah. Isi lain disalin ke `build.js`: bila naskah berubah
(mis. tanda bahaya, isi tas, aturan Dukcapil/BPJS), sunting teksnya di sana, lalu buat ulang.

| id di `content/bonus.js` | File | Hlm | Sumber naskah |
|---|---|---|---|
| tanda-bahaya | MomToBeKit-Checklist-Tanda-Bahaya.pdf | 2 | Bab 9.1–9.3, Lampiran C |
| checklist-tas | MomToBeKit-Checklist-Tas-Rumah-Sakit.pdf | 1 | Bab 10.3 |
| checklist-dokumen | MomToBeKit-Checklist-Dokumen-Persalinan.pdf | 1 | Bab 9.2, 10.3, 11.4 |
| checklist-bayi | MomToBeKit-Checklist-Perlengkapan-Bayi.pdf | 2 | Bab 11.1 |
| kartu-doa | MomToBeKit-Kartu-Doa.pdf | 2 | Lampiran D — **DRAF** |
| planner-pdf | MomToBeKit-Pregnancy-Planner.pdf | 22 | Bab 4.2, 4.4, 6.4, 7.2, 9.3, 10.2, 10.4, Lampiran B, Lembar Refleksi Bab 1–11 |
| planner-goodnotes | MomToBeKit-Pregnancy-Planner-GoodNotes.pdf | 24 (mendatar) | sama dengan planner-pdf; tab di kanan bisa diketuk |
| bump-journal | MomToBeKit-Bump-Journal.pdf | 11 | Bab 5, 6, 7 (bulan demi bulan) |
| nama-bayi | MomToBeKit-Daftar-Nama-Bayi-Islami.pdf | 4 | Bab 11.3 + daftar nama susunan baru — **DRAF** |
| kartu-tugas-ayah | Ayah-Kartu-Tugas-Ayah.pdf | 2 | Minibook Bagian 1–6 (kotak Tugas Ayah), 3.2 |
| rencana-darurat-ayah | Ayah-Rencana-Darurat-dan-Nomor-Penting.pdf | 2 | Minibook 3.3, 4.2; Bab 9.2–9.3 |
| kalkulator-hpl | (di dalam ebook, `tool: "hpl"`) | – | Bab 4.2 (rumus Naegele) |
| kalkulator-hpl-sheets | sheets/MomToBeKit-Kalkulator-HPL.xlsx → Google Sheets | – | Bab 4.2 |

**DRAF:** Kartu Doa dan Daftar Nama Bayi memakai bingkai "DRAF, BELUM DITINJAU". Setelah ditinjau
ustadz/ustadzah (teks Arab, transliterasi, terjemahan, makna nama), hapus baris `draft:` di `build.js`, lalu buat ulang.

**Kalkulator HPL versi Google Sheets:** unggah `sheets/MomToBeKit-Kalkulator-HPL.xlsx` ke Google Drive →
Buka dengan Google Spreadsheet → File › Simpan sebagai Google Spreadsheet → Bagikan: "Siapa saja yang memiliki link"
(Pelihat). Salin tautannya, ganti akhiran `/edit…` menjadi `/copy`, lalu tempel ke `url` bonus `kalkulator-hpl-sheets`.

Belum dibuat (bahan dari luar, akun Canva pemilik): template pengumuman kehamilan, pengumuman kelahiran,
undangan aqiqah, kartu hampers.
