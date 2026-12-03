/*
 * TATA LETAK MAJALAH — Mom To Be Kit · Teman Ummi
 * ------------------------------------------------------------------
 * hero      : ilustrasi pembuka bab   (nama motif, lihat daftar di bawah)
 * tone      : warna latar ilustrasi   rose | sage | gold | cream
 * art       : ilustrasi per subbab    { "5.1": "fruit", ... }
 * quotes    : kutipan pilihan (pull quote) per subbab. Teks harus PERSIS ada di naskah.
 *             Pakai "0" untuk bagian pembuka bab, atau judul bagian untuk bagian tanpa nomor.
 *
 * Mengganti dengan gambar sendiri: taruh file di content/images/ dengan nama
 *   bab-4.jpg     → gambar pembuka Bab 4
 *   bab-4-1.jpg   → gambar subbab 4.1
 * (jpg, png, webp, atau svg; usahakan < 300 KB per gambar). Gambar sendiri otomatis menggantikan ilustrasi.
 *
 * Motif yang tersedia:
 *   khusus kehamilan: testpack bump fruit ultrasound moon footprints onesie sneaker
 *   umum: heartbeat shield mirror coins battery report teacup notebook cloud plant balloon book house cake
 *   boat ring lantern mountain map envelope glass traffic tree river fence bridge fireworks fridge suitcase
 *   envelopes scale basket tire certificate beads stethoscope cap doors puzzle ticket bento contract tag film
 *   gift palette chat star stage calendar music clipboard pouch phone keys pillows wallet waves bug tv pen
 */
