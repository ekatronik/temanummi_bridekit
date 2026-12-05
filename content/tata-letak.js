/*
 * TATA LETAK MAJALAH — Bride Kit · Teman Ummi
 * ------------------------------------------------------------------
 * hero      : ilustrasi pembuka bab   (nama motif, lihat daftar di bawah)
 * tone      : warna latar ilustrasi   rose | sage | gold | cream
 * art       : ilustrasi per subbab    { "5.1": "plant", ... }
 * quotes    : kutipan pilihan (pull quote) per subbab. Teks harus PERSIS ada di naskah.
 *             Pakai "0" untuk bagian pembuka bab, atau judul bagian untuk bagian tanpa nomor.
 *
 * spots     : sisipan di tengah teks per subbab, mis. { "2.2": [{ at: "teks jangkar", info: "ujiJujur" }] }
 *             `at` = judul ### persis, atau potongan teks paragraf/daftar/tabel; sisipan diletakkan SETELAH blok itu.
 *             `info` = nama infografis di src/infographics.js; `art` = ilustrasi kecil mengapung.
 * flows     : ikon untuk daftar bernomor → alur langkah. Kunci = awal teks langkah pertama, isi = nama ikon per langkah.
 *
 * Mengganti dengan gambar sendiri: taruh file di content/images/ dengan nama
 *   bab-4.jpg     → gambar pembuka Bab 4
 *   bab-4-1.jpg   → gambar subbab 4.1
 * (jpg, png, webp, atau svg; usahakan < 300 KB per gambar). Gambar sendiri otomatis menggantikan ilustrasi.
 *
 * Motif yang tersedia:
 *   heartbeat shield mirror coins battery report
 *   teacup notebook cloud plant balloon book house cake boat ring lantern mountain map envelope
 *   glass traffic tree river fence bridge fireworks fridge suitcase envelopes scale basket tire
 *   certificate beads stethoscope cap doors puzzle ticket bento contract tag film gift palette
 *   chat star stage calendar music clipboard pouch phone keys pillows wallet waves bug tv pen
 */
