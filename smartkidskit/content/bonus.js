/*
 * DAFTAR ALAT KIT — Smart Kids Kit · Teman Ummi
 * ------------------------------------------------------------------
 * Diambil dari "Peta isi kit" (Pembuka) dan "Lampiran A".
 * Ketiga minibook tidak ada di sini karena sudah menjadi bagian e-course.
 * Cara mengisi:
 *   1. PDF bonus dibuat oleh `node bonus/build.js` ke bonus/pdf/ dan diunduh lewat server
 *      temanummi.my.id (kolom `file`, hanya untuk pembeli). Bila ingin memakai link lain
 *      (Canva, Drive), isi `url`; `url` diutamakan daripada `file`.
 *   2. Jalankan `python3 build.py`.
 * Kolom: id (jangan diubah setelah rilis), category, type (canva | video | foto | pdf | link | kupon),
 *        title, desc, url, file (PDF di bonus/pdf/), chapter (alat juga muncul di akhir bab itu), button (opsional).
 */
window.BOOK_BONUS = {
  "intro": "Planner, tracker, template, dan checklist yang menemani Bunda sehari-hari. Klik tombolnya untuk membuka atau mengunduh, lalu centang “Sudah kuambil” supaya Bunda ingat mana yang sudah tersimpan. Ketiga minibook sudah ada di e-course ini (lihat sidebar, bagian Minibook).",
  "categories": [
    "Checklist siap cetak",
    "Planner & tracker",
    "Template & jadwal"
  ],
  "items": [
    {
      "id": "planner-rutinitas-harian",
      "category": "Planner & tracker",
      "type": "pdf",
      "title": "Planner Rutinitas Harian Ananda",
      "desc": "Dipakai: setiap pekan. Ada versi usia sekolah untuk Bab 7.",
      "url": "",
      "file": "SmartKidsKit-Planner-Rutinitas-Harian-Ananda.pdf",
      "chapter": "bab-2"
    },
    {
      "id": "jurnal-perasaan",
      "category": "Planner & tracker",
      "type": "pdf",
      "title": "Jurnal Perasaan Ananda",
      "desc": "Dipakai: malam hari, 5 menit bersama ananda.",
      "url": "",
      "file": "SmartKidsKit-Jurnal-Perasaan-Ananda.pdf",
      "chapter": "bab-1"
    },
    {
      "id": "tracker-ibadah-hafalan",
      "category": "Planner & tracker",
      "type": "pdf",
      "title": "Tracker Ibadah & Hafalan",
      "desc": "Dipakai: harian atau pekanan; termasuk tahapan latihan salat.",
      "url": "",
      "file": "SmartKidsKit-Tracker-Ibadah-dan-Hafalan.pdf",
      "chapter": "bab-3"
    },
    {
      "id": "reward-chart",
      "category": "Template & jadwal",
      "type": "pdf",
      "title": "Reward Chart Kebiasaan Baik",
      "desc": "Dipakai: saat membangun satu kebiasaan baru.",
      "url": "",
      "file": "SmartKidsKit-Reward-Chart-Kebiasaan-Baik.pdf",
      "chapter": "bab-2"
    },
    {
      "id": "kesepakatan-gawai",
      "category": "Template & jadwal",
      "type": "pdf",
      "title": "Kesepakatan Gawai Keluarga",
      "desc": "Dipakai: diisi dan ditandatangani bersama, lalu ditempel. Ada versi usia sekolah.",
      "url": "",
      "file": "SmartKidsKit-Kesepakatan-Gawai-Keluarga.pdf",
      "chapter": "bab-4"
    },
    {
      "id": "jadwal-belajar-mingguan",
      "category": "Template & jadwal",
      "type": "pdf",
      "title": "Jadwal Belajar Mingguan",
      "desc": "Dipakai: awal semester.",
      "url": "",
      "file": "SmartKidsKit-Jadwal-Belajar-Mingguan.pdf",
      "chapter": "bab-7"
    },
    {
      "id": "tugas-rumah-sesuai-usia",
      "category": "Template & jadwal",
      "type": "pdf",
      "title": "Daftar Tugas Rumah Sesuai Usia",
      "desc": "Dipakai: ditempel di kulkas.",
      "url": "",
      "file": "SmartKidsKit-Daftar-Tugas-Rumah-Sesuai-Usia.pdf",
      "chapter": "bab-2"
    },
    {
      "id": "menu-bekal-sekolah",
      "category": "Template & jadwal",
      "type": "pdf",
      "title": "Menu Bekal Sekolah",
      "desc": "Dipakai: akhir pekan, untuk sepekan ke depan.",
      "url": "",
      "file": "SmartKidsKit-Menu-Bekal-Sekolah.pdf",
      "chapter": "bab-6"
    },
    {
      "id": "checklist-kesiapan-sd",
      "category": "Checklist siap cetak",
      "type": "pdf",
      "title": "Checklist Kesiapan Masuk SD",
      "desc": "Dipakai: usia 5–6 tahun.",
      "url": "",
      "file": "SmartKidsKit-Checklist-Kesiapan-Masuk-SD.pdf",
      "chapter": "bab-5"
    },
    {
      "id": "checklist-kemandirian",
      "category": "Checklist siap cetak",
      "type": "pdf",
      "title": "Checklist Kemandirian Sesuai Usia",
      "desc": "Dipakai: setiap 6 bulan.",
      "url": "",
      "file": "SmartKidsKit-Checklist-Kemandirian-Sesuai-Usia.pdf",
      "chapter": "bab-2"
    },
    {
      "id": "checklist-tanda-dirundung",
      "category": "Checklist siap cetak",
      "type": "pdf",
      "title": "Checklist Tanda Ananda Dirundung",
      "desc": "Dipakai: saat ada perubahan perilaku.",
      "url": "",
      "file": "SmartKidsKit-Checklist-Tanda-Ananda-Dirundung.pdf",
      "chapter": "bab-10"
    },
    {
      "id": "checklist-keamanan-digital",
      "category": "Checklist siap cetak",
      "type": "pdf",
      "title": "Checklist Keamanan Digital",
      "desc": "Dipakai: sebelum memberi akun atau aplikasi baru.",
      "url": "",
      "file": "SmartKidsKit-Checklist-Keamanan-Digital.pdf",
      "chapter": "bab-9"
    },
    {
      "id": "checklist-minta-bantuan-ahli",
      "category": "Checklist siap cetak",
      "type": "pdf",
      "title": "Checklist Kapan Minta Bantuan Ahli",
      "desc": "Dipakai: kapan saja Bunda khawatir.",
      "url": "",
      "file": "SmartKidsKit-Checklist-Kapan-Minta-Bantuan-Ahli.pdf",
      "chapter": "bab-12"
    }
  ]
};
