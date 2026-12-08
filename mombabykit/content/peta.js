/*
 * PETA PERJALANAN BUNDA — Mom & Baby Kit · Teman Ummi
 * ------------------------------------------------------------------
 * Menggantikan tabel "Peta perjalanan Bunda" di Pembuka (penanda
 * [embedded content: peta perjalanan Bunda · usia si kecil]).
 * Bunda mengisi tanggal lahir si kecil (atau HPL bila masih hamil),
 * lalu tahap yang sesuai ditandai "Bunda di sini".
 *
 * Kolom tiap tahap:
 *   when      label usia
 *   from, to  rentang usia dalam BULAN (from ≤ usia < to). Negatif = sebelum lahir (menuju HPL).
 *   icon      emoji kecil di titik linimasa
 *   title     judul tahap
 *   worry     yang biasanya Bunda pikirkan (dari naskah)
 *   items     alat kit yang dipakai
 *   chapters  bab yang disarankan (id bab)
 */
window.BOOK_JOURNEY = {
  subtitle: "Rentang usia hanya patokan. Setiap anak punya waktunya sendiri.",
  stages: [
    {
      when: "Menanti hari kelahiran", from: -10, to: 0, icon: "🤰",
      title: "Bersiap menyambut si kecil",
      worry: "“Apa saja yang perlu disiapkan sebelum pulang ke rumah?”",
      items: ["Checklist perlengkapan bayi", "Simpan nomor bidan, puskesmas, dokter anak, dan IGD terdekat", "Baca dulu bab menyusui dan tidur aman bersama Ayah"],
      chapters: ["bab-1", "bab-2", "bab-3", "bab-4", "bab-17", "bab-18"],
    },
    {
      when: "0–6 minggu (masa 40 hari)", from: 0, to: 1.4, icon: "🌙",
      title: "Hari-hari pertama di rumah",
      worry: "“Apa yang normal? Bagaimana merawat bayi baru lahir?”",
      items: ["Checklist perlengkapan bayi", "Planner 40 hari pertama", "Checklist perawatan harian", "Template jurnal menyusui"],
      chapters: ["bab-1", "bab-2", "bab-3", "bab-17"],
    },
    {
      when: "1–3 bulan", from: 1.4, to: 3, icon: "🍼",
      title: "Mengenal tangisan dan pola tidur",
      worry: "“Kenapa dia menangis terus? Kapan bisa tidur nyenyak?”",
      items: ["Template catatan tidur", "Checklist “Bayi menangis, cek apa dulu?”", "Planner jadwal imunisasi"],
      chapters: ["bab-4", "bab-5", "bab-6"],
    },
    {
      when: "3–6 bulan", from: 3, to: 6, icon: "📈",
      title: "Tumbuh kembang dan kembali bekerja",
      worry: "“Apakah tumbuh kembangnya sesuai? Bunda mau kembali bekerja.”",
      items: ["Tabel penyimpanan ASIP", "Tracker berat dan tinggi badan", "Checklist baby-proofing rumah"],
      chapters: ["bab-3", "bab-8", "bab-9"],
    },
    {
      when: "6–9 bulan", from: 6, to: 9, icon: "🥣",
      title: "Suapan pertama",
      worry: "“MPASI mulai kapan dan menunya apa?”",
      items: ["Planner menu MPASI mingguan", "Template catatan makanan baru dan reaksi alergi", "Kalender aktivitas stimulasi"],
      chapters: ["bab-10", "bab-13"],
    },
    {
      when: "9–12 bulan", from: 9, to: 12, icon: "🧸",
      title: "Merangkak, berdiri, menjelajah",
      worry: "“Dia mulai merangkak dan berdiri, rumah sudah aman belum?”",
      items: ["Checklist baby-proofing rumah", "Kalender aktivitas stimulasi"],
      chapters: ["bab-9", "bab-11", "bab-13"],
    },
    {
      when: "12–18 bulan", from: 12, to: 18, icon: "🍽️",
      title: "Makan bersama keluarga",
      worry: "“Dia GTM dan susah makan. Boleh lihat HP nggak?”",
      items: ["Checklist jadwal makan harian toddler", "Template kesepakatan keluarga soal gawai", "Kartu doa harian anak"],
      chapters: ["bab-11", "bab-14", "bab-16"],
    },
    {
      when: "18–24 bulan", from: 18, to: 24, icon: "🤍",
      title: "Menyapih dan tantrum pertama",
      worry: "“Kapan dan bagaimana menyapih? Kenapa mulai tantrum?”",
      items: ["Planner menyapih bertahap"],
      chapters: ["bab-12", "bab-15"],
    },
    {
      when: "2–3 tahun", from: 24, to: 48, icon: "🌱",
      title: "Mandiri, sedikit demi sedikit",
      worry: "“Sudah waktunya toilet training? Bagaimana menghadapi tantrum?”",
      items: ["Checklist kesiapan toilet training", "Tracker toilet training"],
      chapters: ["bab-15", "bab-16", "penutup"],
    },
  ],
  anytime: {
    when: "Kapan saja",
    text: "“Si kecil demam!”, “Bunda capek banget”, “Ayah mau bantu tapi bingung”: buka Bab 7, 17, dan 18. Alat: Checklist tanda bahaya, Template catatan sakit, Jurnal perasaan Bunda, Template pembagian tugas rumah tangga.",
    chapters: ["bab-7", "bab-17", "bab-18"],
  },
};
