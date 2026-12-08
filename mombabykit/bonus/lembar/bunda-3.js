/*
 * Lembar Bab 13–18: stimulasi, gawai, toilet training, doa harian, perasaan Bunda, pembagian tugas.
 * Isi diambil dari content/bab-13.md … bab-18.md. Bila naskah berubah, sesuaikan di sini.
 */
module.exports = (H) => {
  const { head, sec, note, p, ul, ol, lines, fields, box, end, pb, check, table, G, lamp, CB, md, ILLUS } = H;

  /* 1. KALENDER AKTIVITAS STIMULASI — Bab 13.1–13.2 */
  const STIM = [
    ["0–3 bulan", "Mengenal wajah dan suara, mengangkat kepala", ["Tatap matanya dari jarak 20–30 cm sambil tersenyum dan bicara", "*Tummy time*: tengkurap saat bangun dan diawasi", "Gerakkan kain berwarna kontras perlahan agar diikuti mata", "Ceritakan apa yang sedang Bunda lakukan", "Nyanyikan lagu atau selawat sambil mengusap"]],
    ["3–6 bulan", "Meraih, berguling, mengoceh", ["Letakkan mainan sedikit di luar jangkauan", "Balas ocehannya seperti mengobrol", "Kerincingan dari botol berisi beras yang tertutup rapat", "*Tummy time* dengan mainan di depannya", "Tunjukkan wajahnya di cermin"]],
    ["6–9 bulan", "Duduk, memindahkan benda, ciluk-ba", ["Ciluk-ba dengan kain", "Wadah plastik dan sendok untuk dipukul-pukul", "Sembunyikan mainan di bawah kain, ajak mencarinya", "Pindahkan benda dari tangan ke tangan", "Bacakan buku bergambar besar"]],
    ["9–12 bulan", "Merangkak, berdiri, menunjuk, memasukkan benda", ["Masukkan dan keluarkan benda dari kardus atau baskom", "Terowongan bantal untuk dirangkak", "Tunjuk dan sebut nama benda di rumah", "Dadah, tepuk tangan, dan lagu bergerak", "Berdiri berpegangan sambil meraih mainan"]],
    ["12–18 bulan", "Berjalan, menumpuk, meniru, kata pertama", ["Menumpuk 2–3 gelas plastik atau kotak", "Menarik mainan bertali sambil berjalan", "Meniru pekerjaan rumah: menyapu, mengelap meja", "Sebut nama bagian tubuh sambil menunjuk", "Bacakan buku 10 menit sebelum tidur"]],
    ["18–24 bulan", "Berlari, mencoret, 2 kata, pura-pura", ["Mencoret dengan krayon besar di kertas bekas", "Masak-masakan dengan panci kecil", "Menyortir benda berdasarkan warna (diawasi)", "Lempar dan tendang bola", "Lengkapi kalimatnya: “Mobil…” → “Mobil merah!”"]],
    ["2–3 tahun", "Melompat, kalimat pendek, imajinasi, bermain bersama", ["Bermain peran: dokter-dokteran, jualan, telepon-teleponan", "Puzzle 3–6 keping", "Menyanyi sambil bergerak dan melompat", "Membantu menyiram tanaman atau mencuci sayur", "Bergiliran dalam permainan sederhana"]],
  ];
  const kalStim = (u, apa, ide) => `<section class="sec keep">
  <h2>${md(u)} <small>${md(apa)}</small></h2>
  <div class="two"><div>${ul(ide)}</div><div>${table([{ h: "Minggu", w: "16%" }, { h: "Sen", w: "12%", cb: true }, { h: "Sel", w: "12%", cb: true }, { h: "Rab", w: "12%", cb: true }, { h: "Kam", w: "12%", cb: true }, { h: "Jum", w: "12%", cb: true }, { h: "Sab", w: "12%", cb: true }, { h: "Min", w: "12%", cb: true }].map((c, i) => (i ? c : c)), ["1", "2", "3", "4"].map((w) => [w, CB, CB, CB, CB, CB, CB, CB]), { cls: "mini" })}</div></div></section>`;
  const kalenderStimulasi = {
    id: "kalender-aktivitas-stimulasi",
    file: "MomBabyKit-Kalender-Aktivitas-Stimulasi",
    css: ".sec{margin-bottom:4mm}table.form.mini td{height:5.6mm}",
    html: () => `
${head({ title: "Kalender Aktivitas Stimulasi", art: "blocks", tone: "cream", lead: "Pilih kalender sesuai usia si kecil, lalu centang satu aktivitas sederhana setiap hari. 10–15 menit dengan penuh perhatian, beberapa kali sehari, sudah cukup.", ref: "Bab 13: Stimulasi sesuai usia · 0–36 bulan" })}
${note(`<p><b>Prinsip:</b> setiap hari sedikit-sedikit · sambil menjalani rutinitas · dalam suasana senang · ikuti minat si kecil · sedikit di atas kemampuannya · interaksi langsung, bukan layar · libatkan Ayah dan semua pengasuh.</p><p><b>Kotak main dari rumah:</b> wadah plastik, sendok kayu, kain, kardus, botol bekas berisi beras yang tertutup rapat. Benda kecil (tutup botol, kancing, manik-manik) hanya dengan pengawasan penuh.</p>`)}
${STIM.slice(0, 2).map(([u, a, i]) => kalStim(u, a, i)).join("")}
${pb}${STIM.slice(2, 5).map(([u, a, i]) => kalStim(u, a, i)).join("")}
${pb}${STIM.slice(5).map(([u, a, i]) => kalStim(u, a, i)).join("")}
${sec("Membaca buku 10 menit sehari", table([{ h: "Bulan", w: "16%" }, ...Array.from({ length: 31 }, (_, i) => ({ h: String(i + 1), w: "2.7%", cb: true }))], [["", ...Array(31).fill(CB)], ["", ...Array(31).fill(CB)], ["", ...Array(31).fill(CB)]], { cls: "mini read" }), { keep: true })}
${end("Mainan terbaik untuk si kecil adalah wajah dan suara Bunda. 🤍")}`,
  };

  /* 2. TEMPLATE KESEPAKATAN KELUARGA SOAL GAWAI — Bab 14 */
  const gawai = {
    id: "template-kesepakatan-keluarga-soal-gawai",
    file: "MomBabyKit-Template-Kesepakatan-Keluarga-soal-Gawai",
    html: () => `
${head({ title: "Kesepakatan Keluarga soal Gawai", art: "nophone", tone: "sage", lead: "Isi bersama Ayah, lalu bicarakan dengan kakek-nenek dan pengasuh. Tempel di tempat yang mudah terlihat.", ref: "Bab 14: Gawai dan screen time" })}
${note("<p><b>Anjuran IDAI dan WHO:</b> di bawah 1 tahun tidak sama sekali · 1–2 tahun sebaiknya tidak ada (kecuali <i>video call</i> dengan keluarga dekat, didampingi) · 2–3 tahun paling lama 1 jam sehari, didampingi, konten berkualitas. Berlaku juga untuk TV yang menyala di ruang keluarga.</p>")}
${sec("1. Berapa lama dan kapan si kecil boleh menonton", `${check(["Belum boleh sampai usia 2 tahun (kecuali video call keluarga)", "Setelah 2 tahun, paling lama …… menit sehari, pada jam ……………", "Selalu didampingi, dan kami ajak bicara tentang yang ditonton"])}`, { keep: true })}
${sec("2. Waktu dan tempat bebas layar", check(["Saat makan", "Di kamar tidur", "1 jam sebelum tidur", "……………………………………"], { cols: true }), { keep: true })}
${sec("3. Konten yang boleh, dan siapa yang memilih", `${fields([["Yang memilih:", "s"], ["Contoh tontonan yang kami setujui:", "l"]])}${p("Tempo dan gambar pelan, bahasa jelas, mengajarkan hal baik, tanpa iklan. Putar otomatis dimatikan, timer dipasang, tanda 5 menit sebelum selesai.", "small")}`, { keep: true })}
${sec("4. Saat si kecil rewel: pengganti HP", table([{ h: "Situasi", w: "30%" }, { h: "Yang kami lakukan", w: "70%" }],
  [["Bunda memasak", "Panci, sendok kayu, wadah plastik; ajak “membantu” mencuci tomat"], ["Bunda mandi atau shalat", "Area main aman dengan 2–3 mainan yang jarang dikeluarkan; sajadah kecil"], ["Bekerja dari rumah", "“Keranjang kejutan” yang ditukar setiap hari"], ["Perjalanan / ruang tunggu", "Buku kecil, krayon dan kertas, main tebak benda"], ["……………………", ""]], { tall: true }), { keep: true })}
${sec("5. Aturan HP untuk orang dewasa", `${check(["HP diletakkan saat makan, menyusui, bermain, dan menidurkan", "Tidak menonton TV atau video sendiri di ruang tempat si kecil bermain", "Tempat parkir HP di rumah: ……………………………", "Bila harus memakai HP, kami jelaskan dulu kepada si kecil"])}`, { keep: true })}
${sec("Disepakati oleh", `<div class="three">${["Ayah", "Bunda", "Kakek / Nenek", "Pengasuh", "", ""].map((s) => `<div>${H.fields([[s ? s + ":" : "…………:", "l"]])}</div>`).join("")}</div>${fields([["Tanggal:", "s"], ["Ditinjau lagi:", "s"]])}`, { keep: true })}
${note("<p><i>“Dokter anak menyarankan begini, Bu. Kami minta tolong dibantu, ya.”</i> Sampaikan kepada kakek-nenek dengan lembut dan penuh hormat.</p>", "Kalimat untuk kakek-nenek")}`,
  };

  /* 3. CHECKLIST KESIAPAN TOILET TRAINING — Bab 15.5 */
  const SIAP = ["Popok kering 2 jam atau lebih, atau kering setelah tidur siang", "Jadwal BAB cukup teratur", "Memberi tanda saat akan atau sedang buang air (diam, jongkok, bersembunyi, bilang “pup”)", "Tidak nyaman memakai popok basah atau kotor", "Tertarik melihat orang lain ke kamar mandi, ingin ikut", "Bisa menurunkan dan menaikkan celana sendiri", "Bisa duduk tenang beberapa menit", "Memahami perintah sederhana"];
  const kesiapanTT = {
    id: "checklist-kesiapan-toilet-training",
    file: "MomBabyKit-Checklist-Kesiapan-Toilet-Training",
    html: () => `
${head({ title: "Kesiapan Toilet Training", art: "potty", tone: "sage", lead: "Centang tanda kesiapan si kecil setiap minggu. Mulai pelan-pelan saat **sebagian besar** sudah tercentang, umumnya di usia 18 bulan sampai 3 tahun.", ref: "Bab 15.5: Lepas popok dengan bahagia" })}
${table([{ h: "Tanda si kecil siap", w: "52%" }, ...["Mg 1", "Mg 2", "Mg 3", "Mg 4", "Mg 5", "Mg 6"].map((h) => ({ h, w: "8%", cb: true }))], SIAP.map((t) => [t, CB, CB, CB, CB, CB, CB]), { tall: true })}
${fields([["Tanggal mulai minggu 1:", "s"], ["Usia si kecil:", "s"]])}
${lamp("kuning", "Tunda dulu bila", p("Belum banyak tanda yang muncul, atau sedang ada perubahan besar: punya adik, pindah rumah, sakit, atau mulai dititipkan. Memulai terlalu dini justru membuat prosesnya lebih lama."))}
${sec("Persiapan", check(["Kenalkan kata “pipis” dan “pup” (jangan menyebutnya jorok)", "Pispot atau dudukan toilet anak dengan pijakan kaki", "Si kecil sudah mengenal pispotnya (duduk berbaju lengkap, dihias stiker)", "Celana dalam beberapa lembar", "Beberapa hari longgar di rumah, misalnya akhir pekan panjang", "Ayah dan pengasuh sepakat dengan caranya"], { cols: true }), { keep: true })}
${sec("Langkah demi langkah", ol(["**Ajak duduk di pispot** setelah bangun tidur, 15–30 menit setelah makan, sebelum mandi, dan sebelum tidur. Cukup 3–5 menit.", "**Ganti popok dengan celana dalam** di siang hari.", "**Tanggapi tandanya dengan cepat**, ajak ke kamar mandi dengan tenang.", "**Ajarkan cebok** (anak perempuan dari depan ke belakang) dan cuci tangan pakai sabun.", "**Puji usahanya:** *“Hebat, Adik sudah bilang mau pipis!”*", "**Malam hari menyusul belakangan.** Tetap pakai popok sampai popoknya sering kering di pagi hari."]), { keep: true })}`,
  };

  /* 4. TRACKER TOILET TRAINING — Bab 15.5 */
  const JAM_TT = ["06", "07", "08", "09", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21"];
  const trackerTT = {
    id: "tracker-toilet-training",
    file: "MomBabyKit-Tracker-Toilet-Training",
    landscape: true,
    css: `table.tt th{text-align:center;padding:1.2mm .3mm}table.tt td{height:10.5mm;text-align:center;font-size:7pt;color:var(--muted)}.legend{display:flex;gap:7mm;font-size:8.4pt;color:var(--soft);margin:0 0 3mm}.legend b{color:var(--accd)}.head{margin-bottom:3mm;padding-bottom:2.6mm}h1{font-size:19pt}.art{width:28mm}`,
    html: () => `
${head({ title: "Tracker Toilet Training", art: "potty", tone: "sage", lead: "Catat jam si kecil pipis dan pup, berhasil di pispot atau tidak, supaya Bunda bisa melihat polanya.", ref: "Bab 15.5" })}
<div class="legend"><span><b>✓P</b> pipis di pispot</span><span><b>✓U</b> pup di pispot</span><span><b>×P / ×U</b> di celana (tidak apa-apa!)</span><span><b>D</b> diajak duduk, belum keluar</span></div>
${table([{ h: "Hari / tgl", w: "10%" }, ...JAM_TT.map((j) => ({ h: j + ".00", w: "5.1%" })), { h: "Catatan", w: "8.4%" }], [], { blank: 7, cls: "tt" })}
${p("**Saat “kecelakaan”:** bersihkan dengan tenang tanpa memarahi. *“Tidak apa-apa, nanti kita coba lagi di pispot, ya.”* Kemunduran wajar saat ada perubahan besar: sabar, kembali ke langkah awal.", "small")}
${pb}
<div class="legend"><span><b>✓P</b> pipis di pispot</span><span><b>✓U</b> pup di pispot</span><span><b>×P / ×U</b> di celana</span><span><b>D</b> diajak duduk</span></div>
${table([{ h: "Hari / tgl", w: "10%" }, ...JAM_TT.map((j) => ({ h: j + ".00", w: "5.1%" })), { h: "Catatan", w: "8.4%" }], [], { blank: 7, cls: "tt" })}
${p("**Periksakan bila:** sakit atau menangis saat pipis, pipis sering sekali atau sangat berbau, atau disertai demam · BAB keras, jarang, menyakitkan, atau sering ditahan · sudah lancar kering di siang hari lalu tiba-tiba sering mengompol lagi · belum menunjukkan tanda siap sama sekali di usia 3 tahun.", "small")}`,
  };

  /* 5. KARTU DOA HARIAN ANAK — Bab 16.3 */
  const DOA = [
    ["Sebelum makan", "bowl", "بِسْمِ اللّٰهِ · اَللّٰهُمَّ بَارِكْ لَنَا فِيْمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ", "*Bismillah.* *Allahumma baarik lanaa fiimaa razaqtanaa wa qinaa ‘adzaaban naar*", "Dengan nama Allah. Ya Allah, berkahilah kami dalam rezeki yang Engkau berikan, dan lindungilah kami dari siksa api neraka"],
    ["Sesudah makan", "plate", "اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِيْنَ", "*Alhamdulillaahil ladzii ath’amanaa wa saqaanaa wa ja’alanaa muslimiin*", "Segala puji bagi Allah yang telah memberi kami makan dan minum, dan menjadikan kami orang Islam"],
    ["Sebelum tidur", "moonbaby", "بِاسْمِكَ اللّٰهُمَّ أَحْيَا وَأَمُوْتُ", "*Bismika Allahumma ahyaa wa amuut*", "Dengan nama-Mu, ya Allah, aku hidup dan aku mati"],
    ["Bangun tidur", "sunbaby", "اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُوْرُ", "*Alhamdulillaahil ladzii ahyaanaa ba’da maa amaatanaa wa ilaihin nusyuur*", "Segala puji bagi Allah yang telah menghidupkan kami setelah menidurkan kami, dan kepada-Nya kami akan kembali"],
    ["Masuk kamar mandi", "bath", "اَللّٰهُمَّ إِنِّيْ أَعُوْذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ", "*Allahumma innii a’uudzu bika minal khubutsi wal khabaaits*", "Ya Allah, aku berlindung kepada-Mu dari setan laki-laki dan setan perempuan"],
    ["Keluar kamar mandi", "potty", "غُفْرَانَكَ", "*Ghufraanaka*", "Aku memohon ampunan-Mu"],
    ["Keluar rumah", "homebaby", "بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ", "*Bismillaahi tawakkaltu ‘alallaah, laa haula wa laa quwwata illaa billaah*", "Dengan nama Allah, aku bertawakal kepada Allah. Tiada daya dan kekuatan kecuali dengan pertolongan Allah"],
    ["Doa untuk Ayah dan Bunda", "family", "رَبِّ اغْفِرْ لِيْ وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِيْ صَغِيْرًا", "*Rabbighfir lii wa li waalidayya warhamhumaa kamaa rabbayaanii shaghiiraa*", "Ya Tuhanku, ampunilah aku dan kedua orang tuaku, dan sayangilah mereka sebagaimana mereka menyayangiku di waktu kecil"],
  ];
  const kartu = ([k, art, ar, lat, arti], i) => `<div class="kd"><div class="ka">${ILLUS.compose(art, { tone: ["rose", "sage", "gold", "cream"][i % 4], seed: i })}</div><p class="kk">${md(k)}</p><p class="ar" dir="rtl" lang="ar">${ar}</p><p class="lat">${md(lat)}</p><p class="arti">${md(arti)}</p></div>`;
  const kartuDoa = {
    id: "kartu-doa-harian-anak",
    file: "MomBabyKit-Kartu-Doa-Harian-Anak",
    draft: "DRAF · lafaz Arab, Latin, dan terjemahan perlu diperiksa ustazah atau ahli agama sebelum dijual (naskah Bab 16.3).",
    css: `.cards{display:grid;grid-template-columns:1fr 1fr;gap:0}.kd{border:.8pt dashed var(--muted);padding:4mm 5mm;height:62mm;break-inside:avoid;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center}.ka{width:22mm;margin:0 auto 1mm}.ka svg{width:100%;height:auto}.kk{font:700 7.8pt "Plus Jakarta Sans";letter-spacing:.12em;text-transform:uppercase;color:var(--accd);margin:0 0 1.6mm}.ar{font:400 14.5pt/1.7 Amiri,serif;color:var(--ink);margin:0 0 1.4mm}.lat{font:italic 500 9pt/1.4 Fraunces,Georgia,serif;margin:0 0 1.2mm;color:var(--ink)}.arti{font-size:7.8pt;color:var(--soft);margin:0}.cut{font-size:7.4pt;color:var(--muted);margin:0 0 2mm}`,
    html: () => `
${head({ title: "Kartu Doa Harian Anak", art: "duaHands", tone: "gold", lead: "Cetak, potong di garis putus-putus, lalu tempel di tempat yang sesuai: doa makan di meja makan, doa tidur di kamar, doa kamar mandi di pintunya. Bunda membaca dengan suara jelas setiap kali, lama-lama si kecil ikut menirukan.", ref: "Bab 16.3 · usia 1–2 tahun cukup kalimat pendeknya: *Bismillah*, *Alhamdulillah*" })}
<p class="cut">✂ Potong di garis putus-putus</p>
<div class="cards">${DOA.slice(0, 2).map(kartu).join("")}</div>
${pb}<div class="cards">${DOA.slice(2, 8).map((d, i) => kartu(d, i + 2)).join("")}</div>`,
  };

  /* 6. JURNAL PERASAAN BUNDA — Bab 17.2–17.4 */
  const FACE = ["😊", "🙂", "😐", "😔", "😢"];
  const jurnalPerasaan = {
    id: "jurnal-perasaan-bunda",
    file: "MomBabyKit-Jurnal-Perasaan-Bunda",
    css: `.faces{display:flex;justify-content:space-between;gap:1mm;font-size:10.5pt}.faces span{width:5.6mm;height:5.6mm;border:.7pt solid var(--line);border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:8pt}table.jp td{height:9mm}`,
    html: () => `
${head({ title: "Jurnal Perasaan Bunda", art: "selfcare", tone: "rose", lead: "Setiap hari: lingkari suasana hati, catat jam tidur, dan satu hal yang Bunda syukuri. Bila dua minggu berturut-turut lebih banyak hari yang berat, bawa jurnal ini saat berkonsultasi.", ref: "Bab 17: Pemulihan dan kesehatan mental Bunda" })}
${[1, 2].map((w) => sec(`Minggu ke-${w}`, table([{ h: "Tanggal", w: "13%" }, { h: "Suasana hati (lingkari)", w: "25%" }, { h: "Tidur (jam)", w: "11%" }, { h: "Satu hal yang aku syukuri", w: "37%" }, { h: "Hari berat?", w: "14%", cb: true }], Array.from({ length: 7 }, () => ["", `<div class="faces">${FACE.map((f) => `<span>${f}</span>`).join("")}</div>`, "", "", CB]), { cls: "jp" }), { keep: true })).join("")}
${pb}
${[3, 4].map((w) => sec(`Minggu ke-${w}`, table([{ h: "Tanggal", w: "13%" }, { h: "Suasana hati (lingkari)", w: "25%" }, { h: "Tidur (jam)", w: "11%" }, { h: "Satu hal yang aku syukuri", w: "37%" }, { h: "Hari berat?", w: "14%", cb: true }], Array.from({ length: 7 }, () => ["", `<div class="faces">${FACE.map((f) => `<span>${f}</span>`).join("")}</div>`, "", "", CB]), { cls: "jp" }), { keep: true })).join("")}
${p("Cetak ulang halaman ini untuk bulan-bulan berikutnya. Gangguan suasana hati bisa muncul kapan saja dalam setahun pertama.", "small")}
${pb}
<div class="two">
${box("Baby blues", ul(["Sangat sering, dialami sebagian besar ibu baru", "Muncul 2–5 hari setelah melahirkan", "**Membaik sendiri dalam 2 minggu**", "Mudah menangis, sensitif, cemas, mudah kesal, tapi masih ada saat bahagia", "Butuh: istirahat, dukungan, didengarkan"]))}
${box("Depresi pascamelahirkan", ul(["Kapan saja dalam setahun pertama, paling sering 3 bulan pertama", "**Lebih dari 2 minggu**, bisa makin berat", "Sedih dalam hampir setiap hari, kosong, kehilangan minat, sulit tidur meski bayi tidur, merasa bersalah atau tidak mampu", "Butuh: **bantuan tenaga kesehatan**. Banyak obat tetap aman untuk ibu menyusui"]))}
</div>
<p></p>
${lamp("merah", "Cari bantuan hari ini juga bila", `${ul(["Ada pikiran menyakiti diri sendiri atau si kecil, atau merasa keluarga lebih baik tanpa Bunda", "Melihat atau mendengar hal yang tidak dilihat orang lain, sangat curiga atau bingung, perilaku berubah drastis", "Tidak bisa tidur sama sekali beberapa hari, meski ada kesempatan"])}${p("Minta orang terdekat menemani, ke **IGD terdekat** atau telepon **119**. Dukungan kesehatan jiwa: **Healing119, 119 ekstensi 8** (gratis, 24 jam).")}`)}
${lamp("kuning", "Periksakan diri minggu ini bila", ul(["Sedih, kosong, cemas, atau mudah marah lebih dari 2 minggu", "Kehilangan minat, termasuk pada si kecil", "Sangat kewalahan sampai sulit merawat diri atau si kecil", "Ayah atau keluarga melihat Bunda “berubah”"]))}
<div class="two">
${box("Daftar “5 menit untukku”", `${p("Lima hal kecil yang membuat Bunda merasa lebih baik. Pilih satu setiap kali lelah.", "small")}${ol(["……………………………", "……………………………", "……………………………", "……………………………", "……………………………"])}`)}
${box("Nomor yang aku simpan", fields([["Bidan / puskesmas:", "l"], ["Psikolog / psikiater:", "l"], ["IGD terdekat:", "l"], ["Orang yang aku hubungi:", "l"], ["Healing119: 119 ekstensi 8", "l"]]))}
</div>
${end("Mencari pertolongan adalah bentuk kasih sayang Bunda, untuk diri sendiri dan untuk si kecil. 🤍")}`,
  };

  /* 7. TEMPLATE PEMBAGIAN TUGAS RUMAH TANGGA — Bab 18.3, 18.7 */
  const T3 = (t) => [t, CB, CB, CB, ""];
  const pembagianTugas = {
    id: "template-pembagian-tugas-rumah-tangga",
    file: "MomBabyKit-Template-Pembagian-Tugas-Rumah-Tangga",
    html: () => `
${head({ title: "Pembagian Tugas Rumah Tangga", art: "balance", tone: "sage", lead: "Tulis semua tugas mingguan bersama Ayah, termasuk tugas “memikirkan”. Bagi berdasarkan waktu dan kemampuan, lalu tempel dan evaluasi setiap bulan.", ref: "Bab 18.3 · minibook Ayah Siaga, Bagian 7" })}
${note(ol(["**Tulis semuanya**, termasuk beban pikiran: merencanakan menu, mengingat jadwal, tahu popok tinggal berapa.", "**Bagi berdasarkan waktu dan kemampuan**, bukan “tugas perempuan” atau “tugas laki-laki”.", "**Serahkan tugas secara utuh:** yang memandikan juga menyiapkan air, handuk, dan baju ganti.", "**Hargai cara masing-masing.** Baju yang tidak serasi? Biarkan saja.", "**Evaluasi setiap bulan.**"]), "Langkah membagi tugas")}
${table([{ h: "Tugas", w: "52%" }, { h: "Bunda", w: "10%", cb: true }, { h: "Ayah", w: "10%", cb: true }, { h: "Bergantian", w: "11%", cb: true }, { h: "Kapan", w: "17%" }], [
  G("Si kecil"), T3("Menyusui / menyiapkan ASIP"), T3("Bangun malam: ganti popok dan menyendawakan"), T3("Memandikan si kecil"), T3("Membacakan buku dan menidurkan"), T3("Mengantar ke posyandu atau dokter"), T3("Menyiapkan dan memasak MPASI"),
  G("Rumah"), T3("Belanja mingguan"), T3("Mencuci dan melipat baju"), T3("Memasak untuk keluarga"), T3("Mencuci piring"), T3("Menyapu, mengepel, membuang sampah"),
  G("Beban pikiran"), T3("Merencanakan menu dan daftar belanja"), T3("Mengingat jadwal imunisasi dan posyandu"), T3("Memantau stok popok, sabun, obat"), T3("Membayar tagihan dan mengatur keuangan"),
  G("Lainnya"),
], { cls: "compact", blank: 3 })}
${pb}
${sec("Evaluasi bulanan", table([{ h: "Bulan", w: "14%" }, { h: "Yang sudah berjalan baik", w: "30%" }, { h: "Yang terasa berat", w: "30%" }, { h: "Yang kami ubah", w: "26%" }], [], { blank: 6, tall: true }), { keep: true })}
${sec("Lingkaran dukungan Bunda", `${p("3–5 orang yang bisa diandalkan, dan bantuan apa yang bisa diminta dari masing-masing. Mulai dari satu orang.", "small")}
${table([{ h: "Lingkaran", w: "18%" }, { h: "Nama", w: "24%" }, { h: "Nomor", w: "20%" }, { h: "Bantuan yang bisa diminta", w: "38%" }], [["Inti (Ayah)", "", "", ""], ["Keluarga", "", "", ""], ["Teman / tetangga", "", "", ""], ["Komunitas", "", "", ""], ["Tenaga kesehatan", "", "", ""]], { tall: true })}`, { keep: true })}
${sec("Kencan di rumah bulan ini", fields([["Tanggal:", "s"], ["Siapa menjaga si kecil:"], ["Rencananya:", "l"]]), { keep: true })}
${end("Banyak pertengkaran setelah punya bayi bukan karena kurang cinta, tetapi karena beban yang tidak terlihat. 🤍")}`,
  };

  return [kalenderStimulasi, gawai, kesiapanTT, trackerTT, kartuDoa, jurnalPerasaan, pembagianTugas];
};
