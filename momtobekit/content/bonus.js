/*
 * DAFTAR BONUS — Mom To Be Kit · Teman Ummi
 * ------------------------------------------------------------------
 * Cara mengisi:
 *   1. Tempel link ke `url` (link Canva "Use template", Google Drive, Google Sheets, dsb).
 *      Bonus yang `url`-nya masih kosong tampil "Segera tersedia".
 *   2. Hapus bonus yang tidak dipakai, atau salin satu blok { ... } untuk menambah.
 *   3. Jalankan `python3 build.py`.
 *
 * Kolom:
 *   id          kode unik, huruf kecil tanpa spasi (jangan diubah setelah rilis)
 *   category    salah satu judul di `categories` di bawah
 *   book        (opsional) "ayah" = bonus milik Minibook untuk Ayah
 *   alsoFor     (opsional) ["ayah"] = bonus Mom To Be Kit yang juga tampil untuk pembaca minibook
 *   type "minibook" = kartu untuk membuka minibook & mengirim tautannya (dengan kata sandi) ke suami
 *   type        canva | video | foto | pdf | link | kupon  (menentukan ikon & teks tombol)
 *   title       judul bonus
 *   desc        penjelasan singkat (1–2 kalimat)
 *   url         link bonus
 *   file        PDF khusus pembeli di bonus/pdf/ (dibuat `node bonus/build.js`), diunduh lewat server temanummi.my.id
 *   tool        "hpl" = alat di dalam ebook (kalkulator HPL), tidak butuh link
 *   chapter     (opsional) bab terkait, mis. "bab-4" → bonus juga muncul di akhir bab itu
 *   placeholder (opsional) teks di naskah yang diganti tombol link, mis. "tautan kalkulator HPL"
 *               untuk menggantikan **\[tautan kalkulator HPL\]** di naskah
 *   cover       (opsional) link gambar sampul (jpg/png). Kosongkan untuk ikon bawaan.
 *   button      (opsional) teks tombol, mis. "Unduh PDF"
 *   code        (opsional, untuk type "kupon") kode kupon; tampil dengan tombol "Salin kode"
 *   note        (opsional) keterangan kecil, mis. masa berlaku kupon
 */
