/*
 * TATA LETAK MAJALAH — Mom & Baby Kit · Teman Ummi
 * ------------------------------------------------------------------
 * hero    : ilustrasi pembuka bab (nama motif)
 * tone    : warna latar ilustrasi   rose (lavender) | sage (biru kabut) | gold (sampanye) | cream (aprikot)
 * art     : ilustrasi di kepala subbab   { "2.1": "bath", ... }  (bagian tanpa nomor: pakai judulnya)
 * quotes  : kutipan pilihan per subbab. Teks harus PERSIS ada di naskah ("0" = pembuka bab).
 * spots   : ilustrasi/infografis SISIPAN di tengah teks, per subbab:
 *             { at: "teks", art: "motif" | info: "nama-infografis", caption: "…", side: "left|right" }
 *           `at` = sisipkan setelah paragraf/daftar/tabel yang memuat teks itu, atau setelah judul
 *           ### yang sama persis. "awal" = sebelum paragraf pertama, "akhir" = di akhir subbab.
 *           `art` tampil kecil mengapung di samping teks; `info` tampil selebar kolom.
 * flows   : ikon untuk alur langkah (daftar bernomor), dikunci dengan awal teks langkah pertama.
 *
 * Mengganti dengan gambar sendiri: taruh file di content/images/ (bab-4.jpg = pembuka Bab 4,
 * bab-4-1.jpg = subbab 4.1). Gambar sendiri otomatis menggantikan ilustrasi.
 *
 * Motif ilustrasi (src/illustrations.js + src/illus-baby.js):
 *   mombaby baby homebaby hug dad family grandparents ummi letter heartmail bath cord diaper lotion
 *   nails sunbaby onesie bag nursing bottle milkbag pump crib moonbaby mobile clock sleepbag cry shh
 *   burp vaccine thermo tissue oralit firstaid seizure ruler babyscale chart steps footprints safehome
 *   plug gate carseat choke stairs bowl plate spoon protein fruit highchair weaning blocks rattle
 *   reading music ball crayon screen nophone potty tantrum calmhug rehal prayer mosque duaHands
 *   kindness selfcare flower talk phonecall balance circle daycare cake3 school myth toolkit bookshelf
 *   (+ motif lama: teacup notebook cloud plant book house calendar clipboard phone pillows heartbeat shield …)
 * Infografis (src/infographics.js):
 *   tigaCukup ritme24 taliPusat warnaTinja bayiKuning lambung tandaLapar posisiMenyusui asiCukup
 *   simpanASIP jamTidur tidurAman rutinTidur cekTangis sendawa demam dehidrasi garisTumbuh
 *   jalanStunting tersedakBayi tersedakAnak teksturMPASI piringMPASI makananBaru tahapSapih
 *   layarUsia babyBlues lingkaranDukungan
 */
