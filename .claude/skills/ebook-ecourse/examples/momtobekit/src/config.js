/*
 * Konfigurasi buku.
 * - chapters: urutan bab di sidebar. Bab tanpa `file` (atau `comingSoon: true`) tampil sebagai "Segera hadir".
 * - checklists: judul subbagian (###) yang daftar pertamanya dijadikan checklist interaktif.
 *   Tulis `heading` persis sama dengan judul di file markdown.
 *   `kind: "self"` = cek diri (centang yang kamu rasakan); tidak dihitung sebagai progres.
 *   `hint` = petunjuk singkat di atas checklist (opsional).
 *   `nth: 2` = pakai daftar ke-2 setelah judul (kalau daftar pertama hanya informasi).
 *   `heading` juga boleh berupa paragraf yang seluruhnya tebal.
 *   `alert` = pesan yang muncul bila ada item yang dicentang; `tone: "danger"` = warna peringatan.
 * - callouts: awal judul ### yang isinya dijadikan kotak "Tips Ummi" (tip) atau "Penting" (warn).
 * Daftar di bawah judul "Lembar Refleksi" (##) otomatis menjadi kolom isian.
 * Halaman tanpa nomor bab (Pembuka, Penutup, Lampiran) memakai `label`; `navLabel` = teks kecil di sidebar,
 * `icon` = simbol di sidebar, `heroIcon` = simbol besar di pembuka halaman, `name` = judul pengganti,
 * `sideHead` = label pemisah di sidebar, `theme` = tema warna khusus halaman itu.
 * `book` = bab milik minibook (lihat `books`); `prefix` = pengganti kata "Bab" (mis. "Bagian").
 */
const DARURAT =
  "Jangan menunggu jadwal kontrol, Bun. Segera hubungi bidan atau dokter, atau langsung ke IGD terdekat, dan bawa buku KIA-mu.";
const HEALING =
  "Kamu tidak sendirian, Bun. Ceritakan kepada suami atau orang yang kamu percaya, lalu hubungi tenaga profesional: puskesmas, psikolog, atau layanan Healing119 Kemenkes di 119 ekstensi 8. Kalau muncul pikiran untuk menyakiti diri sendiri, minta orang terdekat menemanimu ke IGD saat itu juga.";

