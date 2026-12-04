/*
 * PETA PERJALANAN BUNDA — Smart Kids Kit · Teman Ummi
 * ------------------------------------------------------------------
 * Menggantikan tabel "Peta perjalanan" di Pembuka (penanda
 * [embedded content: peta perjalanan Bunda · usia ananda]).
 * Bunda mengisi tanggal lahir ananda, lalu tahap yang sesuai ditandai "Bunda di sini".
 *
 * Kolom tiap tahap:
 *   when      label usia
 *   from, to  rentang usia dalam BULAN (from ≤ usia < to)
 *   icon      emoji kecil di titik linimasa
 *   title     judul tahap
 *   worry     yang biasanya Bunda pikirkan (kutipan dari tabel naskah)
 *   items     alat kit yang dipakai (dari tabel naskah)
 *   chapters  bab yang disarankan (id bab)
 */
window.BOOK_JOURNEY = {
  subtitle: "Usia hanya patokan. Setiap anak punya waktunya sendiri, jadi Bunda bebas membaca bab mana pun.",
  stages: [
    {
      when: "4 tahun", from: 48, to: 60, icon: "🧸",
      title: "Perasaan besar, tubuh sendiri",
      worry: "“Kenapa ia gampang sekali tantrum?” “Bagaimana mengajarinya tentang tubuhnya sendiri?”",
      items: ["Jurnal Perasaan Ananda", "Planner Rutinitas Harian Ananda", "Tracker Ibadah & Hafalan"],
      chapters: ["bab-1", "bab-2", "bab-3"],
    },
    {
      when: "5 tahun", from: 60, to: 72, icon: "🍱",
      title: "Layar pertama dan piring yang sehat",
      worry: "“Berapa lama ia boleh menonton?” “Dia mau makan cuma nasi dan kerupuk.”",
      items: ["Kesepakatan Gawai Keluarga", "Menu Bekal Sekolah", "Minibook Ananda dan Gawai"],
      chapters: ["bab-4", "bab-6", "gawai-1"],
    },
    {
      when: "6 tahun", from: 72, to: 84, icon: "🎒",
      title: "Menjelang masuk SD",
      worry: "“Sudah siap masuk SD belum, ya? Belum lancar membaca.”",
      items: ["Checklist Kesiapan Masuk SD", "Checklist Kemandirian Sesuai Usia"],
      chapters: ["bab-5"],
    },
    {
      when: "7 tahun", from: 84, to: 96, icon: "🏫",
      title: "Bulan-bulan pertama di SD",
      worry: "“Tiap pagi menangis tidak mau sekolah.” “Sudah waktunya diajak salat lima waktu.”",
      items: ["Jadwal Belajar Mingguan", "Reward Chart Kebiasaan Baik", "Tracker Ibadah & Hafalan"],
      chapters: ["bab-7", "bab-11"],
    },
    {
      when: "8 tahun", from: 96, to: 108, icon: "🤝",
      title: "Teman, saudara, dan HP pertama",
      worry: "“Kakak dan adik bertengkar terus.” “Temannya sudah punya HP sendiri.”",
      items: ["Jurnal Perasaan Ananda", "Checklist Keamanan Digital"],
      chapters: ["bab-8", "bab-9"],
    },
    {
      when: "9 tahun", from: 108, to: 120, icon: "🛡️",
      title: "Menjaga diri di sekolah",
      worry: "“Pulang sekolah murung, apa ia dirundung?”",
      items: ["Checklist Tanda Ananda Dirundung", "Minibook Lindungi Ananda dari Bullying"],
      chapters: ["bab-10", "bullying-1"],
    },
    {
      when: "10 tahun", from: 120, to: 132, icon: "🌱",
      title: "Menjelang praremaja",
      worry: "“Tubuhnya mulai berubah. Bagaimana memulai obrolannya?”",
      items: ["Checklist Kapan Minta Bantuan Ahli"],
      chapters: ["bab-12"],
    },
  ],
  anytime: {
    when: "Kapan saja",
    text: "Minibook untuk Ayah bisa dibaca di usia berapa pun. Berikan kepada Ayah, lalu obrolkan bersama.",
    chapters: ["ayah-1", "ayah-5"],
  },
};