window.BOOK_LAYOUT = {
  // Bagian tanpa nomor (mis. di Pembuka) memakai judul bagian sebagai kunci.
  "pembuka": {
    hero: "envelope", tone: "rose",
    art: { "Cara Memakai Ebook Ini": "phone", "Peta Perjalanan": "map" },
    quotes: {
      "Surat dari Ummi": "Pesta pernikahanmu mungkin hanya berlangsung sehari. Tapi semoga pernikahanmu, insyaAllah, berlangsung seumur hidup",
      "Cara Memakai Ebook Ini": "Anggap ebook ini seperti aplikasi peta di ponselmu.",
      "Peta Perjalanan": "Rencananya jarang berjalan seratus persen sesuai jadwal.",
    },
  },
  "bab-1": {
    hero: "teacup", tone: "rose",
    art: { "1.1": "notebook", "1.2": "cloud", "1.3": "plant", "1.4": "balloon" },
    quotes: {
      "0": "Pesta pernikahan berlangsung satu hari. Pernikahannya, insyaAllah, seumur hidup.",
      "1.1": "Itu alasan orang lain. Alasanmu sendiri apa?",
      "1.2": "berani mengakui rasa takut bukan tanda kamu tidak siap. Justru itu tanda kamu menganggap pernikahan ini dengan serius.",
      "1.3": "Meminta bantuan bukan tanda lemah, Dik. Itu tanda kamu sayang pada dirimu sendiri dan pada pernikahan yang akan kamu bangun.",
      "1.4": "Pengantin yang siap menghadapi hari-hari biasa akan lebih mudah mensyukuri hari-hari istimewa.",
    },
  },
  "bab-2": {
    hero: "book", tone: "sage",
    art: { "2.1": "house", "2.2": "cake", "2.3": "boat", "2.4": "ring", "2.5": "lantern" },
    quotes: {
      "2.1": "Mungkin rumahmu sedang memindahkan kekuatannya dari api ke fondasi.",
      "2.2": "Tidak ada kebaya, gedung, atau katering di daftar itu. Semua itu boleh, tapi bukan syarat sah.",
      "2.3": "jadilah orang yang lebih sibuk memberi daripada menghitung.",
      "2.4": "sesuatu yang ditunggu dengan sabar biasanya terasa jauh lebih manis.",
      "2.5": "Doa itulah bensinnya, Dik.",
    },
  },
  "bab-3": {
    hero: "mountain", tone: "sage",
    art: { "3.1": "map", "3.2": "envelope", "3.3": "glass", "3.4": "traffic" },
    quotes: {
      "3.1": "Keduanya bukan orang jahat. Mereka hanya lupa saling bertanya.",
      "3.3": "lebih baik dipindahkan sekarang, pelan-pelan, dengan kedua tangan.",
      "3.4": "Menikah bukan mesin cuci yang bisa membersihkan noda karakter.",
    },
  },
  "bab-4": {
    hero: "heartbeat", tone: "sage",
    art: { "4.1": "clipboard", "4.2": "shield", "4.3": "mirror", "4.4": "coins", "4.5": "battery", "4.6": "report" },
    quotes: {
      "0": "kesehatan kalian bukan lagi urusan pribadi masing-masing. Ia menjadi urusan berdua.",
      "4.1": "Hasil pemeriksaan bukan vonis.",
      "4.2": "Lebih baik pengamannya terpasang sebelum dipakai, daripada panik setelah kebobolan.",
      "4.3": "Dokter hanya bisa memberi saran terbaik kalau kamu datang dengan cerita yang lengkap dan pertanyaan yang jelas.",
      "4.4": "pembawa sifat bukan orang sakit.",
      "4.5": "Luka di kulit mudah terlihat, tapi luka di hati dan pikiran sering tersembunyi, bahkan dari pemiliknya sendiri.",
      "4.6": "Yang paling melukai sebuah hubungan sering bukan penyakitnya, tapi rasa dibohongi ketika penyakit itu ketahuan belakangan.",
    },
  },
  "bab-5": {
    hero: "tree", tone: "gold",
    art: { "5.1": "plant", "5.2": "river", "5.3": "fence", "5.4": "bridge" },
    quotes: {
      "0": "Menikah itu bukan cuma menikahi orangnya, tapi juga keluarganya.",
      "5.1": "hubungan dengan mertua itu seperti membangun rumah dengan batu bata, bukan menyulap rumah jadi dalam semalam.",
      "5.2": "Rendang dan gudeg sama-sama enak, hanya rasanya berbeda. Yang dibutuhkan hanyalah lidah yang mau mencoba.",
      "5.3": "Bukan tembok beton tinggi yang membuat kalian terputus dari keluarga, tapi juga bukan lapangan terbuka tanpa garis",
      "5.4": "Jembatan yang kokoh bertumpu kuat di kedua tepi.",
    },
  },
  "bab-6": {
    hero: "fireworks", tone: "rose",
    art: { "6.1": "fridge", "6.2": "suitcase", "6.3": "envelopes", "6.4": "scale", "6.5": "basket", "6.6": "tire" },
    quotes: {
      "0": "Pestanya cuma sehari, Mi. Cicilannya dua tahun.",
      "6.1": "cara kalian membicarakan uang sekarang adalah latihan untuk cara kalian membicarakan uang selama puluhan tahun ke depan.",
      "6.2": "Ukurannya disesuaikan dengan kemampuan, bukan dengan gengsi.",
      "6.3": "setiap rupiah punya tugas, dan setiap tugas punya batas.",
      "6.4": "kehormatan keluarga tidak diukur dari tebalnya amplop di hari lamaran.",
      "6.5": "Itu bukan hemat. Itu memindahkan biaya dari dompet ke tempat lain",
      "6.6": "saat kembang api pesta padam, pelita di rumah kalian masih punya minyak.",
    },
  },
  "bab-7": {
    hero: "certificate", tone: "cream",
    art: { "7.1": "beads", "7.2": "stethoscope", "7.3": "cap", "7.4": "doors" },
    quotes: {
      "0": "Pencatatan nikah itu seperti sertifikat rumah.",
      "7.1": "Merangkai manik dengan tenang jauh lebih menyenangkan daripada merangkainya sambil dikejar waktu.",
      "7.2": "Penghulunya sama, ijab kabulnya sama, buku nikahnya sama.",
      "7.3": "Bimbingan bukan ujian, tapi bekal supaya ujian yang sesungguhnya bisa kamu lewati dengan percaya diri",
      "7.4": "Lebih baik bertanya di awal daripada tertahan di akhir.",
    },
  },
  "bab-8": {
    hero: "puzzle", tone: "gold",
    art: { "8.1": "ticket", "8.2": "bento", "8.3": "contract", "8.4": "tag" },
    quotes: {
      "0": "Ummi ingin kamu memilih anggota kelompok dengan mata terbuka.",
      "8.1": "Cepat memesan itu baik. Tapi cepat tidak sama dengan terburu-buru.",
      "8.2": "Vendor yang baik akan menghargai permintaan ini dan tidak membuatmu merasa aneh.",
      "8.3": "Kontrak adalah kesepakatan dua pihak, bukan pengumuman sepihak.",
      "8.4": "Insting belanja online itu ternyata sangat berguna untuk memilih vendor pernikahan.",
    },
  },
  "bab-9": {
    hero: "film", tone: "sage",
    art: { "9.1": "gift", "9.2": "palette", "9.3": "chat", "9.4": "star" },
    quotes: {
      "9.1": "Jadi yang dipersoalkan bukan fotonya, tapi cara pembuatannya.",
      "9.2": "Moodboard yang baik bukan yang paling banyak gambarnya, tapi yang paling jelas arahnya.",
      "9.3": "Undangan tetaplah ajakan untuk hadir dan mendoakan, bukan tagihan.",
      "9.4": "Lebih baik jelas sejak awal daripada tamu merasa canggung di pintu masuk.",
    },
  },
  "bab-10": {
    hero: "stage", tone: "rose",
    art: { "10.1": "calendar", "10.2": "music", "10.3": "clipboard", "10.4": "pouch", "10.5": "phone" },
    quotes: {
      "0": "Kamu cukup hadir sepenuhnya.",
      "10.1": "Bukan waktunya menambah ide baru atau mengganti vendor.",
      "10.2": "Rundown adalah setlist hari pernikahanmu.",
      "10.3": "Di hari pernikahan, kamu adalah pemeran utamanya, Dik.",
      "10.4": "kamu akan berterima kasih kepada dirimu sendiri saat peniti itu benar-benar dibutuhkan.",
      "10.5": "Tugasmu hari itu bukan merekam, tapi mengalami.",
    },
  },
  "bab-11": {
    hero: "keys", tone: "gold",
    art: { "11.1": "pillows", "11.2": "wallet", "11.3": "waves", "11.4": "bug", "11.5": "chat", "11.6": "tv" },
    quotes: {
      "0": "Ia juga sedang belajar tentangmu.",
      "11.1": "Masalahnya jarang soal hal besar. Hampir selalu soal hal kecil yang tidak dibicarakan, lalu menumpuk diam-diam.",
      "11.2": "Kebiasaan kecil ini mencegah banyak pertengkaran besar di kemudian hari.",
      "11.3": "Malam pertama bukan ujian dengan tenggat waktu. Ia adalah awal dari perjalanan panjang.",
      "11.4": "Konflik pertama bukan tanda kalian salah memilih.",
      "11.5": "Kamu sudah menjadi bagian dari mereka.",
      "11.6": "Untuk tahap ini, bekalmu sudah lengkap.",
    },
  },
  /* ---------- Minibook: Untuk Calon Suami ---------- */
  "cs-pembuka": {
    hero: "envelope", tone: "sage",
    art: { "Cara Membaca Buku Kecil Ini": "book" },
  },
  "cs-1": {
    hero: "mountain", tone: "sage",
    art: { "1.1": "lantern", "1.2": "scale", "1.3": "star", "1.4": "heartbeat", "Pesan Ummi di Akhir Bagian": "envelope" },
    quotes: {
      "1.1": "Akad nikah mirip seperti itu, hanya jauh lebih berat.",
      "1.3": "Imam shalat yang baik bukan yang bacaannya paling panjang.",
      "1.4": "Ia menyala bukan karena kamu lemah, melainkan karena ada hal penting yang sedang kamu hadapi.",
    },
    spots: {
      "1.1": [{ at: "Qawwam itu amanah, bukan pangkat", info: "qawwam" }],
      "1.2": [{ at: "Cek kesiapanmu dari empat sisi", info: "empatSisi" }],
      "1.4": [{ at: "Semua itu normal.", info: "lampuIndikator" }],
    },
  },
  "cs-2": {
    hero: "chat", tone: "cream",
    art: { "2.1": "map", "2.2": "mirror", "2.3": "teacup", "2.4": "traffic", "Pesan Ummi di Akhir Bagian": "envelope" },
    quotes: {
      "2.2": "Islam tidak memintamu membuka semua masa lalu.",
      "2.3": "Padahal yang ia butuhkan saat itu bukan pembelaan, melainkan bukti bahwa kamu mendengarkan.",
    },
    spots: {
      "2.1": [{ at: "Siapkan jawabannya dengan jujur", info: "limaPersimpangan" }],
      "2.2": [{ at: "Ukurannya sederhana", info: "ujiJujur" }],
      "2.3": [{ at: "Coba jujur, kamu yang mana?", info: "gayaMarah" }],
      "2.4": [{ at: "Kalau ada yang kamu centang", info: "lampuJalan" }],
    },
    flows: { "Dengarkan sampai selesai": ["ear", "repeat", "ask", "speak"] },
  },
  "cs-3": {
    hero: "stethoscope", tone: "sage",
    art: { "3.1": "shield", "3.2": "battery", "3.3": "chat", "Pesan Ummi di Akhir Bagian": "envelope" },
    quotes: {
      "3.1": "Pernikahan adalah kontrak yang jauh lebih panjang, Bang.",
      "3.3": "Yang membuat panik adalah guncangan tanpa penjelasan.",
    },
    spots: {
      "3.1": [{ at: "Kemenkes menyebut", info: "thalasemia" }, { at: "Beberapa vaksin butuh beberapa dosis", info: "vaksinWaktu" }],
      "3.2": [{ at: "Pada perempuan, beban sering", info: "gunungEs" }],
      "3.3": [{ at: "Sampaikan setelah hubungan serius", info: "saringan" }],
    },
  },
  "cs-4": {
    hero: "bridge", tone: "gold",
    art: { "4.1": "bridge", "4.2": "house", "4.3": "gift", "4.4": "doors", "Pesan Ummi di Akhir Bagian": "envelope" },
    quotes: {
      "4.1": "Permintaan yang sama bisa diterima sangat berbeda tergantung siapa yang menyampaikan.",
      "4.2": "Padahal bakti kepada ibumu adalah kewajibanmu.",
    },
    spots: {
      "4.1": [{ at: "Permintaan yang sama bisa diterima", info: "jembatan" }],
      "4.2": [{ at: "Dua kewajiban ini bisa berjalan bersamaan", info: "dualSim" }],
      "4.3": [{ at: "Hitung semuanya di", info: "rabNikah" }],
    },
    flows: { "Cari tahu kisarannya": ["search", "talk", "elder", "party", "nodebt"] },
  },
  "cs-5": {
    hero: "ring", tone: "cream",
    art: { "5.1": "certificate", "5.2": "pen", "5.3": "stage", "Pesan Ummi di Akhir Bagian": "envelope" },
    quotes: {
      "5.3": "Di hari akad, kamu salah satu tamu kehormatannya, Bang.",
    },
    spots: {
      "5.1": [{ at: "Ajukan cuti kerja dari jauh hari", info: "jadwalKUA" }],
      "5.2": [{ at: "Tulis ketiganya di", info: "ritmeQabul" }],
      "5.3": [{ at: "Selebihnya, serahkan kepada koordinator", info: "tamuKehormatan" }, { at: "Setelah kalimat kabul", info: "setelahKabul" }],
    },
    flows: { "Ucapkan dengan suara keras": ["voice", "handshake", "wait", "rhythm", "record"] },
  },
  "cs-6": {
    hero: "keys", tone: "gold",
    art: { "6.1": "pillows", "6.2": "wallet", "6.3": "lantern", "6.4": "calendar", "6.5": "waves", "6.6": "tree", "Pesan Ummi di Akhir Bagian": "envelope" },
    quotes: {
      "6.2": "Dan istrimu berhak tahu ke mana uang rumah tangga mengalir.",
      "6.6": "Setelah akad, kamu warga baru di keluarga istrimu, Bang.",
    },
    spots: {
      "6.2": [{ at: "Apa pun pilihannya, buat anggaran", info: "dompet" }],
      "6.5": [{ at: "Yang menentukan adalah apakah lukanya", info: "tigaHari" }],
    },
    flows: {
      "Tulis semua tugas rumah": ["list", "scale", "hand", "cal14", "thanks"],
      "Tepati janji jedamu": ["timer", "talk", "cal3", "sorry"],
    },
  },
  "cs-penutup": {
    hero: "boat", tone: "sage",
    art: { "Lembar Refleksi": "notebook" },
  },
};
