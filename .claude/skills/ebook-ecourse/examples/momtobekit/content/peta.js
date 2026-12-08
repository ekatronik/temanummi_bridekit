/*
 * PETA PERJALANAN — Mom To Be Kit · Teman Ummi
 * ------------------------------------------------------------------
 * Ditampilkan di bagian "Peta Perjalanan" (Pembuka), menggantikan penanda
 * [embedded content: peta perjalanan · 6 tahap sampai hari lahir] di naskah.
 *
 * Final (3 Des 2026): disusun dari isi Bab 1–11. Bab 8 dan Bab 9 berlaku untuk seluruh kehamilan,
 * jadi muncul di setiap tahap kehamilan.
 *
 * Kolom tiap tahap:
 *   when      label waktu
 *   weeks     [dari, sampai) usia kehamilan dalam minggu, dihitung dari HPHT/HPL di profil.
 *             Dipakai untuk menandai "Kamu di sini". Tahap sebelum hamil tidak punya `weeks`.
 *   title     judul tahap
 *   items     hal utama yang dikerjakan
 *   chapters  bab yang menemani (id bab; bab yang belum terbit tampil abu-abu)
 */
window.BOOK_JOURNEY = {
  draft: false,
  subtitle: "Patokan umum. Setiap kehamilan berjalan dengan iramanya sendiri.",
  stages: [
    {
      when: "Tahun pertama menikah",
      title: "Tahun pertama berdua",
      items: ["Bagi tugas rumah, sepakati rencana punya anak, siapkan BPJS dan dana si kecil, dan pahami adab hubungan suami istri."],
      chapters: ["bab-1", "bab-2"],
    },
    {
      when: "Saat mulai berikhtiar",
      title: "Menanti dua garis",
      items: ["Kenali masa subur, minum asam folat, cek kesehatan sebelum hamil, dan teruskan doa. Tidak ada jadwal pasti untuk tahap ini."],
      chapters: ["bab-3"],
    },
    {
      when: "Minggu 1–13",
      weeks: [0, 14],
      title: "Dua garis dan trimester pertama",
      items: ["Pastikan hasil test pack, hitung HPL, pilih tempat periksa, dan datang ke kunjungan pertama. Hadapi mual dengan sabar, dan baca Bab 9 tentang tanda bahaya begitu tahu sedang hamil."],
      chapters: ["bab-4", "bab-5", "bab-8", "bab-9"],
    },
    {
      when: "Minggu 14–27",
      weeks: [14, 28],
      title: "Trimester kedua",
      items: ["Rasakan gerakan pertama, biasakan olahraga ringan dan tidur miring, dan jaga kenaikan berat badan. Isi rencana darurat bersama keluarga, cari calon pendonor darah, dan mulai mencicil perlengkapan bayi."],
      chapters: ["bab-6", "bab-8", "bab-9", "bab-11"],
    },
    {
      when: "Minggu 28–36",
      weeks: [28, 37],
      title: "Trimester ketiga",
      items: ["Hitung gerakan janin setiap hari dan kenali tanda persalinan. Tulis rencana persalinan bersama suami, siapkan tas rumah sakit sebelum minggu ke-36, coba gladi resik rute ke tempat bersalin, dan siapkan kamar, nama, serta rencana aqiqah si kecil."],
      chapters: ["bab-7", "bab-9", "bab-10", "bab-11"],
    },
    {
      when: "Minggu 37 sampai hari lahir",
      weeks: [37, 44],
      title: "Menyambut hari lahir",
      items: ["Kehamilan sudah cukup bulan. Tetap pantau gerakan si kecil, bawa tas siaga saat tanda persalinan muncul, minta IMD di jam pertama, dan serahkan sisanya kepada Allah."],
      chapters: ["bab-7", "bab-9", "bab-10", "bab-11"],
    },
  ],
};
