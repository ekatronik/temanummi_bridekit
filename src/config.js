/*
 * Konfigurasi buku.
 * - chapters: urutan bab di sidebar. Bab tanpa `file` tampil sebagai "Segera hadir".
 * - checklists: judul subbagian (###) yang daftar pertamanya dijadikan checklist interaktif.
 *   Tulis `heading` persis sama dengan judul di file markdown.
 *   `kind: "self"` = cek diri (centang yang kamu rasakan); tidak dihitung sebagai progres.
 *   `hint` = petunjuk singkat di atas checklist (opsional).
 *   `nth: 2` = pakai daftar ke-2 setelah judul (kalau daftar pertama hanya informasi).
 *   `heading` juga boleh berupa paragraf yang seluruhnya tebal (mis. "**Lampu kuning, ...:**").
 *   `alert` = pesan yang muncul bila ada item yang dicentang; `tone: "danger"` = warna peringatan.
 * Daftar di bawah judul "Lembar Refleksi" (##) otomatis menjadi kolom isian.
 */
window.BOOK_CONFIG = {
  title: "Bride Kit",
  subtitle: "Teman Ummi",
  tagline: "Teman belajar menuju akad, satu bab demi satu bab.",
  storageKey: "teman-ummi-bridekit-v1",
  // Tampilkan catatan "perlu ditinjau ... sebelum terbit" (kotak kuning). Ubah ke false sebelum dirilis.
  showEditorNotes: true,
  // Nomor versi yang tampil di footer, sidebar, dan hasil cetak. Naikkan setiap rilis (mis. 0.2, 1.0).
  version: "0.1",
  // Disclaimer (isi: content/disclaimer.md). Tautan kecil disisipkan setelah paragraf yang diawali teks berikut.
  disclaimerLinks: [
    { chapter: "pembuka", after: "Untuk hal-hal yang menyangkut agama, hukum, dan kesehatan" },
    { chapter: "bab-4", after: "Catatan: bab ini berisi informasi umum" },
  ],
  // Pembagian bagian buku: tampil sebagai label di sidebar & di atas judul bab.
  parts: [
    { title: "Menyiapkan Hati", chapters: ["bab-1", "bab-2"] },
    { title: "Saling Mengenal Lebih Dalam", chapters: ["bab-3", "bab-4", "bab-5"] },
    { title: "Urusan Teknis Pernikahan", chapters: ["bab-6", "bab-7", "bab-8", "bab-9"] },
    { title: "Hari H", chapters: ["bab-10"] },
    { title: "Setelah Akad", chapters: ["bab-11"] },
    { title: "Untuk Calon Suami", book: "suami", chapters: ["cs-pembuka", "cs-1", "cs-2", "cs-3", "cs-4", "cs-5", "cs-6", "cs-penutup"] },
  ],
  // Minibook bonus. Bab dengan `book: "suami"` tampil di kotak minibook di sidebar,
  // dan bisa dibuka sendiri oleh calon suami lewat tautan ...?baca=suami (tanpa bab Bride Kit).
  books: {
    suami: {
      title: "Untuk Calon Suami",
      subtitle: "Minibook Teman Ummi",
      kind: "Minibook",
      mark: "✦",
      tagline: "Bekal singkat untuk laki-laki yang sebentar lagi menjadi imam.",
      bonusIntro: "Alat kecil dari Ummi untuk menemani persiapanmu, Bang. Klik tombolnya untuk membuka, lalu centang “Sudah kuambil”.",
      bonusFoot: "Bonus ini hadiah dari calon istrimu, Bang. Mohon tidak disebarluaskan, ya. 🤍",
      shareText: "{Bang}, ini buku kecil dari Ummi untukmu. Baca pelan-pelan, ya. 🤍",
    },
  },
  chapters: [
    {
      id: "pembuka",
      file: "pembuka.md",
      num: 0,
      label: "Pembuka",          // dipakai menggantikan "Bab N"
      navTitle: "Surat, cara membaca & peta",
      deck: "Surat dari Ummi, cara memakai ebook ini, dan peta perjalanan menuju akad.",
      checklists: [],
    },
    {
      id: "bab-1",
      file: "bab-1.md",
      checklists: [
        { heading: "Niat yang sering \"menumpang\"", kind: "self", hint: "Cek diri: centang yang terasa akrab di hatimu." },
        "Apa yang bisa kamu lakukan",
        { heading: "Tanda-tanda kamu mulai kewalahan", kind: "self", hint: "Cek diri: centang yang sedang kamu alami." },
        "Lima kebiasaan kecil yang menolong",
        "Saat bertengkar dengan calon suami atau keluarga",
        "Ekspektasi tentang pesta",
      ],
    },
    {
      id: "bab-2",
      file: "bab-2.md",
      checklists: [
        { heading: "Lima bahan wajib itu", hint: "Centang yang sudah kamu pastikan untuk akadmu." },
        "Ta'aruf: membaca sebelum membeli",
        "Masa menunggu: jalan tol yang licin",
      ],
    },
    {
      id: "bab-3",
      file: "bab-3.md",
      checklists: [
        { heading: "1. Visi: rumah tangga seperti apa yang ingin dibangun?", hint: "Centang yang sudah kalian bicarakan berdua." },
        { heading: "2. Keuangan: uangnya mengalir ke mana?", hint: "Centang yang sudah kalian bicarakan berdua." },
        { heading: "3. Anak: kapan, berapa, dan bagaimana?", hint: "Centang yang sudah kalian bicarakan berdua." },
        { heading: "4. Tempat tinggal: di mana kita akan pulang?", hint: "Centang yang sudah kalian bicarakan berdua." },
        { heading: "5. Karier dan peran istri", hint: "Centang yang sudah kalian bicarakan berdua." },
        "Tips supaya obrolan ini tidak terasa seperti wawancara kerja",
        { heading: "Gaya berkomunikasi saat ada masalah", hint: "Centang yang sudah kalian bicarakan berdua." },
        "Sebelum memulai",
        { heading: "Lampu kuning, bicarakan dengan serius:", kind: "self", hint: "Cek diri: centang yang kamu lihat pada dirinya." },
        {
          heading: "Lampu merah, berhenti dan cari bantuan:",
          kind: "self",
          tone: "danger",
          hint: "Cek diri: centang yang kamu lihat atau alami. Isian ini hanya tersimpan di perangkatmu.",
          alert: "Dik, kamu tidak sendirian. Ceritakan kepada orang yang kamu percaya, jangan memutuskan sendirian di bawah tekanan, dan cari bantuan profesional. Jika kamu mengalami kekerasan atau merasa tidak aman, hubungi SAPA 129 (KemenPPPA) atau lembaga layanan perempuan di daerahmu.",
        },
      ],
    },
    {
      id: "bab-4",
      file: "bab-4.md",
      checklists: [
        { heading: "Pemeriksaan yang umumnya dilakukan", hint: "Centang pemeriksaan yang sudah kalian jalani." },
        { heading: "Siapa yang sebaiknya berkonsultasi khusus", hint: "Cek diri: centang yang berlaku untukmu atau calon suami. Isian ini hanya tersimpan di perangkatmu.", kind: "self" },
        { heading: "Siapkan sebelum berangkat", hint: "Centang yang sudah kamu siapkan sebelum ke dokter." },
        { heading: "Hal-hal yang sering dibawa diam-diam", hint: "Cek diri: centang yang terasa akrab. Isian ini hanya tersimpan di perangkatmu.", kind: "self" },
        { heading: "Kapan perlu menemui profesional", hint: "Cek diri: centang yang sedang kamu alami.", kind: "self", tone: "danger", alert: "Kamu tidak sendirian, Dik. Pertimbangkan menemui psikolog atau psikiater; kamu bisa mulai dari puskesmas atau dokter umum. Kalau muncul pikiran untuk menyakiti diri sendiri, segera ceritakan kepada orang yang kamu percaya dan cari pertolongan tenaga kesehatan secepatnya." },
        { heading: "Apa yang perlu disampaikan", hint: "Cek diri: centang kondisi yang perlu kamu sampaikan kepada calon suami.", kind: "self" },
        { heading: "Bagaimana menyampaikannya", hint: "Centang yang sudah kamu siapkan." },
      ],
    },
    {
      id: "bab-5",
      file: "bab-5.md",
      checklists: [
        "Sebelum berkunjung",
        "Saat berkunjung",
        "Tips menyatukan dua sungai",
        "Wilayah-wilayah yang perlu dipagari",
        { heading: "Bicarakan peran ini sebelum akad", hint: "Centang yang sudah kamu obrolkan dengan calon suami." },
        "Cara membantu suami menjadi jembatan yang baik",
      ],
    },
    {
      id: "bab-6",
      file: "bab-6.md",
      checklists: [
        { heading: "Isi kulkas yang perlu dibuka", hint: "Centang yang sudah jelas di antara kalian berdua." },
        { heading: "Seserahan: bingkisan, bukan etalase" },
        { heading: "Uang panai dan biaya adat lainnya", nth: 2 },
      ],
    },
    {
      id: "bab-7",
      file: "bab-7.md",
      checklists: [
        { heading: "Dokumen yang perlu disiapkan", hint: "Centang dokumen yang sudah siap." },
        { heading: "Alur dari awal sampai buku nikah", hint: "Centang tahapan yang sudah selesai." },
        { heading: "Hal-hal teknis yang perlu dipastikan", hint: "Untuk akad di luar KUA: centang yang sudah kamu tanyakan ke petugas KUA." },
      ],
    },
    {
      id: "bab-8",
      file: "bab-8.md",
      checklists: [
        { heading: "Patokan waktu memesan", hint: "Centang tahap yang sudah beres." },
        { heading: "Pertimbangan syar'i", hint: "Centang yang sudah kamu sampaikan kepada vendor." },
        { heading: "Tentang rekam jejak", hint: "Centang pertanyaan yang sudah dijawab vendor secara tertulis." },
        { heading: "Tentang layanan", hint: "Centang pertanyaan yang sudah dijawab vendor secara tertulis." },
        { heading: "Tentang uang", hint: "Centang pertanyaan yang sudah dijawab vendor secara tertulis." },
        { heading: "Isi kontrak yang wajib ada", hint: "Centang yang sudah tercantum di kontrak vendormu." },
        { heading: "Cara membayar yang lebih aman" },
        { heading: "Tanda-tanda yang perlu diwaspadai", hint: "Cek vendor: centang tanda yang kamu temukan pada vendor pilihanmu.", kind: "self", tone: "danger", alert: "Tahan dulu pembayaranmu, Dik. Lakukan pengecekan di bawah ini, bandingkan dengan dua atau tiga vendor lain, dan jangan mau didesak untuk segera membayar." },
        { heading: "Cara memeriksa sebelum memilih" },
      ],
    },
    {
      id: "bab-9",
      file: "bab-9.md",
      checklists: [
        { heading: "Isi yang perlu ada", hint: "Centang yang sudah tercantum di undanganmu." },
        { heading: "Jaga keamanan undangan digital" },
        { heading: "Satu daftar induk untuk semua", hint: "Centang kolom yang sudah ada di daftar tamu induk kalian." },
      ],
    },
    {
      id: "bab-10",
      file: "bab-10.md",
      checklists: [
        { heading: "H-30: memastikan semua di jalurnya" },
        { heading: "H-14: mengunci angka" },
        { heading: "H-7: membagi tugas" },
        { heading: "H-3: cek ulang dan rawat diri" },
        { heading: "H-1: istirahat" },
        { heading: "Tips menyusun rundown", hint: "Centang yang sudah masuk ke rundown kalian." },
        { heading: "Peran-peran yang biasanya dibutuhkan", hint: "Centang peran yang sudah ada orangnya." },
        { heading: "Untuk busana dan penampilan", hint: "Centang yang sudah masuk pouch." },
        { heading: "Untuk kesehatan dan kenyamanan", hint: "Centang yang sudah masuk pouch." },
        { heading: "Untuk ibadah", hint: "Centang yang sudah masuk pouch." },
        { heading: "Untuk dokumen dan lain-lain", hint: "Centang yang sudah masuk pouch." },
      ],
    },
    {
      id: "bab-11",
      file: "bab-11.md",
      checklists: [
        { heading: "Membagi tugas rumah" },
        { heading: "Anggaran bulan pertama", hint: "Centang amplop yang sudah ada di anggaran kalian." },
        { heading: "Kapan perlu ke dokter", hint: "Cek diri: centang keluhan yang kamu alami. Isian ini hanya tersimpan di perangkatmu.", kind: "self", tone: "danger", alert: "Segera temui dokter atau bidan, Dik. Keluhan seperti ini umumnya bisa ditangani, jadi jangan malu memeriksakan diri." },
        { heading: "Jaga konflik tetap di dalam rumah" },
        { heading: "Kunjungan pertama setelah menikah" },
        { heading: "Adab di grup keluarga" },
      ],
    },
    /* ---------- Minibook: Untuk Calon Suami ---------- */
    {
      id: "cs-pembuka", file: "cs-pembuka.md", book: "suami", num: 0, 
      label: "Pembuka", navTitle: "Surat dari Ummi & cara membaca", deck: "Surat dari Ummi untuk calon suami, dan cara membaca buku kecil ini.", checklists: [],
    },
    {
      id: "cs-1", file: "cs-1.md", book: "suami", num: 1, prefix: "Bagian", 
      navTitle: "Niat dan kesiapan", checklists: [
        { heading: "Cemas yang wajar menjelang akad", kind: "self", hint: "Cek diri: centang yang sedang Abang rasakan." },
        { heading: "Tugas Abang", hint: "Centang yang sudah Abang kerjakan." },
      ],
    },
    {
      id: "cs-2", file: "cs-2.md", book: "suami", num: 2, prefix: "Bagian", 
      navTitle: "Bicara sebelum akad", checklists: [
        { heading: "Lampu kuning: bicarakan dan benahi", kind: "self", hint: "Cek diri dengan jujur. Isian ini hanya tersimpan di perangkat ini." },
        { heading: "Lampu merah: berhenti dan cari bantuan sekarang", kind: "self", tone: "danger", hint: "Cek diri dengan jujur. Isian ini hanya tersimpan di perangkat ini.", alert: "Berhenti sejenak, Bang. Hal seperti ini perlu ditangani sebelum akad. Temui psikolog, ustadz yang kamu percaya, atau layanan konseling di puskesmas. Meminta bantuan adalah tanda kamu bertanggung jawab." },
        { heading: "Tugas Abang", hint: "Centang yang sudah Abang kerjakan." },
      ],
    },
    {
      id: "cs-3", file: "cs-3.md", book: "suami", num: 3, prefix: "Bagian", 
      navTitle: "Siap sehat berdua", checklists: [
        { heading: "Kapan perlu menemui profesional", kind: "self", hint: "Cek diri: centang yang Abang alami." },
        { heading: "Tugas Abang", hint: "Centang yang sudah Abang kerjakan." },
      ],
    },
    {
      id: "cs-4", file: "cs-4.md", book: "suami", num: 4, prefix: "Bagian", 
      navTitle: "Jembatan dua keluarga", checklists: [
        { heading: "Tugas Abang", hint: "Centang yang sudah Abang kerjakan." },
      ],
    },
    {
      id: "cs-5", file: "cs-5.md", book: "suami", num: 5, prefix: "Bagian", 
      navTitle: "Menuju hari akad", checklists: [
        { heading: "Yang perlu kamu siapkan sendiri", hint: "Centang yang sudah beres." },
        { heading: "Yang harus kamu hafal persis", hint: "Centang yang sudah hafal di luar kepala." },
        { heading: "Yang menjadi tanggung jawabmu", hint: "Centang yang sudah ada orangnya." },
        { heading: "Tugas Abang", hint: "Centang yang sudah Abang kerjakan." },
      ],
    },
    {
      id: "cs-6", file: "cs-6.md", book: "suami", num: 6, prefix: "Bagian", 
      navTitle: "30 hari pertama sebagai suami", checklists: [
        { heading: "Kebiasaan kecil yang perlu kamu perhatikan", hint: "Centang yang sudah jadi kebiasaanmu." },
        { heading: "Yang bisa kamu lakukan di bulan pertama" },
        { heading: "Tugas Abang", hint: "Centang yang sudah Abang kerjakan." },
      ],
    },
    {
      id: "cs-penutup", file: "cs-penutup.md", book: "suami", num: 7, 
      label: "Penutup", navTitle: "Surat penutup & Lembar Refleksi", deck: "Surat terakhir dari Ummi dan Lembar Refleksi untuk Abang.", checklists: [],
    },
  ],
};
