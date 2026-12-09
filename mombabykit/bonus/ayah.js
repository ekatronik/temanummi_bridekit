/*
 * LEMBAR SIAP CETAK — minibook Ayah Siaga (Mom & Baby Kit) · Teman Ummi
 * Isi dari content/ayah-*.md (+ Bab 4, 7, 13 Mom & Baby Kit). Dipanggil dari bonus/build.js.
 */
module.exports = (L) => {
  const { head, sec, note, p, ul, ol, lines, fields, box, alert, check, table, G, info, CB } = L;
  const K = "Ayah Siaga · Mom & Baby Kit";
  const T = "ayah";
  const W = (h, w, cb) => ({ h, w, cb });
  const H = (o) => head({ kicker: K, tone: o.tone || "sage", ...o });

  /* Bagian 1.1 — Tiga tas + satu map */
  const tas = {
    id: "checklist-tas-hari-h-ayah", file: "AyahSiaga-Checklist-Tas-Hari-H", theme: T,
    html: () => `
${H({ title: "Checklist Tas Hari H Ayah", art: "bag", lead: "Anggap tiga minggu sebelum HPL sebagai garis start. Sejak itu, semua siap dan bisa diambil dalam lima menit.", ref: "Bagian 1.1: Tiga minggu sebelum HPL" })}
${fields([["HPL", "s"], ["Garis start (HPL − 3 minggu)", "s"], ["Letak tas", ""]])}
<div class="three">
${L.box("Tas istri", check(["Baju ganti berkancing depan untuk menyusui", "Bra menyusui dan pakaian dalam", "Pembalut nifas", "Kain sarung atau jarik", "Perlengkapan mandi dan sandal", "Jilbab instan dan kaus kaki"]))}
${L.box("Tas si kecil", check(["Baju bayi 3–4 stel", "Popok bayi baru lahir", "Kain bedong atau selimut tipis", "Topi, sarung tangan, kaus kaki bayi", "Baju untuk pulang dari rumah sakit"]))}
${L.box("Tas Ayah", check(["Pengisi daya HP dan *power bank*", "Uang tunai secukupnya dan dompet digital", "Baju ganti dan perlengkapan mandi Ayah", "Air minum dan camilan", "Sajadah dan buku doa kecil", "Daftar nomor penting (dicetak, bukan hanya di HP)"]))}
</div>
${sec("Satu map untuk semua dokumen", check(["KTP Ayah dan istri, Kartu Keluarga, buku nikah (asli dan fotokopi)", "**Buku KIA**: catatan pemeriksaan kehamilan", "Kartu BPJS Kesehatan atau kartu asuransi", "Surat rujukan, bila bersalin di rumah sakit dengan BPJS", "Hasil pemeriksaan terakhir: USG atau laboratorium"]), { keep: true })}
${sec("Kendaraan dan rumah", check(["**Bensin minimal setengah tangki** sejak tiga minggu sebelum HPL", "**Uang tunai** untuk parkir, tol, atau saat pembayaran digital tidak bisa dipakai", "**Siapa menjaga rumah** dan kakak si kecil: sudah dihubungi sekarang"]) + fields([["Penjaga rumah", ""], ["Nomor", "s"]]), { keep: true })}
${note(p("Letakkan ketiga tas di satu tempat dekat pintu, lalu foto isinya. Kalau Ayah sedang di luar rumah, keluarga yang membantu tinggal mencocokkan dengan foto itu."), "Tips Ummi")}`,
  };

  /* Bagian 1.2–1.3 — Kartu rencana hari H */
  const rencana = {
    id: "kartu-rencana-hari-h", file: "AyahSiaga-Kartu-Rencana-Hari-H", theme: T,
    html: () => `
${H({ title: "Kartu Rencana Hari H", art: "map", lead: "Rute, rencana A/B/C, nomor penting, penjaga rumah, dan jawaban bidan soal kapan harus berangkat. Simpan di map dokumen, beri salinannya kepada pengganti Ayah.", ref: "Bagian 1.2–1.3" })}
${sec("Tujuan dan rute (uji coba dua kali)", `${fields([["Rumah sakit / klinik bersalin", "l"], ["Pintu IGD / ruang bersalin", ""], ["Tempat parkir / turun terdekat", ""], ["Waktu tempuh jam sibuk", "s"], ["Waktu tempuh malam hari", "s"], ["Berkas pendaftaran malam", "l"]])}`, { keep: true })}
${sec("Rencana A, B, dan C", table([W("Rencana", "12%"), W("Caranya", "38%"), W("Nama / nomor yang siap", "50%")], [
  ["**A**", "Ayah mengantar dengan kendaraan sendiri", ""],
  ["**B**", "Taksi daring atau kerabat yang tinggal dekat", ""],
  ["**C**", "Ambulans rumah sakit atau puskesmas, layanan gawat darurat **119**", ""],
  ["**Pengganti Ayah**", "Bila Ayah dinas atau jauh: sudah diberi rute, nomor RS, letak tas", ""],
], { tall: true }), { keep: true })}
${sec("Jawaban bidan: kapan kami berangkat?", `${fields([["“Kalau mulas, berangkat saat jaraknya … menit”", "l"], ["Catatan lain dari bidan / dokter", "l"]])}`, { keep: true })}
${sec("Lampu hijau, kuning, merah", info([W("Lampu", "12%"), W("Yang terjadi", "48%"), W("Yang Ayah lakukan", "40%")], [
  ["**Hijau**", "Mulas sesekali, belum teratur, hilang saat istri berbaring atau berjalan", "Tetap tenang. Catat jam setiap mulas. Pastikan tas dan kendaraan siap."],
  ["**Kuning**", "Mulas teratur dan makin sering, lendir bercampur darah, atau **air ketuban keluar** walau belum mulas", "**Berangkat sekarang**, atau sesuai arahan bidan. Kabari dalam perjalanan."],
  ["**Merah**", "Perdarahan banyak, ketuban hijau atau berbau, kejang, sakit kepala hebat atau pandangan kabur, demam, gerakan janin jauh berkurang", "**Langsung ke IGD.** Tidak bisa berangkat sendiri: ambulans atau 119."],
]), { keep: true })}
${sec("Sepuluh menit pertama saat ketuban pecah", ol(["Tenangkan diri: tarik napas, baca *bismillah*.", "Lihat warnanya: jernih, atau hijau dan berbau?", "Bantu istri berganti pakaian dan memakai pembalut. Jangan biarkan ia mengangkat tas.", "Ambil tiga tas dan map dokumen dari dekat pintu.", "Kabari bidan atau rumah sakit.", "Berangkat lewat rute yang sudah diuji. Kabar ke keluarga cukup satu pesan."]), { keep: true })}
${note(p("<i>“Bu Bidan, istri saya hamil [..] minggu. Ketubannya pecah jam [..], warnanya [..], mulasnya tiap [..] menit. Kami berangkat sekarang, kira-kira [..] menit lagi sampai.”</i>"), "Kalimat untuk menelepon bidan")}
${sec("Nomor penting", table([W("Kontak", "40%"), W("Nomor", "60%")], [["Bidan / dokter kandungan", ""], ["Ruang bersalin / IGD rumah sakit", ""], ["Ambulans", ""], ["Kerabat terdekat (rencana B)", ""], ["Penjaga rumah", ""], ["Gawat darurat", "**119**"]]), { keep: true })}`,
  };

  /* Bagian 2.2 — Lima keterampilan dasar */
  const lima = {
    id: "kartu-lima-keterampilan", file: "AyahSiaga-Kartu-Lima-Keterampilan-Dasar", theme: T,
    css: ".sk{display:grid;grid-template-columns:1fr 1fr;gap:4mm}.sk .box h3{color:var(--accd);font-size:10.4pt}.sk .box:last-child{grid-column:1/-1}",
    html: () => `
${H({ title: "Lima Keterampilan Dasar", art: "dad", lead: "Seperti belajar menyetir: canggung di awal, lancar karena sering dilakukan. Tempel di dekat tempat mengganti popok.", ref: "Bagian 2.2" })}
<div class="sk">
${box("1. Menggendong", p("Satu tangan **selalu menopang kepala dan leher**, karena otot lehernya belum kuat. Tangan lain menyangga bokong. Dekap ke dada Ayah: detak jantung dan suara berat Ayah sering menenangkan."))}
${box("2. Menyendawakan", ol(["Kain bersih di bahu Ayah", "Gendong tegak, dagu bersandar di bahu", "Tepuk atau usap punggung pelan, dari bawah ke atas", "Tunggu beberapa menit. Belum? Coba posisi duduk di pangkuan, dada dan dagu ditopang"]))}
${box("3. Mengganti popok", ol(["Siapkan semua dulu: popok, kapas, air hangat, kain lap. Jangan tinggalkan si kecil di tempat tinggi", "Bersihkan dari depan ke belakang", "Keringkan lipatan paha dan bokong", "Pasang popok di bawah tali pusat", "Cuci tangan"]) + p("Ceritakan isi popok ke istri: warna tinja dan jumlah popok basah adalah petunjuk ASI cukup.", "small"))}
${box("4. Menyeka dan memandikan", p("Selama tali pusat belum lepas, cukup seka dengan waslap dan air hangat. Memandikan bisa menjadi **“waktu Ayah”** setiap sore: istri dapat jeda setengah jam. Siapkan semua perlengkapan sebelum mulai."))}
${box("5. Menenangkan tangis", ol(["Cek kebutuhan dasar: lapar, popok, kepanasan/kedinginan, perlu sendawa", "Dekap di dada, ayun pelan sambil berjalan", "“Sshh” panjang di dekat telinganya, atau bicara dengan suara rendah", "Kurangi rangsangan: redupkan lampu, matikan TV", "Mulai kesal? Letakkan telentang di kasurnya yang aman, keluar sebentar, tarik napas, kembali"]) + p("**Jangan pernah mengguncang bayi.**"))}
</div>`,
  };

  /* Bagian 2.3 — Jadwal jaga malam */
  const jaga = {
    id: "jadwal-jaga-malam", file: "AyahSiaga-Jadwal-Jaga-Malam", theme: T,
    html: () => `
${H({ title: "Jadwal Jaga Malam", art: "moonbaby", lead: "Bergiliran, supaya masing-masing mendapat tidur panjang 4–5 jam. Isi bersama istri di siang hari, bukan diperdebatkan jam tiga pagi. Tempel di kamar.", ref: "Bagian 2.3: Membagi jaga malam" })}
${sec("Contoh untuk bayi yang disusui langsung", info([W("Waktu", "18%"), W("Istri", "24%"), W("Ayah", "58%")], [
  ["21.00–01.00", "Tidur", "Berjaga. Bawa si kecil ke istri saat lapar, lalu ambil alih sendawa, popok, dan menidurkan kembali"],
  ["01.00–05.00", "Berjaga dan menyusui", "Tidur"],
  ["05.00–07.00", "Tidur lagi", "Ambil alih si kecil sebelum berangkat kerja"],
]), { keep: true })}
${sec("Jadwal kami", table([W("Waktu", "20%"), W("Istri", "40%"), W("Ayah", "40%")], [["", "", ""], ["", "", ""], ["", "", ""], ["", "", ""]], { tall: true }), { keep: true })}
${sec("Minggu ini", table([W("Malam", "14%"), W("Sen", "12.28%", 1), W("Sel", "12.28%", 1), W("Rab", "12.28%", 1), W("Kam", "12.28%", 1), W("Jum", "12.28%", 1), W("Sab", "12.28%", 1), W("Min", "12.28%", 1)], [["Ayah berjaga", ...Array(7).fill(CB)], ["Istri tidur 4–5 jam", ...Array(7).fill(CB)], ["Ayah tidur 4–5 jam", ...Array(7).fill(CB)]]), { keep: true })}
<div class="two">
${box("Pos malam dekat kasur", check(["Popok", "Kapas", "Air minum untuk istri", "Lampu redup"]))}
${alert("Tidur aman tetap nomor satu", ul(["Selalu telentang, di kasurnya sendiri yang datar dan kosong", "Sangat mengantuk saat menggendong? Letakkan si kecil di kasurnya dulu", "**Jangan tertidur bersamanya di sofa atau kursi**"]))}
</div>`,
  };

  /* Bagian 3.2–3.3 — Kartu saat istri menyusui */
  const menyusui = {
    id: "kartu-ayah-saat-menyusui", file: "AyahSiaga-Kartu-Yang-Bisa-Ayah-Lakukan-Saat-Istri-Menyusui", theme: T,
    html: () => `
${H({ title: "Yang Bisa Ayah Lakukan Saat Istri Menyusui", art: "nursing", lead: "Si kecil menyusu 8–12 kali sehari, masing-masing 10–40 menit. Ayah mengurus semua yang ada di sekitar sesi itu. Tempel di dekat pos menyusui.", ref: "Bagian 3.2–3.3" })}
${sec("Di setiap sesi", check(["**Antar si kecil ke istri** saat ada tanda lapar: menoleh mencari puting, mengecap, tangan ke mulut. Menangis = tanda lapar yang terlambat", "**Bawakan air minum dan camilan.** Letakkan segelas air setiap kali istri mulai menyusui", "**Atur bantal** di punggung dan di bawah lengan istri", "**Ambil alih sendawa** setelah selesai, supaya istri bisa langsung istirahat", "**Ganti popok sesudah menyusu**, lalu tidurkan kembali"]), { keep: true })}
${sec("Pos menyusui (isi ulang setiap malam)", check(["Kursi atau kasur dengan bantal", "Botol air minum", "Camilan", "Tisu", "Kain sendawa", "Pengisi daya HP"], { cols: true }), { keep: true })}
${sec("Menjadi tameng dari komentar", info([W("Komentar", "30%"), W("Jawaban sopan dari Ayah", "70%")], [
  ["“ASI-nya encer, pantas bayinya rewel.”", "“Kata bidan memang begitu, Bu. ASI yang awal lebih encer, yang akhir lebih kental.”"],
  ["“Bayinya lapar terus, ASI-nya kurang tuh.”", "“Memang normal sering menyusu, Bu. Popok basahnya banyak, kok.”"],
  ["“Kasih susu formula saja, biar kenyang.”", "“Kami ikuti saran bidan dulu, ya, Bu. Kalau perlu tambahan, nanti bidan yang memutuskan.”"],
  ["“Kok payudaranya lembek? ASI-nya habis.”", "“Itu normal, Bu. Yang penting berat badannya naik.”"],
]) + p("Ayah tidak perlu menang debat. Sampaikan dengan tenang, alihkan pembicaraan, atau antar istri ke kamar. Bicarakan dengan orang tua Ayah secara pribadi.", "small"), { keep: true })}
${note(p("**ASI cukup** bila popok basah 6 kali atau lebih sehari sejak hari kelima, dan berat badan kembali ke berat lahir pada usia 10–14 hari. Istri meringis setiap mulai menyusu? Jangan dianggap biasa: pelekatan bisa diperbaiki (Bab 3 Mom & Baby Kit)."), "Pegangan Ayah")}`,
  };

  /* Bagian 3.4 — Perlengkapan ASIP */
  const asip = {
    id: "checklist-perlengkapan-asip", file: "AyahSiaga-Checklist-Perlengkapan-ASIP", theme: T,
    html: () => `
${H({ title: "Checklist Perlengkapan ASIP", art: "pump", lead: "Lengkapi 2–4 minggu sebelum istri kembali bekerja. Ayah memegang “rantai dingin” ASIP, dari tas istri sampai ke mulut si kecil.", ref: "Bagian 3.4 · Bab 3.6 Mom & Baby Kit" })}
${fields([["Hari pertama istri kerja", "s"], ["Mulai berlatih memerah", "s"]])}
${sec("Perlengkapan", check(["Pompa ASI (atau memerah dengan tangan, mana yang paling nyaman)", "Wadah ASIP: botol atau kantong", "Label dan spidol untuk tanggal dan jam perah", "*Cooler bag*", "Es batu / *ice pack*", "Alat memberi ASIP: sendok, gelas kecil, atau pipet (sesuai kesepakatan dengan bidan)", "Tempat cuci dan penyimpanan wadah yang bersih"]), { keep: true })}
${sec("Rantai dingin", ol(["**Perah.** Istri memerah kira-kira tiap 3 jam di tempat kerja. Pastikan perlengkapan lengkap dan bersih setiap pagi.", "**Label.** Tanggal dan jam memerah di setiap wadah.", "**Simpan.** Bawa pulang dengan *cooler bag* berisi es batu, lalu ke kulkas atau freezer. Yang paling lama dipakai lebih dulu.", "**Hangatkan.** Cairkan ASIP beku di kulkas semalaman, hangatkan dengan merendam wadah di air hangat. **Jangan microwave atau direbus.**", "**Berikan** dengan cara yang disepakati. Di bulan pertama, sendok, gelas kecil, atau pipet membantu si kecil tidak bingung puting."]), { keep: true })}
${sec("Batas waktu yang perlu Ayah hafal", table([W("Tempat", "60%"), W("Batas waktu", "40%")], [
  ["Suhu ruang (25°C atau kurang)", "**4 jam**"], ["*Cooler bag* dengan es batu", "**24 jam**"], ["Kulkas (bukan pintu)", "**4 hari**"], ["Freezer kulkas satu pintu", "**2 minggu**"], ["Freezer kulkas dua pintu", "**3–6 bulan**"], ["ASIP beku yang sudah dicairkan", "**24 jam** di kulkas, jangan dibekukan lagi"], ["Sisa ASIP yang sudah diminum", "**1–2 jam**, sisanya dibuang"],
]), { keep: true })}
${check(["Pengasuh / orang tua sudah berlatih memberi ASIP bersama Ayah sebelum hari pertama istri bekerja"])}`,
  };

  /* Bagian 4.3 — Kartu tanda bahaya kesehatan jiwa */
  const jiwa = {
    id: "kartu-tanda-bahaya-jiwa", file: "AyahSiaga-Kartu-Tanda-Bahaya-Kesehatan-Jiwa", theme: T,
    html: () => `
${H({ title: "Tanda Bahaya Kesehatan Jiwa", art: "heartbeat", tone: "cream", lead: "Kapan harus bertindak hari ini juga, dan kapan membuat janji minggu ini. Tempel di pintu kulkas.", ref: "Bagian 4.3: Tanda bahaya" })}
${alert("MERAH · hari ini juga, jangan ditunda", ul(["Istri berbicara tentang ingin mati, ingin menghilang, atau ingin menyakiti dirinya sendiri atau si kecil", "Istri melihat atau mendengar sesuatu yang tidak ada, bingung, atau bicaranya kacau", "Istri sama sekali tidak tidur selama beberapa hari, walau ada kesempatan"]) + p("**Jangan tinggalkan istri sendirian**, minta orang lain menjaga si kecil. Segera ke **IGD terdekat** atau hubungi **119**. Dukungan kesehatan jiwa: **Healing119, 119 ekstensi 8** (gratis, 24 jam)."))}
${alert("KUNING · buat janji dengan tenaga kesehatan minggu ini", ul(["Sedih, hampa, atau cemas lebih dari 2 minggu", "Kehilangan minat pada hal yang dulu disukai, termasuk pada si kecil", "Sangat kewalahan sampai sulit mengurus diri atau si kecil", "Ayah atau keluarga merasa istri “berubah” dan mengkhawatirkannya"]), "amb")}
${alert("HIJAU · cukup diperhatikan dan didukung", p("Mudah menangis dan perasaan naik-turun di 2 minggu pertama, yang perlahan membaik."), "grn")}
${sec("Peran Ayah", ul(["Dengarkan tanpa menghakimi. Jangan dianggap manja atau kurang bersyukur.", "Ambil alih sebagian tugas.", "**Cari jadwalnya, antar, temani masuk bila istri mau, dan jaga si kecil** selama istri diperiksa.", "Ayah juga bisa tidak baik-baik saja. Murung, mudah marah, menarik diri, lari ke HP dan pekerjaan: Ayah pun layak mendapat dukungan."]), { keep: true })}`,
  };

  /* Bagian 4.5 — Daftar layanan bantuan */
  const layanan = {
    id: "daftar-layanan-bantuan", file: "AyahSiaga-Daftar-Layanan-Bantuan", theme: T,
    html: () => `
${H({ title: "Daftar Layanan Bantuan", art: "phonecall", lead: "Isi nama dan nomor di sekitar rumah. Mencari bantuan tidak harus langsung ke psikiater: ada beberapa pintu yang bisa diketuk, sesuai keadaannya.", ref: "Bagian 4.5: Ke mana mencari bantuan" })}
${table([W("Layanan", "26%"), W("Bisa membantu apa", "34%"), W("Nama / tempat", "20%"), W("Nomor", "20%")], [
  ["**Bidan atau puskesmas**", "Pintu pertama terdekat. Skrining dan rujukan. Sampaikan saat kunjungan nifas atau imunisasi", "", ""],
  ["**Dokter umum / dokter kandungan**", "Memeriksa penyebab fisik (anemia, tiroid), merujuk ke layanan kesehatan jiwa", "", ""],
  ["**Psikolog klinis**", "Konseling dan terapi bicara", "", ""],
  ["**Psikiater**", "Dokter spesialis kesehatan jiwa. Bila perlu, obat yang aman untuk ibu menyusui", "", ""],
  ["**Healing119**", "Dukungan kesehatan jiwa, gratis, 24 jam, Kemenkes", "healing119.id", "**119 ekst. 8**"],
  ["**IGD rumah sakit**", "Keadaan darurat (tanda MERAH)", "", ""],
  ["**Gawat darurat**", "Ambulans dan keadaan darurat", "", "**119**"],
  ["**Konselor laktasi**", "Masalah menyusui", "", ""],
], { tall: true, cls: "info" })}
${sec("Orang yang bisa dihubungi istri saat Ayah tidak di rumah", table([W("Nama", "40%"), W("Hubungan", "25%"), W("Nomor", "35%")], [], { blank: 4 }), { keep: true })}
${note(p("Bagi istri yang sedang tenggelam, langkah kecil seperti mendaftar dan berangkat bisa terasa sangat berat. Ayah bisa mengambil alih bagian itu."), "Peran Ayah")}`,
  };

  /* Bagian 5.1, 5.2, 5.4 — Template anggaran */
  const anggaran = {
    id: "template-anggaran-keluarga-baru", file: "AyahSiaga-Template-Anggaran-Keluarga-Baru", theme: T,
    html: () => `
${H({ title: "Anggaran Keluarga Baru", art: "wallet", lead: "Beri setiap rupiah tugasnya, sebelum rupiah itu hilang entah ke mana. Sisihkan tabungan dan sedekah di hari gajian, lalu hidup dari sisanya.", ref: "Bagian 5.1, 5.2, 5.4" })}
${fields([["Bulan", "s"], ["Total penghasilan", ""]])}
${sec("Lima pos dari hari gajian", table([W("Pos", "26%"), W("Contoh", "18%"), W("Rencana (Rp)", "16%"), W("Realisasi (Rp)", "16%"), W("Isinya", "24%")], [
  ["**Zakat, infak, sedekah**", "sesuai kemampuan", "", "", "Ditunaikan lebih dulu"],
  ["**Tabungan dan dana darurat**", "10–20%", "", "", "Disisihkan di awal, bukan dari sisa"],
  ["**Kebutuhan pokok**", "50–60%", "", "", "Makan, rumah, listrik, air, transportasi, popok"],
  ["**Cicilan utang**", "≤ 30%", "", "", "Semua cicilan dijumlahkan"],
  ["**Kebutuhan pribadi & keluarga**", "sisanya", "", "", "Hiburan, hadiah, kebutuhan Ayah dan istri"],
], { tall: true, total: ["Jumlah", "", "", "", ""] }) + p("Angka hanya contoh titik awal. Sesuaikan dengan keadaan keluarga.", "small"))}
<div class="two">
${box("Kebutuhan si kecil", `<p><b>Wajib:</b> popok, kesehatan, imunisasi, makanan bergizi untuk istri yang menyusui.</p><p><b>Bisa ditunda:</b> stroller mahal, mainan, baju bermerek, sesi foto.</p><p><b>Bisa lungsuran:</b> baju bayi, bak mandi, gendongan, kasur bayi yang kokoh dan sesuai aturan tidur aman.</p>`)}
${box("Dana darurat", fields([["Target (mulai 1 bulan pengeluaran)", "l"], ["Target besar (± 6 bulan)", "l"], ["Terkumpul", "l"]]))}
</div>
<div class="pb"></div>
${sec("Biaya tahun pertama yang sering terlupa", table([W("", "6%", 1), W("Pos", "52%"), W("Perkiraan (Rp)", "20%"), W("Kapan", "22%")], [
  [CB, "Kontrol nifas dan kontrol bayi di luar jadwal BPJS", "", ""],
  [CB, "Popok dan tisu basah, setiap minggu sepanjang tahun", "", ""],
  [CB, "Baju yang cepat kekecilan setiap 2–3 bulan", "", ""],
  [CB, "Imunisasi tambahan yang dianjurkan IDAI, bila dipilih", "", ""],
  [CB, "Aqiqah, bila direncanakan di tahun pertama", "", ""],
  [CB, "Perlengkapan memerah dan menyimpan ASIP", "", ""],
  [CB, "Bahan dan alat MPASI mulai usia 6 bulan", "", ""],
  [CB, "Pengasuh atau daycare bila istri kembali bekerja", "", ""],
  [CB, "Obat, vitamin, dan ongkos ke faskes saat si kecil sakit", "", ""],
], { blank: 3 }) + p("Anggaran terbatas? Dahulukan imunisasi rutin dari pemerintah.", "small"))}
${sec("Rapat keuangan berdua (30 menit, sebulan sekali)", table([W("Agenda", "40%"), W("Catatan rapat bulan ini", "60%")], [
  ["**1. Syukuri dulu** · 5 menit", ""], ["**2. Lihat pemasukan** · 5 menit", ""], ["**3. Lihat pengeluaran** vs anggaran · 10 menit", ""], ["**4. Rencanakan bulan depan** · 5 menit", ""], ["**5. Sepakati satu langkah**, tutup dengan doa · 5 menit", ""],
], { tall: true }) + p("Aturannya: **tidak ada rahasia dan tidak ada yang disalahkan.**", "small"), { keep: true })}`,
  };

  /* Bagian 5.3 + 1 — Dokumen perlindungan */
  const dokumen = {
    id: "checklist-dokumen-perlindungan", file: "AyahSiaga-Checklist-Dokumen-Perlindungan", theme: T,
    html: () => `
${H({ title: "Checklist Dokumen Perlindungan", art: "shield", lead: "Semua dokumen perlindungan dalam satu map, bersama dokumen kelahiran si kecil. Pastikan istri tahu letak map itu dan cara mengakses rekening penting.", ref: "Bagian 5.3 · Bagian 1" })}
${fields([["Letak map", ""], ["Dicek terakhir", "s"]])}
${sec("Perlindungan berlapis", table([W("", "6%", 1), W("Dokumen / langkah", "54%"), W("Nomor / keterangan", "40%")], [
  G("1. Dana darurat"), [CB, "Rekening atau tempat terpisah untuk dana darurat, walau baru diisi sedikit", ""],
  G("2. BPJS Kesehatan semua anggota keluarga (iuran tidak menunggak)"), [CB, "Kartu BPJS Ayah", ""], [CB, "Kartu BPJS istri", ""], [CB, "Kartu BPJS si kecil (didaftarkan paling lambat 28 hari)", ""], [CB, "Kartu BPJS anggota keluarga lain", ""],
  G("3. Asuransi tambahan, bila perlu"), [CB, "Polis asuransi jiwa pencari nafkah utama", ""], [CB, "Polis asuransi lain", ""],
  G("Keuangan"), [CB, "Buku tabungan", ""], [CB, "Daftar rekening dan cara mengaksesnya", ""],
], { tall: true }))}
${sec("Dokumen kelahiran si kecil", table([W("", "6%", 1), W("Dokumen", "34%"), W("Diurus di", "34%"), W("Batas waktu", "26%")], [
  [CB, "Surat keterangan lahir", "Rumah sakit, klinik, atau bidan", "Minta sebelum pulang"],
  [CB, "Akta kelahiran", "Dinas Dukcapil, loket atau layanan daring", "Paling lambat **60 hari** (gratis)"],
  [CB, "Kartu Keluarga baru dengan nama si kecil", "Dinas Dukcapil", "Bersamaan dengan akta"],
  [CB, "Pendaftaran BPJS Kesehatan si kecil", "Mobile JKN atau kantor cabang BPJS", "Paling lambat **28 hari**"],
], { cls: "info" }) + p("Untuk akta: surat keterangan lahir, KK, KTP Ayah dan istri, buku nikah, dan formulir Dukcapil. Persyaratan bisa berbeda di setiap daerah.", "small"), { keep: true })}
${check(["Istri tahu letak map dan cara mengakses rekening penting"])}`,
  };

  /* Bagian 6.3 + Bab 13 — Kalender main 0–12 bulan */
  const MAIN = [
    ["Bulan 1", ["Tatap mata dari jarak 20–30 cm, tersenyum dan bicara", "Kontak kulit ke kulit di dada Ayah", "Tummy time di dada Ayah, diawasi", "Ceritakan yang Ayah kerjakan dengan suara rendah"]],
    ["Bulan 2", ["Gerakkan kain berwarna kontras perlahan, biar diikuti matanya", "Tummy time di lantai beralas", "Nyanyikan lagu sambil menimang", "Tatap dan tirukan ekspresi wajahnya"]],
    ["Bulan 3", ["Balas ocehannya seperti mengobrol", "Tummy time dengan mainan di depannya", "Nyanyi sambil menggerakkan tangan dan kakinya pelan", "Bacakan buku bergambar sebelum tidur"]],
    ["Bulan 4", ["Letakkan mainan sedikit di luar jangkauannya", "Kerincingan botol bekas berisi beras, tertutup rapat", "Balas ocehannya, beri jeda agar ia “menjawab”", "Ayun pelan dalam dekapan Ayah"]],
    ["Bulan 5", ["Bantu berguling dengan mainan di sampingnya", "Bacakan buku bergambar", "Angkat pelan sambil menopang kepala dan badan", "Nyanyikan lagu dengan gerakan tangan"]],
    ["Bulan 6", ["Ciluk-ba dengan kain", "Sebut nama benda yang ia pegang", "Bermain di lantai: duduk dengan topangan", "Bacakan buku 10 menit"]],
    ["Bulan 7", ["Wadah plastik dan sendok untuk dipukul-pukul", "Sembunyikan mainan di bawah kain, ajak mencari", "Ciluk-ba di balik pintu", "“Pesawat-pesawatan” pelan di lengan Ayah (leher sudah kuat)"]],
    ["Bulan 8", ["Terowongan bantal untuk dirangkak", "Tunjuk dan sebut nama benda di rumah", "Masukkan-keluarkan benda dari kardus", "Bacakan buku 10 menit"]],
    ["Bulan 9", ["Kejar-kejaran merangkak pelan", "Masukkan benda ke baskom bersama", "Lagu dengan tepuk tangan", "Tunjuk gambar di buku, sebut namanya"]],
    ["Bulan 10", ["Bantu berdiri berpegangan di sofa", "Gelas plastik ditumpuk lalu dirobohkan", "Tunjuk dan sebut anggota tubuh", "Ciluk-ba dengan wajah Ayah"]],
    ["Bulan 11", ["Dorong kardus sambil berpegangan", "Ajak melambai “dadah”", "Menumpuk 2–3 kotak", "Bacakan buku, biarkan ia membalik halaman"]],
    ["Bulan 12", ["Menarik mainan bertali sambil merambat", "Meniru: mengelap meja bersama", "Lagu dengan gerakan, ia ikut meniru", "Jalan-jalan sambil menyebut yang dilihat"]],
  ];
  const kalender = {
    id: "kalender-main-0-12-bulan", file: "AyahSiaga-Kalender-Main-0-12-Bulan", theme: T, landscape: true,
    css: ".km td{font-size:7.6pt;vertical-align:top;height:auto;padding:1mm 1.6mm}.km td:first-child{font:700 9pt Fraunces,serif;color:var(--accd)}.km td .cb{margin-right:1.2mm}",
    html: () => `
${H({ title: "Kalender Main 0–12 Bulan", art: "ball", lead: "Satu ide bermain Ayah untuk setiap minggu. Cukup 10–15 menit dengan penuh perhatian, beberapa kali sehari. Centang setelah dicoba.", ref: "Bagian 6.3 · Bab 13 Mom & Baby Kit" })}
${table([W("Bulan", "10%"), W("Minggu 1", "22.5%"), W("Minggu 2", "22.5%"), W("Minggu 3", "22.5%"), W("Minggu 4", "22.5%")], MAIN.map(([b, ide]) => [b, ...ide.map((x) => `${CB}${x}`)]), { cls: "km" })}
<div class="pb"></div>
${sec("Bermain fisik yang aman", table([W("Boleh, dengan pengawasan", "50%"), W("Jangan", "50%")], [
  ["Mengayun pelan dalam dekapan Ayah", "**Mengguncang bayi**, walau sebentar atau sambil bercanda"],
  ["Mengangkat pelan sambil menopang kepala dan badan", "**Melempar bayi ke udara** lalu menangkapnya"],
  ["“Pesawat-pesawatan” pelan di lengan, setelah lehernya kuat", "Mengayun-ayunkan dengan memegang tangan atau lengannya saja"],
  ["Tummy time di dada Ayah", "Bermain kasar saat Ayah lelah, mengantuk, atau memegang HP"],
  ["Menggelitik sebentar, berhenti saat ia memalingkan wajah", "Menggelitik terus walau ia tampak tidak nyaman"],
], { tall: true }) + p("Guncangan dan lemparan bisa menyebabkan cedera otak serius pada bayi, walaupun ia tampak tertawa. Sampaikan aturan ini kepada siapa pun yang ikut mengasuh.", "small"), { keep: true })}
${sec("Momen favorit kami", lines(5))}`,
  };

  /* Bagian 7 — Kartu check-in mingguan (DRAF: pertanyaan disusun Ummi) */
  const checkin = {
    id: "kartu-check-in-mingguan", file: "AyahSiaga-Kartu-Check-in-Mingguan", theme: T,
    draft: "DRAF · lima pertanyaan ini disusun Ummi dari Bagian 7; naskah belum memuat daftarnya. Tinjau sebelum terbit.",
    css: ".cin{display:grid;grid-template-columns:1fr 1fr;gap:5mm}.cin .cut h3{font:600 12pt Fraunces,serif;color:var(--accd);margin:0 0 2mm}.cin .cut ol{padding-left:5mm;margin:0}.cin .cut li{margin:0 0 2.2mm;font-size:9.6pt}",
    html: () => `
${H({ title: "Kartu Check-in Mingguan", art: "chat", lead: "Lima pertanyaan untuk mengobrol berdua setiap akhir pekan, bukan soal popok dan tagihan. Potong kartunya, simpan di dompet atau dekat tempat tidur.", ref: "Bagian 7: Tetap menjadi suami, bukan hanya ayah" })}
${note(ul(["Pilih waktu tenang, misalnya setelah si kecil tidur. **Jangan jam dua pagi.**", "Bergantian menjawab. Dengarkan sampai selesai, jangan langsung memberi solusi.", "Pakai “aku”, bukan “kamu selalu”.", "Satu topik dalam satu waktu. Kalau emosi naik, ambil jeda 20 menit."]), "Aturan main")}
<div class="cin">${[0, 1, 2, 3].map(() => `<div class="cut"><h3>Check-in kita minggu ini</h3><ol>
<li>Apa satu hal yang membuatmu bersyukur minggu ini?</li>
<li>Kapan minggu ini kamu merasa paling lelah, dan apa yang bisa aku ambil alih?</li>
<li>Adakah yang mengganjal di hatimu dan belum sempat kamu ceritakan?</li>
<li>Apa yang kamu butuhkan dariku minggu depan?</li>
<li>Kapan kita punya waktu berdua minggu ini, walau hanya 15 menit?</li>
</ol></div>`).join("")}</div>
${sec("Catatan check-in", table([W("Tanggal", "16%"), W("Yang kami sepakati", "84%")], [], { blank: 6 }))}`,
  };

  /* Penutup — Lembar kulkas Ayah */
  const kulkas = {
    id: "lembar-kulkas-ayah", file: "AyahSiaga-Lembar-Kulkas-Ayah", theme: T,
    css: "body{font-size:9pt}.alert{padding:2.4mm 3.4mm;margin-bottom:2.6mm}.alert li{margin:0 0 .4mm}.head{margin-bottom:3mm;padding-bottom:3mm}h1{font-size:20pt}",
    html: () => `
${H({ title: "Lembar Kulkas Ayah", art: "fridge", lead: "Untuk siapa pun yang ikut menjaga si kecil: nomor darurat, tanda bahaya, dan jadwal jaga malam.", ref: "Penutup · Bab 1, 7, 17 Mom & Baby Kit" })}
<div class="two">
<div>${table([W("Nomor darurat", "48%"), W("Nomor", "52%")], [["Gawat darurat", "**119**"], ["Healing119", "**119 ekst. 8**"], ["IGD terdekat", ""], ["Dokter anak", ""], ["Bidan / puskesmas", ""], ["Ayah", ""], ["Kerabat terdekat", ""]], { cls: "compact" })}
${table([W("Data si kecil", "48%"), W("", "52%")], [["Nama", ""], ["Tgl lahir", ""], ["Gol. darah", ""], ["Alergi", ""], ["No. BPJS", ""]], { cls: "compact" })}</div>
<div>${alert("Si kecil: segera ke IGD / 119", ul(["Tidak bisa menyusu atau minum, atau memuntahkan semua", "Kejang", "Sangat lemas, sulit dibangunkan", "Napas sangat cepat, dada tertarik ke dalam, merintih, bibir kebiruan", "Di bawah 3 bulan: suhu 38°C atau lebih, atau sangat dingin", "Bintik merah/ungu tak memudar ditekan gelas", "Ubun-ubun menonjol, leher kaku", "Muntah hijau, perut keras, tinja berdarah"]))}
${alert("Istri: segera periksa", ul(["Perdarahan banyak, demam", "Sakit kepala hebat, pandangan kabur, bengkak wajah dan kaki", "Payudara merah nyeri disertai demam", "Bicara ingin mati atau menyakiti diri / si kecil → **jangan ditinggal sendirian**, IGD atau 119"]), "amb")}</div>
</div>
${sec("Jadwal jaga malam", table([W("Waktu", "22%"), W("Istri", "39%"), W("Ayah", "39%")], [["", "", ""], ["", "", ""], ["", "", ""]], { cls: "compact" }), { keep: true })}
${p("**Jangan pernah mengguncang bayi.** Tidur selalu telentang, di kasurnya sendiri yang datar dan kosong.", "small")}`,
  };

  return [tas, rencana, lima, jaga, menyusui, asip, jiwa, layanan, anggaran, dokumen, kalender, checkin, kulkas];
};
