/*
 * Lembar Bab 7–12: sakit & tanda bahaya, tumbuh kembang, rumah aman, MPASI, makan toddler, menyapih.
 * Isi diambil dari content/bab-7.md … bab-12.md. Bila naskah berubah, sesuaikan di sini.
 */
const DRAF_MEDIS = "DRAF · angka dan tanda bahaya di lembar ini mengikuti naskah yang masih menunggu tinjauan dokter anak. Cocokkan dengan Buku KIA edisi terbaru sebelum dijual.";

module.exports = (H) => {
  const { head, sec, note, p, ul, ol, lines, fields, box, end, pb, check, table, G, lamp, CB } = H;

  /* 1. CHECKLIST TANDA BAHAYA — Bab 7.7 (+ 7.1, 7.3, 7.4, 7.6) */
  const tandaBahaya = {
    id: "checklist-tanda-bahaya",
    file: "MomBabyKit-Checklist-Tanda-Bahaya",
    draft: DRAF_MEDIS,
    css: ".lamp li{margin-bottom:.4mm}body{font-size:9.2pt}",
    html: () => `
${head({ title: "Tanda Bahaya: Segera ke IGD", art: "firstaid", tone: "cream", lead: "Bila si kecil menunjukkan **salah satu** tanda ini, jangan menunggu pagi dan jangan menunggu jadwal kontrol. Tempel di pintu kulkas atau di dekat kotak P3K.", ref: "Bab 7.7" })}
${lamp("merah", "Segera ke IGD terdekat, atau telepon 119", ul(["**Tidak bisa menyusu atau minum sama sekali**, atau memuntahkan semua yang diminum", "**Kejang**, atau kejang lebih dari 5 menit", "**Sangat lemas, tidak merespons, atau sulit dibangunkan**", "**Sesak napas:** napas sangat cepat, tarikan dinding dada ke dalam, merintih, bibir dan wajah kebiruan", "**Bayi di bawah 3 bulan dengan suhu 38°C atau lebih**, atau suhunya justru sangat dingin", "**Dehidrasi berat:** sangat lemas, tidak mau minum, mata sangat cekung, menangis tanpa air mata, tidak pipis lebih dari 6–8 jam", "**Bintik merah atau ungu yang tidak memudar** saat ditekan gelas, mimisan, gusi berdarah, atau muntah darah", "**Ubun-ubun menonjol**, atau leher kaku", "**Muntah hijau**, perut kembung keras, atau tinja berdarah dan berlendir", "**Tangan dan kaki dingin** disertai lemas, terutama saat demam mulai turun"]))}
<div class="two">
${lamp("kuning", "Demam: segera ke dokter bila", ul(["**Di bawah 3 bulan:** 38°C atau lebih, meski tampak aktif (Buku KIA: waspada sejak 37,5°C)", "**3 bulan–3 tahun:** demam lebih dari 3 hari, sekitar 39°C atau lebih, atau ada tanda bahaya", "**Semua usia:** 40°C atau lebih, demam naik-turun berulang, atau Bunda merasa ada yang tidak beres"]))}
${lamp("kuning", "Napas cepat (hitung 1 menit saat tenang)", ul(["Di bawah 2 bulan: **60 kali** atau lebih", "2–12 bulan: **50 kali** atau lebih", "1–5 tahun: **40 kali** atau lebih", "Juga: tarikan dinding dada, napas “ngik-ngik” atau mengorok"]))}
</div>
${box("Jika si kecil kejang", ol(["Tetap tenang, **catat jam mulainya**.", "Baringkan **miring** di tempat datar dan aman, longgarkan pakaian.", "**Jangan memasukkan apa pun ke mulutnya**, jangan menahan gerakannya, jangan memberi minum atau obat.", "Lebih dari 5 menit, berulang, atau tidak sadar setelahnya: **segera ke IGD**. Kejang pertama kali selalu diperiksakan."]))}
${table([{ h: "", w: "30%" }, { h: "Nama / alamat", w: "40%" }, { h: "Nomor", w: "30%" }], [["IGD rumah sakit terdekat", "", ""], ["Dokter anak", "", ""], ["Yang mengantar saat darurat", "", ""], ["Gawat darurat", "", "**119**"]], { cls: "compact" })}`,
  };

  /* 2. TEMPLATE CATATAN SAKIT — Bab 7 (Alat untuk Bunda) */
  const catatanSakitPage = () => `
${fields([["Mulai sakit: tanggal", "s"], ["jam", "s"], ["Berat badan terakhir:", "s"], ["Alergi obat:", "s"]])}
${sec("Suhu dan obat", table([{ h: "Tanggal", w: "13%" }, { h: "Jam", w: "10%" }, { h: "Suhu (°C)", w: "12%" }, { h: "Obat & dosis", w: "30%" }, { h: "Jam obat", w: "11%" }, { h: "Keadaan si kecil (aktif? lemas?)", w: "24%" }], [], { blank: 10, cls: "compact" }))}
${sec("Minum, popok, BAB", table([{ h: "Tanggal", w: "16%" }, { h: "Berapa kali menyusu / minum", w: "24%" }, { h: "Popok basah", w: "16%" }, { h: "BAB (berapa kali, bentuk)", w: "24%" }, { h: "Muntah", w: "20%" }], [], { blank: 4, cls: "compact" }))}
${sec("Gejala lain", `${check(["Batuk", "Pilek / hidung tersumbat", "Napas cepat (…… kali/menit)", "Ruam (sudah difoto; tes gelas: memudar / tidak)", "Diare", "Muntah", "Rewel / sulit tidur", "Tidak mau makan"], { cols: true })}${lines(2, "tight")}`)}
${sec("Hasil periksa", fields([["Tanggal & dokter:"], ["Diagnosis:", "l"], ["Obat dari dokter:", "l"], ["Kontrol ulang:", "s"]]))}`;
  const catatanSakit = {
    id: "template-catatan-sakit",
    file: "MomBabyKit-Template-Catatan-Sakit",
    css: ".sec{margin-bottom:3.6mm}",
    html: () => `
${head({ title: "Catatan Sakit", art: "thermo", tone: "sage", lead: "Isi setiap kali si kecil sakit, lalu bawa saat ke dokter. Foto ruam atau tinja yang tidak biasa. Catatan suhu dan jamnya sangat membantu dokter.", ref: "Bab 7: Saat si kecil sakit" })}
${catatanSakitPage()}
${pb}
${sec("Diare: kenali tanda dehidrasi", table([{ h: "Tanda", w: "22%" }, { h: "Ringan sampai sedang", w: "39%" }, { h: "Berat: segera ke IGD", w: "39%" }],
  [["**Perilaku**", "Rewel, gelisah", "Sangat lemas, mengantuk, sulit dibangunkan"], ["**Minum**", "Sangat haus, minum dengan rakus", "Tidak mau atau tidak bisa minum"], ["**Mata, ubun-ubun**", "Agak cekung", "Sangat cekung"], ["**Mulut, air mata**", "Mulut kering, air mata berkurang", "Sangat kering, menangis tanpa air mata"], ["**Pipis**", "Lebih jarang, pekat", "Tidak pipis lebih dari 6–8 jam"], ["**Cubitan kulit perut**", "Kembali agak lambat", "Sangat lambat (lebih dari 2 detik)"]], { cls: "info" }), { keep: true })}
${sec("LINTAS Diare (Kemenkes)", ol(["**Oralit** sedikit-sedikit tapi sering. Muntah? Tunggu 10 menit, lanjutkan lebih pelan.", "**Zinc 10 hari berturut-turut**, meski diare sudah berhenti.", "**Teruskan ASI dan makan** lunak sedikit-sedikit.", "**Antibiotik hanya atas resep dokter.**", "**Ikuti nasihat petugas**, termasuk kapan kembali."]) + p("Jangan memberi obat penghenti diare tanpa resep dokter.", "small"), { keep: true })}
${sec("Merawat demam di rumah", ul(["Termometer digital di ketiak; catat suhu dan jamnya", "Susui lebih sering, baju tipis, ruangan sejuk", "Seka air hangat bila tidak nyaman. **Bukan air dingin, es, atau alkohol**", "Parasetamol khusus anak sesuai berat badan, pakai alat takar dari kemasan. **Jangan aspirin atau obat dewasa**", "**Di bawah 3 bulan: tidak boleh obat penurun panas sebelum diperiksa dokter**", "Waspada DBD: masa rawan sering saat demam mulai turun (hari ke-3 sampai ke-5)"]), { keep: true })}
${pb}
${head({ title: "Catatan Sakit (lembar kedua)", art: "thermo", tone: "sage" })}
${catatanSakitPage()}`,
  };

  /* 3. TRACKER BERAT & TINGGI BADAN — Bab 8.2–8.5 */
  const BULAN = Array.from({ length: 37 }, (_, i) => i);
  const trackerBB = {
    id: "tracker-berat-dan-tinggi-badan",
    file: "MomBabyKit-Tracker-Berat-dan-Tinggi-Badan",
    html: () => `
${head({ title: "Tracker Berat & Tinggi Badan", art: "babyscale", tone: "sage", lead: "Catat setelah posyandu setiap bulan. **Setiap kali ditimbang, berat badan harus naik. Kalau tidak naik, segera ke puskesmas.**", ref: "Bab 8: Memantau tumbuh kembang" })}
${fields([["Nama si kecil:"], ["Tanggal lahir:", "s"], ["Berat lahir:", "s"], ["Panjang lahir:", "s"]])}
${table([{ h: "Usia (bln)", w: "8%" }, { h: "Tanggal", w: "12%" }, { h: "Berat (kg)", w: "10%" }, { h: "Naik?", w: "7%" }, { h: "Panjang / tinggi (cm)", w: "12%" }, { h: "Lingkar kepala (cm)", w: "11%" }, { h: "Arah garis di Buku KIA", w: "16%" }, { h: "Vit. A / obat cacing / catatan", w: "24%" }],
  BULAN.slice(0, 19).map((b) => [String(b), "", "", "", "", "", "", ""]), { cls: "compact" })}
${p("**Arah garis:** naik mengikuti lengkung = baik · mendatar = waspada · turun = segera periksa · naik terlalu tajam = diskusikan · di bawah garis batas bawah = ikuti rujukan.", "small")}
${pb}
${table([{ h: "Usia (bln)", w: "8%" }, { h: "Tanggal", w: "12%" }, { h: "Berat (kg)", w: "10%" }, { h: "Naik?", w: "7%" }, { h: "Panjang / tinggi (cm)", w: "12%" }, { h: "Lingkar kepala (cm)", w: "11%" }, { h: "Arah garis di Buku KIA", w: "16%" }, { h: "Vit. A / obat cacing / catatan", w: "24%" }],
  BULAN.slice(19).map((b) => [String(b), "", "", "", "", "", "", ""]), { cls: "compact" })}
<div class="two">
${box("Jadwal yang perlu dicatat", ul(["**Posyandu setiap bulan** (gratis, hasil dicatat di Buku KIA)", "**Vitamin A: Februari dan Agustus.** Kapsul biru 6–11 bulan, kapsul merah 1–5 tahun", "**Obat cacing** mulai sekitar 1 tahun, sesuai jadwal posyandu", "Sampai 2 tahun, panjang badan diukur sambil berbaring", "Foto grafik di Buku KIA setiap selesai posyandu"]))}
${box("Mencegah stunting", ol(["ASI eksklusif 6 bulan, lanjut sampai 2 tahun", "MPASI tepat waktu, **protein hewani setiap kali makan**", "Timbang dan ukur setiap bulan", "Lengkapi imunisasi", "Air bersih, cuci tangan pakai sabun, jamban sehat", "Rumah bebas asap rokok", "Vitamin A dan obat cacing"]))}
</div>`,
  };

  /* 4. TABEL MILESTONE 0–36 BULAN — Bab 8.6–8.7, Lampiran C */
  const MS = [
    ["3 bulan", ["Mengangkat kepala saat tengkurap"], ["Membuka genggaman, tangan ke mulut"], ["Bersuara “ooh” dan “aah”, menoleh ke arah suara"], ["Tersenyum saat diajak bicara"]],
    ["6 bulan", ["Berguling", "Duduk dengan bantuan"], ["Meraih mainan, memindahkan antartangan"], ["Tertawa", "Mengoceh “ba-ba”, “ma-ma”"], ["Mengenali wajah orang terdekat"]],
    ["9 bulan", ["Duduk sendiri", "Merangkak", "Berdiri berpegangan"], ["Mengambil benda kecil dengan ibu jari dan telunjuk"], ["Merespons saat dipanggil namanya"], ["Malu pada orang asing", "Senang bermain cilukba"]],
    ["12 bulan", ["Berdiri sendiri", "Melangkah berpegangan"], ["Memasukkan benda ke wadah"], ["1–2 kata bermakna", "Menunjuk dengan jari"], ["Melambai “dadah”", "Meniru gerakan"]],
    ["18 bulan", ["Berjalan sendiri", "Naik tangga dibantu"], ["Mencoret-coret", "Menumpuk 2–3 balok"], ["Beberapa kata selain “mama”, “papa”"], ["Menunjuk yang diinginkan", "Mulai makan sendiri dengan sendok"]],
    ["24 bulan", ["Berlari", "Menendang bola"], ["Menumpuk 4–6 balok", "Membalik halaman buku"], ["Kalimat 2 kata (“mama mandi”)"], ["Bermain pura-pura", "Meniru kegiatan orang dewasa"]],
    ["36 bulan", ["Melompat dua kaki", "Naik tangga kaki bergantian"], ["Menggambar lingkaran"], ["Kalimat 3 kata atau lebih, sebagian besar dimengerti orang lain"], ["Bermain bersama teman", "Mulai bisa bergiliran"]],
  ];
  const cbList = (arr) => arr.map((t) => `<div class="mi">${CB}<span>${H.md(t)}</span></div>`).join("");
  const milestone = {
    id: "tabel-milestone-0-36-bulan",
    file: "MomBabyKit-Tabel-Milestone-0-36-Bulan",
    landscape: true,
    draft: "DRAF · tabel tahapan dan tanda bahaya perkembangan mengikuti naskah Bab 8 yang masih menunggu tinjauan dokter anak dan pencocokan dengan Buku KIA Edisi 2024.",
    css: `.mi{display:flex;gap:1.6mm;align-items:flex-start;margin:0 0 1mm;font-size:8.2pt;line-height:1.3}.mi .cb{margin-top:.2mm;width:3.2mm;height:3.2mm}table.ms td{vertical-align:top;height:auto;padding:1.6mm 2mm}table.ms td:first-child{font:700 9.4pt "Plus Jakarta Sans";color:var(--accd)}table.ms td:last-child{font-size:7.6pt;color:var(--muted)}.head{margin-bottom:3mm;padding-bottom:2.6mm}h1{font-size:19pt}.art{width:30mm}`,
    html: () => `
${head({ title: "Tabel Milestone 0–36 Bulan", art: "steps", tone: "sage", lead: "Centang kemampuan yang sudah bisa. Usia di tabel adalah usia ketika **sebagian besar** anak sudah bisa, jadi wajar bila si kecil sedikit lebih cepat atau lebih lambat.", ref: "Bab 8.6 dan Lampiran C" })}
${table([{ h: "Usia", w: "8%" }, { h: "Gerak kasar", w: "20%" }, { h: "Gerak halus", w: "20%" }, { h: "Bicara dan bahasa", w: "20%" }, { h: "Sosial dan kemandirian", w: "20%" }, { h: "Tanggal dicek / catatan", w: "12%" }],
  MS.map(([u, a, b, c, d]) => [u, cbList(a), cbList(b), cbList(c), cbList(d), ""]), { cls: "ms" })}
${pb}
${sec("Tanda bahaya perkembangan: perlu segera diperiksa", `${p("Bukan berarti si kecil pasti mengalami gangguan, tetapi penanganan sejak dini memberi hasil paling baik.", "small")}
${table([{ h: "Usia", w: "14%" }, { h: "Tanda bahaya", w: "66%" }, { h: "Ada?", w: "8%", cb: true }, { h: "Tanggal", w: "12%" }],
  [["6 bulan", "Belum bisa tersenyum atau tertawa, tidak bersuara sama sekali, atau kepala belum tegak saat digendong", CB, ""], ["9 bulan", "Belum bisa duduk sendiri", CB, ""], ["12 bulan", "Belum mengoceh, tidak menoleh saat dipanggil namanya, atau belum menunjuk dengan jari", CB, ""], ["16 bulan", "Belum mengucapkan satu kata pun yang bermakna", CB, ""], ["18 bulan", "Belum bisa berjalan, atau belum bermain pura-pura", CB, ""], ["24 bulan", "Belum membuat kalimat 2 kata yang bermakna (bukan sekadar menirukan)", CB, ""], ["Usia berapa pun", "**Kehilangan kemampuan yang sebelumnya sudah bisa**, jarang menatap mata, satu sisi tubuh tampak lebih lemah, atau lingkar kepala tidak bertambah", CB, ""]], { cls: "info" })}`, { keep: true })}
${note("<p>Bawa Buku KIA ke posyandu atau puskesmas dan minta pemeriksaan perkembangan berkala (SDIDTK). Bila Bunda merasa ada yang berbeda, konsultasikan, meskipun orang lain bilang “nanti juga bisa”. Rujukan ke dokter spesialis anak atau klinik tumbuh kembang bisa melalui BPJS Kesehatan.</p>")}`,
  };

  /* 5. CHECKLIST BABY-PROOFING RUMAH — Bab 9.1–9.2 */
  const tahap = (t) => [t, CB, CB, CB];
  const COLS_BP = [{ h: "Periksa", w: "64%" }, { h: "Berguling", w: "12%", cb: true }, { h: "Merangkak", w: "12%", cb: true }, { h: "Berjalan", w: "12%", cb: true }];
  const babyProof = {
    id: "checklist-baby-proofing-rumah",
    file: "MomBabyKit-Checklist-Baby-Proofing-Rumah",
    css: "table.form.compact td{height:5.2mm;padding:.4mm 2mm;font-size:8.4pt}table.form tr.grp td{padding:.9mm 2mm}.head{margin-bottom:3.5mm}",
    html: () => `
${head({ title: "Checklist Baby-Proofing Rumah", art: "safehome", tone: "cream", lead: "Periksa setiap ruangan, centang yang sudah aman. Ulangi setiap kali si kecil naik tahap. Coba merangkak keliling rumah setinggi si kecil!", ref: "Bab 9: Rumah aman untuk si kecil" })}
${fields([["Dicek tanggal: berguling", "s"], ["merangkak", "s"], ["berjalan", "s"]])}
${table(COLS_BP, [
  G("Kamar tidur"), tahap("Si kecil tidak pernah ditinggal sendirian di kasur, sofa, atau meja ganti popok"), tahap("Kasur dan kursi dijauhkan dari jendela; jendela berteralis atau terkunci"), tahap("Tali gorden digulung tinggi, tidak terjangkau"), tahap("Tidak ada kalung, gelang, atau tali empeng melingkar di leher"),
  G("Ruang keluarga"), tahap("Pelindung sudut di ujung meja yang tajam"), tahap("Stopkontak tak terpakai ditutup; kabel dan pengisi daya HP dirapikan"), tahap("Lemari, rak buku, meja TV dikunci ke dinding; TV di dinding atau meja kokoh dan rendah"), tahap("Benda kecil (koin, kancing, kelereng, jepit, tutup pulpen, mainan kakak) disimpan tertutup"), tahap("**Baterai kancing dan magnet kecil** aman: penutup baterai remote, timbangan, mainan disekrup"), tahap("Kantong plastik dan balon dijauhkan"), tahap("Taplak meja yang bisa ditarik disingkirkan"),
  G("Dapur"), tahap("Kompor, termos, dispenser air panas, setrika, *rice cooker* di luar jangkauan"), tahap("Gagang panci diarahkan ke dalam kompor"), tahap("Tidak menggendong si kecil sambil memasak atau memegang minuman panas"), tahap("Korek api, lilin, obat nyamuk bakar disimpan tinggi"), tahap("Pembersih lantai, deterjen, pemutih, pestisida, racun tikus, minyak tanah di lemari tinggi terkunci"), tahap("Tidak ada cairan berbahaya di botol air minum atau gelas"),
  G("Kamar mandi & air"), tahap("Ember dan baskom dikosongkan setelah dipakai"), tahap("Bak mandi ditutup atau pintu kamar mandi dikunci"), tahap("Kolam ikan atau tandon air tertutup"), tahap("Obat dan vitamin di lemari tinggi terkunci; obat tidak disebut “permen”"),
  G("Tangga, pintu & luar rumah"), tahap("Pagar pengaman di ujung atas dan bawah tangga"), tahap("Pintu ke luar rumah tidak bisa dibuka si kecil"), tahap("Pintu, laci, kursi lipat yang bisa menjepit jari diwaspadai"),
  G("Kendaraan"), tahap("Car seat terpasang di kursi belakang; tidak dipangku di kursi depan"), tahap("Si kecil tidak pernah ditinggal sendirian di mobil"),
], { cls: "compact" })}
${note("<p><b>Bahaya mengikuti usia:</b> berguling (3–6 bln) jatuh dari tempat tinggi · duduk & meraih (6–9 bln) taplak, benda kecil, minuman panas · merangkak (7–10 bln) stopkontak, kabel, tangga, lemari bawah · berjalan (9–18 bln) sudut meja, kompor, pintu keluar · memanjat (18–36 bln) lemari, rak TV, jendela, botol obat.</p>")}
${pb}
${head({ title: "Tersedak: Langkah Menolong", art: "choke", tone: "cream", lead: "Tempel di dekat meja makan. Bila si kecil **masih bisa batuk kuat, menangis, atau bersuara**, biarkan ia terus batuk dan awasi. Tolong bila ia **tidak bisa batuk, menangis, atau bersuara**, atau bibirnya mulai kebiruan. Minta orang lain menelepon **119**.", ref: "Bab 9.3" })}
<div class="two">
${box("Bayi di bawah 1 tahun", ol(["**Telungkupkan di lengan bawah**, kepala lebih rendah dari dada. Topang rahang, jangan tekan leher. Sandarkan lengan di paha.", "**5 tepukan kuat** di punggung, di antara tulang belikat, dengan pangkal telapak tangan.", "**Balikkan telentang** di lengan, kepala tetap lebih rendah.", "**5 hentakan dada:** dua jari di tengah tulang dada, tepat di bawah garis puting, tekan ke dalam dengan cepat.", "**Ulangi** 5 tepukan dan 5 hentakan sampai benda keluar, atau si kecil tidak sadar."]))}
${box("Anak di atas 1 tahun", ol(["**5 tepukan kuat** di punggung, di antara tulang belikat, tubuh dicondongkan ke depan.", "**5 hentakan perut:** dari belakang, lingkarkan lengan, kepalan tangan sedikit di atas pusar, hentakkan ke dalam dan atas.", "**Ulangi bergantian** sampai benda keluar, atau si kecil tidak sadar."]))}
</div>
${lamp("merah", "Bila si kecil tidak sadar", ul(["Baringkan di permukaan keras, pastikan bantuan sudah dipanggil (119)", "Mulai RJP bila pernah dilatih", "**Jangan mengorek mulut dengan jari** kecuali benda terlihat jelas dan mudah diambil", "Setelah berhasil, tetap periksakan ke dokter"]))}
${sec("Mencegah tersedak saat makan", ul(["Duduk saat makan dan selalu diawasi; tidak sambil berlari, berbaring, tertawa terbahak, atau menangis", "Anggur dan tomat ceri dibelah empat; sosis dipotong memanjang lalu kecil", "**Hindari di bawah 4 tahun:** kacang utuh, popcorn, permen keras, permen karet, jeli dalam cup kecil (terutama jeli konjak), buah berbiji seperti rambutan dan kelengkeng"]), { keep: true })}
${fields([["IGD terdekat:"], ["Nomor:", "s"]])}`,
  };

  /* 6. PLANNER MENU MPASI MINGGUAN — Bab 10.3–10.7 */
  const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
  const plannerMpasi = {
    id: "planner-menu-mpasi-mingguan",
    file: "MomBabyKit-Planner-Menu-MPASI-Mingguan",
    landscape: true,
    css: `table.menu td{height:17mm;vertical-align:top;font-size:7.6pt;color:var(--muted)}table.menu td:first-child{font:700 8.6pt "Plus Jakarta Sans";color:var(--accd);vertical-align:middle}.head{margin-bottom:3mm;padding-bottom:2.6mm}h1{font-size:19pt}.art{width:28mm}`,
    html: () => `
${head({ title: "Planner Menu MPASI Mingguan", art: "plate", tone: "cream", lead: "Setiap kali makan berisi empat komponen: **makanan pokok + protein hewani + protein nabati/sayur + lemak tambahan.** Protein hewani wajib ada setiap hari.", ref: "Bab 10: MPASI pertama" })}
${fields([["Minggu ke-:", "s"], ["Tanggal:", "s"], ["Usia si kecil:", "s"], ["Tekstur minggu ini:", "s"]])}
${table([{ h: "Hari", w: "9%" }, { h: "Makan pagi", w: "21%" }, { h: "Makan siang", w: "21%" }, { h: "Makan sore", w: "21%" }, { h: "Camilan", w: "14%" }, { h: "Bahan baru?", w: "14%" }],
  HARI.map((h) => [h, "", "", "", "", ""]), { cls: "menu" })}
${pb}
<div class="two"><div>
${sec("Daftar belanja minggu ini", table([{ h: "Bahan", w: "52%" }, { h: "Jumlah", w: "30%" }, { h: "✓", w: "18%", cb: true }], [G("Makanan pokok"), ["", "", CB], ["", "", CB], G("Protein hewani"), ["", "", CB], ["", "", CB], ["", "", CB], G("Protein nabati & sayur"), ["", "", CB], ["", "", CB], ["", "", CB], G("Lemak & buah"), ["", "", CB], ["", "", CB]], { cls: "compact" }))}
</div><div>
${sec("Tekstur, frekuensi, porsi", table([{ h: "Usia", w: "18%" }, { h: "Tekstur", w: "40%" }, { h: "Frekuensi & porsi", w: "42%" }],
  [["**6 bln**", "Bubur kental disaring halus", "2–3x makan, mulai 2–3 sdm"], ["**6–8 bln**", "Saring, lalu dilumatkan kasar; *finger food* lunak", "2–3x makan + 1–2 camilan, sampai ½ mangkuk 250 ml"], ["**9–11 bln**", "Cincang halus lalu kasar; bisa digenggam", "3–4x makan + 1–2 camilan, ½–¾ mangkuk"], ["**12–23 bln**", "Makanan keluarga, potong kecil", "3–4x makan + 1–2 camilan, ¾–1 mangkuk"]], { cls: "info" }))}
${box("Ingat", ul(["Makan paling lama 30 menit; tanpa HP dan TV", "Garam dan gula sedikit sekali; **tanpa madu sebelum 1 tahun**", "Tanpa teh manis, sirup, jus kemasan, susu kental manis", "Satu bahan baru dalam satu waktu, tunggu 2–3 hari", "Simpan: suhu ruang 1–2 jam · kulkas 1–2 hari · freezer sampai 1 bulan"]))}
</div></div>
${note("<p><b>Contoh hemat (6–8 bulan):</b> bubur nasi + telur + tahu + minyak · bubur nasi + hati ayam + labu siam + santan · bubur kentang + ayam + wortel + mentega · bubur nasi + ikan kembung + tempe + minyak. Masak kaldu sekali untuk 2–3 hari dan bekukan per porsi. Ambil dari masakan keluarga sebelum diberi bumbu pedas dan banyak garam.</p>", "Ide dari Ummi")}`,
  };

  /* 7. TEMPLATE CATATAN MAKANAN BARU & REAKSI ALERGI — Bab 10.6 */
  const catatanMakanan = {
    id: "template-catatan-makanan-baru-dan-reaksi",
    file: "MomBabyKit-Template-Catatan-Makanan-Baru-dan-Reaksi-Alergi",
    html: () => `
${head({ title: "Catatan Makanan Baru & Reaksi Alergi", art: "bowl", tone: "rose", lead: "Catat setiap bahan baru, tanggal pertama dicoba, dan reaksinya. Bawa saat kontrol ke dokter.", ref: "Bab 10.6" })}
${note(ol(["**Satu bahan baru dalam satu waktu**, dicampur ke menu yang sudah biasa.", "**Pagi atau siang hari**, supaya reaksinya bisa diamati.", "**Mulai sedikit** (1–2 sendok teh), tambah bila tidak ada reaksi.", "**Tunggu 2–3 hari** sebelum bahan baru berikutnya."]) + "<p>Telur, ikan, udang, dan kacang <b>boleh dikenalkan sejak 6 bulan</b>. Kacang tanah dalam bentuk selai yang diencerkan atau bubuk, <b>bukan utuh</b>. Eksim berat atau pernah bereaksi? Konsultasikan dulu ke dokter anak.</p>", "Cara mengenalkan")}
${table([{ h: "Tanggal", w: "11%" }, { h: "Bahan baru", w: "18%" }, { h: "Jumlah", w: "10%" }, { h: "Reaksi? (jam muncul)", w: "28%" }, { h: "Aman", w: "8%", cb: true }, { h: "Hentikan", w: "9%", cb: true }, { h: "Catatan", w: "16%" }], [], { blank: 13, cls: "compact" })}
<div class="two">
${lamp("kuning", "Reaksi ringan", `${p("Kemerahan atau bentol di sekitar mulut dan wajah, gatal, muntah sekali, diare ringan.")}${p("**Hentikan bahan itu**, catat, konsultasikan ke dokter sebelum mencoba lagi.")}`)}
${lamp("merah", "Reaksi berat: darurat", `${p("Bengkak di bibir, lidah, atau wajah; sesak napas, napas berbunyi; batuk terus; muntah berulang; lemas atau pucat.")}${p("**Segera ke IGD atau telepon 119.**")}`)}
</div>
${p("Reaksi biasanya muncul dalam beberapa menit sampai 2 jam. Ruam di sekitar mulut setelah tomat atau jeruk sering hanya iritasi karena asam, dan hilang sendiri dalam beberapa jam. Tetap catat.", "small")}
${pb}
${table([{ h: "Tanggal", w: "11%" }, { h: "Bahan baru", w: "18%" }, { h: "Jumlah", w: "10%" }, { h: "Reaksi? (jam muncul)", w: "28%" }, { h: "Aman", w: "8%", cb: true }, { h: "Hentikan", w: "9%", cb: true }, { h: "Catatan", w: "16%" }], [], { blank: 30, cls: "compact" })}`,
  };

  /* 8. CHECKLIST JADWAL MAKAN HARIAN TODDLER — Bab 11.2–11.3 */
  const HR14 = Array.from({ length: 14 }, (_, i) => String(i + 1));
  const SLOT = [["06.00", "ASI atau susu"], ["07.30", "Makan pagi"], ["10.00", "Camilan"], ["12.00", "Makan siang, lalu tidur siang"], ["15.00", "ASI atau susu, plus camilan"], ["18.00", "Makan malam"], ["20.00", "ASI atau susu, sikat gigi, tidur"]];
  const jadwalToddler = {
    id: "checklist-jadwal-makan-harian-toddler",
    file: "MomBabyKit-Checklist-Jadwal-Makan-Harian-Toddler",
    landscape: true,
    css: `table.tg td{height:8.6mm}table.tg th{text-align:center;padding:1.2mm .4mm}.head{margin-bottom:3mm;padding-bottom:2.6mm}h1{font-size:19pt}.art{width:28mm}`,
    html: () => `
${head({ title: "Jadwal Makan Harian Toddler", art: "highchair", tone: "cream", lead: "Tulis jam keluarga di kolom kedua, lalu centang setiap hari selama dua minggu supaya polanya terbentuk. Di luar jadwal, cukup air putih.", ref: "Bab 11: Dari MPASI ke makanan keluarga · mulai 12 bulan" })}
${table([{ h: "Contoh", w: "6%" }, { h: "Jam kami", w: "7%" }, { h: "Kegiatan", w: "17%" }, ...HR14.map((d) => ({ h: d, w: "5%", cb: true }))],
  SLOT.map(([j, k]) => [j, "", k, ...HR14.map(() => CB)]), { cls: "tg" })}
<div class="three">
${box("Aturan makan", ol(["Jadwal teratur, paling lama 30 menit", "Duduk di kursi makan, tanpa HP dan TV", "Porsi kecil dulu, tambah bila mau", "Makanan utama dulu, susu dan camilan di jadwalnya", "Tawarkan netral; 10–15 menit menolak, akhiri tenang", "Makanan bukan hadiah atau hukuman", "Puji perilakunya, bukan jumlahnya"]))}
${box("Susu setelah 1 tahun", ul(["ASI tetap yang utama, sampai 2 tahun atau lebih", "Bila perlu: susu sapi UHT/pasteurisasi *full cream* tanpa rasa", "**400–600 ml per hari** (2–3 gelas kecil)", "Jarak 1,5–2 jam dari makan utama", "Beralih dari dot ke gelas", "**Susu kental manis bukan susu untuk anak**"]))}
${box("Camilan sehat", ul(["Buah potong: pisang, pepaya, semangka tanpa biji, alpukat, melon", "Telur rebus, tahu/tempe kukus, perkedel", "Ubi, singkong kukus, jagung pipil", "Roti, bubur kacang hijau, yoghurt tanpa rasa", "Batasi biskuit manis, wafer, keripik, permen, minuman kemasan"]))}
</div>
${p("**Pembagian tugas:** Bunda menentukan **apa, kapan, dan di mana**. Si kecil menentukan **mau atau tidak, dan seberapa banyak**. Lihat pola seminggu, bukan per hari.", "small")}`,
  };

  /* 9. PLANNER MENYAPIH BERTAHAP — Bab 12 */
  const menyapih = {
    id: "planner-menyapih-bertahap",
    file: "MomBabyKit-Planner-Menyapih-Bertahap",
    html: () => `
${head({ title: "Planner Menyapih Bertahap", art: "weaning", tone: "rose", lead: "Pelan-pelan, tanpa paksaan, dan tanpa membohongi si kecil. Prosesnya bisa beberapa minggu sampai beberapa bulan, dan itu tidak apa-apa.", ref: "Bab 12: Menyapih dengan cinta" })}
${fields([["Usia si kecil:", "s"], ["Rencana mulai:", "s"], ["Siapa menidurkan malam hari:"], ["Sudah dibicarakan dengan Ayah", "s"]])}
${sec("Sebelum mulai: tanda siap", check(["Si kecil sudah makan makanan keluarga dengan baik, 3 kali sehari ditambah camilan", "Ia menyusu lebih jarang, sebentar-sebentar, atau mudah teralihkan", "Ia bisa tidur atau tenang dengan cara lain: dipeluk, dibacakan buku", "Ia bisa diajak bicara dan memahami penjelasan sederhana", "**Bunda sendiri sudah siap secara hati**", "Bukan saat si kecil sakit, tumbuh gigi, pindah rumah, baru punya adik, atau baru mulai dititipkan"], { cols: true }), { keep: true })}
${sec("Sesi menyusu saat ini, dan urutan menguranginya", `${p("Mulai dari sesi yang **paling tidak penting baginya** (biasanya siang saat asyik bermain). Sesi menjelang tidur dan malam hari **terakhir**. Tunggu 3–7 hari sebelum mengurangi sesi berikutnya.", "small")}
${table([{ h: "Urutan", w: "9%" }, { h: "Sesi (jam / suasana)", w: "25%" }, { h: "Diganti dengan", w: "32%" }, { h: "Mulai tanggal", w: "15%" }, { h: "Berhasil", w: "9%", cb: true }, { h: "Catatan", w: "10%" }], [], { blank: 7, tall: true })}`, { keep: true })}
${pb}
${sec("Empat tahap", `<div class="two">
${box("Tahap 1 · Siapkan si kecil (2–4 minggu)", `${p("Ulangi setiap hari dengan kalimat sederhana:")}${p("*“Adik sudah besar. Nanti Adik minum susunya pakai gelas, ya. Bunda tetap peluk Adik.”*")}${p("Bacakan buku cerita tentang menyapih, atau kaitkan dengan ulang tahunnya.", "small")}`)}
${box("Tahap 2 · Jangan menawarkan, jangan menolak", ul(["Susui hanya bila ia meminta", "Tunda sebentar dengan lembut: *“Sebentar, ya, Bunda selesaikan cuci piring dulu.”*", "Perpendek waktu menyusu sedikit demi sedikit"]))}
${box("Tahap 3 · Kurangi satu sesi setiap kali", ul(["Ganti dengan kegiatan atau camilan: main di luar, buku, air putih atau susu di gelas, buah potong", "Tunggu 3–7 hari sebelum sesi berikutnya"]))}
${box("Tahap 4 · Tidur dan malam hari, terakhir", ul(["Rutinitas baru: mandi, sikat gigi, berdoa, buku, peluk atau usap punggung sambil bersenandung", "**Ayah yang menidurkan** atau menemani saat terbangun", "Terbangun mencari ASI: air putih, peluk, tenangkan. Biasanya membaik dalam 1–2 minggu"]))}
</div>`)}
${sec("Catatan per minggu", table([{ h: "Minggu", w: "10%" }, { h: "Sesi tersisa", w: "16%" }, { h: "Yang berhasil", w: "37%" }, { h: "Yang berat / perasaan Bunda", w: "37%" }], [["1", "", "", ""], ["2", "", "", ""], ["3", "", "", ""], ["4", "", "", ""], ["5", "", "", ""], ["6", "", "", ""]], { tall: true }), { keep: true })}
<div class="two">
${box("Jangan lakukan", ul(["Mengoleskan brotowali, jamu pahit, lipstik, obat merah, atau plester di puting", "Pergi berhari-hari supaya ia “lupa”", "Berbohong (“nenen Bunda rusak”, “ada monsternya”)"]))}
${box("Payudara penuh atau nyeri", ul(["Perah sedikit saja sampai nyaman, jangan sampai kosong", "Kompres dingin 15–20 menit", "Bra yang pas dan menopang", "Payudara merah, panas, demam? Periksakan (mastitis)"]))}
</div>
${end("Si kecil sakit atau sedang rewel sekali? Tidak apa-apa mundur selangkah. Itu bukan gagal. 🤍")}`,
  };

  return [tandaBahaya, catatanSakit, trackerBB, milestone, babyProof, plannerMpasi, catatanMakanan, jadwalToddler, menyapih];
};
