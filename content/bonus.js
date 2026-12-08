/*
 * DAFTAR BONUS — Bride Kit · Teman Ummi
 * ------------------------------------------------------------------
 * Cara mengisi:
 *   1. Tempel link ke `url` (link Canva "Use template", Google Drive, YouTube, dsb).
 *      Bonus yang `url`-nya masih kosong tampil "Segera tersedia".
 *   2. Hapus bonus yang tidak dipakai, atau salin satu blok { ... } untuk menambah.
 *   3. Jalankan `python3 build.py`.
 *
 * Kolom:
 *   id          kode unik, huruf kecil tanpa spasi (jangan diubah setelah rilis)
 *   category    salah satu judul di `categories` di bawah
 *   type        canva | video | foto | pdf | link | kupon  (menentukan ikon & teks tombol)
 *   title       judul bonus
 *   desc        penjelasan singkat (1–2 kalimat)
 *   url         link bonus
 *   chapter     (opsional) bab terkait, mis. "bab-9" → bonus juga muncul di akhir bab itu
 *   placeholder (opsional) teks di naskah yang diganti tombol link, mis. "tautan template undangan"
 *               untuk menggantikan **\[tautan template undangan\]** di Bab 9
 *   cover       (opsional) link gambar sampul (jpg/png). Kosongkan untuk ikon bawaan.
 *   button      (opsional) teks tombol, mis. "Unduh PDF"
 *   code        (opsional, untuk type "kupon") kode kupon; tampil dengan tombol "Salin kode"
 *   note        (opsional) keterangan kecil, mis. masa berlaku kupon
 *   book        (opsional) "suami" = bonus milik minibook Untuk Calon Suami
 *   file        (opsional) nama PDF di bonus/pdf/. Di server Teman Ummi, tombol bonus otomatis
 *               mengunduh file ini (hanya untuk pembeli). `url` tetap menang bila diisi.
 *   alsoFor     (opsional) ["suami"] = bonus Bride Kit yang juga tampil untuk pembaca minibook
 *   type "minibook" = kartu untuk membuka minibook & mengirim tautannya ke calon suami
 */
