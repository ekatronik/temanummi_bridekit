/*
 * Konfigurasi buku — Mom & Baby Kit · Teman Ummi
 * - chapters: urutan bab di sidebar. Bab tanpa `file` tampil sebagai "Segera hadir".
 * - Daftar bertanda "- [ ]" di naskah (mis. "Alat untuk Bunda", isi kotak P3K) OTOMATIS menjadi checklist.
 * - checklists: tambahan — judul ### yang daftar pertamanya dijadikan checklist interaktif.
 *   Tulis `heading` persis sama dengan judul di file markdown.
 *   `kind: "self"` = cek diri (tidak dihitung sebagai progres). `hint` = petunjuk singkat.
 *   `alert` = pesan yang muncul bila ada item yang dicentang; `tone: "danger"` = warna peringatan.
 */
window.BOOK_CONFIG = {
  title: "Mom & Baby Kit",
  subtitle: "Teman Ummi",
  tagline: "Menemani Bunda merawat si kecil, dari hari pertama di rumah sampai usia 3 tahun.",
  storageKey: "teman-ummi-mombabykit-v1",
  // Tampilkan "Catatan penulis" (kotak kuning). Ubah ke false sebelum dirilis.
  showEditorNotes: true,
  // Nomor versi yang tampil di footer, sidebar, dan hasil cetak. Naikkan setiap rilis.
  version: "0.1",
  // Minibook. Bab dengan `book: "ayah"` tampil di kotak minibook di sidebar, dan bisa dibuka sendiri
  // oleh suami lewat tautan ...?baca=ayah&untuk=<nama>&kunci=… (tanpa bab Mom & Baby Kit, dengan kata sandi).
  books: {
    ayah: {
      title: "Ayah Siaga",
      subtitle: "Minibook Teman Ummi",
      kind: "Minibook",
      mark: "🌿",
      greet: "Ayah",            // sapaan penerima: "Ayah" → "Ayah Fajar"
      sender: "istrimu",        // dipakai di layar kunci: "Tanyakan lagi kepada istrimu"
      shareTo: "suami",         // tombol "Kirim ke suami"
      tagline: "Bekal singkat untuk Ayah di tahun pertama si kecil.",
      bonusIntro: "Alat kecil dari Ummi untuk menemani Ayah. Klik tombolnya untuk membuka, lalu centang “Sudah kuambil”.",
      bonusFoot: "Alat ini hadiah dari istrimu, Yah. Mohon tidak disebarluaskan, ya. 🤍",
      shareText: "{Ayah}, ini buku kecil dari Ummi untuk Ayah. Satu bagian cukup sepuluh menit. Baca pelan-pelan, ya. 🤍",
    },
  },
  disclaimerLinks: [
    { chapter: "pembuka", after: "Namun, buku ini tidak menggantikan pemeriksaan" },
  ],
  parts: [
    { title: "Hari-hari pertama di rumah", chapters: ["bab-1", "bab-2", "bab-3", "bab-4", "bab-5"] },
    { title: "Sehat dan terlindungi", chapters: ["bab-6", "bab-7", "bab-8", "bab-9"] },
    { title: "Makan dengan bahagia", chapters: ["bab-10", "bab-11", "bab-12"] },
    { title: "Tumbuh cerdas dan berkarakter", chapters: ["bab-13", "bab-14", "bab-15", "bab-16"] },
    { title: "Bunda juga perlu dirawat", chapters: ["bab-17", "bab-18"] },
    { title: "Penutup & Lampiran", chapters: ["penutup", "lampiran"], unnumbered: true },
    { title: "Ayah Siaga", book: "ayah",
      chapters: ["ayah-pembuka", "ayah-1", "ayah-2", "ayah-3", "ayah-4", "ayah-5", "ayah-6", "ayah-7", "ayah-penutup"] },
  ],
  chapters: [
    {
      id: "pembuka",
      file: "pembuka.md",
      num: 0,
      label: "Pembuka",
      navTitle: "Surat, cara membaca & peta",
      deck: "Surat dari Ummi, cara memakai buku ini, dan peta perjalanan Bunda sesuai usia si kecil.",
      checklists: [],
    },
    { id: "bab-1", file: "bab-1.md", navTitle: "40 hari pertama di rumah" },
    { id: "bab-2", file: "bab-2.md", navTitle: "Perawatan harian bayi" },
    { id: "bab-3", file: "bab-3.md", navTitle: "Menyusui dan ASI",
      checklists: [{ heading: "Tanda pelekatan sudah baik", kind: "self", hint: "Cek saat menyusui: centang tanda yang Bunda lihat." }] },
    { id: "bab-4", file: "bab-4.md", navTitle: "Tidur bayi yang aman" },
    { id: "bab-5", file: "bab-5.md", navTitle: "Memahami tangisan" },
    { id: "bab-6", file: "bab-6.md", navTitle: "Imunisasi" },
    { id: "bab-7", file: "bab-7.md", navTitle: "Saat si kecil sakit" },
    { id: "bab-8", file: "bab-8.md", navTitle: "Tumbuh kembang & stunting" },
    {
      id: "bab-9",
      file: "bab-9.md",
      navTitle: "Rumah aman",
      checklists: [
        { heading: "Mencegah jatuh", hint: "Baby-proofing: centang yang sudah aman di rumah." },
        { heading: "Mencegah luka bakar", hint: "Baby-proofing: centang yang sudah aman di rumah." },
        { heading: "Mencegah tenggelam", hint: "Baby-proofing: centang yang sudah aman di rumah." },
        { heading: "Mencegah tersetrum", hint: "Baby-proofing: centang yang sudah aman di rumah." },
        { heading: "Mencegah keracunan", hint: "Baby-proofing: centang yang sudah aman di rumah." },
        { heading: "Mencegah tertimpa dan terjepit", hint: "Baby-proofing: centang yang sudah aman di rumah." },
        { heading: "Mencegah tercekik dan sesak napas", hint: "Baby-proofing: centang yang sudah aman di rumah." },
        { heading: "Di kendaraan", hint: "Centang yang sudah Bunda terapkan." },
      ],
    },
    { id: "bab-10", file: "bab-10.md", navTitle: "MPASI pertama" },
    { id: "bab-11", file: "bab-11.md", navTitle: "Menuju makanan keluarga",
      checklists: [{ heading: "Tanda si kecil siap makan makanan keluarga", kind: "self", hint: "Centang tanda yang sudah terlihat pada si kecil." }] },
    { id: "bab-12", file: "bab-12.md", navTitle: "Menyapih dengan cinta",
      checklists: [{ heading: "Tanda Bunda dan si kecil mulai siap", kind: "self", hint: "Centang tanda yang sudah Bunda rasakan atau lihat." }] },
    { id: "bab-13", file: "bab-13.md", navTitle: "Stimulasi sesuai usia" },
    { id: "bab-14", file: "bab-14.md", navTitle: "Gawai & screen time",
      checklists: [{ heading: "Tanda si kecil mulai terlalu bergantung pada layar", kind: "self", tone: "danger", hint: "Cek diri: centang yang Bunda lihat pada si kecil.", alert: "Tidak apa-apa, Bunda. Mulailah mengurangi pelan-pelan dengan langkah di subbab 14.4. Kalau ada keterlambatan bicara atau Bunda khawatir, konsultasikan ke dokter anak." }] },
    { id: "bab-15", file: "bab-15.md", navTitle: "Fase toddler",
      checklists: [{ heading: "Tanda si kecil siap", kind: "self", hint: "Kesiapan toilet training: centang yang sudah terlihat." }] },
    { id: "bab-16", file: "bab-16.md", navTitle: "Nilai Islami sejak dini" },
    { id: "bab-17", file: "bab-17.md", navTitle: "Pemulihan & mental Bunda" },
    { id: "bab-18", file: "bab-18.md", navTitle: "Peran Ayah & support system" },
    {
      id: "penutup",
      file: "penutup.md",
      num: 19,
      label: "Penutup",
      navTitle: "Menyambut usia 4 tahun",
      deck: "Menoleh ke belakang, bersyukur, lalu bersiap menyambut usia prasekolah.",
    },
    {
      id: "lampiran",
      file: "lampiran.md",
      num: 20,
      label: "Lampiran",
      navTitle: "Ringkasan, jadwal & nomor penting",
      deck: "Ringkasan alat, checklist cepat per tahap, jadwal imunisasi, tabel milestone, nomor penting, dan sumber rujukan.",
    },
    /* ---------- Minibook: Ayah Siaga (naskah: ../ayahsiaga/naskah/ayah-siaga.md → tools/convert_ayah_siaga.py) ---------- */
    { id: "ayah-pembuka", file: "ayah-pembuka.md", book: "ayah", num: 0, label: "Pembuka",
      navTitle: "Surat dari Ummi & jadwal membaca", deck: "Surat dari Ummi untuk Ayah, dan cara membaca buku kecil ini." },
    { id: "ayah-1", file: "ayah-1.md", book: "ayah", num: 1, prefix: "Bagian", navTitle: "Menjelang hari H",
      deck: "Tas, dokumen, rute, tanda persalinan, ruang bersalin, menyambut si kecil, dan urusan administrasi." },
    { id: "ayah-2", file: "ayah-2.md", book: "ayah", num: 2, prefix: "Bagian", navTitle: "40 hari pertama: tugas Ayah",
      deck: "Lima keterampilan dasar, jaga malam bergiliran, dan Ayah sebagai penjaga pintu." },
    { id: "ayah-3", file: "ayah-3.md", book: "ayah", num: 3, prefix: "Bagian", navTitle: "Ayah dan keberhasilan menyusui", deck: "Di setiap sesi menyusu, menjadi tameng dari komentar, rantai dingin ASIP, dan kapan mencari bantuan." },
    { id: "ayah-4", file: "ayah-4.md", book: "ayah", num: 4, prefix: "Bagian", navTitle: "Saat istri, atau Ayah, tidak baik-baik saja", deck: "Baby blues atau depresi, mendengar tanpa menghakimi, tanda bahaya, dan pintu-pintu bantuan, juga untuk Ayah." },
    { id: "ayah-5", file: "ayah-5.md", book: "ayah", num: 5, prefix: "Bagian", navTitle: "Keuangan keluarga baru", deck: "Biaya yang sering terlupa, anggaran berpos, payung perlindungan berlapis, dan rapat keuangan 30 menit." },
    { id: "ayah-6", file: "ayah-6.md", book: "ayah", num: 6, prefix: "Bagian", navTitle: "Pemimpin, teladan, teman bermain", deck: "Makna qawwam, teladan ibadah di rumah, bermain sesuai usia dengan aman, dan ritual 15 menit tanpa HP." },
    { id: "ayah-7", file: "ayah-7.md", book: "ayah", num: 7, prefix: "Bagian", navTitle: "Tetap menjadi suami", deck: "Beban yang tidak terlihat, bicara saat sama-sama lelah, keintiman setelah nifas, menjadi jembatan, dan hadir dari jauh." },
    { id: "ayah-penutup", file: "ayah-penutup.md", book: "ayah", num: 8, label: "Penutup", navTitle: "Satu tahun pertama", deck: "Menoleh ke belakang, menulis surat bagi si kecil, dan doa untuk keluarga." },
  ],
};
