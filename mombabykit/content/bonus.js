/*
 * DAFTAR ALAT KIT — Mom & Baby Kit · Teman Ummi
 * ------------------------------------------------------------------
 * Diambil dari "Lampiran A. Ringkasan alat dan checklist".
 * Cara mengisi:
 *   1. Tempel link ke `url` (Canva "Use template", Google Drive PDF, dsb).
 *      Alat yang `url`-nya masih kosong tampil "Segera tersedia".
 *   2. Jalankan `python3 build.py`.
 * Kolom: id (jangan diubah setelah rilis), category, type (canva | video | foto | pdf | link | kupon),
 *        title, desc, url, chapter (alat juga muncul di akhir bab itu), button (opsional).
 *   book     (opsional) "ayah" = alat milik minibook Ayah Siaga
 *   alsoFor  (opsional) ["ayah"] = alat Mom & Baby Kit yang juga tampil untuk pembaca minibook
 *   type "minibook" = kartu untuk membuka minibook & mengirim tautannya ke suami
 */
window.BOOK_BONUS = {
  "intro": "Planner, tracker, template, dan checklist yang menemani Bunda sehari-hari. Klik tombolnya untuk membuka atau mengunduh, lalu centang “Sudah kuambil” supaya Bunda ingat mana yang sudah tersimpan.",
  "categories": [
    "Ayah Siaga",
    "Checklist siap cetak",
    "Planner & tracker",
    "Template & jurnal",
    "Kartu & tabel"
  ],
  "items": [
    {
      "id": "minibook-ayah-siaga",
      "category": "Ayah Siaga",
      "type": "minibook",
      "book": "ayah",
      "title": "Minibook Ayah Siaga",
      "desc": "Buku kecil dari Ummi untuk suami Bunda: menjelang hari H, 40 hari pertama, menyusui, saat ada yang tidak baik-baik saja, keuangan, bermain, dan tetap menjadi suami. Kirim tautannya dengan kata sandi, lalu baca bersama."
    },
    {
      "id": "checklist-tas-hari-h-ayah",
      "category": "Ayah Siaga",
      "type": "pdf",
      "book": "ayah",
      "title": "Checklist Tas Hari H Ayah",
      "desc": "Isi tas Ayah, tas istri, dan tas si kecil, plus map dokumen. Centang sejak tiga minggu sebelum HPL.",
      "url": "",
      "file": "AyahSiaga-Checklist-Tas-Hari-H-Ayah.pdf",
      "chapter": "ayah-1"
    },
    {
      "id": "kartu-rencana-hari-h",
      "category": "Ayah Siaga",
      "type": "pdf",
      "book": "ayah",
      "title": "Kartu Rencana Hari H",
      "desc": "Rute, rencana A/B/C, nomor penting, penjaga rumah, dan jawaban bidan soal kapan harus berangkat.",
      "url": "",
      "file": "AyahSiaga-Kartu-Rencana-Hari-H.pdf",
      "chapter": "ayah-1"
    },
    {
      "id": "kartu-lima-keterampilan",
      "category": "Ayah Siaga",
      "type": "pdf",
      "book": "ayah",
      "title": "Kartu Lima Keterampilan Dasar",
      "desc": "Menggendong, menyendawakan, mengganti popok, menyeka, dan menenangkan tangis. Tempel di dekat tempat mengganti popok.",
      "url": "",
      "file": "AyahSiaga-Kartu-Lima-Keterampilan-Dasar.pdf",
      "chapter": "ayah-2"
    },
    {
      "id": "jadwal-jaga-malam",
      "category": "Ayah Siaga",
      "type": "pdf",
      "book": "ayah",
      "title": "Jadwal Jaga Malam",
      "desc": "Isi bersama istri di siang hari: siapa berjaga jam berapa, lalu tempel di kamar.",
      "url": "",
      "file": "AyahSiaga-Jadwal-Jaga-Malam.pdf",
      "chapter": "ayah-2"
    },
    {
      "id": "kartu-ayah-saat-menyusui",
      "category": "Ayah Siaga",
      "type": "pdf",
      "book": "ayah",
      "title": "Kartu Yang Bisa Ayah Lakukan Saat Istri Menyusui",
      "desc": "Antar si kecil, air minum, bantal, sendawa, popok, plus jawaban sopan untuk komentar soal ASI. Tempel di dekat pos menyusui.",
      "url": "",
      "file": "AyahSiaga-Kartu-Yang-Bisa-Ayah-Lakukan-Saat-Istri-Menyusui.pdf",
      "chapter": "ayah-3"
    },
    {
      "id": "checklist-perlengkapan-asip",
      "category": "Ayah Siaga",
      "type": "pdf",
      "book": "ayah",
      "title": "Checklist Perlengkapan ASIP",
      "desc": "Pompa, wadah, label, cooler bag, es batu, dan alat untuk memberi ASIP. Lengkapi 2–4 minggu sebelum istri kembali bekerja.",
      "url": "",
      "file": "AyahSiaga-Checklist-Perlengkapan-ASIP.pdf",
      "chapter": "ayah-3"
    },
    {
      "id": "kartu-tanda-bahaya-jiwa",
      "category": "Ayah Siaga",
      "type": "pdf",
      "book": "ayah",
      "title": "Kartu Tanda Bahaya Kesehatan Jiwa",
      "desc": "Merah, kuning, hijau: kapan harus hari ini juga, kapan buat janji minggu ini. Tempel di pintu kulkas.",
      "url": "",
      "file": "AyahSiaga-Kartu-Tanda-Bahaya-Kesehatan-Jiwa.pdf",
      "chapter": "ayah-4"
    },
    {
      "id": "daftar-layanan-bantuan",
      "category": "Ayah Siaga",
      "type": "pdf",
      "book": "ayah",
      "title": "Daftar Layanan Bantuan",
      "desc": "Isi nama dan nomor puskesmas, dokter, psikolog, psikiater, IGD terdekat, dan Healing119 (119 ekstensi 8).",
      "url": "",
      "file": "AyahSiaga-Daftar-Layanan-Bantuan.pdf",
      "chapter": "ayah-4"
    },
    {
      "id": "template-anggaran-keluarga-baru",
      "category": "Ayah Siaga",
      "type": "pdf",
      "book": "ayah",
      "title": "Template Anggaran Keluarga Baru",
      "desc": "Lima pos dari hari gajian, daftar biaya tahun pertama yang sering terlupa, dan catatan rapat keuangan bulanan.",
      "url": "",
      "file": "AyahSiaga-Template-Anggaran-Keluarga-Baru.pdf",
      "chapter": "ayah-5"
    },
    {
      "id": "checklist-dokumen-perlindungan",
      "category": "Ayah Siaga",
      "type": "pdf",
      "book": "ayah",
      "title": "Checklist Dokumen Perlindungan",
      "desc": "Kartu BPJS seluruh keluarga, polis asuransi, rekening, dana darurat, dan dokumen si kecil dalam satu map.",
      "url": "",
      "file": "AyahSiaga-Checklist-Dokumen-Perlindungan.pdf",
      "chapter": "ayah-5"
    },
    {
      "id": "kalender-main-0-12-bulan",
      "category": "Ayah Siaga",
      "type": "pdf",
      "book": "ayah",
      "title": "Kalender Main 0–12 Bulan",
      "desc": "Satu ide bermain Ayah untuk setiap minggu, plus aturan bermain fisik yang aman.",
      "url": "",
      "file": "AyahSiaga-Kalender-Main-0-12-Bulan.pdf",
      "chapter": "ayah-6"
    },
    {
      "id": "kartu-check-in-mingguan",
      "category": "Ayah Siaga",
      "type": "pdf",
      "book": "ayah",
      "title": "Kartu Check-in Mingguan",
      "desc": "Lima pertanyaan untuk mengobrol berdua setiap akhir pekan, bukan soal popok dan tagihan.",
      "url": "",
      "file": "AyahSiaga-Kartu-Check-in-Mingguan.pdf",
      "chapter": "ayah-7"
    },
    {
      "id": "lembar-kulkas-ayah",
      "category": "Ayah Siaga",
      "type": "pdf",
      "book": "ayah",
      "title": "Lembar Kulkas Ayah",
      "desc": "Satu halaman untuk ditempel di kulkas: nomor darurat, tanda bahaya si kecil dan istri, dan jadwal jaga malam.",
      "url": "",
      "file": "AyahSiaga-Lembar-Kulkas-Ayah.pdf",
      "chapter": "ayah-penutup"
    },
    {
      "id": "checklist-perlengkapan-bayi",
      "category": "Checklist siap cetak",
      "type": "pdf",
      "title": "Checklist perlengkapan bayi",
      "desc": "Dipakai: menjelang dan saat si kecil pulang ke rumah.",
      "url": "",
      "file": "MomBabyKit-Checklist-Perlengkapan-Bayi.pdf",
      "chapter": "bab-1"
    },
    {
      "id": "planner-40-hari-pertama",
      "category": "Planner & tracker",
      "type": "pdf",
      "title": "Planner 40 hari pertama",
      "desc": "Dipakai: 0–40 hari.",
      "url": "",
      "file": "MomBabyKit-Planner-40-Hari-Pertama.pdf",
      "chapter": "bab-1",
      "alsoFor": [
        "ayah"
      ]
    },
    {
      "id": "checklist-perawatan-harian",
      "category": "Checklist siap cetak",
      "type": "pdf",
      "title": "Checklist perawatan harian",
      "desc": "Dipakai: 0–3 bulan.",
      "url": "",
      "file": "MomBabyKit-Checklist-Perawatan-Harian.pdf",
      "chapter": "bab-2"
    },
    {
      "id": "kotak-kapan-ke-dokter",
      "category": "Checklist siap cetak",
      "type": "pdf",
      "title": "Kotak “Kapan ke Dokter”",
      "desc": "Dipakai: 0–3 bulan, tempel di dekat tempat mengganti popok.",
      "url": "",
      "file": "MomBabyKit-Kotak-Kapan-ke-Dokter.pdf",
      "chapter": "bab-2"
    },
    {
      "id": "template-jurnal-menyusui",
      "category": "Template & jurnal",
      "type": "pdf",
      "title": "Template jurnal menyusui",
      "desc": "Dipakai: 2 minggu pertama, atau saat ada masalah menyusui.",
      "url": "",
      "file": "MomBabyKit-Template-Jurnal-Menyusui.pdf",
      "chapter": "bab-3"
    },
    {
      "id": "tabel-penyimpanan-asip",
      "category": "Kartu & tabel",
      "type": "pdf",
      "title": "Tabel penyimpanan ASIP",
      "desc": "Dipakai: saat mulai memerah ASI.",
      "url": "",
      "file": "MomBabyKit-Tabel-Penyimpanan-ASIP.pdf",
      "chapter": "bab-3",
      "alsoFor": ["ayah"]
    },
    {
      "id": "template-catatan-tidur",
      "category": "Template & jurnal",
      "type": "pdf",
      "title": "Template catatan tidur",
      "desc": "Dipakai: kapan saja, 1–2 minggu untuk melihat pola.",
      "url": "",
      "file": "MomBabyKit-Template-Catatan-Tidur.pdf",
      "chapter": "bab-4"
    },
    {
      "id": "contoh-rutinitas-tidur",
      "category": "Kartu & tabel",
      "type": "pdf",
      "title": "Contoh rutinitas tidur",
      "desc": "Dipakai: mulai usia 2–3 bulan.",
      "url": "",
      "file": "MomBabyKit-Contoh-Rutinitas-Tidur.pdf",
      "chapter": "bab-4"
    },
    {
      "id": "checklist-bayi-menangis-cek-apa-dulu",
      "category": "Checklist siap cetak",
      "type": "pdf",
      "title": "Checklist “Bayi menangis, cek apa dulu?”",
      "desc": "Dipakai: 0–6 bulan.",
      "url": "",
      "file": "MomBabyKit-Checklist-Bayi-Menangis-Cek-Apa-Dulu.pdf",
      "chapter": "bab-5"
    },
    {
      "id": "planner-jadwal-imunisasi",
      "category": "Planner & tracker",
      "type": "pdf",
      "title": "Planner jadwal imunisasi",
      "desc": "Dipakai: 0–24 bulan dan seterusnya.",
      "url": "",
      "file": "MomBabyKit-Planner-Jadwal-Imunisasi.pdf",
      "chapter": "bab-6",
      "alsoFor": [
        "ayah"
      ]
    },
    {
      "id": "checklist-tanda-bahaya",
      "category": "Checklist siap cetak",
      "type": "pdf",
      "title": "Checklist tanda bahaya",
      "desc": "Dipakai: kapan saja, tempel di pintu kulkas.",
      "url": "",
      "file": "MomBabyKit-Checklist-Tanda-Bahaya.pdf",
      "chapter": "bab-7",
      "alsoFor": [
        "ayah"
      ]
    },
    {
      "id": "template-catatan-sakit",
      "category": "Template & jurnal",
      "type": "pdf",
      "title": "Template catatan sakit",
      "desc": "Dipakai: setiap kali si kecil sakit.",
      "url": "",
      "file": "MomBabyKit-Template-Catatan-Sakit.pdf",
      "chapter": "bab-7"
    },
    {
      "id": "tracker-berat-dan-tinggi-badan",
      "category": "Planner & tracker",
      "type": "pdf",
      "title": "Tracker berat dan tinggi badan",
      "desc": "Dipakai: setiap bulan, setelah posyandu.",
      "url": "",
      "file": "MomBabyKit-Tracker-Berat-dan-Tinggi-Badan.pdf",
      "chapter": "bab-8"
    },
    {
      "id": "tabel-milestone-0-36-bulan",
      "category": "Kartu & tabel",
      "type": "pdf",
      "title": "Tabel milestone 0–36 bulan",
      "desc": "Dipakai: setiap bulan.",
      "url": "",
      "file": "MomBabyKit-Tabel-Milestone-0-36-Bulan.pdf",
      "chapter": "bab-8"
    },
    {
      "id": "checklist-baby-proofing-rumah",
      "category": "Checklist siap cetak",
      "type": "pdf",
      "title": "Checklist baby-proofing rumah",
      "desc": "Dipakai: mulai si kecil berguling, ulangi saat merangkak dan berjalan.",
      "url": "",
      "file": "MomBabyKit-Checklist-Baby-Proofing-Rumah.pdf",
      "chapter": "bab-9"
    },
    {
      "id": "planner-menu-mpasi-mingguan",
      "category": "Planner & tracker",
      "type": "pdf",
      "title": "Planner menu MPASI mingguan",
      "desc": "Dipakai: 6–12 bulan.",
      "url": "",
      "file": "MomBabyKit-Planner-Menu-MPASI-Mingguan.pdf",
      "chapter": "bab-10"
    },
    {
      "id": "template-catatan-makanan-baru-dan-reaksi",
      "category": "Template & jurnal",
      "type": "pdf",
      "title": "Template catatan makanan baru dan reaksi alergi",
      "desc": "Dipakai: 6–12 bulan, setiap mengenalkan bahan baru.",
      "url": "",
      "file": "MomBabyKit-Template-Catatan-Makanan-Baru-dan-Reaksi-Alergi.pdf",
      "chapter": "bab-10"
    },
    {
      "id": "checklist-jadwal-makan-harian-toddler",
      "category": "Checklist siap cetak",
      "type": "pdf",
      "title": "Checklist jadwal makan harian toddler",
      "desc": "Dipakai: mulai 12 bulan.",
      "url": "",
      "file": "MomBabyKit-Checklist-Jadwal-Makan-Harian-Toddler.pdf",
      "chapter": "bab-11"
    },
    {
      "id": "planner-menyapih-bertahap",
      "category": "Planner & tracker",
      "type": "pdf",
      "title": "Planner menyapih bertahap",
      "desc": "Dipakai: saat mulai menyapih.",
      "url": "",
      "file": "MomBabyKit-Planner-Menyapih-Bertahap.pdf",
      "chapter": "bab-12"
    },
    {
      "id": "kalender-aktivitas-stimulasi",
      "category": "Planner & tracker",
      "type": "pdf",
      "title": "Kalender aktivitas stimulasi",
      "desc": "Dipakai: 0–36 bulan, sesuai usia.",
      "url": "",
      "file": "MomBabyKit-Kalender-Aktivitas-Stimulasi.pdf",
      "chapter": "bab-13"
    },
    {
      "id": "template-kesepakatan-keluarga-soal-gawai",
      "category": "Template & jurnal",
      "type": "pdf",
      "title": "Template kesepakatan keluarga soal gawai",
      "desc": "Dipakai: sejak awal, terutama usia 1–3 tahun.",
      "url": "",
      "file": "MomBabyKit-Template-Kesepakatan-Keluarga-soal-Gawai.pdf",
      "chapter": "bab-14"
    },
    {
      "id": "checklist-kesiapan-toilet-training",
      "category": "Checklist siap cetak",
      "type": "pdf",
      "title": "Checklist kesiapan toilet training",
      "desc": "Dipakai: saat tanda-tanda siap mulai muncul.",
      "url": "",
      "file": "MomBabyKit-Checklist-Kesiapan-Toilet-Training.pdf",
      "chapter": "bab-15"
    },
    {
      "id": "tracker-toilet-training",
      "category": "Planner & tracker",
      "type": "pdf",
      "title": "Tracker toilet training",
      "desc": "Dipakai: selama toilet training.",
      "url": "",
      "file": "MomBabyKit-Tracker-Toilet-Training.pdf",
      "chapter": "bab-15"
    },
    {
      "id": "kartu-doa-harian-anak",
      "category": "Kartu & tabel",
      "type": "pdf",
      "title": "Kartu doa harian anak",
      "desc": "Dipakai: sejak dini, dibacakan dalam rutinitas harian.",
      "url": "",
      "file": "MomBabyKit-Kartu-Doa-Harian-Anak.pdf",
      "chapter": "bab-16",
      "alsoFor": ["ayah"]
    },
    {
      "id": "jurnal-perasaan-bunda",
      "category": "Template & jurnal",
      "type": "pdf",
      "title": "Jurnal perasaan Bunda",
      "desc": "Dipakai: sejak pulang dari persalinan.",
      "url": "",
      "file": "MomBabyKit-Jurnal-Perasaan-Bunda.pdf",
      "chapter": "bab-17"
    },
    {
      "id": "template-pembagian-tugas-rumah-tangga",
      "category": "Template & jurnal",
      "type": "pdf",
      "title": "Template pembagian tugas rumah tangga",
      "desc": "Dipakai: sejak awal, evaluasi setiap bulan.",
      "url": "",
      "file": "MomBabyKit-Template-Pembagian-Tugas-Rumah-Tangga.pdf",
      "chapter": "bab-18",
      "alsoFor": [
        "ayah"
      ]
    }
  ]
};
