/*
 * TATA LETAK MAJALAH — Smart Kids Kit · Teman Ummi
 * ------------------------------------------------------------------
 * hero    : ilustrasi pembuka bab (nama motif)
 * tone    : warna latar ilustrasi   rose (hijau toska) | sage (biru krayon) | gold (kuning pensil) | cream (koral)
 * art     : ilustrasi di kepala subbab   { "2.1": "routine", ... }  (bagian tanpa nomor: pakai judulnya)
 * quotes  : kutipan pilihan per subbab. Teks harus PERSIS ada di naskah ("0" = pembuka bab).
 * spots   : ilustrasi/infografis SISIPAN di tengah teks, per subbab:
 *             { at: "teks", art: "motif" | info: "nama-infografis", caption: "…", side: "left|right" }
 *           `at` = sisipkan setelah paragraf/daftar/tabel yang memuat teks itu, atau setelah judul
 *           ### yang sama persis. "awal" = sebelum paragraf pertama, "akhir" = di akhir subbab.
 *           `art` tampil kecil mengapung di samping teks; `info` tampil selebar kolom.
 * flows   : ikon untuk alur langkah (daftar bernomor), dikunci dengan awal teks langkah pertama.
 *
 * Mengganti dengan gambar sendiri: taruh file di content/images/ (bab-4.jpg = pembuka Bab 4,
 * bab-4-1.jpg = subbab 4.1, gawai-2-3.jpg = subbab 2.3 minibook Gawai).
 *
 * Motif anak (src/illus-kids.js):
 *   kids momkid familykids backpackkid feelings angry breathe scared calmcorner tiredmom routine
 *   dressing chores spill toothbrush starchart prayerkid nature bodysafe highfive stophand secret
 *   tellmom tablet watchtogether gamepad lockphone wifishield gamingkid familyplan outdoor
 *   schoolgate abc desk homework teacher cryingate lunchbox sleepkid running growchart friends
 *   quarrel siblings referee alone meanchat bystander standup reportcall homeshield empathy puasa
 *   quran dadprayer growing mirror talkdaughter kitpuber daddaughter dadson dadread dadcall dadbike
 *   dadcook hero tearsok weekend
 *   (+ motif umum dari illustrations.js & illus-baby.js: letter heartmail ummi bookshelf map
 *    footprints calendar clipboard phonecall mosque duaHands kindness talk reading crayon plate …)
 * Infografis (src/infographics.js):
 *   napasBalon sentuhan rahasia layarPrasekolah usiaSD isiPiringku tidurAnak gerak konflikBully
 *   ppTunas empatBentuk melapor pubertas layarUsia empatRisiko pagarDigital gameCiri fatherless
 *   tibaDiRumah seberapaSering tigaPeran
 */