window.BOOK_BONUS = {
  intro:
    "Hadiah kecil dari Ummi untuk menemani perjalananmu. Klik tombolnya untuk membuka atau mengunduh, lalu centang “Sudah kuambil” supaya kamu ingat mana yang sudah tersimpan.",
  categories: ["Untuk Ayah", "Planner & Journal", "Lembar Siap Cetak", "Template Canva", "Alat Bantu", "Bonus Lainnya"],
  items: [
    /* ---------- Untuk Ayah (minibook) ---------- */
    {
      id: "minibook-ayah",
      category: "Untuk Ayah",
      type: "minibook",
      book: "ayah",
      title: "Minibook untuk Ayah",
      desc: "Buku kecil dari Ummi untuk suamimu: persiapan calon ayah, mendampingi kehamilan, tanda bahaya, tugas pendamping persalinan, sampai empat puluh hari pertama. Kirim tautannya (dengan kata sandi), lalu baca bersama.",
    },
    {
      id: "kartu-tugas-ayah",
      category: "Untuk Ayah",
      type: "pdf",
      book: "ayah",
      title: "Kartu Tugas Ayah",
      desc: "Semua kotak “Tugas Ayah” dari minibook dalam satu lembar untuk dicentang, plus kartu dompet berisi tujuh tanda bahaya dan nomor darurat.",
      url: "",
      file: "Ayah-Kartu-Tugas-Ayah.pdf",
      chapter: "ay-1",
    },
    {
      id: "rencana-darurat-ayah",
      category: "Untuk Ayah",
      type: "pdf",
      book: "ayah",
      title: "Rencana Darurat & Nomor Penting",
      desc: "Lembar isian P4K, kapan berangkat, apa yang dikatakan saat menelepon bidan atau IGD, dan nomor-nomor penting. Tempel di pintu depan.",
      url: "",
      file: "Ayah-Rencana-Darurat-dan-Nomor-Penting.pdf",
      chapter: "ay-3",
    },
    /* ---------- Planner & Journal ---------- */
    {
      id: "planner-pdf",
      category: "Planner & Journal",
      type: "pdf",
      title: "Pregnancy Planner (PDF)",
      desc: "Catat jadwal kontrol, hasil USG, berat badan, vitamin, gerakan janin, dan jawaban Lembar Refleksi.",
      url: "",
      file: "MomToBeKit-Pregnancy-Planner.pdf",
      button: "Unduh PDF",
    },
    {
      id: "planner-goodnotes",
      category: "Planner & Journal",
      type: "pdf",
      title: "Pregnancy Planner versi GoodNotes",
      desc: "Planner yang sama, siap diisi di tablet dengan GoodNotes atau aplikasi catatan sejenis.",
      url: "",
      file: "MomToBeKit-Pregnancy-Planner-GoodNotes.pdf",
    },
    {
      id: "bump-journal",
      category: "Planner & Journal",
      type: "pdf",
      title: "Bump Journal per Bulan",
      desc: "Halaman untuk setiap bulan kehamilan: tempel foto perutmu dan tulis perasaanmu di samping perbandingan ukuran si kecil.",
      url: "",
      file: "MomToBeKit-Bump-Journal.pdf",
      chapter: "bab-5",
    },

    /* ---------- Lembar Siap Cetak ---------- */
    {
      id: "tanda-bahaya",
      alsoFor: ["ayah"], // ikut tampil di halaman bonus Minibook untuk Ayah
      category: "Lembar Siap Cetak",
      type: "pdf",
      title: "Checklist Tanda Bahaya (Tempel di Kulkas)",
      desc: "Versi ringkas tanda bahaya kehamilan, supaya kamu dan keluarga tahu kapan harus segera ke fasilitas kesehatan.",
      url: "",
      file: "MomToBeKit-Checklist-Tanda-Bahaya.pdf",
      chapter: "bab-9",
    },
    {
      id: "kartu-doa",
      category: "Lembar Siap Cetak",
      type: "pdf",
      title: "Kartu Doa",
      desc: "Doa sebelum berhubungan, doa memohon keturunan, dan doa-doa lain di ebook ini dalam kartu kecil siap cetak.",
      url: "",
      file: "MomToBeKit-Kartu-Doa.pdf",
      chapter: "bab-3",
    },
    {
      id: "checklist-bayi",
      category: "Lembar Siap Cetak",
      type: "pdf",
      title: "Checklist Perlengkapan Bayi",
      desc: "Daftar belanja perlengkapan bayi yang bisa dicentang satu per satu.",
      url: "",
      file: "MomToBeKit-Checklist-Perlengkapan-Bayi.pdf",
      chapter: "bab-11",
    },
    {
      id: "checklist-tas",
      alsoFor: ["ayah"], // ikut tampil di halaman bonus Minibook untuk Ayah
      category: "Lembar Siap Cetak",
      type: "pdf",
      title: "Checklist Tas Rumah Sakit",
      desc: "Isi tas siaga persalinan untuk ibu, bayi, dan pendamping.",
      url: "",
      file: "MomToBeKit-Checklist-Tas-Rumah-Sakit.pdf",
      chapter: "bab-10",
    },
    {
      id: "checklist-dokumen",
      alsoFor: ["ayah"], // ikut tampil di halaman bonus Minibook untuk Ayah
      category: "Lembar Siap Cetak",
      type: "pdf",
      title: "Checklist Dokumen Persalinan",
      desc: "Buku KIA, kartu BPJS, KTP, KK, dan dokumen lain yang perlu dibawa saat bersalin.",
      url: "",
      file: "MomToBeKit-Checklist-Dokumen-Persalinan.pdf",
      chapter: "bab-10",
    },

    /* ---------- Template Canva ---------- */
    {
      id: "canva-pengumuman-hamil",
      category: "Template Canva",
      type: "canva",
      title: "Template Pengumuman Kehamilan",
      desc: "Desain pengumuman dengan ruang untuk tanggal HPL dan doa singkat.",
      url: "",
      chapter: "bab-4",
    },
    {
      id: "canva-pengumuman-lahir",
      category: "Template Canva",
      type: "canva",
      title: "Template Pengumuman Kelahiran",
      desc: "Kabarkan kelahiran si kecil dengan nama, tanggal, dan doa.",
      url: "",
    },
    {
      id: "canva-aqiqah",
      category: "Template Canva",
      type: "canva",
      title: "Template Undangan Aqiqah",
      desc: "Undangan aqiqah cetak dan digital yang bisa kamu sunting sendiri di Canva.",
      url: "",
      chapter: "bab-11",
    },
    {
      id: "canva-hampers",
      category: "Template Canva",
      type: "canva",
      title: "Template Kartu Hampers",
      desc: "Kartu ucapan terima kasih untuk hampers aqiqah atau kelahiran.",
      url: "",
    },

    /* ---------- Alat Bantu ---------- */
    {
      id: "kalkulator-hpl",
      category: "Alat Bantu",
      type: "link",
      icon: "🧮",
      tool: "hpl",
      title: "Kalkulator HPL",
      desc: "Masukkan HPHT, lalu kalkulator menghitung HPL, usia kehamilan hari ini, dan tanggal-tanggal penting. Bisa langsung disimpan ke ebook.",
      chapter: "bab-4",
      button: "Buka kalkulator",
    },
    {
      id: "kalkulator-hpl-sheets",
      category: "Alat Bantu",
      type: "link",
      title: "Kalkulator HPL (Google Sheets)",
      desc: "Versi spreadsheet untuk disimpan di Google Drive-mu sendiri: HPL, usia kehamilan, trimester, dan tonggak penting.",
      url: "", // tautan Google Sheets dengan akhiran /copy (lihat PANDUAN-BONUS.md)
      chapter: "bab-4",
      button: "Buat salinan",
    },
    {
      id: "nama-bayi",
      alsoFor: ["ayah"], // ikut tampil di halaman bonus Minibook untuk Ayah
      category: "Alat Bantu",
      type: "pdf",
      title: "Daftar Nama Bayi Islami & Maknanya",
      desc: "Titik awal mencari nama si kecil, lengkap dengan makna. Cek ulang maknanya ke ustadz atau ustadzah sebelum memutuskan.",
      url: "",
      file: "MomToBeKit-Daftar-Nama-Bayi-Islami.pdf",
      chapter: "bab-11",
    },

  ],
};
