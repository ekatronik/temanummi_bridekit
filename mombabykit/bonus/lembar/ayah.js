/*
 * Lembar minibook Ayah Siaga (Bagian 1–7 dan Penutup), tema Zaitun & Kayu.
 * Isi diambil dari content/ayah-*.md. Bila naskah berubah, sesuaikan di sini.
 */
module.exports = (H) => {
  const { head, sec, note, p, ul, ol, lines, fields, box, end, pb, check, table, G, lamp, CB, md, KA } = H;
  const A = (o) => head({ kicker: KA, tone: "sage", ...o });
  const say = (s) => `<div class="say">${md(s)}</div>`;
  const CSS_SAY = `.say{border-left:2.2pt solid var(--acc);background:var(--blush);border-radius:0 3mm 3mm 0;padding:2.4mm 4mm;margin:0 0 3mm;font:italic 500 9.6pt/1.5 Fraunces,Georgia,serif;color:var(--ink);break-inside:avoid}`;
  const NOMOR = (extra = []) => table([{ h: "", w: "34%" }, { h: "Nama", w: "36%" }, { h: "Nomor", w: "30%" }], [["Bidan / puskesmas", "", ""], ["Rumah sakit / klinik bersalin", "", ""], ["IGD terdekat", "", ""], ...extra, ["Gawat darurat", "", "**119**"]], { cls: "compact" });

  /* 1. CHECKLIST TAS HARI H AYAH — Bagian 1.1 */
  const tasHariH = {
    id: "checklist-tas-hari-h-ayah",
    file: "AyahSiaga-Checklist-Tas-Hari-H-Ayah",
    theme: "ayah",
    css: CSS_SAY + "ul.check li{padding:1.1mm 0}",
    html: () => `
${A({ title: "Checklist Tas Hari H Ayah", art: "bag", lead: "HPL hanyalah perkiraan. **Anggap tiga minggu sebelum HPL sebagai garis start:** semua sudah siap dan bisa diambil dalam lima menit.", ref: "Bagian 1.1: Tiga minggu sebelum HPL" })}
${fields([["HPL:", "s"], ["Garis start (HPL − 3 minggu):", "s"]])}
<div class="three">
${box("Tas istri", check(["Baju ganti berkancing depan untuk menyusui", "Bra menyusui dan pakaian dalam", "Pembalut nifas", "Kain sarung atau jarik", "Perlengkapan mandi dan sandal", "Jilbab instan dan kaus kaki", "……………………"]))}
${box("Tas si kecil", check(["Baju bayi 3–4 stel", "Popok bayi baru lahir", "Kain bedong atau selimut tipis", "Topi, sarung tangan, kaus kaki bayi", "Baju untuk pulang dari rumah sakit", "……………………"]))}
${box("Tas Ayah", check(["Pengisi daya HP dan *power bank*", "Uang tunai secukupnya dan dompet digital", "Baju ganti dan perlengkapan mandi Ayah", "Air minum dan camilan", "Sajadah dan buku doa kecil", "Daftar nomor penting (dicetak, bukan hanya di HP)", "……………………"]))}
</div>
<p></p>
${sec("Map dokumen: satu map untuk semua", check(["KTP Ayah dan istri, Kartu Keluarga, buku nikah (asli dan fotokopi)", "**Buku KIA** (catatan pemeriksaan kehamilan)", "Kartu BPJS Kesehatan atau kartu asuransi", "Surat rujukan, bila bersalin di rumah sakit dengan BPJS", "Hasil pemeriksaan terakhir (USG, laboratorium)"], { cols: true }), { keep: true })}
${sec("Kendaraan dan rumah", check(["**Bensin minimal setengah tangki** sejak tiga minggu sebelum HPL", "**Uang tunai** untuk parkir, tol, atau saat pembayaran digital tidak bisa dipakai", "**Penjaga rumah** dan kakak si kecil (bila ada) sudah dihubungi: ……………………", "Ketiga tas diletakkan di satu tempat dekat pintu, **lalu difoto isinya**"]), { keep: true })}
${say("“Sayang, tas Ayah sudah siap di dekat pintu, map dokumen juga. Ada yang masih kurang di tasmu? Biar Ayah yang belikan besok.”")}`,
  };

  /* 2. KARTU RENCANA HARI H — Bagian 1.2–1.3 */
  const rencanaHariH = {
    id: "kartu-rencana-hari-h",
    file: "AyahSiaga-Kartu-Rencana-Hari-H",
    theme: "ayah",
    draft: "DRAF · tanda persalinan dan tanda bahaya mengikuti naskah Bagian 1 yang masih menunggu tinjauan bidan/dokter kandungan.",
    css: CSS_SAY + ".lamp{padding:2.4mm 3.4mm;margin-bottom:2.6mm}.sec{margin-bottom:4mm}",
    html: () => `
${A({ title: "Kartu Rencana Hari H", art: "map", lead: "Isi bersama istri, cetak, lalu simpan fotonya di HP istri dan di HP orang pengganti.", ref: "Bagian 1.2 dan 1.3" })}
${sec("Rute", `${fields([["Tujuan (RS / klinik):"], ["Pintu IGD / ruang bersalin:", "s"], ["Waktu tempuh jam sibuk:", "s"], ["Waktu tempuh malam:", "s"], ["Tempat parkir / turun penumpang:"], ["Berkas pendaftaran malam:", "l"]])}${p("Uji rute **dua kali** (jam sibuk dan malam), lalu simpan lokasi pintunya di peta HP dan bagikan ke istri.", "small")}`, { keep: true })}
${sec("Rencana A, B, dan C", table([{ h: "", w: "8%" }, { h: "Caranya", w: "36%" }, { h: "Siapa / nomor", w: "56%" }], [["**A**", "Ayah mengantar dengan kendaraan sendiri", ""], ["**B**", "Taksi daring atau kerabat yang tinggal dekat", ""], ["**C**", "Ambulans RS / puskesmas, atau 119", ""], ["**Pengganti**", "Bila Ayah dinas / jauh dari rumah", ""]], { tall: true }), { keep: true })}
${fields([["Jawaban bidan: “berangkat saat mulas tiap …… menit”", "l"], ["Penjaga rumah & kakak si kecil:", "l"]])}
${lamp("hijau", "Hijau: tetap tenang", p("Mulas sesekali, belum teratur, hilang saat berbaring atau berjalan. **Catat jam setiap mulas.** Pastikan tas dan kendaraan siap."))}
${lamp("kuning", "Kuning: berangkat sekarang", p("Mulas teratur dan makin sering, keluar lendir bercampur darah, atau **air ketuban keluar walau belum mulas**. Kabari bidan atau RS dalam perjalanan."))}
${lamp("merah", "Merah: langsung ke IGD (atau ambulans / 119)", p("Perdarahan banyak, air ketuban hijau atau berbau, kejang, sakit kepala hebat atau pandangan kabur, demam, gerakan janin jauh berkurang."))}
${pb}
${sec("Sepuluh menit pertama saat ketuban pecah", ol(["**Tenangkan diri**: tarik napas, baca *bismillah*.", "**Lihat warnanya**: jernih, atau hijau dan berbau?", "**Bantu istri berganti pakaian** dan memakai pembalut. Jangan biarkan ia mengangkat tas.", "**Ambil tiga tas dan map dokumen** dari dekat pintu.", "**Kabari bidan atau RS** bahwa Ayah dan istri sedang menuju ke sana.", "**Berangkat** lewat rute yang sudah diuji. Kabar ke keluarga cukup satu pesan singkat."]), { keep: true })}
${say("“Bu Bidan, istri saya hamil [..] minggu. Ketubannya pecah jam [..], warnanya [jernih], mulasnya tiap [..] menit. Kami berangkat sekarang, kira-kira [..] menit lagi sampai.”")}
${sec("Catatan kontraksi", table([{ h: "Jam mulai", w: "25%" }, { h: "Lama (detik)", w: "25%" }, { h: "Jarak dari sebelumnya (menit)", w: "25%" }, { h: "Catatan", w: "25%" }], [], { blank: 8, cls: "compact" }), { keep: true })}
${sec("Nomor penting", NOMOR([["Dokter / bidan yang memeriksa", "", ""], ["Orang pengganti pengantar", "", ""]]), { keep: true })}`,
  };

  /* 3. KARTU LIMA KETERAMPILAN DASAR — Bagian 2.2 */
  const limaKeterampilan = {
    id: "kartu-lima-keterampilan",
    file: "AyahSiaga-Kartu-Lima-Keterampilan-Dasar",
    theme: "ayah",
    css: CSS_SAY + ".box{padding:2.6mm 3.2mm}.box h3{font-size:10.4pt;color:var(--accd)}ol.steps li{margin-bottom:.6mm}",
    html: () => `
${A({ title: "Lima Keterampilan Dasar", art: "dad", lead: "Seperti belajar menyetir: canggung di awal, lancar karena sering dilakukan. Tempel di dekat tempat mengganti popok.", ref: "Bagian 2.2" })}
<div class="two">
${box("1. Menggendong", p("Selalu **topang kepala dan leher** dengan satu tangan; tangan lain menyangga bokong. Dekap ke dada Ayah: banyak bayi cepat tenang mendengar detak jantung dan suara yang berat."))}
${box("2. Menyendawakan", ol(["Kain bersih di bahu Ayah.", "Gendong tegak, dagu bersandar di bahu.", "Tepuk atau usap punggung pelan, dari bawah ke atas.", "Belum bersendawa? Coba duduk di pangkuan, dada dan dagu ditopang."]))}
${box("3. Mengganti popok", ol(["Siapkan semua dulu: popok, kapas, air hangat, kain lap. **Jangan tinggalkan si kecil di tempat tinggi.**", "Bersihkan **dari depan ke belakang**.", "Keringkan lipatan paha dan bokong.", "Pasang popok **di bawah tali pusat** yang belum lepas.", "Cuci tangan. Ceritakan isi popok ke istri."]))}
${box("4. Menyeka dan memandikan", p("Selama tali pusat belum lepas, cukup **seka dengan waslap dan air hangat**. Jadikan memandikan sebagai “waktu Ayah” setiap sore: rutin, menyenangkan, dan memberi istri jeda setengah jam. Siapkan semua perlengkapan sebelum mulai."))}
</div>
<p></p>
${box("5. Menenangkan tangis", `${ol(["**Cek kebutuhan dasar:** lapar, popok basah, kepanasan atau kedinginan, ingin bersendawa.", "**Dekap di dada** dan ayun pelan sambil berjalan.", "**Suara “sshh” panjang** di dekat telinga, atau bicara dengan suara rendah.", "**Kurangi rangsangan:** lampu redup, TV mati, jauh dari keramaian.", "**Mulai kesal?** Letakkan si kecil telentang di kasurnya yang aman, keluar kamar sebentar, tarik napas, lalu kembali."])}`)}
<p></p>
${lamp("merah", "Jangan pernah mengguncang bayi, sekesal apa pun", p("Guncangan bisa menyebabkan cedera otak yang serius dan permanen. Tidak semua tangisan bisa langsung dihentikan, dan itu bukan kegagalan Ayah."))}
${say("“Ajari aku cara menggendong yang paling dia suka, ya. Besok sore aku yang mandikan.”")}`,
  };

  /* 4. JADWAL JAGA MALAM — Bagian 2.3 */
  const jagaMalam = {
    id: "jadwal-jaga-malam",
    file: "AyahSiaga-Jadwal-Jaga-Malam",
    theme: "ayah",
    css: CSS_SAY + ".art{width:30mm}.head{margin-bottom:3.5mm;padding-bottom:3mm}.sec{margin-bottom:3.4mm}ul.check li{padding:.9mm 0}table.form td{height:6.2mm}table.form.tall td{height:8mm}.box{padding:2.4mm 3mm}",
    html: () => `
${A({ title: "Jadwal Jaga Malam", art: "moonbaby", lead: "Isi bersama istri **di siang hari**, bukan diperdebatkan jam tiga pagi. Bergiliran, supaya masing-masing mendapat tidur panjang 4–5 jam. Tempel di kamar.", ref: "Bagian 2.3: Membagi jaga malam" })}
${sec("Contoh untuk bayi yang disusui langsung", table([{ h: "Waktu", w: "18%" }, { h: "Istri", w: "24%" }, { h: "Ayah", w: "58%" }], [["21.00–01.00", "Tidur", "Berjaga. Bawa si kecil ke istri saat lapar, lalu ambil alih sendawa, popok, dan menidurkan kembali"], ["01.00–05.00", "Berjaga dan menyusui", "Tidur"], ["05.00–07.00", "Tidur lagi", "Ambil alih si kecil sebelum berangkat kerja"]], { cls: "info" }), { keep: true })}
${sec("Jadwal kami", table([{ h: "Waktu", w: "20%" }, { h: "Istri", w: "30%" }, { h: "Ayah", w: "30%" }, { h: "Catatan", w: "20%" }], [], { blank: 5, tall: true }), { keep: true })}
${sec("Siapa berjaga minggu ini", table([{ h: "Malam", w: "16%" }, ...["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((h) => ({ h, w: "12%" }))], [["Shift 1", "", "", "", "", "", "", ""], ["Shift 2", "", "", "", "", "", "", ""], ["Pagi", "", "", "", "", "", "", ""]], { tall: true }), { keep: true })}
<div class="two">
${box("Pos malam di dekat kasur", check(["Popok dan kapas", "Air minum untuk istri", "Lampu redup", "Kain sendawa", "……………………"]))}
${box("Tidur aman: aturan nomor satu", ul(["Selalu **telentang**, di kasurnya sendiri yang datar dan kosong", "Ayah sangat mengantuk saat menggendong? **Letakkan si kecil di kasurnya dulu**", "**Jangan tertidur bersamanya di sofa atau kursi**"]))}
</div>
<p></p>
${say("“Malam ini aku jaga sampai jam satu. Kalau dia lapar, aku bawa ke kamu, habis itu aku yang sendawakan dan tidurkan lagi. Kamu tidur duluan, ya.”")}`,
  };

  /* 5. KARTU YANG BISA AYAH LAKUKAN SAAT ISTRI MENYUSUI — Bagian 3.2–3.3 */
  const saatMenyusui = {
    id: "kartu-ayah-saat-menyusui",
    file: "AyahSiaga-Kartu-Yang-Bisa-Ayah-Lakukan-Saat-Istri-Menyusui",
    theme: "ayah",
    css: CSS_SAY + "table.form.info td{font-size:8.6pt}",
    html: () => `
${A({ title: "Saat Istri Menyusui", art: "nursing", lead: "Istri duduk menyusui beberapa jam setiap hari (8–12 kali, 10–40 menit sekali). Ayah mengurus semua yang ada di sekitar sesi itu. Tempel di dekat pos menyusui.", ref: "Bagian 3: Ayah dan keberhasilan menyusui" })}
${sec("Di setiap sesi", check(["**Antar si kecil ke istri** saat tanda lapar muncul: menoleh mencari puting, mengecap, tangan ke mulut. Menangis = tanda lapar yang sudah terlambat", "**Air minum dan camilan** di dekat istri setiap kali mulai menyusui", "**Atur bantal** di punggung dan di bawah lengan istri", "**Ambil alih sendawa** setelah selesai, supaya istri bisa langsung istirahat", "**Ganti popok** sesudah menyusu, lalu tidurkan kembali", "Istri meringis setiap mulai menyusu? **Jangan dianggap biasa:** baca soal pelekatan bersama (Bab 3 Mom & Baby Kit)"]), { keep: true })}
${box("Pos menyusui: isi ulang setiap malam", check(["Kursi atau kasur dengan bantal", "Botol air minum", "Camilan", "Tisu", "Kain sendawa", "Pengisi daya HP"], { cols: true }))}
<p></p>
${sec("Menjadi tameng dari komentar", `${table([{ h: "Komentar", w: "30%" }, { h: "Jawaban yang bisa Ayah berikan", w: "70%" }],
  [["“ASI-nya encer, pantas bayinya rewel.”", "“Kata bidan memang begitu, Bu. ASI yang awal lebih encer, yang akhir lebih kental.”"], ["“Bayinya lapar terus, ASI-nya kurang tuh.”", "“Memang normal sering menyusu, Bu. Popok basahnya banyak, kok.”"], ["“Kasih susu formula saja, biar kenyang.”", "“Kami ikuti saran bidan dulu, ya, Bu. Kalau perlu tambahan, nanti bidan yang memutuskan.”"], ["“Kok payudaranya lembek? ASI-nya habis.”", "“Itu normal, Bu. Yang penting berat badannya naik.”"]], { cls: "info" })}
${p("Ayah tidak perlu menang debat. Sampaikan dengan tenang, lalu alihkan pembicaraan atau antar istri ke kamar. Bicarakan dengan orang tua Ayah secara pribadi.", "small")}`, { keep: true })}
${note("<p><b>Ukuran yang lebih bisa dipercaya daripada komentar:</b> popok basah 6 kali atau lebih sehari sejak hari kelima, dan berat badan kembali ke berat lahir di usia 10–14 hari.</p>")}
${say("“Kamu fokus menyusui saja. Airnya sudah aku taruh di situ, nanti sendawanya aku yang pegang.”")}`,
  };

  /* 6. CHECKLIST PERLENGKAPAN ASIP — Bagian 3.4 */
  const perlengkapanAsip = {
    id: "checklist-perlengkapan-asip",
    file: "AyahSiaga-Checklist-Perlengkapan-ASIP",
    theme: "ayah",
    css: CSS_SAY + ".art{width:30mm}.head{margin-bottom:3.5mm;padding-bottom:3mm}.sec{margin-bottom:3.4mm}ul.check li{padding:.9mm 0}table.form td{height:6.2mm}table.form.tall td{height:8mm}.box{padding:2.4mm 3mm}",
    html: () => `
${A({ title: "Checklist Perlengkapan ASIP", art: "pump", lead: "Lengkapi **2–4 minggu sebelum istri kembali bekerja**. Ayah memegang “rantai dingin” ASIP, dari tas istri sampai ke mulut si kecil.", ref: "Bagian 3.4: Saat istri kembali bekerja" })}
${fields([["Istri mulai bekerja:", "s"], ["Mulai latihan memerah:", "s"]])}
<div class="two">
${box("Memerah", check(["Pompa ASI (atau memerah dengan tangan)", "Suku cadang pompa cadangan", "Sabun dan sikat pencuci perlengkapan", "Ruang laktasi dan jadwal memerah di kantor (tanya HRD)"]))}
${box("Menyimpan & membawa", check(["Wadah atau kantong ASIP", "Spidol / label tanggal dan jam", "*Cooler bag*", "Es batu / *ice pack*", "Tempat khusus di kulkas (bukan pintu) dan freezer"]))}
</div>
<p></p>
${box("Memberi ASIP", check(["Sendok, gelas kecil, atau pipet (cara yang disepakati bersama istri dan bidan)", "Wadah air hangat untuk menghangatkan", "Pengasuh / keluarga di rumah sudah berlatih memberi ASIP bersama Ayah, sebelum hari pertama istri bekerja"]))}
<p></p>
${sec("Rantai dingin ASIP", ol(["**Perah.** Istri memerah kira-kira setiap 3 jam. Pastikan perlengkapan lengkap dan bersih setiap pagi.", "**Label.** Tanggal dan jam perah di setiap kantong atau botol.", "**Simpan.** Bawa pulang dengan *cooler bag* berisi es, lalu ke kulkas atau freezer. Yang paling lama dipakai lebih dulu.", "**Hangatkan.** Cairkan di kulkas semalaman, lalu rendam di air hangat. **Bukan microwave, bukan direbus.**", "**Berikan** dengan sendok, gelas kecil, atau pipet, supaya tidak bingung puting."]), { keep: true })}
${sec("Batas waktu yang perlu Ayah hafal", table([{ h: "Tempat", w: "62%" }, { h: "Batas waktu", w: "38%" }], [["Suhu ruang (25°C atau kurang)", "**4 jam**"], ["*Cooler bag* dengan es batu", "**24 jam**"], ["Kulkas (bukan pintu)", "**4 hari**"], ["Freezer kulkas satu pintu", "**2 minggu**"], ["Freezer kulkas dua pintu", "**3–6 bulan**"], ["ASIP beku yang sudah dicairkan", "**24 jam** di kulkas, jangan dibekukan lagi"], ["Sisa ASIP yang sudah diminum", "Habiskan dalam **1–2 jam**, sisanya dibuang"]], { cls: "compact" }), { keep: true })}
${say("“Mulai minggu ini, urusan cuci perlengkapan pompa dan label ASIP biar aku yang pegang. Kamu fokus memerah saja.”")}`,
  };

  /* 7. KARTU TANDA BAHAYA KESEHATAN JIWA — Bagian 4.1, 4.3, 4.4 */
  const tandaJiwa = {
    id: "kartu-tanda-bahaya-jiwa",
    file: "AyahSiaga-Kartu-Tanda-Bahaya-Kesehatan-Jiwa",
    theme: "ayah",
    draft: "DRAF · tanda bahaya dan layanan mengikuti naskah Bagian 4 yang masih menunggu tinjauan psikolog/psikiater. Nomor Healing119 dicek per Desember 2026; periksa lagi sebelum dijual.",
    css: CSS_SAY + ".lamp{padding:2.6mm 3.6mm}",
    html: () => `
${A({ title: "Tanda Bahaya Kesehatan Jiwa", art: "cloud", lead: "Merah, kuning, hijau: kapan harus hari ini juga, kapan buat janji minggu ini. Tempel di pintu kulkas.", ref: "Bagian 4: Saat istri tidak baik-baik saja, dan saat Ayah juga tidak" })}
${lamp("merah", "MERAH · Hari ini juga, jangan ditunda", `${ul(["Istri berbicara tentang ingin mati, ingin menghilang, atau ingin menyakiti dirinya sendiri atau si kecil", "Istri melihat atau mendengar sesuatu yang tidak ada, bingung, atau bicaranya kacau", "Istri sama sekali tidak tidur selama beberapa hari, walau ada kesempatan"])}<p><b>Jangan tinggalkan istri sendirian.</b> Minta orang lain menjaga si kecil. Segera ke <b>IGD terdekat</b> atau telepon <b>119</b>. Dukungan kesehatan jiwa: <span class="big119">Healing119 · 119 ekstensi 8</span> (gratis, 24 jam).</p>`)}
${lamp("kuning", "KUNING · Dalam minggu ini, buat janji dengan tenaga kesehatan", ul(["Sedih, hampa, atau cemas **lebih dari 2 minggu**", "Kehilangan minat pada hal yang dulu disukai, termasuk pada si kecil", "Sangat kewalahan sampai sulit mengurus diri atau si kecil", "Ayah atau keluarga merasa istri “berubah” dan mengkhawatirkannya"]))}
${lamp("hijau", "HIJAU · Cukup diperhatikan dan didukung", p("Mudah menangis dan perasaan naik-turun di **2 minggu pertama** (hari ke-2 sampai ke-5 mulai), yang perlahan membaik. Butuh: istirahat, dukungan, ditemani."))}
<div class="two">
${box("Ayah juga bisa tidak baik-baik saja", `${p("Lebih dari 2 minggu? Itu bukan kelemahan. Ceritakan pada istri, sahabat, atau tenaga kesehatan.", "small")}${ul(["Mudah marah, sering membentak", "Pulang makin larut, lembur terus", "Lebih lama di HP, game, atau tontonan", "Rokok atau kopi makin banyak", "Menarik diri dari istri dan si kecil", "Lelah yang tidak hilang, cemas soal uang, merasa tidak berguna"])}`)}
${box("Peran Ayah", ul(["**Cari jadwalnya**", "**Antar**, dan temani masuk bila istri mau", "**Jaga si kecil** selama istri diperiksa", "Dengarkan tanpa menghakimi"]))}
</div>
<p></p>
${say("“Aku khawatir sama kamu, dan aku sayang kamu. Hari ini kita ke dokter, ya. Aku temani dari awal sampai selesai.”")}`,
  };

  /* 8. DAFTAR LAYANAN BANTUAN — Bagian 4.5 */
  const layananBantuan = {
    id: "daftar-layanan-bantuan",
    file: "AyahSiaga-Daftar-Layanan-Bantuan",
    theme: "ayah",
    draft: "DRAF · nomor Healing119 dicek per Desember 2026 (naskah Bagian 4.5). Periksa lagi sebelum dijual, karena layanan bisa berubah.",
    css: CSS_SAY + "table.svc td{vertical-align:top;height:auto;padding:2mm}table.svc td:first-child{font-weight:700;color:var(--accd)}table.svc .ln{display:block;border-bottom:.6pt solid var(--muted);height:5.4mm}table.svc td{padding:1.4mm 2mm}" + ".art{width:30mm}.head{margin-bottom:3.5mm;padding-bottom:3mm}.sec{margin-bottom:3.4mm}ul.check li{padding:.9mm 0}table.form td{height:6.2mm}table.form.tall td{height:8mm}.box{padding:2.4mm 3mm}",
    html: () => `
${A({ title: "Daftar Layanan Bantuan", art: "phonecall", lead: "Isi nama dan nomornya sekarang, saat semua baik-baik saja. Saat dibutuhkan, Ayah tinggal menelepon. Mencari bantuan tidak harus langsung ke psikiater.", ref: "Bagian 4.5: Ke mana mencari bantuan" })}
${table([{ h: "Layanan", w: "24%" }, { h: "Untuk apa", w: "36%" }, { h: "Nama, alamat, nomor", w: "40%" }],
  [["Bidan / puskesmas", "Pintu pertama yang paling dekat. Bisa skrining dan merujuk. Sampaikan saat kunjungan nifas atau imunisasi", '<span class="ln"></span><span class="ln"></span>'],
   ["Dokter umum / dokter kandungan", "Memeriksa penyebab fisik (anemia, tiroid) dan merujuk ke layanan kesehatan jiwa", '<span class="ln"></span><span class="ln"></span>'],
   ["Psikolog klinis", "Konseling dan terapi bicara", '<span class="ln"></span><span class="ln"></span>'],
   ["Psikiater", "Dokter spesialis kesehatan jiwa; bila perlu meresepkan obat yang aman untuk ibu menyusui", '<span class="ln"></span><span class="ln"></span>'],
   ["Healing119", "Dukungan kesehatan jiwa gratis dari Kemenkes, 24 jam. healing119.id", "**119 ekstensi 8**"],
   ["IGD terdekat", "Keadaan darurat (lihat Kartu Tanda Bahaya)", '<span class="ln"></span><span class="ln"></span>'],
   ["Gawat darurat", "Ambulans dan keadaan darurat", "**119**"]], { cls: "svc" })}
${sec("Orang yang bisa dihubungi", table([{ h: "Nama", w: "34%" }, { h: "Hubungan", w: "30%" }, { h: "Nomor", w: "36%" }], [], { blank: 3 }), { keep: true })}
${sec("Catatan janji", table([{ h: "Tanggal", w: "18%" }, { h: "Ke mana", w: "34%" }, { h: "Siapa menjaga si kecil", w: "28%" }, { h: "Selesai", w: "20%", cb: true }], [], { blank: 2 }), { keep: true })}
${say("“Aku sudah cari jadwal psikolog di dekat sini. Kamis sore aku izin pulang cepat, kita berangkat bareng, ya. Si kecil biar aku yang gendong.”")}`,
  };

  /* 9. TEMPLATE ANGGARAN KELUARGA BARU — Bagian 5.1, 5.2, 5.4 */
  const COLS_ANG = [{ h: "Pos", w: "40%" }, { h: "Rencana (Rp)", w: "20%" }, { h: "Realisasi (Rp)", w: "20%" }, { h: "Selisih", w: "20%" }];
  const anggaran = {
    id: "template-anggaran-keluarga-baru",
    file: "AyahSiaga-Template-Anggaran-Keluarga-Baru",
    theme: "ayah",
    html: () => `
${A({ title: "Anggaran Keluarga Baru", art: "wallet", lead: "Anggaran bukan untuk membatasi, tapi memberi setiap rupiah tugasnya. **Sisihkan tabungan dan sedekah di hari gajian, lalu hidup dari sisanya.**", ref: "Bagian 5: Keuangan keluarga baru" })}
${fields([["Bulan:", "s"], ["Penghasilan Ayah: Rp", "s"], ["Penghasilan istri: Rp", "s"], ["Total: Rp", "s"]])}
${sec("Lima pos dari hari gajian", `${table(COLS_ANG, [
  G("1. Zakat, infak, sedekah · sesuai kemampuan, ditunaikan lebih dulu"), ["Zakat penghasilan (bila sudah wajib)", "", "", ""], ["Infak / sedekah", "", "", ""],
  G("2. Tabungan dan dana darurat · contoh 10–20%, disisihkan di awal"), ["Dana darurat", "", "", ""], ["Tabungan tujuan (aqiqah, pendidikan, dll.)", "", "", ""],
  G("3. Kebutuhan pokok · contoh 50–60%"), ["Makan dan belanja dapur", "", "", ""], ["Sewa / cicilan rumah", "", "", ""], ["Listrik, air, internet", "", "", ""], ["Transportasi", "", "", ""], ["Popok dan kebutuhan si kecil", "", "", ""], ["Iuran BPJS keluarga", "", "", ""],
  G("4. Cicilan utang · sebaiknya tidak lebih dari 30%"), ["", "", "", ""], ["", "", "", ""],
  G("5. Kebutuhan pribadi dan keluarga · sisanya"), ["Kebutuhan Ayah", "", "", ""], ["Uang pribadi istri", "", "", ""], ["Hiburan, hadiah", "", "", ""],
], { cls: "compact", total: ["Total", "", "", ""] })}
${p("Persentase hanya contoh titik awal. Sesuaikan dengan keadaan keluarga.", "small")}`)}
${pb}
${sec("Biaya tahun pertama yang sering terlupa", table([{ h: "Pos", w: "48%" }, { h: "Perkiraan (Rp)", w: "18%" }, { h: "Kapan", w: "18%" }, { h: "Disiapkan", w: "16%", cb: true }],
  ["Kontrol nifas dan kontrol bayi di luar jadwal BPJS", "Popok dan tisu basah, setiap minggu sepanjang tahun", "Baju yang kekecilan setiap 2–3 bulan", "Imunisasi tambahan IDAI, bila dipilih", "Aqiqah, bila direncanakan di tahun pertama", "Perlengkapan memerah dan menyimpan ASIP", "Bahan dan alat MPASI mulai 6 bulan", "Pengasuh atau daycare bila istri kembali bekerja", "Obat, vitamin, ongkos ke fasilitas kesehatan saat sakit"].map((t) => [t, "", "", CB]), { cls: "compact", blank: 2 }), { keep: true })}
<div class="three">
${box("Wajib", ul(["Popok", "Kebutuhan kesehatan, imunisasi", "Makanan bergizi untuk istri menyusui"]))}
${box("Bisa ditunda", ul(["Stroller mahal", "Mainan, baju bermerek", "Sesi foto"]))}
${box("Bisa lungsuran", ul(["Baju bayi, bak mandi", "Gendongan", "Kasur bayi yang kokoh dan sesuai aturan tidur aman"]))}
</div>
<p></p>
${sec("Catatan rapat keuangan bulanan (30 menit)", `${p("Aturannya: **tidak ada rahasia dan tidak ada yang disalahkan.** Tutup dengan doa.", "small")}
${table([{ h: "Agenda", w: "34%" }, { h: "Catatan", w: "66%" }], [["1. Syukuri dulu (5 mnt)", ""], ["2. Lihat pemasukan (5 mnt)", ""], ["3. Lihat pengeluaran vs anggaran (10 mnt)", ""], ["4. Rencana bulan depan (5 mnt)", ""], ["5. Satu langkah yang disepakati (5 mnt)", ""]], { tall: true })}`, { keep: true })}`,
  };

  /* 10. CHECKLIST DOKUMEN PERLINDUNGAN — Bagian 5.3 (+ 1.1, 1.6) */
  const dokumen = {
    id: "checklist-dokumen-perlindungan",
    file: "AyahSiaga-Checklist-Dokumen-Perlindungan",
    theme: "ayah",
    draft: "DRAF · batas waktu akta kelahiran dan BPJS bayi mengikuti naskah Bagian 1.6. Cocokkan dengan aturan Dukcapil dan BPJS terbaru sebelum dijual.",
    css: CSS_SAY + ".art{width:30mm}.head{margin-bottom:3.5mm;padding-bottom:3mm}.sec{margin-bottom:3.4mm}ul.check li{padding:.9mm 0}table.form td{height:6.2mm}table.form.tall td{height:8mm}.box{padding:2.4mm 3mm}",
    html: () => `
${A({ title: "Checklist Dokumen Perlindungan", art: "certificate", lead: "Semua dokumen keluarga dalam **satu map**. Pastikan istri tahu letak map itu dan cara mengakses rekening penting.", ref: "Bagian 5.3 (dan Bagian 1.6)" })}
${fields([["Map disimpan di:", "l"]])}
${sec("Identitas keluarga", check(["KTP Ayah dan istri", "Kartu Keluarga (versi baru dengan nama si kecil)", "Buku nikah", "Akta kelahiran Ayah dan istri"], { cols: true }), { keep: true })}
${sec("Dokumen si kecil", table([{ h: "Dokumen", w: "34%" }, { h: "Di mana", w: "32%" }, { h: "Batas waktu", w: "20%" }, { h: "Selesai", w: "14%", cb: true }],
  [["Surat keterangan lahir", "RS, klinik, atau bidan", "Minta sebelum pulang", CB], ["Akta kelahiran (gratis bila dalam 60 hari)", "Dinas Dukcapil, loket atau daring", "**60 hari** sejak lahir", CB], ["Kartu Keluarga baru", "Dinas Dukcapil, sering bersamaan akta", "Bersamaan akta", CB], ["BPJS Kesehatan si kecil (tidak otomatis)", "Mobile JKN atau kantor cabang", "**28 hari** sejak lahir", CB], ["Buku KIA", "Dari bidan / puskesmas", "Selalu dibawa", CB]]), { keep: true })}
${sec("Perlindungan berlapis", table([{ h: "Lapis", w: "30%" }, { h: "Keterangan", w: "50%" }, { h: "Beres", w: "20%", cb: true }],
  [["**Dana darurat**", "Rekening terpisah, mudah dicairkan. Target ± 6 bulan pengeluaran; mulai dari 1 bulan dulu. Saat ini: Rp ……………", CB], ["**BPJS Kesehatan semua anggota**", "Iuran tidak menunggak. Nomor kartu dicatat di bawah", CB], ["**Asuransi tambahan** (bila perlu)", "Misalnya asuransi jiwa pencari nafkah utama. Polis dipahami; produk syariah: tanyakan akadnya", CB]]), { keep: true })}
${sec("Daftar rekening dan polis", table([{ h: "Jenis", w: "22%" }, { h: "Bank / perusahaan", w: "26%" }, { h: "Nomor", w: "30%" }, { h: "Atas nama", w: "22%" }], [["BPJS Ayah", "", "", ""], ["BPJS istri", "", "", ""], ["BPJS si kecil", "", "", ""], ["Rekening harian", "", "", ""], ["Rekening dana darurat", "", "", ""], ["Polis asuransi", "", "", ""]], { cls: "compact" }), { keep: true })}
${say("“Ini map dokumen keluarga kita. Kalau terjadi apa-apa sama aku, semua yang kamu butuhkan ada di sini.”")}`,
  };

  /* 11. KALENDER MAIN 0–12 BULAN — Bagian 6.3 (+ Bab 13.2 Mom & Baby Kit) */
  const MAIN = [
    ["Bulan 1", ["Kontak kulit ke kulit di dada Ayah", "Tatap matanya 20–30 cm sambil tersenyum dan bicara", "Ceritakan apa yang Ayah lakukan dengan suara rendah", "Tummy time di dada Ayah"]],
    ["Bulan 2", ["Gerakkan kain berwarna kontras perlahan, biar diikuti mata", "Nyanyikan lagu sambil mengusap tangannya", "Tummy time di lantai beralas, diawasi", "Tiru ekspresi wajahnya: senyum, buka mulut"]],
    ["Bulan 3", ["Balas “ooh” dan “aah”-nya seperti mengobrol", "Mainan sedikit di luar jangkauan, biar ia meraih", "Gerakkan tangan dan kakinya pelan sambil bernyanyi", "Tummy time dengan mainan di depannya"]],
    ["Bulan 4", ["Kerincingan dari botol berisi beras, tertutup rapat", "Tunjukkan wajahnya di cermin", "Ajak berguling pelan ke kanan dan kiri", "Angkat pelan sambil menopang kepala dan badannya"]],
    ["Bulan 5", ["Balas ocehannya, beri jeda supaya ia “menjawab”", "Pindahkan mainan dari tangan ke tangan", "Mengayun pelan dalam dekapan Ayah", "Bacakan buku bergambar besar"]],
    ["Bulan 6", ["Ciluk-ba dengan kain", "Wadah plastik dan sendok untuk dipukul-pukul", "Duduk dengan bantuan sambil bermain", "Sebut nama orang di rumah sambil menunjuk"]],
    ["Bulan 7", ["Sembunyikan mainan di bawah kain, ajak mencari", "“Pesawat-pesawatan” pelan di lengan Ayah (leher sudah kuat)", "Tepuk tangan dan dadah bersama", "Ikut menyuapi MPASI sambil menyebut nama makanannya"]],
    ["Bulan 8", ["Terowongan bantal untuk dirangkak", "Masukkan dan keluarkan benda dari baskom", "Tunjuk dan sebut nama benda di rumah", "Buku bergambar sebelum tidur"]],
    ["Bulan 9", ["Kejar-kejaran merangkak (Ayah ikut merangkak)", "Ambil benda kecil yang aman dengan jari, diawasi", "Panggil namanya dari arah berbeda", "Lagu bergerak sambil tepuk tangan"]],
    ["Bulan 10", ["Berdiri berpegangan sambil meraih mainan", "Masukkan benda ke kardus berlubang", "Menggelitik sebentar, berhenti saat ia memalingkan wajah", "Jalan-jalan sore, sebut yang dilihat"]],
    ["Bulan 11", ["Menumpuk 2 gelas plastik", "Dorong mainan atau kardus sambil berjalan berpegangan", "Tiru suara hewan dari buku", "Main bola gelinding bolak-balik"]],
    ["Bulan 12", ["Melangkah berpegangan tangan Ayah", "Menarik mainan bertali", "Meniru pekerjaan rumah: mengelap meja", "Bacakan buku 10 menit, tunjuk gambarnya"]],
  ];
  const kalenderMain = {
    id: "kalender-main-0-12-bulan",
    file: "AyahSiaga-Kalender-Main-0-12-Bulan",
    theme: "ayah",
    css: "table.km td{height:9.4mm;font-size:8.2pt;vertical-align:middle}table.km td:first-child{font-weight:700;color:var(--accd)}table.km .cb{margin-right:1.4mm}.sec{margin-bottom:4mm}",
    html: () => `
${A({ title: "Kalender Main 0–12 Bulan", art: "ball", lead: "Satu ide bermain Ayah untuk setiap minggu. Cukup **10–15 menit dengan penuh perhatian**, beberapa kali sehari, tanpa HP. Centang setelah dicoba.", ref: "Bagian 6.3 · ide sampai 3 tahun ada di Bab 13 Mom & Baby Kit" })}
${table([{ h: "", w: "12%" }, { h: "Minggu 1", w: "22%" }, { h: "Minggu 2", w: "22%" }, { h: "Minggu 3", w: "22%" }, { h: "Minggu 4", w: "22%" }],
  MAIN.slice(0, 6).map(([b, ide]) => [b, ...ide.map((t) => `${CB} ${md(t)}`)]), { cls: "km" })}
${pb}
${table([{ h: "", w: "12%" }, { h: "Minggu 1", w: "22%" }, { h: "Minggu 2", w: "22%" }, { h: "Minggu 3", w: "22%" }, { h: "Minggu 4", w: "22%" }],
  MAIN.slice(6).map(([b, ide]) => [b, ...ide.map((t) => `${CB} ${md(t)}`)]), { cls: "km" })}
${sec("Bermain fisik yang aman", table([{ h: "Boleh, dengan pengawasan", w: "50%" }, { h: "Jangan", w: "50%" }],
  [["Mengayun pelan dalam dekapan Ayah", "**Mengguncang bayi**, walau sebentar atau sambil bercanda"], ["Mengangkat pelan sambil menopang kepala dan badan", "**Melempar bayi ke udara** lalu menangkapnya"], ["“Pesawat-pesawatan” pelan di lengan, setelah leher kuat", "Mengayun bayi dengan memegang tangan atau lengannya saja"], ["Tummy time di dada Ayah", "Bermain kasar saat Ayah lelah, mengantuk, atau memegang HP"], ["Menggelitik sebentar, berhenti saat ia memalingkan wajah", "Menggelitik terus walau ia tampak tidak nyaman"]], { cls: "info" }) + p("Guncangan dan lemparan bisa menyebabkan cedera otak serius, walaupun ia tampak tertawa. Sampaikan aturan ini kepada siapa pun yang ikut mengasuh.", "small"), { keep: true })}
${box("Ritual 15 menit sepulang kerja", ol(["**Salam dan peluk (5 menit):** HP disimpan di tempat lain, cuci tangan, ganti baju, peluk si kecil, sapa istri.", "**Main atau ngobrol (5 menit):** ikuti yang ia sukai malam itu.", "**Buku dan doa (5 menit):** satu buku pendek, lalu doa sebelum tidur."]))}`,
  };

  /* 12. KARTU CHECK-IN MINGGUAN — Bagian 7 */
  const checkin = {
    id: "kartu-check-in-mingguan",
    file: "AyahSiaga-Kartu-Check-in-Mingguan",
    theme: "ayah",
    draft: "DRAF · naskah Bagian 7 menyebut kartu ini tanpa daftar pertanyaannya. Lima pertanyaan ini disusun Ummi dari isi Bagian 4 dan 7; tinjau sebelum dijual.",
    css: CSS_SAY + `.qcard{border:.8pt dashed var(--muted);border-radius:3mm;padding:4mm 5mm;margin:0 0 4mm;break-inside:avoid}.qn{display:flex;gap:3mm;align-items:baseline;margin:0 0 2.6mm;font:500 11pt/1.4 Fraunces,Georgia,serif}.qn b{font:700 10pt "Plus Jakarta Sans";color:var(--acc);min-width:5mm}`,
    html: () => `
${A({ title: "Kartu Check-in Mingguan", art: "teacup", lead: "Lima pertanyaan untuk mengobrol berdua setiap akhir pekan, **bukan soal popok dan tagihan**. 15 menit setelah si kecil tidur, HP disimpan.", ref: "Bagian 7: Tetap menjadi suami, bukan hanya Ayah" })}
${note(ul(["Bergantian: masing-masing menjawab, yang lain **mendengarkan sampai selesai** tanpa memberi solusi.", "**Pakai “aku”, bukan “kamu selalu”.** Satu topik dalam satu waktu.", "Kalau ada yang berat untuk dibahas, sepakati waktunya di siang hari. **Jangan berdebat jam dua pagi.**"]), "Aturannya")}
<div class="qcard">
${[["1", "Minggu ini, bagian paling berat buatmu apa?"], ["2", "Ada urusan yang ingin kamu lepas dari kepalamu? Biar aku pegang utuh minggu depan."], ["3", "Kamu tidurnya cukup? Apa yang bisa kita ubah di jadwal jaga malam?"], ["4", "Satu hal yang aku lakukan minggu ini yang membuatmu merasa dibantu, atau disayang?"], ["5", "Satu hal yang kita syukuri minggu ini, dan kapan kencan sederhana kita berikutnya?"]].map(([n, q]) => `<p class="qn"><b>${n}</b><span>${md(q)}</span></p>`).join("")}
</div>
${sec("Catatan check-in", table([{ h: "Tanggal", w: "14%" }, { h: "Yang berat minggu ini", w: "30%" }, { h: "Urusan yang Ayah pegang", w: "28%" }, { h: "Yang disyukuri", w: "28%" }], [], { blank: 8, tall: true }), { keep: true })}
${say("“Aku tidak mau bertengkar sama kamu, aku cuma capek. Kita tidur dulu, besok siang kita bicarakan, ya.”")}`,
  };

  /* 13. LEMBAR KULKAS AYAH — Penutup (+ Bagian 1, 2, 4) */
  const kulkas = {
    id: "lembar-kulkas-ayah",
    file: "AyahSiaga-Lembar-Kulkas-Ayah",
    theme: "ayah",
    draft: "DRAF · tanda bahaya mengikuti naskah Bagian 2 dan 4 yang masih menunggu tinjauan bidan/dokter. Cocokkan dengan Buku KIA terbaru sebelum dijual.",
    css: ".lamp{padding:2.2mm 3.2mm;margin-bottom:2.4mm;font-size:8.8pt}.sec{margin-bottom:3.4mm}h1{font-size:21pt}.art{width:30mm}table.form.compact td{height:5.8mm}",
    html: () => `
${A({ title: "Lembar Kulkas Ayah", art: "fridge", lead: "Satu halaman untuk siapa pun yang ikut menjaga si kecil: nomor darurat, tanda bahaya, dan jadwal jaga malam.", ref: "Penutup: Satu tahun pertama" })}
${sec("Nomor darurat", NOMOR([["Dokter anak", "", ""], ["Ayah", "", ""], ["Bunda", "", ""], ["Healing119 (kesehatan jiwa)", "", "**119 ext. 8**"]]), { keep: true })}
${lamp("merah", "Si kecil: segera ke fasilitas kesehatan bila", ul(["Tidak mau menyusu · demam 37,5°C atau lebih, atau badan sangat dingin", "Napas sangat cepat atau dada tertarik ke dalam · kejang · sangat lemas", "Kuning menyebar sampai telapak tangan dan kaki · tali pusat kemerahan dan berbau"]))}
${lamp("merah", "Istri: segera periksa bila", ul(["Perdarahan banyak · demam · sakit kepala hebat atau pandangan kabur · bengkak di wajah dan kaki", "Sedih yang dalam hingga ingin menyakiti diri sendiri atau si kecil: **jangan tinggalkan sendirian**, ke IGD atau 119"]))}
${sec("Jadwal jaga malam", table([{ h: "Waktu", w: "22%" }, { h: "Yang berjaga", w: "39%" }, { h: "Tugasnya", w: "39%" }], [], { blank: 3, cls: "compact" }), { keep: true })}
<div class="two">
${box("Tidur aman", ul(["Telentang, kasur sendiri yang datar dan kosong", "Jangan tertidur bersamanya di sofa atau kursi"]))}
${box("Aturan untuk semua yang mengasuh", ul(["**Jangan pernah mengguncang bayi**", "Tanpa madu sebelum 1 tahun · obat hanya sesuai anjuran"]))}
</div>`,
  };

  return [tasHariH, rencanaHariH, limaKeterampilan, jagaMalam, saatMenyusui, perlengkapanAsip, tandaJiwa, layananBantuan, anggaran, dokumen, kalenderMain, checkin, kulkas];
};