window.BOOK_BONUS = {
  intro:
    "Hadiah kecil dari Ummi untuk menemani persiapanmu. Klik tombolnya untuk membuka atau mengunduh, lalu centang “Sudah kuambil” supaya kamu ingat mana yang sudah tersimpan.",
  categories: ["Untuk Calon Suami", "Template Canva", "Foto & Video", "Lembar Siap Cetak", "Bonus Lainnya"],
  items: [
    /* ---------- Untuk Calon Suami (minibook) ---------- */
    {
      id: "minibook-calon-suami",
      category: "Untuk Calon Suami",
      type: "minibook",
      book: "suami",
      title: "Minibook Untuk Calon Suami",
      desc: "Buku kecil dari Ummi untuk calon suamimu: niat dan kesiapan, bicara sebelum akad, sehat berdua, jembatan dua keluarga, latihan qabul, sampai 30 hari pertama. Kirim tautannya, lalu baca bersama.",
    },
    {
      id: "hitung-kesiapan",
      category: "Untuk Calon Suami",
      type: "pdf",
      book: "suami",
      title: "Lembar Hitung Kesiapan",
      desc: "Hitung mahar, seserahan, biaya adat, biaya KUA, nafkah bulan pertama, dan dana darurat. Lembar ini menunjukkan sisa atau kekuranganmu.",
      url: "",
      file: "UntukCalonSuami-Lembar-Hitung-Kesiapan.pdf",
      chapter: "cs-1",
    },
    {
      id: "tracker-imam",
      category: "Untuk Calon Suami",
      type: "pdf",
      book: "suami",
      title: "Tracker 30 Hari Latihan Imam",
      desc: "Pilih satu kebiasaan ibadah, lalu centang setiap hari selama 30 hari sebelum akad.",
      url: "",
      file: "UntukCalonSuami-Tracker-30-Hari-Latihan-Imam.pdf",
      chapter: "cs-1",
    },
    {
      id: "naskah-bicara",
      category: "Untuk Calon Suami",
      type: "pdf",
      book: "suami",
      title: "Naskah Bicara",
      desc: "Contoh kalimat lamaran dan kata sambutan keluarga yang bisa disesuaikan.",
      url: "",
      // file: "UntukCalonSuami-Naskah-Bicara.pdf",  // DRAF: buka komentar setelah ditinjau
      chapter: "cs-4",
    },
    {
      id: "kartu-qabul",
      category: "Untuk Calon Suami",
      type: "pdf",
      book: "suami",
      title: "Kartu Latihan Qabul",
      desc: "Kartu saku berisi kalimat qabul dengan kolom nama calon istri, nama ayahnya, dan mahar. Bawa untuk latihan setiap hari.",
      url: "",
      file: "UntukCalonSuami-Kartu-Latihan-Qabul.pdf",
      chapter: "cs-5",
    },

    /* ---------- Template Canva ---------- */
    {
      id: "undangan",
      category: "Template Canva",
      type: "canva",
      title: "Template Undangan Cetak & Digital",
      desc: "Desain undangan yang bisa kamu sunting sendiri di Canva, untuk versi cetak maupun digital.",
      url: "",
      chapter: "bab-9",
      placeholder: "tautan template undangan",
    },
    {
      id: "daftar-tamu",
      category: "Lembar Siap Cetak",
      type: "pdf",
      title: "Daftar Tamu",
      desc: "Daftar tamu induk siap cetak: kuota tiap pihak, tiga lingkaran tamu, kolom pihak pengundang, bentuk undangan, konfirmasi kehadiran, dan rekap untuk katering.",
      url: "",
      file: "BrideKit-Daftar-Tamu.pdf",
      chapter: "bab-9",
      placeholder: "tautan daftar tamu siap cetak",
    },
    {
      id: "terima-kasih",
      category: "Template Canva",
      type: "canva",
      title: "Template Kartu Ucapan Terima Kasih",
      desc: "Kartu terima kasih untuk tamu, keluarga, dan panitia yang sudah membantu di hari H.",
      url: "",
      chapter: "bab-10",
    },

    /* ---------- Foto & Video ---------- */
    {
      id: "template-video",
      category: "Foto & Video",
      type: "video",
      title: "Template Video",
      desc: "Template video untuk undangan digital, pengumuman, atau kenang-kenangan pernikahan.",
      url: "",
      chapter: "bab-9",
    },
    {
      id: "pose-foto",
      category: "Foto & Video",
      type: "foto",
      title: "Kumpulan Ide Pose Foto",
      desc: "Inspirasi pose foto yang tetap santun, untuk sesi foto terpisah, foto detail, dan foto setelah akad.",
      url: "",
      chapter: "bab-9",
    },

    /* ---------- Lembar Siap Cetak (disebut sebagai "Lampiran" di naskah) ---------- */
    {
      id: "checklist-12-bulan",
      category: "Lembar Siap Cetak",
      type: "pdf",
      title: "Checklist 12 Bulan Menuju Akad",
      desc: "Peta persiapan dari setahun sebelum akad sampai H-1.",
      url: "",
      file: "BrideKit-Checklist-12-Bulan-Menuju-Akad.pdf",
      chapter: "bab-10",
    },
    {
      id: "lembar-anggaran",
      category: "Lembar Siap Cetak",
      type: "pdf",
      title: "Lembar Anggaran Pernikahan",
      desc: "Disusun mengikuti amplop-amplop di Bab 6, dengan kolom perkiraan, realisasi, dan catatan.",
      url: "",
      file: "BrideKit-Lembar-Anggaran-Pernikahan.pdf",
      chapter: "bab-6",
    },
    {
      id: "daftar-seserahan",
      category: "Lembar Siap Cetak",
      type: "pdf",
      title: "Daftar Seserahan",
      desc: "Daftar isi seserahan yang bisa diisi bersama calon suami.",
      url: "",
      file: "BrideKit-Daftar-Seserahan.pdf",
      chapter: "bab-6",
    },
    {
      id: "checklist-kua",
      alsoFor: ["suami"], // ikut tampil di halaman bonus minibook Untuk Calon Suami
      category: "Lembar Siap Cetak",
      type: "pdf",
      title: "Checklist Dokumen KUA",
      desc: "Daftar dokumen dan tahapan pendaftaran nikah sesuai PMA 30/2024.",
      url: "",
      file: "BrideKit-Checklist-Dokumen-KUA.pdf",
      chapter: "bab-7",
    },
    {
      id: "pertanyaan-vendor",
      category: "Lembar Siap Cetak",
      type: "pdf",
      title: "Lembar Pertanyaan untuk Vendor",
      desc: "Pertanyaan sebelum membayar DP dan poin yang wajib ada di kontrak.",
      url: "",
      file: "BrideKit-Lembar-Pertanyaan-untuk-Vendor.pdf",
      chapter: "bab-8",
    },
    {
      id: "rundown",
      category: "Lembar Siap Cetak",
      type: "pdf",
      title: "Template Rundown Hari H",
      desc: "Rundown akad dan resepsi, lengkap dengan kolom waktu, penanggung jawab, dan catatan.",
      url: "",
      file: "BrideKit-Template-Rundown-Hari-H.pdf",
      chapter: "bab-10",
    },
    {
      id: "pertanyaan-sebelum-akad",
      alsoFor: ["suami"], // ikut tampil di halaman bonus minibook Untuk Calon Suami
      category: "Lembar Siap Cetak",
      type: "pdf",
      title: "Daftar Pertanyaan Sebelum Akad",
      desc: "Versi siap cetak dari lima persimpangan di Bab 3, untuk diisi berdua.",
      url: "",
      file: "BrideKit-Daftar-Pertanyaan-Sebelum-Akad.pdf",
      chapter: "bab-3",
    },
    {
      id: "riwayat-kesehatan",
      alsoFor: ["suami"], // ikut tampil di halaman bonus minibook Untuk Calon Suami
      category: "Lembar Siap Cetak",
      type: "pdf",
      title: "Riwayat Kesehatan & Pertanyaan untuk Dokter",
      desc: "Catat riwayat penyakit, obat rutin, dan pertanyaan yang ingin kamu ajukan saat konsultasi pranikah.",
      url: "",
      file: "BrideKit-Riwayat-Kesehatan-dan-Pertanyaan-untuk-Dokter.pdf",
      chapter: "bab-4",
    },
    {
      id: "pohon-kesehatan",
      category: "Lembar Siap Cetak",
      type: "pdf",
      title: "Pohon Kesehatan Keluarga",
      desc: "Lembar untuk mencatat penyakit yang pernah ada di keluarga besarmu dan keluarga calon suami.",
      url: "",
      file: "BrideKit-Pohon-Kesehatan-Keluarga.pdf",
      chapter: "bab-4",
    },
    {
      id: "doa-istikharah",
      category: "Lembar Siap Cetak",
      type: "pdf",
      title: "Doa-Doa Pilihan (Teks Arab Lengkap)",
      desc: "Doa istikharah, doa untuk pengantin, dan doa-doa lain yang disebut di dalam buku.",
      url: "",
      // file: "BrideKit-Doa-Doa-Pilihan.pdf",  // DRAF: buka komentar setelah ditinjau
      chapter: "bab-2",
      alsoFor: ["suami"], // doa malam pertama juga untuk pembaca minibook
    },

    /* ---------- Bonus Lainnya ---------- */
    {
      id: "kupon-mom-to-be-kit",
      category: "Bonus Lainnya",
      type: "kupon",
      title: "Kupon Spesial Mom To Be Kit",
      desc: "Musim berikutnya dari perjalananmu: rumah tangga di tahun pertama, program hamil, sampai menyambut buah hati. Kupon khusus untuk pembaca Bride Kit.",
      code: "", // isi kode kupon, mis. "BRIDEKIT20"
      note: "", // mis. "Diskon 20%, berlaku sampai 31 Desember 2027"
      url: "", // link halaman Mom To Be Kit
      button: "Lihat Mom To Be Kit",
      chapter: "bab-11",
    },
    // Contoh menambah bonus:
    // {
    //   id: "playlist-walimah",
    //   category: "Bonus Lainnya",
    //   type: "link",
    //   title: "Playlist Nasyid Walimah",
    //   desc: "Daftar nasyid untuk mengiringi resepsi.",
    //   url: "https://...",
    // },
  ],
};