window.BOOK_LAYOUT = {
  "pembuka": {
    hero: "familykids", tone: "rose",
    art: { "Apa isi buku ini": "bookshelf", "Cara memakai buku ini": "reading", "Peta perjalanan": "footprints", "Peta isi kit": "map" },
    spots: {
      "Halaman awal": [{ at: "awal", art: "kids", tone: "gold" }],
      "Apa isi buku ini": [{ at: "awal", art: "backpackkid", tone: "sage" }],
    },
    flows: { "Lihat Peta perjalanan": ["look", "book", "age", "tools", "family", "again"] },
  },

  /* ================= BAGIAN 1 ================= */
  "bab-1": {
    hero: "feelings", tone: "rose",
    art: { "1.1": "angry", "1.2": "tantrum", "1.3": "calmhug", "1.4": "breathe", "1.5": "scared", "1.6": "calmcorner", "1.7": "tiredmom" },
    spots: {
      "1.1": [{ at: "awal", art: "feelings", tone: "gold" }],
      "1.4": [{ at: "akhir", info: "napasBalon", caption: "Napas balon: latih saat ananda tenang, supaya ia ingat caranya saat marah." }],
      "1.6": [{ at: "awal", art: "routine", tone: "sage" }],
    },
    flows: {
      "Tetap tenang. Tarik napas dalam": ["calm", "hold", "distract", "safe"],
      "Sebut perasaannya": ["talk", "respect", "chat", "hugheart"],
      "Jangan meremehkan": ["talk", "near", "stairs", "pray"],
    },
  },

  "bab-2": {
    hero: "dressing", tone: "gold",
    art: { "2.1": "backpackkid", "2.2": "routine", "2.3": "toothbrush", "2.4": "chores", "2.5": "highfive", "2.6": "spill" },
    spots: {
      "2.3": [{ at: "awal", art: "dressing", tone: "rose" }],
      "2.4": [{ at: "awal", art: "starchart", tone: "cream" }],
    },
    flows: { "Pilih satu kemampuan": ["one", "look", "play", "routine", "praise", "star"] },
  },

  "bab-3": {
    hero: "prayerkid", tone: "sage",
    art: { "3.1": "momkid", "3.2": "nature", "3.3": "duaHands", "3.4": "bodysafe", "3.5": "highfive", "3.6": "secret", "3.7": "tellmom" },
    spots: {
      "3.3": [{ at: "awal", art: "quran", tone: "gold" }],
      "3.5": [{ at: "akhir", info: "sentuhan", caption: "Empat jenis sentuhan dan yang diajarkan kepada ananda." }],
      "3.6": [{ at: "akhir", info: "rahasia", caption: "Rahasia baik, rahasia buruk, dan tiga orang dewasa terpercaya." }],
    },
    flows: {
      "Doa sebelum dan sesudah makan": ["spoon", "moon", "home", "bag", "book"],
      "“Jangan! Itu bagian pribadiku": ["stop", "door", "talk"],
      "Tetap tenang. Tarik napas. R": ["calm", "look", "hugheart", "smile", "shield"],
    },
  },

  "bab-4": {
    hero: "tablet", tone: "cream",
    art: { "4.1": "watchtogether", "4.2": "nophone", "4.3": "reading", "4.4": "familykids", "4.5": "gamepad", "4.6": "crayon" },
    spots: {
      "4.1": [{ at: "akhir", info: "layarPrasekolah", caption: "Patokan untuk usia prasekolah: paling lama 1 jam sehari, didampingi, kontennya dipilih." }],
      "4.2": [{ at: "awal", art: "outdoor", tone: "rose" }],
    },
    flows: {
      "Tidak ada layar saat makan": ["table", "crib", "moon", "noscreen"],
      "Sepakati di awal": ["chat", "timer", "clock", "play", "calm"],
    },
  },

  "bab-5": {
    hero: "schoolgate", tone: "sage",
    art: { "5.1": "backpackkid", "5.2": "calendar", "5.3": "growchart", "5.4": "abc", "5.5": "schoolgate", "5.6": "cryingate" },
    spots: {
      "5.2": [{ at: "awal", info: "usiaSD", caption: "Hitung usia ananda pada 1 Juli tahun rencana masuk SD." }],
      "5.4": [{ at: "awal", art: "reading", tone: "gold" }],
    },
    flows: {
      "Lihat enam kemampuan fondasi": ["list", "teacher", "dress", "clock", "wait"],
      "Geser jam tidur": ["moon", "school", "bag", "play", "book", "hugheart"],
    },
  },

  "bab-6": {
    hero: "lunchbox", tone: "gold",
    art: { "6.1": "plate", "6.2": "fruit", "6.3": "lunchbox", "6.4": "sleepkid", "6.5": "running", "6.6": "growchart" },
    spots: {
      "6.1": [{ at: "awal", info: "isiPiringku", caption: "Isi Piringku: separuh sayur dan buah, separuh makanan pokok dan lauk." }],
      "6.4": [{ at: "akhir", info: "tidurAnak", caption: "Kebutuhan tidur per hari, termasuk tidur siang." }],
      "6.5": [{ at: "awal", info: "gerak", caption: "Anjuran WHO untuk usia 3–4 tahun." }],
    },
    flows: {
      "Tawarkan makanan baru": ["repeat", "small", "family", "split", "nomouth", "noscreen", "wait"],
      "Timbang dan ukur": ["scale", "note", "smile", "shield"],
    },
  },

  /* ================= BAGIAN 2 ================= */
  "bab-7": {
    hero: "backpackkid", tone: "sage",
    art: { "7.1": "schoolgate", "7.2": "cryingate", "7.3": "teacher", "7.4": "desk", "7.5": "homework" },
    spots: {
      "7.2": [{ at: "awal", art: "momkid", tone: "cream" }],
      "7.4": [{ at: "awal", art: "starchart", tone: "gold" }],
    },
    flows: {
      "Cari tahu penyebabnya": ["talk", "nurse", "school", "routine", "teacher", "praise"],
      "Dampingi, jangan kerjakan": ["near", "split", "noscreen", "again", "praise", "teacher"],
    },
  },

  "bab-8": {
    hero: "friends", tone: "cream",
    art: { "8.1": "kids", "8.2": "highfive", "8.3": "quarrel", "8.4": "bystander", "8.5": "siblings", "8.6": "referee" },
    spots: {
      "8.3": [{ at: "akhir", info: "konflikBully", caption: "Beda konflik biasa dan perundungan." }],
      "8.5": [{ at: "awal", art: "familykids", tone: "rose" }],
    },
    flows: {
      "Latih cara memulai": ["chat", "play", "home", "star", "respect"],
      "Dengarkan dulu sampai selesai": ["talk", "hugheart", "list", "wait", "stop"],
    },
  },

  "bab-9": {
    hero: "gamingkid", tone: "rose",
    art: { "9.1": "tablet", "9.2": "wifishield", "9.3": "lockphone", "9.4": "gamepad", "9.5": "stophand", "9.6": "lockphone" },
    spots: {
      "9.1": [{ at: "awal", art: "outdoor", tone: "gold" }],
      "9.2": [{ at: "akhir", info: "ppTunas", caption: "PP Tunas: akun media sosial sendiri belum waktunya untuk usia 7–10 tahun." }],
    },
    flows: {
      "Apakah ananda benar-benar": ["phone", "list", "smile", "talk", "near"],
      "Jangan memberikan data pribadi": ["lock", "noscreen", "stop", "look", "talk"],
    },
  },

  "bab-10": {
    hero: "homeshield", tone: "sage",
    art: { "10.1": "alone", "10.2": "secret", "10.3": "tellmom", "10.4": "quarrel", "10.5": "standup", "10.6": "bodysafe", "10.7": "outdoor", "10.8": "reportcall" },
    spots: {
      "10.1": [{ at: "akhir", info: "empatBentuk", caption: "Empat bentuk perundungan." }],
      "10.8": [{ at: "akhir", info: "melapor", caption: "Simpan nomor-nomor ini. Nomor layanan perlu dicek ulang secara berkala." }],
    },
    flows: {
      "Disengaja": ["target", "repeat", "down"],
      "Dengarkan dengan tenang": ["talk", "hugheart", "stop", "note", "school", "noscreen", "report", "star"],
      "Tetap tenang dan dengarkan": ["calm", "talk", "list", "look", "school"],
      "Hafalkan informasi penting": ["phone", "lock", "stop", "home", "near"],
    },
  },

  "bab-11": {
    hero: "dadprayer", tone: "gold",
    art: { "11.1": "prayerkid", "11.2": "mosque", "11.3": "kindness", "11.4": "calmhug", "11.5": "quran", "11.6": "puasa", "11.7": "kindness" },
    spots: {
      "11.3": [{ at: "awal", art: "starchart", tone: "rose" }],
      "11.5": [{ at: "awal", art: "rehal", tone: "sage" }],
    },
    flows: {
      "Jadilah teladan": ["family", "pray", "bag", "praise", "list", "heart"],
      "Mulai dengan setengah hari": ["split", "moon", "play", "star", "nurse"],
    },
  },

  "bab-12": {
    hero: "growing", tone: "cream",
    art: { "12.1": "growchart", "12.2": "mirror", "12.3": "talkdaughter", "12.4": "prayerkid", "12.5": "kitpuber", "12.6": "hero" },
    spots: {
      "12.1": [{ at: "akhir", info: "pubertas", caption: "Usia umum mulai pubertas. Obrolan sebaiknya dimulai sebelum perubahan terjadi." }],
      "12.3": [{ at: "awal", art: "momkid", tone: "sage" }],
    },
    flows: { "Mulai lebih awal": ["calendar", "book", "talk", "smile", "family", "respect"] },
  },

  "penutup": {
    hero: "familykids", tone: "rose",
    art: { "Untuk perjalanan berikutnya": "growing", "Terima kasih, Bunda": "heartmail" },
    flows: { "Allah menyayanginya": ["heart", "hugheart", "home"] },
  },

  "lampiran": {
    hero: "bookshelf", tone: "sage",
    art: {
      "Lampiran A. Ringkasan alat dan checklist per fase": "clipboard",
      "Lampiran B. Catatan tonggak perkembangan 4–10 tahun": "growchart",
      "Lampiran C. Imunisasi usia sekolah dan kontrol rutin": "vaccine",
      "Lampiran D. Nomor penting dan kontak keluarga": "phonecall",
      "Lampiran E. Sumber rujukan per bab": "bookshelf",
    },
  },

  /* ================= MINIBOOK: ANANDA DAN GAWAI ================= */
  "gawai": {
    hero: "tablet", tone: "sage",
    art: { "Apa isi minibook ini": "familyplan" },
    spots: { "Halaman awal": [{ at: "awal", art: "watchtogether", tone: "gold" }] },
  },
  "gawai-1": {
    hero: "watchtogether", tone: "cream",
    art: { "1.1": "tablet", "1.2": "reading", "1.3": "outdoor", "1.4": "wifishield", "1.5": "lockphone", "1.6": "gamingkid" },
    spots: {
      "1.1": [{ at: "awal", info: "layarUsia", caption: "Batas waktu layar hiburan per hari." }],
      "1.4": [{ at: "akhir", info: "ppTunas", caption: "PP Tunas: anak 4–10 tahun belum boleh memiliki akun media sosial." }],
      "1.3": [{ at: "awal", art: "sleepkid", tone: "sage" }],
    },
    flows: { "Kontennya berkualitas": ["star", "near", "chat"] },
  },
  "gawai-2": {
    hero: "familyplan", tone: "gold",
    art: { "2.1": "familykids", "2.2": "familyplan", "2.3": "momkid", "2.4": "tablet", "2.5": "outdoor" },
    spots: { "2.3": [{ at: "awal", art: "starchart", tone: "rose" }] },
    flows: {
      "Aturannya jelas": ["list", "respect", "smile", "family"],
      "Pilih waktu yang tenang": ["calm", "chat", "talk", "list", "note", "family", "home", "calendar"],
      "Beri peringatan sebelum waktu": ["clock", "wait", "timer", "hugheart", "hold", "praise", "family"],
    },
  },
  "gawai-3": {
    hero: "gamingkid", tone: "rose",
    art: { "3.1": "stophand", "3.2": "gamepad", "3.3": "tablet", "3.4": "lockphone", "3.5": "meanchat", "3.6": "wifishield" },
    spots: { "3.1": [{ at: "akhir", info: "empatRisiko", caption: "Empat jenis risiko digital. Risiko kontak termasuk yang paling berbahaya." }] },
    flows: {
      "Label usia": ["age", "chat", "lock", "game", "look"],
      "Gunakan aplikasi atau mode": ["shield", "stop", "list", "eye", "near"],
      "Rahasiakan data pribadi": ["lock", "look", "talk", "stop", "hugheart"],
    },
  },
  "gawai-4": {
    hero: "wifishield", tone: "sage",
    art: { "4.1": "homeshield", "4.2": "lockphone", "4.3": "tablet", "4.4": "lockphone", "4.5": "wifishield", "4.6": "clipboard", "4.7": "familyplan" },
    spots: { "4.1": [{ at: "akhir", info: "pagarDigital", caption: "Pagar digital berlapis: lapisan rumah adalah yang paling penting." }] },
    flows: {
      "Buat akun khusus anak": ["age", "family", "lock", "repeat"],
      "Atur batas waktu harian": ["timer", "moon", "clock", "book"],
      "Aktifkan “minta izin": ["lock", "age", "check", "nogift"],
      "Video:": ["shield", "game", "look", "home", "hide"],
      "Jelaskan alasannya": ["talk", "list", "stairs", "family"],
    },
  },
  "gawai-5": {
    hero: "outdoor", tone: "gold",
    art: { "5.1": "gamingkid", "5.2": "angry", "5.3": "familyplan", "5.4": "outdoor", "5.5": "tellmom" },
    spots: { "5.1": [{ at: "akhir", info: "gameCiri", caption: "Sebagian besar anak yang “nempel” gawai mengalami kebiasaan berlebihan, bukan gangguan." }] },
    flows: {
      "Mulai dari diri sendiri": ["family", "note", "chat", "down", "clock", "play", "timer", "calm", "star"],
    },
  },

  /* ================= MINIBOOK: AYAH ================= */
  "ayah": {
    hero: "dadson", tone: "sage",
    art: { "Apa isi minibook ini": "dadread" },
    spots: { "Halaman awal": [{ at: "awal", art: "daddaughter", tone: "gold" }] },
  },
  "ayah-1": {
    hero: "dadbike", tone: "sage",
    art: { "1.1": "dadread", "1.2": "familykids", "1.3": "dadprayer", "1.4": "dadson", "1.5": "dadcall" },
    spots: { "1.2": [{ at: "awal", info: "fatherless", caption: "Fatherless bisa terjadi walau Ayah tinggal serumah." }] },
    flows: { "Jadwalkan panggilan video": ["phone", "chat", "talk", "hugheart", "family"] },
  },
  "ayah-2": {
    hero: "dadprayer", tone: "gold",
    art: { "2.1": "dadson", "2.2": "quran", "2.3": "talk", "2.4": "hero" },
    spots: { "2.3": [{ at: "awal", art: "tearsok", tone: "cream" }] },
    flows: { "Berhenti sejenak": ["calm", "sit", "wait", "talk"] },
  },
  "ayah-3": {
    hero: "daddaughter", tone: "cream",
    art: { "3.1": "daddaughter", "3.2": "dadread", "3.3": "bodysafe", "3.4": "growing" },
    spots: { "3.2": [{ at: "awal", art: "dadcook", tone: "rose" }] },
    flows: { "Hadir dan memberi perhatian": ["look", "praise", "talk", "star", "safe", "respect"] },
  },
  "ayah-4": {
    hero: "dadson", tone: "rose",
    art: { "4.1": "hero", "4.2": "chores", "4.3": "tearsok", "4.4": "dadbike", "4.5": "growing" },
    flows: { "Beri tugas rumah sesuai usia": ["list", "near", "again", "praise", "hugheart"] },
  },
  "ayah-5": {
    hero: "dadcall", tone: "gold",
    art: { "5.1": "dadread", "5.2": "sleepkid", "5.3": "dadcook", "5.4": "weekend", "5.5": "familykids" },
    spots: { "5.1": [{ at: "akhir", info: "tibaDiRumah", caption: "Saat tiba di rumah: lima menit untuk Ayah, sepuluh menit pertama untuk anak." }] },
    flows: {
      "Singkat:": ["clock", "calendar", "hugheart"],
      "Sepakati “waktu keluarga": ["calendar", "play", "moon", "noscreen"],
    },
  },

  /* ================= MINIBOOK: BULLYING ================= */
  "bullying": {
    hero: "homeshield", tone: "rose",
    art: { "Apa isi minibook ini": "friends" },
    spots: { "Halaman awal": [{ at: "awal", art: "empathy", tone: "sage" }] },
  },
  "bullying-1": {
    hero: "alone", tone: "sage",
    art: { "1.1": "bystander", "1.2": "quarrel", "1.3": "meanchat", "1.4": "alone", "1.5": "secret" },
    flows: {
      "Disengaja": ["target", "repeat", "down"],
      "Fisik:": ["stop", "talk", "friends", "phone"],
    },
  },
  "bullying-2": {
    hero: "schoolgate", tone: "gold",
    art: { "2.1": "kids", "2.2": "schoolgate", "2.3": "bystander", "2.4": "teacher", "2.5": "teacher" },
    spots: {
      "2.1": [{ at: "akhir", info: "seberapaSering", caption: "Angka yang tercatat. Yang tidak dilaporkan jauh lebih banyak." }],
      "2.3": [{ at: "akhir", info: "tigaPeran", caption: "Penonton punya kekuatan besar untuk menghentikan perundungan." }],
    },
    flows: {
      "Kepala sekolah bertanggung": ["school", "chat", "list", "report", "home"],
      "Kenali wali kelas": ["teacher", "note", "list", "calendar"],
    },
  },
  "bullying-3": {
    hero: "siblings", tone: "cream",
    art: { "3.1": "quarrel", "3.2": "siblings", "3.3": "familykids", "3.4": "tiredmom", "3.5": "schoolgate" },
    flows: { "Lindungi ananda di tempat": ["shield", "talk", "family", "hugheart"] },
  },
  "bullying-4": {
    hero: "letter", tone: "rose",
    art: { "4.1": "cryingate", "4.2": "angry", "4.3": "alone", "4.4": "kids", "4.5": "meanchat", "4.6": "bystander", "4.7": "homeshield" },
    flows: { "Anak jarang bercerita": ["look", "repeat", "friends", "home"] },
  },
  "bullying-5": {
    hero: "tellmom", tone: "sage",
    art: { "5.1": "breathe", "5.2": "tellmom", "5.3": "quarrel", "5.4": "standup", "5.5": "teacher", "5.6": "reportcall" },
    flows: {
      "Dengarkan sampai selesai": ["talk", "respect", "safe", "note", "school", "stop", "hugheart", "calendar"],
      "Dengarkan versi ananda": ["talk", "words", "hugheart", "respect", "hold", "look", "school", "home"],
      "Puji kepeduliannya": ["praise", "friends"],
      "Bantu menyampaikan": ["school", "safe"],
      "Minta waktu bertemu": ["calendar", "note", "list", "lock", "proof"],
    },
  },
  "bullying-6": {
    hero: "homeshield", tone: "gold",
    art: { "6.1": "tellmom", "6.2": "empathy", "6.3": "stophand", "6.4": "friends", "6.5": "familykids" },
    flows: {
      "Sediakan waktu ngobrol": ["clock", "chat", "talk", "smile"],
      "Latih kalimat tegas": ["stop", "near", "report", "safe"],
    },
  },
};