window.BOOK_LAYOUT = {
  // Bagian tanpa nomor (mis. di Pembuka) memakai judul bagian sebagai kunci.
  "pembuka": {
    hero: "envelope", tone: "rose",
    art: { "Cara Memakai Ebook Ini": "music", "Peta Perjalanan": "map" },
    quotes: {
      "Surat dari Ummi": "anggap saja panggilan \"Bun\" ini sebagai doa dari Ummi.",
      "Cara Memakai Ebook Ini": "Kehamilan itu berjalan minggu demi minggu, Bun. Bacanya juga boleh pelan-pelan.",
      "Peta Perjalanan": "Kamu tidak bisa mempercepat kurirnya.",
    },
  },
  "bab-1": {
    hero: "house", tone: "rose",
    art: { "1.1": "clipboard", "1.2": "calendar", "1.3": "coins", "1.4": "chat" },
    quotes: {
      "0": "kehamilan yang paling tenang biasanya datang ke rumah tangga yang sudah kompak lebih dulu.",
      "1.1": "Dia hanya belum pernah diberi tahu bahwa di rumah kami, handuk itu tugasnya.",
      "1.2": "Rencana yang baik adalah rencana yang tetap lapang kalau hasilnya berbeda.",
      "1.3": "Yang membuat tenang bukan jumlah uangnya, tapi tahu bahwa semuanya sudah disiapkan sejak jauh hari.",
      "1.4": "Ingatlah rasanya hari ini.",
    },
  },
  "bab-2": {
    hero: "doors", tone: "sage",
    art: { "2.1": "lantern", "2.2": "waves", "2.3": "traffic", "2.4": "puzzle", "2.5": "plant" },
    quotes: {
      "2.1": "Jadi doa ini sudah menjadi doa untuk si kecil, bahkan sebelum ia ada.",
      "2.2": "jawabannya jauh lebih ringan dari yang Ummi kira.",
      "2.3": "Rambunya tidak banyak, Bun, dan semuanya demi menjaga kebaikan kita sendiri.",
      "2.4": "Tidak ada pakaian yang hanya nyaman untuk satu orang.",
      "2.5": "Yang memalukan bagimu adalah pekerjaan sehari-hari bagi mereka.",
    },
  },
  "bab-3": {
    hero: "star", tone: "gold",
    art: { "3.1": "ticket", "3.2": "basket", "3.3": "stethoscope", "3.4": "clipboard", "3.5": "moon", "3.6": "cloud" },
    quotes: {
      "0": "Ikhtiar adalah bagian kita, hasilnya bagian Allah.",
      "3.1": "Yang paling aman adalah sudah menunggu di peron beberapa hari sebelumnya.",
      "3.2": "persiapannya perlu dimulai sebelum dua garis muncul.",
      "3.3": "Bukan karena mobilnya rusak, tapi supaya perjalanan panjang berjalan aman dan tidak ada kejutan di tengah jalan.",
      "3.4": "Jadi kalau baru beberapa bulan mencoba dan belum hamil, itu masih sangat wajar, Bun.",
      "3.5": "doa adalah cara kita menyerahkan hasilnya kepada Yang Maha Memberi.",
      "3.6": "Sedih tidak bertentangan dengan sabar.",
    },
  },
  "bab-4": {
    hero: "testpack", tone: "rose",
    art: { "4.1": "glass", "4.2": "calendar", "4.3": "mountain", "4.4": "book", "4.5": "ticket", "4.6": "cake" },
    quotes: {
      "0": "Kamu tidak perlu langsung belanja perlengkapan bayi atau memilih nama.",
      "4.1": "Test pack hanya bisa menjawab satu pertanyaan: apakah ada hormon kehamilan.",
      "4.2": "HPL adalah perkiraan, Bun, bukan jadwal yang pasti.",
      "4.3": "Kamu sedang memilih \"pemandu\" untuk sembilan bulan ke depan.",
      "4.4": "Ummi ingin kamu memperlakukannya seperti paspor",
      "4.5": "Ibaratnya, tiket sudah dibeli.",
      "4.6": "Tidak ada aturan baku tentang kapan harus mengabarkan, Bun.",
    },
  },
  "bab-5": {
    hero: "fruit", tone: "sage",
    art: { "5.1": "plant", "5.2": "boat", "5.3": "bento", "5.4": "ultrasound" },
    quotes: {
      "0": "Tubuhmu sedang membangun sesuatu yang luar biasa.",
      "5.1": "sejak di dalam rahim, si kecil sudah berada dalam penjagaan dan catatan Allah.",
      "5.2": "Jadi ada ujungnya, Bun.",
      "5.3": "Sebagian besar makanan sehari-hari tetap aman.",
      "5.4": "Momen ini terlalu indah untuk diceritakan ulang.",
    },
  },
  "bab-6": {
    hero: "bump", tone: "gold",
    art: { "6.1": "footprints", "6.2": "report", "6.3": "sneaker", "6.4": "scale", "6.5": "suitcase" },
    quotes: {
      "0": "Setiap kehamilan berjalan dengan iramanya sendiri.",
      "6.1": "Jadi kalau temanmu sudah merasakannya di minggu ke-17 dan kamu belum, tidak perlu cemas.",
      "6.2": "Tujuannya memastikan semua berjalan baik, dan menemukan hal yang perlu ditangani sedini mungkin.",
      "6.3": "Yang paling penting adalah posisimu saat mulai tidur, termasuk saat tidur siang.",
      "6.4": "Yang ia butuhkan adalah makanan yang bergizi, bukan porsi yang dilipatgandakan.",
      "6.5": "kali ini kamu perlu berhenti di lebih banyak rest area.",
    },
  },
  "bab-7": {
    hero: "lantern", tone: "cream",
    art: { "7.1": "onesie", "7.2": "envelopes", "7.3": "house", "7.4": "stage", "7.5": "waves" },
    quotes: {
      "0": "hari pertemuan dengan si kecil makin dekat.",
      "7.1": "Suara ayahnya pun akan menjadi suara yang ia kenal saat lahir nanti.",
      "7.2": "Kamu tidak akan dianggap merepotkan.",
      "7.3": "Semua orang lelah, tapi juga tahu bahwa semua ini sementara.",
      "7.4": "Rahimmu juga melakukan gladi resik, Bun.",
      "7.5": "Allah tidak membiarkan hamba-Nya sendirian.",
    },
  },
  "bab-8": {
    hero: "moon", tone: "sage",
    art: { "8.1": "cloud", "8.2": "map", "8.3": "lantern", "8.4": "pillows", "8.5": "book", "8.6": "chat" },
    quotes: {
      "0": "Tapi hati juga perlu diisi, Bun, dan sering kali justru hati yang lebih dulu kehabisan daya.",
      "8.1": "Perasaan-perasaan ini tidak membuatmu menjadi ibu yang buruk, dan bukan tanda kurang bersyukur.",
      "8.2": "Islam memberi \"rute lain\" supaya kita tetap sampai pada Allah.",
      "8.3": "Memakainya bukan tanda iman yang lemah.",
      "8.4": "Yang penting, kalian saling bicara, seperti di subbab 2.4.",
      "8.5": "Ummi hanya ingin kamu tahu mana yang dalilnya jelas, supaya kamu bisa mendahulukannya.",
      "8.6": "Pesan yang terdengar meyakinkan belum tentu benar.",
    },
  },
  "bab-9": {
    hero: "traffic", tone: "cream",
    art: { "9.1": "heartbeat", "9.2": "phone", "9.3": "map" },
    quotes: {
      "0": "Ummi berdoa kamu tidak pernah membutuhkannya.",
      "9.1": "Jangan merasa malu kalau ternyata keluhanmu bukan apa-apa.",
      "9.2": "Dan kalau kamu ragu masuk kategori mana, pilih yang lebih waspada.",
      "9.3": "Semua diputuskan saat tenang, supaya tidak perlu diputuskan saat panik.",
    },
  },
  "bab-10": {
    hero: "suitcase", tone: "gold",
    art: { "10.1": "doors", "10.2": "clipboard", "10.3": "suitcase", "10.4": "footprints", "10.5": "onesie" },
    quotes: {
      "0": "Persiapan yang baik bukan supaya semuanya berjalan persis seperti rencana, melainkan supaya kamu tetap tenang ketika rencana berubah.",
      "10.1": "Yang terpenting adalah kamu dan si kecil selamat.",
      "10.2": "Ini bukan daftar tuntutan, tapi alat untuk berkomunikasi.",
      "10.3": "Saat hari H, kamu mungkin tidak sempat mencarinya sendiri.",
      "10.4": "Jadi mari kita jalani hari H itu sekarang, langkah demi langkah, di atas kertas.",
      "10.5": "Lelah persalinan seakan hilang begitu saja.",
    },
  },
  "bab-11": {
    hero: "onesie", tone: "rose",
    art: { "11.1": "basket", "11.2": "house", "11.3": "tag", "11.4": "certificate", "11.5": "bridge" },
    quotes: {
      "0": "Ia butuh tempat yang aman, tubuh yang hangat, ASI, dan orang tua yang menyayanginya.",
      "11.1": "Beli yang benar-benar dibutuhkan di bulan pertama.",
      "11.2": "Dari semua persiapan kamar, inilah yang paling penting.",
      "11.3": "Karena itu nama sering disebut sebagai doa: setiap kali dipanggil, maknanya ikut disebut.",
      "11.4": "Yang pertama adalah syukur kepada Allah melalui aqiqah.",
      "11.5": "Jalan setapak di depan masih panjang, dan kamu tidak perlu melewatinya sendirian.",
    },
  },
  "penutup": {
    hero: "plant", tone: "sage",
    art: { "Menengok ke Belakang": "footprints", "Titipan dari Ummi": "envelope", "Teman Perjalanan Lainnya di Dalam Kit": "gift", "Doa untuk Keluarga Kecilmu": "moon" },
    quotes: {
      "0": "Ini halaman terakhir buku ini. Tapi untukmu, ini justru awal dari hari pertama sebagai ibu.",
      "Menengok ke Belakang": "Buku ini memang dibuat untuk dibuka kembali kapan pun kamu butuh.",
    },
  },
  "lampiran": {
    hero: "book", tone: "cream",
    art: {
      "Lampiran A: Kamus Istilah Kehamilan": "book",
      "Lampiran B: Pertanyaan untuk Dibawa Saat Kontrol": "clipboard",
      "Lampiran C: Checklist Tanda Bahaya Lengkap": "heartbeat",
      "Lampiran D: Kumpulan Doa": "lantern",
      "Lampiran E: Ketika Kehamilan Tidak Berjalan Sesuai Harapan": "cloud",
    },
    quotes: {
      "Lampiran B: Pertanyaan untuk Dibawa Saat Kontrol": "Tidak ada pertanyaan yang terlalu sepele.",
      "Lampiran E: Ketika Kehamilan Tidak Berjalan Sesuai Harapan": "Sabar tidak berarti tidak boleh menangis.",
    },
  },
  "untuk-ayah": {
    hero: "keys", tone: "cream",
    art: {
      "Bagian 1: Sebelum Dua Garis — Persiapan Calon Ayah": "sneaker",
      "Bagian 2: Sembilan Bulan di Sisinya — Mendampingi Istri Hamil": "bump",
      "Bagian 3: Penjaga Gawang — Tanda Bahaya dan Saat Darurat": "shield",
      "Bagian 4: Kru di Pinggir Lintasan — Tanda Persalinan dan Tugas Pendamping": "suitcase",
      "Bagian 5: Empat Puluh Hari Pertama — Menyambut Si Kecil": "moon",
      "Bagian 6: Menjadi Ayah dalam Tuntunan Islam": "lantern",
      "Penutup: Kunci Rumah yang Baru": "keys",
    },
    quotes: {
      "Pembuka: Surat dari Ummi untuk Para Suami": "Istrimu tidak butuh penonton. Ia butuh orang di pinggir lapangan.",
      "Bagian 1: Sebelum Dua Garis — Persiapan Calon Ayah": "Satu kebiasaan yang benar-benar berubah lebih berarti daripada lima janji yang berhenti di minggu kedua.",
      "Bagian 2: Sembilan Bulan di Sisinya — Mendampingi Istri Hamil": "Tapi kamu bisa membuat sembilan bulan itu terasa tidak dijalani sendirian.",
      "Bagian 3: Penjaga Gawang — Tanda Bahaya dan Saat Darurat": "Bila ragu, berangkat.",
      "Bagian 4: Kru di Pinggir Lintasan — Tanda Persalinan dan Tugas Pendamping": "Ia membutuhkan suami yang hadir.",
      "Bagian 5: Empat Puluh Hari Pertama — Menyambut Si Kecil": "Rumah dengan bayi baru lahir juga butuh jadwal ronda.",
      "Bagian 6: Menjadi Ayah dalam Tuntunan Islam": "Cukup menjadi ayah yang hadir",
      "Penutup: Kunci Rumah yang Baru": "Yang Ummi ingat adalah tangannya yang tidak pernah lepas.",
    },
  },
};