window.BOOK_CONFIG = {
  title: "Mom To Be Kit",
  subtitle: "Teman Ummi",
  tagline: "Teman perjalanan dari tahun pertama berdua sampai hari lahir si kecil.",
  storageKey: "teman-ummi-momtobekit-v1",
  // Nomor versi & tanggal pembaruan: tampil di footer, sidebar, dan popup disclaimer.
  version: "0.1",
  updated: "3 Desember 2026",
  // Sapaan pembaca di naskah. Bila pembaca mengisi nama, "Bun" tampil sebagai "Bun {nama}".
  honorific: "Bun",
  // Tampilkan catatan editor (kotak kuning & bagian "Catatan untuk penulis"). Ubah ke false sebelum dirilis.
  showEditorNotes: false,
  searchSuggest: ["doa", "asam folat", "masa subur", "HPL", "buku KIA", "BPJS", "mual", "USG", "gerakan janin", "tidur miring", "kontraksi", "puasa", "tas rumah sakit", "IMD", "aqiqah", "akta kelahiran"],
  callouts: {
    tip: ["Tips", "Satu tips", "Satu prinsip yang Ummi pegang", "Satu pesan dari Ummi", "Tidak perlu sempurna", "Jangan bandingkan dirimu", "Bagaimana kalau sudah terlanjur"],
    warn: [
      "Saat pertanyaan itu mulai terasa berat",
      "Kalau terasa sakit",
      "Kapan segera ke bidan atau dokter",
      "Tidak perlu menunggu kalau ada tanda ini",
      "Kapan perlu bantuan",
      "Jangan menunggu jadwal kontrol kalau",
      "Kapan mual tidak lagi biasa",
      "Kapan perlu menghubungi bidan atau dokter",
      "Kapan harus berhenti",
      "Jangan menunggu kalau gerakannya jelas berubah",
      "Tekanan darah tinggi",
      "Kalau kontraksi teratur datang sebelum waktunya",
      "Kalau muncul pikiran untuk menyakiti diri",
      "Segera batalkan puasa kalau",
      "Kapan harus menghubungi bidan atau dokter",
      "Jangan menyetir sendiri",
    ],
  },
  // Minibook pendamping: bab dengan `book: "<id>"` tampil di kotak minibook sidebar dan bisa dibuka sendiri
  // lewat tautan ...?baca=<id> (dikirim dari pop-up Kirim, wajib kata sandi). Tema warna: body[data-book="<id>"].
  //   hon = sapaan penerima (lock screen, pesan kirim: "Ayah Fajar"); textHon = kata sapaan di naskah yang ikut diberi nama (opsional)
  books: {
    ayah: {
      title: "Minibook untuk Ayah",
      subtitle: "Bonus Mom To Be Kit · Teman Ummi",
      kind: "Minibook",
      mark: "✦",
      hon: "Ayah",
      recipient: "suamimu",
      tagline: "Bekal singkat untuk suami yang sebentar lagi menjadi ayah.",
      shareLabel: "Kirim ke suami",
      nameLabel: "Nama panggilan suami",
      shareIntro: "Ummi akan menyapanya dengan namanya di dalam buku, mis. “Ayah Fajar”.",
      lockText: "Buku kecil ini dikirim dan dikunci oleh istrimu. Masukkan kata sandi yang ia berikan.",
      lockBad: "Tautan ini tidak lengkap. Minta istrimu mengirim ulang tautannya dari halaman Bonus Mom To Be Kit, ya.",
      bonusIntro: "Alat kecil dari Ummi untuk menemanimu, Yah. Klik tombolnya untuk membuka, lalu centang “Sudah kuambil”.",
      bonusFoot: "Bonus ini hadiah dari istrimu, Yah. Mohon tidak disebarluaskan, ya. 🤍",
      dcTitle: "Sebelum mulai membaca, Yah",
      dcSource: "Daftar lengkapnya ada di Lampiran F ebook istrimu.",
      shareText: "{hon}, ini buku kecil dari Ummi untukmu, tentang mendampingi kehamilan sampai empat puluh hari pertama si kecil. Baca pelan-pelan, ya. 🤍",
    },
  },
  // Pembagian bagian buku: tampil sebagai label di sidebar & di atas judul bab.
  parts: [
    { title: "Rumah Tangga yang Siap Menyambut", chapters: ["bab-1", "bab-2"] },
    { title: "Menanti Dua Garis", chapters: ["bab-3", "bab-4"] },
    { title: "Sembilan Bulan Bersama", chapters: ["bab-5", "bab-6", "bab-7", "bab-8", "bab-9"] },
    { title: "Menyambut Hari Lahir", chapters: ["bab-10", "bab-11"] },
    { title: "Minibook untuk Ayah", book: "ayah", chapters: ["ay-pembuka", "ay-1", "ay-2", "ay-3", "ay-4", "ay-5", "ay-6", "ay-penutup"] },
  ],
  chapters: [
    {
      id: "pembuka",
      file: "pembuka.md",
      num: 0,
      label: "Pembuka", // dipakai menggantikan "Bab N"
      navLabel: "Mulai di sini",
      navTitle: "Surat, cara membaca & peta",
      deck: "Surat dari Ummi, cara memakai ebook ini, dan peta perjalanan sampai hari lahir.",
      checklists: [],
    },
    {
      id: "bab-1",
      file: "bab-1.md",
      checklists: [
        { heading: "Bikin jadwal piket, seperti zaman sekolah", hint: "Centang langkah yang sudah kalian kerjakan berdua." },
        { heading: "Pertanyaan untuk dibuka pelan-pelan", hint: "Centang yang sudah kalian obrolkan berdua." },
        { heading: "Pilihan cara menunda", hint: "Kalau kalian sepakat menunda: centang yang sudah kamu lakukan." },
        { heading: "1. Pastikan BPJS Kesehatan aktif", hint: "Centang yang sudah kamu pastikan." },
        { heading: "Obrolan uang yang jujur", hint: "Centang yang sudah kalian sepakati berdua." },
      ],
    },
    {
      id: "bab-2",
      file: "bab-2.md",
      checklists: [
        { heading: "Kebiasaan sehari-hari", hint: "Centang kebiasaan yang sudah kamu jalani." },
        { heading: "Kapan segera ke bidan atau dokter", kind: "self", tone: "danger", hint: "Cek diri: centang keluhan yang kamu alami. Isian ini hanya tersimpan di perangkatmu.", alert: "Periksakan dirimu ke bidan atau dokter, Bun. Keluhan seperti ini umumnya bisa ditangani, jadi jangan malu dan jangan menunda." },
      ],
    },
    {
      id: "bab-3",
      file: "bab-3.md",
      checklists: [
        { heading: "Gaya hidup istri", hint: "Centang yang sudah kamu jalani." },
        { heading: "Gaya hidup suami: setengah dari ikhtiar", hint: "Centang yang sudah dijalani suami." },
        { heading: "Pertanyaan yang bisa kamu bawa", hint: "Centang pertanyaan yang sudah kamu tanyakan saat konsultasi." },
        { heading: "Tidak perlu menunggu kalau ada tanda ini", kind: "self", hint: "Cek diri: centang yang berlaku untukmu atau suami. Isian ini hanya tersimpan di perangkatmu.", alert: "Kalau ada yang tercentang, tidak perlu menunggu 6 atau 12 bulan, Bun. Buat janji periksa ke bidan atau dokter, dan bawa catatan siklus haidmu." },
        { heading: "Kapan perlu bantuan", kind: "self", tone: "danger", hint: "Cek diri: centang yang kamu rasakan lebih dari dua minggu. Isian ini hanya tersimpan di perangkatmu.", alert: HEALING },
      ],
    },
    {
      id: "bab-4",
      file: "bab-4.md",
      checklists: [
        { heading: "Jangan menunggu jadwal kontrol kalau...", kind: "self", tone: "danger", hint: "Cek diri: centang yang sedang kamu alami.", alert: DARURAT },
        { heading: "Pertimbangan saat memilih", hint: "Centang yang sudah kalian pertimbangkan." },
        { heading: "Apa saja yang diperiksa di kunjungan pertama?", hint: "Centang pemeriksaan yang sudah kamu jalani." },
        { heading: "Tips menjaga buku KIA", hint: "Centang yang sudah kamu lakukan." },
        { heading: "Pertanyaan untuk kunjungan pertama", hint: "Centang pertanyaan yang sudah terjawab." },
        { heading: "Kalau punya asuransi swasta atau dari kantor", hint: "Centang yang sudah kamu tanyakan ke HR atau perusahaan asuransi." },
        { heading: "Urutan yang bisa dipertimbangkan", hint: "Centang siapa saja yang sudah kalian kabari." },
      ],
    },
    {
      id: "bab-5",
      file: "bab-5.md",
      checklists: [
        { heading: "Mual dan muntah", kind: "self", hint: "Centang cara yang sudah kamu coba, lalu ingat mana yang paling membantu." },
        { heading: "Kapan mual tidak lagi biasa", kind: "self", tone: "danger", hint: "Cek diri: centang yang sedang kamu alami.", alert: "Ini bisa jadi tanda hiperemesis gravidarum, Bun. Segera periksakan diri ke bidan atau dokter. Kondisi ini bisa ditangani, jadi jangan menahannya sendirian." },
        { heading: "Obat dan suplemen", hint: "Centang yang sudah kamu jalani." },
        { heading: "Kebiasaan sehari-hari", hint: "Centang yang sudah kamu jalani." },
        { heading: "Persiapan sebelum berangkat", hint: "Centang yang sudah masuk tas sebelum USG." },
        { heading: "Pertanyaan yang bisa diajukan saat USG", hint: "Centang pertanyaan yang sudah terjawab." },
      ],
    },
    {
      id: "bab-6",
      file: "bab-6.md",
      checklists: [
        { heading: "Kapan perlu menghubungi bidan atau dokter", kind: "self", tone: "danger", hint: "Cek diri: centang yang sedang kamu alami.", alert: "Hubungi bidan atau doktermu sekarang, Bun, walaupun di tengah malam. Untuk gerakan yang berkurang atau berhenti, jangan menunggu sampai besok." },
        { heading: "Kapan harus berhenti", kind: "self", tone: "danger", hint: "Cek diri: centang yang kamu alami saat atau setelah berolahraga.", alert: "Hentikan olahraga dan hubungi bidan atau doktermu sekarang, Bun." },
        { heading: "Posisi tidur: mulai biasakan miring", hint: "Centang yang sudah kamu siapkan untuk tidur miring." },
        { heading: "Sebelum memutuskan berangkat", kind: "self", hint: "Cek diri: centang kondisi yang berlaku untukmu.", alert: "Tanyakan dulu ke bidan atau dokter sebelum memesan tiket, Bun. Perjalanan jauh mungkin perlu ditunda." },
        { heading: "Barang yang wajib dibawa", hint: "Centang yang sudah masuk tas perjalanan." },
      ],
    },
    {
      id: "bab-7",
      file: "bab-7.md",
      checklists: [
        { heading: "Cara mengurangi rasa takut", hint: "Centang yang sudah kamu lakukan." },
        { heading: "Pikirkan juga hari-hari setelahnya", hint: "Centang yang sudah kalian obrolkan berdua." },
      ],
    },
    {
      id: "bab-8",
      file: "bab-8.md",
      checklists: [
        { heading: "Yang membantu", hint: "Centang yang sudah kamu coba minggu ini." },
        { heading: "Kapan perlu bantuan", kind: "self", tone: "danger", hint: "Cek diri: centang yang kamu rasakan lebih dari dua minggu. Isian ini hanya tersimpan di perangkatmu.", alert: HEALING },
        { heading: "Kalau memutuskan berpuasa", hint: "Centang yang sudah kamu siapkan." },
        { heading: "Segera batalkan puasa kalau...", kind: "self", tone: "danger", hint: "Cek diri: centang yang kamu alami saat berpuasa.", alert: "Batalkan puasamu sekarang, Bun, lalu minum dan istirahat. Kalau keluhannya tidak membaik setelah berbuka, segera periksakan diri ke bidan atau dokter." },
        { heading: "Tips supaya tetap nyaman", hint: "Centang yang sudah kalian obrolkan berdua." },
        { heading: "Kapan harus menghubungi bidan atau dokter", kind: "self", tone: "danger", hint: "Cek diri: centang yang kamu alami setelah berhubungan.", alert: "Hubungi bidan atau doktermu sekarang, Bun, supaya penyebabnya bisa segera dipastikan." },
      ],
    },
    {
      id: "bab-9",
      file: "bab-9.md",
      checklists: [
        { heading: "Tanda bahaya selama hamil", kind: "self", tone: "danger", hint: "Cek diri: centang yang sedang kamu alami.", alert: DARURAT },
        { heading: "Keluhan lain yang perlu segera diperiksakan", kind: "self", hint: "Cek diri: centang yang sedang kamu alami.", alert: "Hubungi bidan atau dokter dan buat janji periksa secepatnya, Bun. Tidak perlu menunggu jadwal kontrol berikutnya." },
        { heading: "Yang dibawa ke IGD", hint: "Centang yang sudah kamu siapkan di satu tempat." },
        { heading: "Kenapa perlu calon pendonor darah?", hint: "Centang yang sudah kamu lakukan." },
        { heading: "Nomor-nomor penting", hint: "Centang nomor yang sudah tersimpan di ponselmu, ponsel suami, dan kertas di rumah." },
      ],
    },
    {
      id: "bab-10",
      file: "bab-10.md",
      checklists: [
        { heading: "Memilih pendamping persalinan", hint: "Centang tugas yang sudah kalian bicarakan dengan pendamping." },
        { heading: "Dokumen", hint: "Centang yang sudah masuk tas rumah sakit." },
        { heading: "Untuk ibu", hint: "Centang yang sudah masuk tas." },
        { heading: "Untuk bayi", hint: "Centang yang sudah masuk tas." },
        { heading: "Untuk pendamping", hint: "Centang yang sudah masuk tas." },
        { heading: "Kapan memutuskan?", hint: "Centang yang sudah kalian lakukan." },
      ],
    },
    {
      id: "bab-11",
      file: "bab-11.md",
      checklists: [
        { heading: "Pakaian dan popok", hint: "Centang yang sudah tersedia." },
        { heading: "Tidur", hint: "Centang kalau sudah tersedia." },
        { heading: "Mandi dan perawatan", hint: "Centang yang sudah tersedia." },
        { heading: "Bepergian", hint: "Centang yang sudah tersedia atau sudah kalian putuskan." },
        { heading: "Tempat tidur yang aman: yang paling penting", hint: "Centang yang sudah kalian siapkan." },
        { heading: "Menyiapkan kamar", hint: "Centang yang sudah siap." },
        { heading: "Menyiapkan rumah", hint: "Centang yang sudah beres." },
        { heading: "Tips praktis memilih", hint: "Centang yang sudah kalian lakukan saat memilih nama." },
        { heading: "Rencanakan dari sekarang:", hint: "Centang yang sudah kalian rencanakan." },
      ],
    },
    {
      id: "penutup",
      file: "penutup.md",
      label: "Penutup",
      navTitle: "Halaman terakhir, hari pertama",
      deck: "Menengok ke belakang, titipan dari Ummi, dan doa untuk keluarga kecilmu.",
      checklists: [],
    },
    {
      id: "lampiran",
      file: "lampiran.md",
      label: "Lampiran",
      icon: "≡",
      heroIcon: "A–E",
      navTitle: "Kamus, pertanyaan kontrol, tanda bahaya, doa",
      deck: "Laci perkakas: buka saat butuh, tidak perlu dibaca berurutan.",
      checklists: [
        { heading: "Trimester pertama (minggu 1–13)", hint: "Centang pertanyaan yang sudah terjawab saat kontrol." },
        { heading: "Trimester kedua (minggu 14–27)", hint: "Centang pertanyaan yang sudah terjawab saat kontrol." },
        { heading: "Trimester ketiga (minggu 28–40)", hint: "Centang pertanyaan yang sudah terjawab saat kontrol." },
        { heading: "Setelah melahirkan (kunjungan nifas)", hint: "Centang pertanyaan yang sudah terjawab saat kunjungan nifas." },
        { heading: "Selama hamil", kind: "self", tone: "danger", hint: "Cek diri: centang yang sedang kamu alami.", alert: DARURAT },
        { heading: "Saat persalinan", kind: "self", tone: "danger", hint: "Cek diri: centang yang sedang terjadi.", alert: "Beri tahu bidan atau dokter sekarang juga, atau segera berangkat ke fasilitas kesehatan kalau masih di rumah." },
        { heading: "Masa nifas (sampai 42 hari setelah melahirkan)", kind: "self", tone: "danger", hint: "Cek diri: centang yang sedang kamu alami.", alert: "Segera ke fasilitas kesehatan atau IGD terdekat, Bun, dan bawa buku KIA-mu. Kalau yang kamu rasakan adalah sedih atau putus asa yang berat, hubungi juga Healing119 Kemenkes di 119 ekstensi 8." },
        { heading: "Bayi baru lahir", kind: "self", tone: "danger", hint: "Cek diri: centang yang kamu lihat pada si kecil.", alert: "Segera bawa si kecil ke fasilitas kesehatan, puskesmas, atau IGD rumah sakit. Jangan menunggu." },
      ],
    },
    /* ---------- Minibook untuk Ayah (book: "ayah") ----------
       Tampil di kotak minibook di sidebar, dan bisa dibuka sendiri oleh suami lewat tautan ...?baca=ayah
       (tanpa bab Mom To Be Kit). Isi dari naskah/untuk-ayah.md lewat tools/convert_ayah.py. */
    {
      id: "ay-pembuka", file: "ay-pembuka.md", book: "ayah", num: 0, label: "Pembuka",
      navTitle: "Surat dari Ummi & cara membaca", deck: "Surat dari Ummi untuk para suami, dan cara membaca buku kecil ini.", checklists: [],
    },
    {
      id: "ay-1", file: "ay-1.md", book: "ayah", num: 1, prefix: "Bagian",
      navTitle: "Sebelum dua garis", checklists: [{ heading: "Tugas Ayah — Bagian 1", hint: "Centang yang sudah Ayah kerjakan." }],
    },
    {
      id: "ay-2", file: "ay-2.md", book: "ayah", num: 2, prefix: "Bagian",
      navTitle: "Sembilan bulan di sisinya", checklists: [{ heading: "Tugas Ayah — Bagian 2", hint: "Centang yang sudah Ayah kerjakan." }],
    },
    {
      id: "ay-3", file: "ay-3.md", book: "ayah", num: 3, prefix: "Bagian",
      navTitle: "Penjaga gawang: tanda bahaya", checklists: [{ heading: "Tugas Ayah — Bagian 3", hint: "Centang yang sudah Ayah kerjakan." }],
    },
    {
      id: "ay-4", file: "ay-4.md", book: "ayah", num: 4, prefix: "Bagian",
      navTitle: "Kru di pinggir lintasan: persalinan", checklists: [{ heading: "Tugas Ayah — Bagian 4", hint: "Centang yang sudah Ayah kerjakan." }],
    },
    {
      id: "ay-5", file: "ay-5.md", book: "ayah", num: 5, prefix: "Bagian",
      navTitle: "Empat puluh hari pertama", checklists: [{ heading: "Tugas Ayah — Bagian 5", hint: "Centang yang sudah Ayah kerjakan." }],
    },
    {
      id: "ay-6", file: "ay-6.md", book: "ayah", num: 6, prefix: "Bagian",
      navTitle: "Menjadi ayah dalam tuntunan Islam", checklists: [{ heading: "Tugas Ayah — Bagian 6", hint: "Centang yang sudah Ayah kerjakan." }],
    },
    {
      id: "ay-penutup", file: "ay-penutup.md", book: "ayah", num: 7, label: "Penutup",
      navTitle: "Surat penutup & Lembar Refleksi", deck: "Surat terakhir dari Ummi dan Lembar Refleksi Ayah.", checklists: [],
    },
  ],
};
