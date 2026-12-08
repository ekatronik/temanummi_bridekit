# Panduan menambah bonus Bride Kit

Bonus tampil di halaman **🎁 Bonus & Template** di dalam e-book. Ada dua jenis bonus.

| Jenis | Cocok untuk | Siapa yang bisa membuka |
|---|---|---|
| **A. Bonus link** | Template Canva, video YouTube, folder Google Drive, kupon | Siapa saja yang memegang link-nya |
| **B. Bonus file PDF** | Lembar siap cetak, e-book kecil, worksheet | Hanya pembeli yang sudah memasukkan kunci (file disimpan di server temanummi.my.id) |

Bonus berbentuk PDF sebaiknya memakai jenis **B**, supaya tidak bisa dibagikan lewat link.

## Cara termudah: kirimkan bahannya ke Claude

Kirim data berikut, lalu Claude yang memasukkan bonusnya, membangun ulang e-book, dan mengirimkan zip server baru:

1. **Judul bonus**, misalnya "Template Kartu Ucapan Terima Kasih"
2. **Keterangan singkat**, 1–2 kalimat
3. **Kategori**, salah satu dari:
   - Untuk Calon Suami
   - Template Canva
   - Foto & Video
   - Lembar Siap Cetak
   - Bonus Lainnya
4. **Bahannya**: link (jenis A) **atau** file PDF (jenis B)
5. (Opsional) bab yang terkait, misalnya "Bab 9", supaya bonus juga muncul di akhir bab itu
6. (Opsional) gambar sampul, teks tombol (misalnya "Unduh PDF"), atau kode kupon beserta masa berlakunya

Setelah menerima zip baru, Anda cukup mengunggahnya (lihat **Langkah 3**).

## Cara manual (butuh komputer dengan Python & Node.js)

### Langkah 1: daftarkan bonus di `content/bonus.js`

Salin salah satu blok `{ … }` di dalam `items: [ … ]`, lalu ubah isinya.

**Jenis A, bonus link:**

```js
{
  id: "kartu-terima-kasih",          // kode unik: huruf kecil, tanpa spasi, jangan diubah setelah rilis
  category: "Template Canva",
  type: "canva",                     // canva | video | foto | link | kupon (menentukan ikon & teks tombol)
  title: "Template Kartu Terima Kasih",
  desc: "Kartu ucapan untuk tamu dan keluarga, tinggal ganti nama lalu cetak.",
  url: "https://www.canva.com/design/…/view?mode=preview",
  chapter: "bab-9",                  // opsional
},
```

**Jenis B, bonus file PDF (khusus pembeli):**

```js
{
  id: "jurnal-syukur",
  category: "Lembar Siap Cetak",
  type: "pdf",
  title: "Jurnal Syukur 30 Hari",
  desc: "Satu halaman per hari untuk menulis hal yang disyukuri menjelang akad.",
  url: "",                           // biarkan KOSONG supaya file diunduh dari server
  file: "BrideKit-Jurnal-Syukur.pdf",
},
```

Taruh file PDF-nya di folder `bonus/pdf/` dengan nama **persis** sama dengan `file`.
Gunakan nama tanpa spasi; huruf, angka, dan tanda `-` saja.

**Jenis kupon** memakai `type: "kupon"`, `code: "KODEKUPON"`, dan `note: "Berlaku sampai 31 Des 2027"`.

Bonus yang `url`-nya kosong dan tidak punya `file` tampil sebagai **"Segera tersedia"**. Bonus yang sudah ada
tetapi masih kosong (misalnya template undangan Canva) cukup diisi `url`-nya.

### Langkah 2: bangun ulang

```bash
python3 build.py             # e-book → dist/index.html
python3 server/paket.py      # paket server → dist/temanummi-server.zip
```

`paket.py` akan berhenti dengan pesan "PDF belum ada" bila ada `file` yang tidak ditemukan di `bonus/pdf/`.

### Langkah 3: unggah ke server

1. cPanel → **File Manager** → folder dokumen temanummi.my.id.
2. Upload `temanummi-server.zip` → klik kanan → **Extract** → timpa semua.
3. Buka `temanummi.my.id/admin.php`. Baris **"Bride Kit: bonus PDF x/x"** harus hijau, dan angkanya bertambah.
4. Buka Bride Kit → **🎁 Bonus**, lalu klik bonus baru. PDF harus langsung terunduh.

Halaman Kunci di Sebarin **tidak perlu** ditempel ulang, dan pembeli yang sudah membuka Bride Kit
langsung melihat bonus baru saat memuat ulang halaman.

## Catatan

- Jangan mengganti `id` bonus yang sudah dirilis. Tanda "Sudah kuambil" milik pembeli tersimpan berdasarkan `id`.
- Bonus untuk minibook Untuk Calon Suami memakai `book: "suami"` dan kategori "Untuk Calon Suami".
  Bonus Bride Kit yang juga boleh diunduh calon suami memakai `alsoFor: ["suami"]`.
- Lembar siap cetak buatan Ummi yang dibuat dari naskah (`bonus/build.js`) dijelaskan di `bonus/README.md`.