window.BOOK_LAYOUT = {
  "pembuka": {
    hero: "mombaby", tone: "rose",
    art: { "Apa isi buku ini?": "bookshelf", "Cara memakai buku ini": "phone", "Peta perjalanan Bunda": "footprints", "Peta isi Mom & Baby Kit": "map" },
    spots: {
      "Halaman awal": [{ at: "awal", art: "family", tone: "rose" }],
      "Apa isi buku ini?": [{ at: "awal", art: "reading", tone: "gold" }],
    },
    flows: { "Cek usia si kecil": ["age", "book", "tools", "again"] },
  },

  "bab-1": {
    hero: "homebaby", tone: "rose",
    art: { "1.1": "moonbaby", "1.2": "bag", "1.3": "clock", "1.4": "calendar", "1.5": "phonecall" },
    quotes: { "0": "Hampir semua ibu baru mengalami momen “terus sekarang apa?” ini." },
    spots: {
      "0": [{ at: "Cukup tiga hal", info: "tigaCukup", caption: "Tiga hal yang cukup di 40 hari pertama." }],
      "1.1": [{ at: "awal", art: "selfcare", tone: "cream" }],
      "1.2": [{ at: "awal", art: "onesie", tone: "sage" }],
      "1.3": [{ at: "awal", info: "ritme24", caption: "Gambaran ritme si kecil di minggu-minggu pertama." }],
      "1.5": [{ at: "awal", art: "grandparents", tone: "gold" }],
    },
  },

  "bab-2": {
    hero: "bath", tone: "sage",
    art: { "2.1": "bath", "2.2": "cord", "2.3": "diaper", "2.4": "lotion", "2.5": "diaper", "2.6": "sunbaby", "2.7": "nails" },
    quotes: { "0": "tangan Bunda akan makin terampil setiap hari." },
    spots: {
      "2.2": [{ at: "akhir", info: "taliPusat", caption: "Rumus merawat tali pusat." }],
      "2.4": [{ at: "awal", art: "baby", tone: "cream" }],
      "2.5": [{ at: "akhir", info: "warnaTinja", caption: "Kartu warna tinja: dua warna terakhir berarti segera ke dokter." }],
      "2.6": [{ at: "Segera periksakan si kecil jika", info: "bayiKuning", caption: "Kuning menyebar dari wajah ke bawah. Makin jauh, makin perlu diperiksakan." }],
      "2.7": [{ at: "awal", art: "tissue", tone: "gold" }],
    },
    flows: { "Cuci tangan": ["wash", "eye", "face", "cordcare", "soap", "towel", "dress"] },
  },

  "bab-3": {
    hero: "nursing", tone: "rose",
    art: { "3.1": "nursing", "3.2": "mombaby", "3.3": "clock", "3.4": "diaper", "3.5": "calmhug", "3.6": "milkbag" },
    quotes: { "0": "Bunda dan si kecil sama-sama sedang belajar." },
    spots: {
      "3.1": [{ at: "kelereng", info: "lambung", caption: "Kolostrum sedikit, tapi cukup untuk lambung sekecil ini." }],
      "3.2": [{ at: "Pilih posisi yang paling nyaman", info: "posisiMenyusui", caption: "Empat posisi menyusui. Pilih yang paling nyaman untuk Bunda dan si kecil." }],
      "3.3": [{ at: "awal", info: "tandaLapar", caption: "Susui saat tanda lapar awal muncul, sebelum ia menangis." }],
      "3.4": [{ at: "akhir", info: "asiCukup", caption: "Popok basah adalah petunjuk paling mudah bahwa ASI cukup." }],
      "3.6": [{ at: "awal", art: "pump", tone: "sage" }, { at: "Berapa lama ASIP bisa disimpan?", info: "simpanASIP", caption: "Makin dingin tempatnya, makin lama ASIP bisa disimpan." }],
    },
    flows: { "Duduk atau berbaring": ["sit", "belly", "nose", "mouth", "bring"] },
  },

  "bab-4": {
    hero: "crib", tone: "sage",
    art: { "4.1": "moonbaby", "4.2": "clock", "4.3": "crib", "4.4": "mobile" },
    quotes: { "0": "kalau si kecil sering bangun malam, itu bukan tanda Bunda salah mengasuh." },
    spots: {
      "4.1": [{ at: "akhir", info: "jamTidur", caption: "Rentang total tidur dalam 24 jam. Setiap anak bisa sedikit berbeda." }],
      "4.2": [{ at: "Bantu si kecil mengenal siang dan malam", art: "sunbaby", tone: "gold" }],
      "4.3": [{ at: "akhir", info: "tidurAman", caption: "Kasur si kecil: datar, padat, dan kosong." }],
      "4.4": [{ at: "Tips menidurkan si kecil", art: "sleepbag", tone: "rose" }],
    },
    flows: { "Selalu telentang": ["back", "mattress", "empty", "room", "cool", "unswaddle", "nosmoke", "move"] },
  },

  "bab-5": {
    hero: "cry", tone: "cream",
    art: { "5.1": "cry", "5.2": "shh", "5.3": "calmhug", "5.4": "selfcare" },
    quotes: { "0": "menangis adalah satu-satunya cara si kecil berbicara." },
    spots: {
      "5.1": [{ at: "akhir", info: "cekTangis", caption: "Cek satu per satu. Tidak semua tangisan bisa langsung dihentikan." }],
      "5.2": [{ at: "awal", art: "hug", tone: "rose" }, { at: "Si kecil tegak di bahu Bunda", info: "sendawa", caption: "Tiga posisi menyendawakan si kecil." }],
      "5.3": [{ at: "Yang bisa Bunda lakukan", art: "burp", tone: "sage" }],
      "5.4": [{ at: "awal", art: "phonecall", tone: "gold" }],
    },
    flows: {
      "Si kecil tegak di bahu": ["sit", "sit", "belly"],
      "Letakkan si kecil telentang": ["crib", "door", "breathe", "phone", "hugheart"],
    },
  },

  "bab-6": {
    hero: "vaccine", tone: "sage",
    art: { "6.1": "shield", "6.2": "calendar", "6.3": "vaccine", "6.4": "bag", "6.5": "thermo", "6.6": "clock", "6.7": "chat" },
    spots: {
      "6.1": [{ at: "awal", art: "baby", tone: "rose" }],
      "6.4": [{ at: "awal", art: "nursing", tone: "cream" }],
      "6.5": [{ at: "awal", art: "calmhug", tone: "gold" }],
      "6.7": [{ at: "awal", art: "talk", tone: "rose" }],
    },
  },

  "bab-7": {
    hero: "thermo", tone: "cream",
    art: { "7.1": "thermo", "7.2": "seizure", "7.3": "tissue", "7.4": "oralit", "7.5": "bowl", "7.6": "lotion", "7.7": "heartbeat", "7.8": "firstaid" },
    quotes: { "0": "Sebagian besar sakit ringan bisa dirawat di rumah." },
    spots: {
      "7.1": [{ at: "Kapan demam harus diperiksakan ke dokter?", info: "demam", caption: "Batas suhu yang perlu diwaspadai, menurut usia." }],
      "7.3": [{ at: "Yang bisa Bunda lakukan", art: "nursing", tone: "rose" }],
      "7.4": [{ at: "Kenali tanda dehidrasi", info: "dehidrasi", caption: "Dehidrasi berat adalah keadaan darurat." }],
      "7.8": [{ at: "awal", art: "toolkit", tone: "sage" }],
    },
    flows: {
      "Tetap tenang": ["clock", "side", "nomouth", "nodrink", "hospital"],
      "Beri oralit": ["oralit", "zinc", "breastfeed", "rx", "nurse"],
    },
  },

  "bab-8": {
    hero: "ruler", tone: "gold",
    art: { "8.1": "steps", "8.2": "babyscale", "8.3": "chart", "8.4": "ruler", "8.5": "plate", "8.6": "footprints", "8.7": "stethoscope", "8.8": "talk" },
    quotes: { "0": "Tetapi setiap anak punya kecepatannya sendiri." },
    spots: {
      "8.2": [{ at: "awal", art: "babyscale", tone: "sage" }],
      "8.3": [{ at: "akhir", info: "garisTumbuh", caption: "Yang dibaca adalah ARAH garisnya, bukan satu titik saja." }],
      "8.4": [{ at: "akhir", info: "jalanStunting", caption: "Stunting tidak terjadi tiba-tiba." }],
    },
    flows: { "ASI eksklusif selama 6 bulan": ["breastmilk", "egg", "scale", "shield", "wash", "nosmoke", "vitamin"] },
  },

  "bab-9": {
    hero: "safehome", tone: "sage",
    art: { "9.1": "steps", "9.2": "gate", "9.3": "choke", "9.4": "firstaid" },
    quotes: { "0": "Kemampuan baru berarti risiko baru." },
    spots: {
      "9.2": [{ at: "Mencegah jatuh", art: "stairs", tone: "gold", side: "right" }, { at: "Mencegah tersetrum", art: "plug", tone: "rose", side: "left" }, { at: "Di kendaraan", art: "carseat", tone: "sage", side: "right" }],
      "9.3": [{ at: "Bayi di bawah 1 tahun", info: "tersedakBayi", caption: "Bayi di bawah 1 tahun: tepukan punggung dan hentakan dada, bergantian." },
        { at: "Anak di atas 1 tahun", info: "tersedakAnak", caption: "Anak di atas 1 tahun: tepukan punggung dan hentakan perut." }],
    },
    flows: {
      "Telungkupkan si kecil": ["forearm", "backblow", "flip", "chest", "repeat"],
      "Beri 5 tepukan kuat": ["backblow", "abdo", "repeat"],
    },
  },

  "bab-10": {
    hero: "bowl", tone: "cream",
    art: { "10.1": "calendar", "10.2": "highchair", "10.3": "spoon", "10.4": "plate", "10.5": "bowl", "10.6": "fruit", "10.7": "basket" },
    spots: {
      "10.2": [{ at: "awal", art: "highchair", tone: "sage" }],
      "10.3": [{ at: "Cara makan yang menyenangkan", info: "teksturMPASI", caption: "Tekstur dan porsi naik pelan-pelan mengikuti usia." }],
      "10.4": [{ at: "Garam, gula, dan madu", info: "piringMPASI", caption: "Satu piring lengkap: protein hewani jangan sampai terlewat." }],
      "10.5": [{ at: "Menyimpan MPASI untuk beberapa hari", art: "fridge", tone: "sage" }],
      "10.6": [{ at: "Cara mengenalkan makanan baru dengan aman", info: "makananBaru", caption: "Satu bahan baru, lalu amati 2–3 hari." }],
    },
    flows: {
      "Cuci tangan dengan sabun": ["wash", "board", "cook", "serve", "water"],
      "Satu bahan baru": ["one", "sun", "spoon", "wait", "note"],
    },
  },

  "bab-11": {
    hero: "plate", tone: "gold",
    art: { "11.1": "plate", "11.2": "clock", "11.3": "highchair" },
    spots: {
      "11.1": [{ at: "Menyesuaikan masakan keluarga untuk si kecil", art: "family", tone: "rose" }],
      "11.2": [{ at: "Camilan sehat", art: "fruit", tone: "cream" }, { at: "Susu setelah usia 1 tahun", art: "bottle", tone: "sage" }],
      "11.3": [{ at: "Kenapa si kecil menolak makan?", art: "tantrum", tone: "gold" }],
    },
    flows: { "Jadwal teratur": ["calendar", "table", "small", "rice", "neutral", "nogift", "praise"] },
  },

  "bab-12": {
    hero: "weaning", tone: "rose",
    art: { "12.1": "calendar", "12.2": "weaning", "12.3": "hug", "12.4": "selfcare", "12.5": "flower" },
    quotes: { "0": "menyapih sering terasa seperti perpisahan kecil." },
    spots: {
      "12.2": [{ at: "Menyapih dengan cinta", info: "tahapSapih", caption: "Empat tahap menyapih dengan cinta." }],
      "12.3": [{ at: "awal", art: "reading", tone: "gold" }],
    },
  },

  "bab-13": {
    hero: "blocks", tone: "gold",
    art: { "13.1": "blocks", "13.2": "rattle", "13.3": "reading", "13.4": "ball", "13.5": "kindness" },
    spots: {
      "13.2": [{ at: "awal", art: "crayon", tone: "rose" }],
      "13.3": [{ at: "2. Bacakan buku", art: "reading", tone: "sage" }, { at: "3. Bernyanyi", art: "music", tone: "cream" }],
      "13.4": [{ at: "Melatih motorik halus", art: "crayon", tone: "gold" }],
    },
    flows: { "Setiap hari, sedikit-sedikit": ["clock", "routine", "smile", "look", "stairs", "noscreen", "family"] },
  },

  "bab-14": {
    hero: "screen", tone: "sage",
    art: { "14.1": "screen", "14.2": "heartbeat", "14.3": "blocks", "14.4": "nophone", "14.5": "tv", "14.6": "phone", "14.7": "contract" },
    spots: {
      "14.1": [{ at: "akhir", info: "layarUsia", caption: "Makin kecil usianya, makin sedikit layar." }],
      "14.3": [{ at: "awal", art: "crayon", tone: "cream" }],
      "14.7": [{ at: "awal", art: "family", tone: "rose" }],
    },
    flows: { "Kurangi bertahap": ["down", "zone", "hide", "play", "calm"] },
  },

  "bab-15": {
    hero: "tantrum", tone: "cream",
    art: { "15.1": "tantrum", "15.2": "clock", "15.3": "calmhug", "15.4": "kindness", "15.5": "potty" },
    quotes: { "0": "Otaknya sedang belajar mengatur emosi, tetapi kemampuan itu belum matang." },
    spots: {
      "15.4": [{ at: "Kalau Bunda sudah terlanjur membentak", art: "hug", tone: "rose" }],
      "15.5": [{ at: "Saat “kecelakaan” dan kemunduran", art: "onesie", tone: "sage" }],
    },
    flows: {
      "Pastikan semua aman": ["safe", "breathe", "talk", "near", "hold", "distract", "hugheart"],
      "Kenalkan kata-katanya": ["words", "potty", "clock", "pants", "quick", "clean", "praise", "moon"],
    },
  },

  "bab-16": {
    hero: "rehal", tone: "gold",
    art: { "16.1": "heartmail", "16.2": "footprints", "16.3": "duaHands", "16.4": "kindness", "16.5": "prayer", "16.6": "rehal", "16.7": "star", "16.8": "flower" },
    spots: {
      "16.3": [{ at: "awal", art: "duaHands", tone: "rose" }],
      "16.5": [{ at: "awal", art: "mosque", tone: "sage" }],
      "16.7": [{ at: "awal", art: "reading", tone: "cream" }],
    },
  },

  "bab-17": {
    hero: "selfcare", tone: "rose",
    art: { "17.1": "flower", "17.2": "cloud", "17.3": "teacup", "17.4": "phonecall" },
    quotes: { "0": "Bunda yang sehat dan cukup istirahat akan lebih mampu merawat si kecil dengan sabar." },
    spots: {
      "17.1": [{ at: "Makan untuk Bunda yang menyusui", art: "protein", tone: "cream" }, { at: "Bergerak kembali", art: "balance", tone: "sage" }],
      "17.2": [{ at: "akhir", info: "babyBlues", caption: "Batas pentingnya: dua minggu." }],
      "17.3": [{ at: "Ibadah sebagai penguat hati", art: "prayer", tone: "gold" }],
      "17.4": [{ at: "Ke mana Bunda bisa pergi?", art: "stethoscope", tone: "sage" }],
    },
  },

  "bab-18": {
    hero: "dad", tone: "sage",
    art: { "18.1": "dad", "18.2": "steps", "18.3": "balance", "18.4": "heartmail", "18.5": "grandparents", "18.6": "daycare", "18.7": "circle" },
    quotes: { "0": "butuh satu kampung untuk membesarkan seorang anak." },
    spots: {
      "18.2": [{ at: "awal", art: "family", tone: "rose" }],
      "18.7": [{ at: "Cara membangunnya", info: "lingkaranDukungan", caption: "Lingkaran dukungan: Bunda di tengah, dikelilingi orang-orang yang siap membantu." }],
    },
    flows: { "Tulis semua tugas rumah": ["list", "split", "whole", "respect", "review"] },
  },

  "penutup": {
    hero: "cake3", tone: "gold",
    art: { "Lihat lagi perjalanan Bunda": "footprints", "Merayakan dengan cara sederhana": "cake3", "Apa yang menanti di usia 3–4 tahun?": "school", "Perlukah buru-buru masuk PAUD?": "daycare", "Perjalanan berikutnya bersama Teman Ummi": "map" },
    spots: {
      "Lihat lagi perjalanan Bunda": [{ at: "awal", art: "family", tone: "rose" }],
    },
  },

  /* ---------- Minibook: Ayah Siaga ---------- */
  "ayah-pembuka": {
    hero: "dad", tone: "sage",
    art: { "Buku kecil ini dari istrimu": "gift", "Surat Ummi untuk Ayah": "letter", "Cara membaca buku kecil ini": "phone", "Jadwal membaca": "footprints" },
    spots: { "Jadwal membaca": [{ at: "akhir", info: "petaBacaAyah" }] },
    flows: { "Baca sesuai waktunya": ["age", "calendar", "note", "talk"] },
  },
  "ayah-1": {
    hero: "dad", tone: "sage",
    art: { "1.1": "bag", "1.2": "map", "1.3": "clock", "1.4": "hug", "1.5": "baby", "1.6": "certificate" },
    quotes: { "1.3": "Jawaban pastinya ada di bidan atau dokter yang memeriksa istri." },
    spots: {
      "1.1": [{ at: "Tiga tas, bukan satu", info: "tigaTas" }, { at: "Satu map untuk semua dokumen", info: "mapDokumen" }],
      "1.2": [{ at: "Rencana A, B, dan C", info: "rencanaABC" }],
      "1.3": [{ at: "Lampu hijau, kuning, merah", info: "kapanBerangkat", caption: "Jawaban pastinya ada di bidan atau dokter yang memeriksa istri. Tanyakan sejak kontrol terakhir." }],
      "1.4": [{ at: "Yang membantu, dan yang sebaiknya tidak", info: "peranRuangBersalin" }],
      "1.6": [{ at: "awal", info: "alurDokumenLahir", caption: "Persyaratan bisa berbeda di setiap daerah. Cek layanan Dukcapil setempat." }],
    },
    flows: {
      "Waktu tempuh": ["clock", "parking", "car", "list"],
      "Tenangkan diri dulu": ["breathe", "periksa", "dress", "bag", "call", "car"],
      "Bersyukur dan berdoa": ["pray", "azan", "date", "name", "goat"],
    },
  },
  "ayah-2": {
    hero: "dad", tone: "sage",
    art: { "2.1": "family", "2.2": "hug", "2.3": "moonbaby", "2.4": "doors", "2.5": "balance", "Kartu kalimat untuk Ayah": "chat" },
    quotes: { "2.1": "Selebihnya, Ayah bisa." },
    spots: {
      "2.2": [{ at: "awal", info: "limaKeterampilan" }, { at: "2. Menyendawakan", art: "burp", tone: "cream" }, { at: "4. Menyeka dan memandikan", art: "bath", tone: "rose" }],
      "2.1": [{ at: "Menyiapkan makan dan minum istri", info: "bebanNifas" }],
      "2.3": [{ at: "Contoh pembagian untuk bayi yang disusui langsung", info: "shiftMalam" }],
      "2.4": [{ at: "awal", art: "grandparents", tone: "cream" }, { at: "Tampung nasihat dengan sopan", info: "gerbangTamu" }],
    },
    flows: {
      "Letakkan kain bersih": ["towel", "hugheart", "breathe", "sit"],
      "Siapkan semua perlengkapan": ["list", "clean", "towel", "pants", "wash"],
      "Cek kebutuhan dasarnya": ["list", "hugheart", "talk", "calm", "door"],
    },
  },

  "ayah-3": {
    hero: "nursing", tone: "sage",
    art: { "3.1": "circle", "3.2": "pillows", "3.3": "shield", "3.4": "milkbag", "3.5": "stethoscope" },
    quotes: { "3.3": "Ayah tidak perlu menang debat.", "3.5": "itu bukan kegagalan." },
    spots: {
      "3.1": [{ at: "Satu komentar seperti", info: "lingkaranTenang", caption: "Ayah menjaga keran tetap terbuka: mengurangi rasa tegang, sakit, dan ragu." }],
      "3.3": [{ at: "Di sinilah Ayah menjadi", info: "tamengKomentar" }],
      "3.4": [{ at: "Batas waktu penyimpanan yang perlu Ayah hafal", info: "batasASIP" }],
      "3.5": [{ at: "awal", info: "lampuLaktasi" }],
    },
    flows: {
      "Antar si kecil ke istri": ["bayi", "water", "bantal", "sendawa", "popok"],
      "Perah.": ["pompa", "label", "kulkas", "hangat", "sendok"],
    },
  },

  "ayah-4": {
    hero: "calmhug", tone: "sage",
    art: { "4.1": "cloud", "4.2": "talk", "4.3": "traffic", "4.4": "mountain", "4.5": "phonecall" },
    quotes: { "4.2": "Berobat juga bagian dari ikhtiar.", "4.4": "Ayah juga bisa mengalami depresi setelah anaknya lahir." },
    spots: {
      "4.1": [{ at: "Bayangkan cuaca.", info: "bluesVsDepresi" }],
      "4.3": [{ at: "awal", info: "lampuJiwa" }],
      "4.4": [{ at: "Pada laki-laki, depresi jarang", info: "gunungEsAyah" }],
      "4.5": [{ at: "awal", info: "petaBantuan" }],
    },
    flows: {
      "Berhenti dan hadir.": ["hpmati", "dengar", "akui", "bantu"],
    },
  },

  "ayah-5": {
    hero: "coins", tone: "sage",
    art: { "5.1": "basket", "5.2": "wallet", "5.3": "safehome", "5.4": "calendar", "5.5": "balance" },
    quotes: { "5.4": "tidak ada rahasia dan tidak ada yang disalahkan.", "5.5": "putuskan berdua dan hitung ulang bersama" },
    spots: {
      "5.1": [{ at: "Bayangkan ember yang bocor", info: "biayaTersembunyi" }],
      "5.2": [{ at: "Contoh pembagian yang sering dipakai", info: "posDompet" }],
      "5.3": [{ at: "Si kecil bisa demam tengah malam", info: "tigaLapis" }],
      "5.4": [{ at: "Agendanya:", info: "rapat30Menit" }],
    },
    flows: {
      "Syukuri dulu.": ["syukur", "koin", "struk", "rencana", "sepakat"],
    },
  },

  "ayah-6": {
    hero: "family", tone: "sage",
    art: { "6.1": "house", "6.2": "prayer", "6.3": "blocks", "6.4": "clock" },
    quotes: { "6.2": "Si kecil belum mengerti kata-kata, tapi ia merekam semua yang ia lihat dan dengar.", "6.4": "perhatian penuh di waktu yang singkat" },
    spots: {
      "6.1": [{ at: "Bayangkan atap rumah yang ditopang tiga tiang", info: "tigaPeranQawwam" }],
      "6.3": [{ at: "Bermain bukan sekadar hiburan", info: "mainSesuaiUsia" }, { at: "Bayi suka gerakan, tapi leher", info: "mainAman" }],
      "6.4": [{ at: "setiap hari kerja, tanpa HP", info: "ritual15Menit" }],
    },
    flows: {
      "Salam dan peluk": ["peluk", "mainbola", "bukudoa"],
    },
  },

  "ayah-7": {
    hero: "hug", tone: "sage",
    art: { "7.1": "battery", "7.2": "chat", "7.3": "flower", "7.4": "bridge", "7.5": "map" },
    quotes: { "7.3": "Setelah itu pun, kesiapan setiap istri berbeda-beda." },
    spots: {
      "7.1": [{ at: "Ini disebut", info: "bebanTakTerlihat" }],
      "7.2": [{ at: "Kurang tidur membuat siapa pun", info: "empatAturanBicara" }],
      "7.4": [{ at: "Di sini Ayah berperan sebagai", info: "jembatanKeluarga" }],
      "7.5": [{ at: "Sebagian Ayah bekerja di luar kota", info: "hadirDariJauh" }],
    },
    flows: {
      "Sadari tandanya.": ["sadari", "sampaikan", "tenang", "kembali"],
    },
  },

  "ayah-penutup": {
    hero: "footprints", tone: "sage",
    art: { "Menoleh ke belakang": "cake3", "Menulis surat bagi si kecil": "pen", "Doa untuk keluarga": "duaHands" },
    quotes: { "Menulis surat bagi si kecil": "Tapi Ayah bisa menyimpan kenangan itu untuknya, dalam sebuah surat." },
    spots: {
      "Menoleh ke belakang": [{ at: "Satu tahun pertama terasa panjang", info: "tahunPertamaAyah" }],
    },
  },

  "lampiran": {
    hero: "clipboard", tone: "sage",
    art: { "Lampiran A. Ringkasan alat dan checklist": "toolkit", "Lampiran B. Jadwal imunisasi": "vaccine", "Lampiran C. Tabel milestone 0–36 bulan": "footprints", "Lampiran D. Nomor penting": "phonecall", "Lampiran E. Sumber rujukan": "bookshelf" },
  },
};
