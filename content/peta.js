/*
 * PETA PERJALANAN — Bride Kit · Teman Ummi
 * ------------------------------------------------------------------
 * Ditampilkan di bagian "Peta Perjalanan" (Pembuka), menggantikan penanda
 * [embedded content: peta perjalanan · 6 tahap] di naskah.
 *
 * Isi: dari linimasa "Peta Perjalanan" di dokumen Pembuka, dengan nomor bab
 * disesuaikan menurut "Catatan Teknis Pergeseran Nomor Bab" (3 Des 2026).
 *
 * Kolom tiap tahap:
 *   when      label waktu
 *   from, to  rentang bulan sebelum akad (dipakai untuk menandai "Kamu di sini").
 *             Contoh: from 9, to 6 = 9 sampai 6 bulan sebelum akad. Angka negatif = sesudah akad.
 *   title     judul tahap
 *   items     hal utama yang dikerjakan
 *   chapters  bab yang menemani (id bab)
 */
window.BOOK_JOURNEY = {
  draft: false,
  subtitle: "Patokan umum. Geser dan padatkan sesuai waktu persiapanmu.",
  stages: [
    {
      when: "12–9 bulan sebelum akad",
      from: 99, to: 9,
      title: "Menata hati dan saling mengenal",
      items: ["Luruskan niat, bekali ilmu agama, ngobrol soal visi dan uang, kenali calon mertua dan adat kedua keluarga."],
      chapters: ["bab-1", "bab-2", "bab-3", "bab-4", "bab-5"],
    },
    {
      when: "9–6 bulan sebelum akad",
      from: 9, to: 6,
      title: "Menyusun anggaran dan memesan yang utama",
      items: ["Sepakati skala acara dan amplop anggaran, tentukan tanggal, lalu pesan gedung, katering, dan vendor yang paling cepat penuh."],
      chapters: ["bab-6", "bab-8"],
    },
    {
      when: "6–3 bulan sebelum akad",
      from: 6, to: 3,
      title: "Mengurus bekal dan merancang kenangan",
      items: [
        "Ikuti bimbingan perkawinan dan cek kesehatan pranikah, siapkan konsep foto, desain undangan, dan daftar tamu.",
        "Cek kesehatan dan konsultasi vaksin sebaiknya dimulai lebih awal, sekitar 6–7 bulan sebelum akad, karena sebagian vaksin butuh beberapa dosis.",
      ],
      chapters: ["bab-4", "bab-7", "bab-9"],
    },
    {
      when: "3–1 bulan sebelum akad",
      from: 3, to: 1,
      title: "Mendaftar ke KUA dan menyebar undangan",
      items: ["Lengkapi dokumen dan daftarkan pernikahan, konfirmasi ulang semua vendor, kirim undangan, dan pantau RSVP."],
      chapters: ["bab-7", "bab-8", "bab-9"],
    },
    {
      when: "H-30 sampai Hari H",
      from: 1, to: 0,
      title: "Minggu tenang dan hari bahagia",
      items: ["Jalankan checklist H-30, latih rundown akad, siapkan barang darurat, lalu nikmati harimu sebagai pemeran utama."],
      chapters: ["bab-10"],
    },
    {
      when: "30 hari setelah akad",
      from: 0, to: -1,
      title: "Hari-hari pertama sebagai istri",
      items: ["Beradaptasi tinggal bersama, atur keuangan bersama, lewati konflik pertama, dan bersilaturahmi ke keluarga besar."],
      chapters: ["bab-11"],
    },
  ],
};
