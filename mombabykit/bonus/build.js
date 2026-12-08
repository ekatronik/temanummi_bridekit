#!/usr/bin/env node
/*
 * LEMBAR SIAP CETAK — bonus Mom & Baby Kit & minibook Ayah Siaga · Teman Ummi
 * --------------------------------------------------------------------------
 * Pakai:   node bonus/build.js            → semua PDF ke bonus/pdf/
 *          node bonus/build.js tidur      → bonus yang id-nya memuat "tidur" saja
 *          HTML=1 node bonus/build.js     → sekalian simpan HTML untuk diperiksa
 * Isi setiap lembar diambil dari naskah (content/*.md). Bila naskah berubah, sesuaikan di sini.
 * Bonus minibook Ayah Siaga ada di bonus/ayah.js.
 */
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
global.window = {};
require(path.join(ROOT, "src", "illustrations.js"));
require(path.join(ROOT, "src", "illus-baby.js"));
const L = require("./lembar");
const { head, sec, note, p, ul, ol, lines, fields, box, alert, check, table, G, info, CB } = L;
L.setup({ kicker: "Mom & Baby Kit · Teman Ummi", art: (n, tone, seed) => window.ILLUS.compose(n, { tone: tone || "rose", seed: seed || 0 }) });

const W = (h, w, cb) => ({ h, w, cb });
const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];

/* ======================================================================
 * Bab 1 — Checklist perlengkapan bayi (1.2) · Planner 40 hari pertama (1.3–1.5)
 * ==================================================================== */
const perlengkapan = {
  id: "checklist-perlengkapan-bayi",
  file: "MomBabyKit-Checklist-Perlengkapan-Bayi",
  html: () => `
${head({ title: "Checklist Perlengkapan Bayi", art: "onesie", lead: "Yang benar-benar dipakai di minggu-minggu awal jauh lebih sedikit dari isi toko. Centang yang sudah siap, tandai yang masih dicari.", ref: "Bab 1.2: Perlengkapan inti" })}
${note(`<p>Kolom <b>Ada</b> = sudah di rumah (termasuk lungsuran atau kado). <b>Cari</b> = masih perlu dibeli atau dipinjam. Sebelum membeli, cek dulu barang lungsuran dari keluarga. Uang yang dihemat bisa dipakai untuk makanan bergizi bagi Bunda yang sedang menyusui.</p>`, "Cara memakai")}
${table([W("Perlengkapan inti", "58%"), W("Jumlah", "14%"), W("Ada", "9%", 1), W("Cari", "9%", 1), W("Catatan", "10%")], [
  G("Tidur"),
  ["Kasur bayi yang datar dan padat", "1", CB, CB, ""],
  ["Sprei pas", "2–3", CB, CB, ""],
  ["Kain bedong", "beberapa", CB, CB, ""],
  G("Pakaian"),
  ["Setel baju dan celana", "6–10", CB, CB, ""],
  ["Kaus kaki, sarung tangan, topi tipis", "beberapa", CB, CB, ""],
  G("Popok"),
  ["Popok kain atau sekali pakai ukuran newborn", "", CB, CB, ""],
  ["Kapas, waslap, wadah air hangat", "", CB, CB, ""],
  ["Krim pelindung ruam popok", "1", CB, CB, ""],
  G("Mandi"),
  ["Bak mandi", "1", CB, CB, ""],
  ["Handuk lembut", "2–3", CB, CB, ""],
  ["Sabun khusus bayi yang lembut", "1", CB, CB, ""],
  G("Menyusui"),
  ["Bra menyusui", "2–3", CB, CB, ""],
  ["Breast pad", "", CB, CB, ""],
  ["Bantal menyusui (opsional)", "", CB, CB, ""],
  G("Kesehatan"),
  ["Termometer digital", "1", CB, CB, ""],
  ["Gunting kuku bayi", "1", CB, CB, ""],
  ["Buku KIA, disimpan di tas bayi", "1", CB, CB, ""],
  G("Perjalanan"),
  ["Gendongan yang menopang leher", "1", CB, CB, ""],
  ["Car seat bayi (bila sering naik mobil)", "1", CB, CB, ""],
], { cls: "compact" })}
${sec("Bisa ditunda atau tidak perlu", `<div class="two">${box("Bisa ditunda", ul(["Pompa ASI elektrik (bisa dibeli belakangan bila Bunda kembali bekerja)", "Stroller mahal di minggu pertama", "Baju pesta, sepatu bayi", "Sampo terpisah, aneka lotion"]))}${box("Tidak perlu", ul(["Bantal, guling, bumper kasur, selimut tebal untuk tidur bayi", "Tisu basah berparfum, bedak tabur", "Aneka obat tanpa resep dokter"]))}</div>`, { keep: true })}
<p class="end">Cukup tiga hal di 40 hari pertama: si kecil cukup menyusu, cukup tidur dengan aman, dan Bunda cukup pulih. 🤍</p>`,
};

const planner40 = {
  id: "planner-40-hari-pertama",
  file: "MomBabyKit-Planner-40-Hari-Pertama",
  html: () => `
${head({ title: "Planner 40 Hari Pertama", art: "homebaby", lead: "Jadwal kontrol Bunda dan si kecil, jam berkunjung tamu, dan siapa yang membantu di rumah setiap minggu.", ref: "Bab 1.3–1.5" })}
${fields([["Tanggal lahir si kecil", "s"], ["Berat lahir", "s"], ["Panjang lahir", "s"], ["Tempat bersalin", ""], ["Bidan / dokter", ""]])}
${sec("Jadwal kontrol: KN untuk si kecil, KF untuk Bunda", table([W("Waktu setelah lahir", "24%"), W("Kunjungan", "16%"), W("Rencana tanggal", "16%"), W("Tempat", "18%"), W("Selesai", "8%", 1), W("Catatan / hasil", "18%")], [
  ["6–48 jam", "KN1 · KF1", "", "", CB, ""],
  ["Hari ke-3 sampai ke-7", "KN2 · KF2", "", "", CB, ""],
  ["Hari ke-8 sampai ke-28", "KN3 · KF3", "", "", CB, ""],
  ["Hari ke-29 sampai ke-42", "KF4", "", "", CB, ""],
], { tall: true }) + p("Selalu bawa Buku KIA, dan catat pertanyaan di HP sebelum berangkat. Saat lelah, pertanyaan penting mudah terlupa.", "small"), { keep: true })}
${sec("Pertanyaan untuk kunjungan berikutnya", lines(4))}
${sec("Ritme yang normal di minggu-minggu awal", info([W("Hal", "22%"), W("Yang biasa terjadi", "78%")], [
  ["**Tidur**", "Sekitar 14–17 jam sehari, terpotong-potong 1–3 jam sekali. Belum membedakan siang dan malam."],
  ["**Menyusu**", "8–12 kali dalam 24 jam, sering bergerombol di sore atau malam hari."],
  ["**Pipis**", "Mulai hari ke-5 atau ke-6, biasanya 6 popok basah atau lebih sehari."],
  ["**BAB**", "Hari pertama hitam kehijauan (mekonium), lalu berangsur kuning keemasan."],
  ["**Berat badan**", "Wajar turun sedikit di hari-hari pertama, kembali ke berat lahir sekitar usia 10–14 hari."],
]), { keep: true })}
<div class="pb"></div>
${sec("Jam berkunjung tamu", `${fields([["Pagi: jam", "s"], ["Sore: jam", "s"], ["Lama kunjungan", "s"]])}${note(`<p><i>“Alhamdulillah, Adik dan Bunda sehat. Terima kasih atas doa dan perhatiannya. Supaya Bunda bisa istirahat, kami menerima tamu jam [……] dan [……] ya. Mohon cuci tangan dulu sebelum menggendong, dan kalau sedang kurang sehat, doanya dari rumah saja sudah sangat berarti. 🙏”</i></p>`, "Contoh pesan untuk grup WhatsApp keluarga")}${check(["Pesan jam berkunjung sudah dikirim (biarkan Ayah yang menyampaikan)", "Semua tamu cuci tangan sebelum menyentuh si kecil", "Tamu yang batuk, pilek, atau demam menunda kunjungan", "Tidak ada yang mencium wajah atau tangan bayi"])}`, { keep: true })}
${sec("Siapa membantu di rumah, minggu demi minggu", table([W("Minggu", "16%"), W("Siapa membantu", "24%"), W("Membantu apa (masak, cucian, jaga si kecil…)", "40%"), W("Nomor HP", "20%")], [
  ["Minggu 1", "", "", ""], ["Minggu 2", "", "", ""], ["Minggu 3", "", "", ""], ["Minggu 4", "", "", ""], ["Minggu 5", "", "", ""], ["Minggu 6", "", "", ""],
], { tall: true }))}
${note(`<p>Kalau ada yang bertanya “Ada yang bisa dibantu?”, jawab saja dengan permintaan yang konkret: “Boleh bawakan lauk untuk makan malam?” atau “Boleh bantu lipat cucian?”</p>`, "Terima tawaran bantuan")}
${sec("Catatan Bunda: hari ini aku …", lines(5))}
<p class="end">Bunda boleh pamit ke kamar untuk menyusui atau tidur. Itu bukan tidak sopan, itu bagian dari pemulihan. 🤍</p>`,
};

/* ======================================================================
 * Bab 2 — Checklist perawatan harian · Kotak "Kapan ke Dokter"
 * ==================================================================== */
const perawatan = {
  id: "checklist-perawatan-harian",
  file: "MomBabyKit-Checklist-Perawatan-Harian",
  landscape: true,
  html: () => `
${head({ title: "Checklist Perawatan Harian", art: "bath", lead: "Centang setiap hari. Satu lembar untuk dua minggu: cetak ulang sesuai kebutuhan.", ref: "Bab 2: Perawatan harian bayi baru lahir" })}
${fields([["Minggu ke-", "s"], ["Tanggal mulai", "s"], ["Tali pusat lepas tanggal", "s"]])}
${table([W("Perawatan", "26%"), ...Array.from({ length: 14 }, (_, i) => W(`H${i + 1}`, "5.28%", 1))], [
  ["Mandi atau diseka (5–10 menit)", ...Array(14).fill(CB)],
  ["Tali pusat: bersih, kering, terbuka", ...Array(14).fill(CB)],
  ["Lipatan leher, ketiak, area popok bersih", ...Array(14).fill(CB)],
  ["Popok basah 6× atau lebih (mulai hari ke-5)", ...Array(14).fill(CB)],
  ["BAB: warna dicek (kartu warna tinja KIA)", ...Array(14).fill(CB)],
  ["Ruam popok dicek, krim tipis-tipis", ...Array(14).fill(CB)],
  ["Kulit dan mata dicek: kuning?", ...Array(14).fill(CB)],
  ["Kuku: dipotong / dikikir saat tidur", ...Array(14).fill(CB)],
  ["Menyusu 8–12 kali", ...Array(14).fill(CB)],
], { cls: "compact" })}
<div class="three">
${box("Tali pusat: bersih, kering, terbuka", ul(["Cuci tangan sebelum menyentuh", "Biarkan terbuka, tanpa bedak, minyak, alkohol, atau ramuan", "Lipat popok di bawah tali pusat", "Jangan ditarik"]))}
${box("Ganti popok", ul(["Bersihkan dengan kapas dan air hangat", "Bayi perempuan: dari depan ke belakang", "Keringkan sebelum popok baru", "Dua jari masih bisa masuk di pinggang"]))}
${box("Cek kuning di rumah", ul(["Di bawah cahaya siang, tekan lembut dahi atau dada", "Lihat sampai mana kuningnya menyebar", "Cek juga bagian putih mata", "Susui 8–12 kali sehari"]))}
</div>`,
};

const kapanDokter = {
  id: "kotak-kapan-ke-dokter",
  css: "body{font-size:8.9pt}.head{margin-bottom:3mm;padding-bottom:3mm}h1{font-size:20pt}.art{width:30mm}.alert{padding:2.4mm 3.4mm;margin-bottom:2.6mm}.alert li{margin:0 0 .3mm}.sec{margin-bottom:3mm}table.form td{height:6mm}table.form.info td{padding:1mm 1.8mm}",
  file: "MomBabyKit-Kotak-Kapan-ke-Dokter",
  html: () => `
${head({ title: "Kapan ke Dokter?", art: "thermo", tone: "cream", lead: "Tempel di dekat tempat mengganti popok, supaya mudah dilihat Bunda, Ayah, dan siapa pun yang membantu.", ref: "Bab 1 dan Bab 2 (usia 0–3 bulan)" })}
${alert("Segera bawa si kecil ke fasilitas kesehatan bila:", ul([
  "Tidak mau menyusu, atau terus muntah setiap kali menyusu",
  "**Demam (suhu 37,5°C atau lebih)**, atau badan teraba sangat dingin",
  "Napas sangat cepat, tarikan dinding dada ke dalam, atau merintih",
  "Kejang, atau sangat lemas dan sulit dibangunkan",
  "Kuning muncul dalam 24 jam pertama, menyebar sampai telapak tangan dan kaki, si kecil lemas atau malas menyusu, atau kuning tidak hilang setelah 2 minggu",
  "Tali pusat bernanah, berbau, terus berdarah, kemerahan menyebar ke kulit perut, atau belum lepas setelah 3 minggu",
  "Tinja putih, abu-abu, atau pucat seperti dempul; tinja hitam setelah masa mekonium; atau ada darah di tinja",
  "Setelah hari ke-5, popok basah kurang dari 6 kali sehari atau pipisnya kuning pekat",
  "Ruam popok melepuh, bernanah, berdarah, atau tidak membaik setelah 3 hari dirawat",
  "Bercak putih di mulut yang tidak bisa diseka dan si kecil sulit menyusu",
]))}
${alert("Untuk Bunda: segera periksa bila", ul(["Perdarahan banyak dari jalan lahir, atau demam", "Sakit kepala hebat atau pandangan kabur; bengkak di wajah, tangan, atau kaki", "Payudara nyeri dan kemerahan disertai demam; luka jahitan bernanah", "Perasaan sedih mendalam hingga ingin menyakiti diri sendiri atau si kecil"]), "amb")}
<div class="two"><div>${sec("Warna tinja", info([W("Warna dan bentuk", "48%"), W("Artinya", "52%")], [
  ["Hitam kehijauan, lengket (mekonium), 1–3 hari pertama", "Normal"],
  ["Hijau kecokelatan, hari ke-3 sampai ke-5", "Normal, tanda ASI mulai lancar"],
  ["Kuning keemasan, lembek, berbutir (bayi ASI)", "Normal"],
  ["**Putih, abu-abu, kuning sangat pucat**", "**Segera ke dokter**"],
  ["**Merah (ada darah), atau hitam** setelah masa mekonium", "**Segera ke dokter**"],
]), { keep: true })}
</div><div>${sec("Nomor penting", table([W("Kontak", "40%"), W("Nomor", "60%")], [["Bidan", ""], ["Puskesmas", ""], ["Dokter anak", ""], ["IGD terdekat", ""], ["Gawat darurat", "**119**"]]), { keep: true })}</div></div>`,
};

/* ======================================================================
 * Bab 3 — Jurnal menyusui · Tabel penyimpanan ASIP
 * ==================================================================== */
const jurnalMenyusuiHari = (n) => `<div class="box jm"><h3>Hari ke-${n} · tgl ……………</h3>${table([W("Jam", "22%"), W("Kiri/Kanan", "28%"), W("Lama", "22%"), W("Catatan", "28%")], [], { blank: 10, cls: "compact" })}<p class="tot">Popok basah: ○○○○○○○○ &nbsp; BAB: ○○○○○○</p></div>`;
const jurnalMenyusui = {
  id: "template-jurnal-menyusui",
  file: "MomBabyKit-Template-Jurnal-Menyusui",
  css: ".jm{padding:2.4mm}.jm h3{margin:0 0 1.4mm;font-size:8.6pt}.jm table{font-size:8pt}.tot{margin:1.4mm 0 0;font-size:8pt;color:var(--soft);letter-spacing:.06em}.grid2{display:grid;grid-template-columns:1fr 1fr;gap:4mm}",
  html: () => `
${head({ title: "Jurnal Menyusui", art: "nursing", lead: "Catat jam menyusu, sisi payudara, popok basah, dan BAB selama 2 minggu pertama. Bawa saat kontrol ke bidan atau dokter.", ref: "Bab 3: Menyusui dan ASI tanpa drama" })}
${sec("Tanda ASI sudah cukup", info([W("Tanda", "24%"), W("Yang Bunda perhatikan", "76%")], [
  ["**Popok basah**", "6 kali atau lebih sehari mulai hari ke-5, pipis bening atau kuning muda"],
  ["**BAB**", "Sering, berwarna kuning, di minggu-minggu awal"],
  ["**Berat badan**", "Kembali ke berat lahir di usia 10–14 hari, lalu terus naik sesuai grafik Buku KIA"],
  ["**Saat menyusu**", "Terdengar menelan, payudara terasa lebih lunak setelahnya"],
  ["**Perilaku bayi**", "Tampak puas setelah menyusu, aktif saat bangun"],
]) + p("8–12 kali dalam 24 jam. Bayi yang sangat mengantuk di minggu pertama dibangunkan bila sudah lebih dari 3 jam tidak menyusu. Menangis adalah tanda lapar yang sudah terlambat.", "small"), { keep: true })}
<div class="grid2">${[1, 2].map(jurnalMenyusuiHari).join("")}</div>
${Array.from({ length: 6 }, (_, k) => `<div class="pb"></div><div class="grid2">${[3 + k * 2, 4 + k * 2].map(jurnalMenyusuiHari).join("")}</div>`).join("")}
<div class="pb"></div>
${sec("Pertanyaan untuk bidan, dokter, atau konselor laktasi", lines(8))}
${note(ul(["Payudara merah, panas, dan nyeri disertai demam atau menggigil", "Puting luka bernanah, atau nyeri saat menyusui terus berlanjut walau pelekatan sudah diperbaiki", "Si kecil sangat mengantuk dan sulit dibangunkan, bibir dan mulut kering, ubun-ubun cekung", "Berat badan belum kembali ke berat lahir di usia 2 minggu"]), "Segera cari bantuan bila")}
${fields([["Konselor laktasi / bidan", ""], ["Nomor HP", "s"]])}`,
};

const asip = {
  id: "tabel-penyimpanan-asip",
  file: "MomBabyKit-Tabel-Penyimpanan-ASIP",
  html: () => `
${head({ title: "Tabel Penyimpanan ASIP", art: "milkbag", tone: "sage", lead: "Tempel di pintu kulkas, supaya siapa pun yang mengasuh si kecil bisa melihatnya.", ref: "Bab 3.6: Memerah dan menyimpan ASI" })}
${table([W("Tempat penyimpanan", "62%"), W("Batas waktu", "38%")], [
  ["Suhu ruang (sampai 25°C)", "**4 jam**"],
  ["*Cooler bag* dengan *ice pack*", "**24 jam**"],
  ["Kulkas bagian dalam (4°C atau lebih dingin), bukan di pintu", "**4 hari**"],
  ["Freezer kulkas 1 pintu", "**2 minggu**"],
  ["Freezer kulkas 2 pintu (sekitar −18°C)", "**3–6 bulan**"],
  ["*Deep freezer* (−20°C atau lebih dingin)", "**6–12 bulan**"],
  ["ASIP beku yang sudah dicairkan, di kulkas", "**24 jam**, jangan dibekukan lagi"],
  ["Sisa ASIP yang sudah diminum si kecil", "**1–2 jam**, sisanya dibuang"],
], { tall: true, cls: "big-t" })}
${sec("Aturan penting", ol([
  "**Beri label tanggal dan jam perah** di setiap wadah. Pakai yang paling lama lebih dulu.",
  "**Cairkan ASIP beku** dengan memindahkannya ke kulkas bagian bawah semalam, lalu rendam wadahnya di air hangat. **Jangan memakai microwave atau air mendidih.**",
  "**ASIP yang sudah dicairkan** habiskan dalam 24 jam bila disimpan di kulkas, dan jangan dibekukan lagi.",
  "**Lemak ASIP memisah ke atas, itu normal.** Putar wadahnya pelan-pelan, tidak perlu dikocok kencang.",
  "Cuci tangan dan pastikan wadah bersih sebelum memerah atau memberi ASIP.",
]), { keep: true })}
${sec("Jadwal memerah", `${fields([["Mulai menabung ASIP (2–4 minggu sebelum kerja)", ""], ["Hari pertama kerja", "s"]])}${p("Di kantor, perah kira-kira tiap 3 jam, mengikuti jarak menyusu si kecil di rumah. Di rumah, perah sekali sehari setelah sesi menyusui pagi.", "small")}`, { keep: true })}
${sec("Stok ASIP di freezer", table([W("Tanggal perah", "22%"), W("Jam", "14%"), W("Jumlah (ml)", "18%"), W("Dipakai tanggal", "22%"), W("Catatan", "24%")], [], { blank: 6, cls: "compact" }))}`,
  css: ".big-t td{font-size:10.2pt}",
};

/* ======================================================================
 * Bab 4 — Catatan tidur · Contoh rutinitas tidur
 * ==================================================================== */
const hours = Array.from({ length: 24 }, (_, i) => (i + 6) % 24);
const catatanTidur = {
  id: "template-catatan-tidur",
  file: "MomBabyKit-Template-Catatan-Tidur",
  landscape: true,
  css: "table.hr td,table.hr th{padding:.6mm .4mm;text-align:center;font-size:7pt}table.hr td{height:7.4mm}table.hr td:first-child,table.hr th:first-child{text-align:left;padding-left:1.6mm;font-size:7.8pt}.legend{display:flex;gap:6mm;font-size:8pt;color:var(--soft);margin:0 0 2.4mm}.legend b{display:inline-block;width:8mm;height:3mm;vertical-align:-.4mm;margin-right:1.4mm;border-radius:.6mm}",
  html: () => `
${head({ title: "Catatan Tidur", art: "moonbaby", tone: "sage", lead: "Arsir kotak jam saat si kecil tidur, selama 1–2 minggu, untuk melihat polanya. Bisa juga untuk mencatat tangisan panjang (Bab 5).", ref: "Bab 4: Tidur bayi · Bab 5: Memahami tangisan bayi" })}
<div class="legend"><span><b style="background:var(--acc)"></b>tidur (arsir penuh)</span><span>M = menyusu</span><span>T = menangis panjang (tulis lamanya)</span><span>Mulai dari jam 06.00</span></div>
${table([W("Tanggal", "9%"), ...hours.map((h) => W(String(h).padStart(2, "0"), "3.79%"))], [], { blank: 14, cls: "hr" })}`,
};

const rutinitas = {
  id: "contoh-rutinitas-tidur",
  file: "MomBabyKit-Contoh-Rutinitas-Tidur",
  html: () => `
${head({ title: "Rutinitas Tidur Malam", art: "crib", tone: "sage", lead: "Rangkaian yang sama, urutan yang sama, setiap malam, mulai usia 2–3 bulan. Cukup 20–30 menit. Sesuaikan jamnya, lalu tempel di kamar.", ref: "Bab 4.4: Membangun rutinitas tidur" })}
${table([W("Contoh jam", "16%"), W("Jam kami", "16%"), W("Kegiatan", "68%")], [
  ["18.30", "", "Mandi atau diseka dengan air hangat"],
  ["18.45", "", "Ganti popok dan pakaikan baju tidur"],
  ["18.50", "", "Menyusu di kamar dengan lampu redup"],
  ["19.10", "", "Bacakan doa sebelum tidur (*Bismika Allahumma ahyaa wa amuut*), lalu nyanyikan selawat atau bacakan buku"],
  ["19.20", "", "Letakkan di kasurnya saat ia mengantuk tapi belum terlelap"],
], { tall: true })}
${sec("Kenali tanda mengantuk", `${check(["Menguap", "Mengucek mata", "Menarik telinga", "Tatapan kosong", "Mulai rewel"], { cols: true })}${p("Bayi di bawah 3 bulan biasanya hanya kuat terjaga sekitar 45–90 menit. Bayi yang terlalu lelah justru lebih sulit tidur.", "small")}`, { keep: true })}
${alert("Tidur aman: aturan yang tidak boleh ditawar (sampai usia 1 tahun)", ol([
  "**Selalu telentang.** Bila sudah bisa berguling bolak-balik sendiri, boleh dibiarkan di posisi pilihannya.",
  "**Kasur datar dan padat**, sprei terpasang pas.",
  "**Kosongkan kasur:** tanpa bantal, guling, boneka, selimut tebal, atau bumper.",
  "**Sekamar, tapi beda kasur**, setidaknya sampai 6 bulan, lebih baik sampai 1 tahun.",
  "**Jangan sampai kepanasan:** cukup satu lapis lebih banyak dari pakaian Bunda.",
  "**Berhenti membedong** begitu si kecil mulai mencoba berguling.",
  "**Rumah bebas asap rokok**, termasuk teras dan mobil.",
  "**Tertidur di gendongan, stroller, car seat, atau ayunan?** Pindahkan ke kasur datar begitu memungkinkan.",
]) + p("**Jangan pernah tidur bersama bayi di sofa atau kursi.**"))}
${p("Bagikan aturan ini kepada nenek, pengasuh, atau siapa pun yang ikut menjaga si kecil.", "small")}`,
};

/* ======================================================================
 * Bab 5 — Bayi menangis, cek apa dulu?
 * ==================================================================== */
const menangis = {
  id: "checklist-bayi-menangis-cek-apa-dulu",
  css: "body{font-size:8.6pt}.box{padding:2mm 3mm}.head{margin-bottom:3mm;padding-bottom:3mm}h1{font-size:20pt}.art{width:30mm}.alert{padding:2.4mm 3.4mm;margin-bottom:2.6mm}.alert li{margin:0 0 .3mm}.sec{margin-bottom:3mm}table.form td{height:6mm}table.form.info td{padding:1mm 1.8mm}",
  file: "MomBabyKit-Checklist-Bayi-Menangis-Cek-Apa-Dulu",
  html: () => `
${head({ title: "Bayi Menangis, Cek Apa Dulu?", art: "cry", tone: "cream", lead: "Coba satu per satu, beri waktu beberapa menit sebelum berganti cara. Cetak dan tempel di kamar.", ref: "Bab 5: Memahami tangisan bayi" })}
${table([W("", "6%", 1), W("Cek", "22%"), W("Tandanya", "36%"), W("Coba ini", "36%")], [
  [CB, "**1. Lapar**", "Membuka mulut, mencari-cari, mengisap tangan", "Susui. Menangis = tanda lapar yang sudah terlambat"],
  [CB, "**2. Popok**", "Gelisah, menangis setelah pipis atau BAB", "Ganti popok, cek ruam"],
  [CB, "**3. Mengantuk**", "Menguap, mengucek mata, tatapan kosong", "Redupkan lampu, dekap, tidurkan"],
  [CB, "**4. Perlu sendawa / kembung**", "Menangis saat atau setelah menyusu, kaki ditekuk ke perut", "Sendawakan, pijat perut, gerakkan kaki seperti mengayuh sepeda"],
  [CB, "**5. Kepanasan / kedinginan**", "Berkeringat dan dada panas, atau tangan dan kaki dingin", "Sesuaikan pakaian dan suhu ruangan"],
  [CB, "**6. Terlalu ramai**", "Rewel setelah banyak tamu atau dioper-oper", "Bawa ke kamar yang tenang dan redup"],
  [CB, "**7. Ingin dipeluk**", "Langsung tenang begitu digendong", "Gendong dan dekap. Ini bukan memanjakan"],
  [CB, "**8. Ada yang mengganjal**", "Menangis tiba-tiba seperti kesakitan", "Cek rambut atau benang yang melilit jari atau penis, label baju yang menggesek"],
  [CB, "**9. Tanda sakit**", "Tangisan berbeda, disertai demam, muntah, atau lemas", "Lihat kotak merah di bawah"],
], { cls: "info" })}
${sec("Cara menenangkan", `<div class="two">${box("", ul(["**Dekap di dada**, kontak kulit ke kulit", "**Bedong** kain tipis (bila belum berguling)", "**“Sshh” panjang** atau white noise pelan, selawat atau murotal lembut", "**Ayun pelan** berirama, bukan diguncang"]))}${box("", ul(["**Beri kesempatan mengisap**, misalnya menyusui", "**Gendong tengkurap di lengan** (hanya saat digendong)", "**Ganti suasana:** ke teras, atau mandi air hangat"]))}</div>`, { keep: true })}
${alert("Jangan pernah mengguncang bayi. Saat emosi naik:", ol(["Letakkan si kecil telentang di boks atau kasurnya", "Keluar kamar 10–15 menit", "Tarik napas, minum, basuh wajah atau berwudu, beristigfar", "Hubungi seseorang untuk datang atau menggantikan", "Kembali dan cek si kecil setelah tenang"]) + fields([["Bisa kuhubungi: 1.", ""], ["2.", ""]]))}
${alert("Periksakan / ke IGD bila", ul(["Mungkin terjatuh atau terguncang; kejang, sangat lemas, sulit dibangunkan; napas tersengal atau bibir kebiruan; ubun-ubun menonjol → **IGD**", "Usia di bawah 3 bulan dan demam 37,5°C atau lebih", "Tangis melengking sangat tinggi atau lemah merintih, atau tak bisa ditenangkan lebih dari 2–3 jam", "Muntah menyemprot berulang atau hijau, perut kembung keras, darah di tinja"]), "amb")}`,
};

/* ======================================================================
 * Bab 6 — Planner jadwal imunisasi (= Lampiran B)
 * ==================================================================== */
const imunisasi = {
  id: "planner-jadwal-imunisasi",
  file: "MomBabyKit-Planner-Jadwal-Imunisasi",
  html: () => `
${head({ title: "Planner Jadwal Imunisasi", art: "vaccine", lead: "Tulis tanggal rencana dan tanggal diberikan, lalu centang. Cocokkan dengan catatan di Buku KIA.", ref: "Bab 6 · Lampiran B" })}
${fields([["Nama si kecil", ""], ["Tanggal lahir", "s"]])}
${sec("Imunisasi rutin dari pemerintah (0–24 bulan)", table([W("Usia", "13%"), W("Imunisasi", "33%"), W("Melindungi dari", "24%"), W("Rencana", "11%"), W("Diberikan", "11%"), W("✓", "8%", 1)], [
  ["< 24 jam", "Hepatitis B (HB0)", "Hepatitis B", "", "", CB],
  ["< 1 bulan", "BCG, polio tetes 1", "TBC berat, polio", "", "", CB],
  ["2 bulan", "DPT-HB-Hib 1, polio tetes 2, PCV 1, rotavirus 1", "Difteri, pertusis, tetanus, hepatitis B, Hib, polio, pneumokokus, rotavirus", "", "", CB],
  ["3 bulan", "DPT-HB-Hib 2, polio tetes 3, PCV 2, rotavirus 2", "Sama seperti di atas", "", "", CB],
  ["4 bulan", "DPT-HB-Hib 3, polio tetes 4, polio suntik (IPV) 1, rotavirus 3", "Sama seperti di atas", "", "", CB],
  ["9 bulan", "Campak-rubela (MR) 1, IPV 2", "Campak, rubela, polio", "", "", CB],
  ["10 bulan", "Japanese encephalitis (JE), hanya daerah endemis", "Radang otak akibat virus JE", "", "", CB],
  ["12 bulan", "PCV 3", "Radang paru, radang selaput otak", "", "", CB],
  ["18 bulan", "DPT-HB-Hib 4, campak-rubela (MR) 2", "Penguat (*booster*)", "", "", CB],
], { cls: "info" }) + p("Gratis di posyandu, puskesmas, dan fasilitas kesehatan pemerintah.", "small"))}
${sec("Imunisasi tambahan yang dianjurkan IDAI (0–3 tahun)", table([W("Imunisasi", "18%"), W("Kapan", "34%"), W("Catatan", "24%"), W("Diberikan", "16%"), W("✓", "8%", 1)], [
  ["PCV (jadwal IDAI)", "2, 4, 6 bulan, penguat 12–15 bulan", "Ikuti satu jadwal secara konsisten", "", CB],
  ["Influenza", "Mulai 6 bulan. Pertama 2 dosis berjarak 4 minggu, lalu 1 dosis tiap tahun", "Melindungi dari flu berat", "", CB],
  ["Varisela", "Mulai 1 tahun, 2 dosis berjarak 3 bulan", "Cacar air", "", CB],
  ["Hepatitis A", "Mulai 12 bulan, 2 dosis berjarak minimal 6 bulan", "", "", CB],
  ["Tifoid", "Mulai 2 tahun", "Jadwal ulang ditentukan dokter", "", CB],
  ["Japanese encephalitis", "Mulai 9 bulan", "Untuk daerah endemis", "", CB],
], { cls: "info" }) + p("Umumnya berbayar di dokter anak atau klinik swasta. Diskusikan dengan dokter anak.", "small"))}
<div class="pb"></div>
${sec("Sebelum berangkat", check(["Bawa Buku KIA", "Ceritakan kondisi si kecil: demam, sakit, alergi, pernah kejang, reaksi berat sebelumnya, obat yang diminum", "Baju yang mudah dibuka di paha dan lengan atas", "Susui sebelum berangkat, dan saat atau tepat setelah disuntik", "Tunggu 15–30 menit di fasilitas kesehatan setelah imunisasi", "Pengingat di HP Bunda dan Ayah seminggu sebelum jadwal"]), { keep: true })}
${sec("Reaksi yang wajar setelah imunisasi", info([W("Reaksi", "34%"), W("Berlangsung", "20%"), W("Yang bisa Bunda lakukan", "46%")], [
  ["Merah, bengkak, nyeri di bekas suntikan", "1–3 hari", "Kompres kain basah air biasa. Jangan dipijat"],
  ["Demam ringan dan rewel", "1–2 hari", "Susui lebih sering, baju tipis. Obat penurun panas sesuai dosis anjuran petugas"],
  ["Bisul kecil bernanah di bekas BCG", "Muncul 2–6 minggu, sembuh sendiri", "Normal. Jangan dipencet, ditutup, atau diberi salep"],
  ["Diare ringan / muntah setelah rotavirus", "1–2 hari", "Tetap susui sesering mungkin"],
  ["Demam atau ruam ringan setelah MR", "Sekitar 1–2 minggu setelahnya", "Biasanya hilang sendiri"],
]), { keep: true })}
${sec("Catatan reaksi setelah imunisasi", table([W("Tanggal", "16%"), W("Imunisasi", "26%"), W("Reaksi yang muncul", "40%"), W("Diceritakan ke petugas", "18%", 1)], [], { blank: 6 }))}
${note(p("Jadwal bisa diperbarui sewaktu-waktu. Selalu cocokkan dengan Buku KIA dan saran tenaga kesehatan. Jadwal yang terlewat tetap bisa dikejar (Bab 6.6)."), "Penting")}`,
};

/* ======================================================================
 * Bab 7 — Checklist tanda bahaya · Template catatan sakit
 * ==================================================================== */
const tandaBahaya = {
  id: "checklist-tanda-bahaya",
  css: "body{font-size:8.9pt}.head{margin-bottom:3mm;padding-bottom:3mm}h1{font-size:20pt}.art{width:30mm}.alert{padding:2.4mm 3.4mm;margin-bottom:2.6mm}.alert li{margin:0 0 .3mm}.sec{margin-bottom:3mm}table.form td{height:6mm}table.form.info td{padding:1mm 1.8mm}",
  file: "MomBabyKit-Checklist-Tanda-Bahaya",
  html: () => `
${head({ title: "Tanda Bahaya: Segera ke IGD", art: "firstaid", tone: "cream", lead: "Bila si kecil menunjukkan salah satu tanda ini, jangan menunggu pagi. Segera ke IGD terdekat atau telepon 119. Tempel di pintu kulkas atau dekat kotak P3K.", ref: "Bab 7.7 (dan 7.1–7.6)" })}
${alert("SEGERA KE IGD · telepon 119", check([
  "Tidak bisa menyusu atau minum sama sekali, atau memuntahkan semua yang diminum",
  "Kejang, atau kejang lebih dari 5 menit",
  "Sangat lemas, tidak merespons, atau sulit dibangunkan",
  "Sesak: napas sangat cepat, tarikan dinding dada ke dalam, merintih, bibir dan wajah kebiruan",
  "Bayi di bawah 3 bulan dengan suhu 38°C atau lebih, atau tubuhnya justru sangat dingin",
  "Tanda dehidrasi berat (lihat tabel)",
  "Bintik merah/ungu yang tidak memudar saat ditekan gelas, mimisan, gusi berdarah, muntah darah",
  "Ubun-ubun menonjol, atau leher kaku",
  "Muntah hijau, perut kembung keras, atau tinja berdarah dan berlendir",
  "Tangan dan kaki dingin disertai lemas, terutama saat demam mulai turun",
]))}
${alert("Periksakan ke dokter bila demam", info([W("Usia", "26%"), W("Segera ke dokter jika", "74%")], [
  ["Di bawah 3 bulan", "Suhu 38°C atau lebih, **meskipun tampak aktif dan mau menyusu** (Buku KIA: waspada sejak 37,5°C)"],
  ["3 bulan – 3 tahun", "Demam lebih dari 3 hari, suhu sekitar 39°C atau lebih, atau ada tanda bahaya"],
  ["Semua usia", "Suhu 40°C atau lebih, demam naik-turun berulang, atau Bunda merasa ada yang tidak beres"],
]), "amb")}
<div class="two">
${box("Bila si kecil kejang", ol(["Tetap tenang, catat jam mulainya", "Baringkan miring di tempat datar yang aman, longgarkan pakaian", "Jangan memasukkan apa pun ke mulutnya, jangan menahan gerakannya", "Jangan memberi minum atau obat lewat mulut", "Lebih dari 5 menit, berulang, atau tidak sadar setelahnya → IGD"]))}
${box("Tanda dehidrasi berat", ul(["Sangat lemas, mengantuk, sulit dibangunkan", "Tidak mau atau tidak bisa minum", "Mata dan ubun-ubun sangat cekung", "Menangis tanpa air mata, mulut sangat kering", "Tidak pipis lebih dari 6–8 jam", "Cubitan kulit perut kembali lebih dari 2 detik"]))}
</div>
${table([W("IGD rumah sakit terdekat", "34%"), W("Dokter anak", "33%"), W("Siapa mengantar", "33%")], [["", "", ""]], { tall: true })}`,
};

const catatanSakit = {
  id: "template-catatan-sakit",
  file: "MomBabyKit-Template-Catatan-Sakit",
  html: () => `
${head({ title: "Catatan Saat Si Kecil Sakit", art: "thermo", lead: "Catat sejak sakit mulai. Foto ruam atau tinja yang tidak biasa. Bawa catatan ini saat ke dokter.", ref: "Bab 7: Saat si kecil sakit" })}
${fields([["Nama", ""], ["Usia", "s"], ["Berat badan terakhir", "s"], ["Sakit mulai: tanggal & jam", ""], ["Alergi obat", "s"]])}
${sec("Gejala yang muncul", check(["Demam", "Batuk", "Pilek / hidung tersumbat", "Diare", "Muntah", "Ruam", "Sesak / napas cepat", "Rewel / lemas", "Tidak mau minum / menyusu", "Lainnya: ……………"], { cols: true }), { keep: true })}
${sec("Suhu dan obat", table([W("Tanggal", "12%"), W("Jam", "10%"), W("Suhu (°C)", "12%"), W("Obat & dosis", "26%"), W("Jam obat", "11%"), W("Minum / menyusu", "14%"), W("Catatan", "15%")], [], { blank: 12, cls: "compact" }) + p("Ukur dengan termometer digital di ketiak. Jangan memberi aspirin atau obat dewasa. Bayi di bawah 3 bulan tidak diberi obat penurun panas sebelum diperiksa dokter.", "small"))}
${sec("Popok dan BAB", table([W("Tanggal", "14%"), W("Popok basah (kali)", "20%"), W("BAB: berapa kali", "20%"), W("Bentuk / warna / darah?", "28%"), W("Muntah (kali)", "18%")], [], { blank: 5, cls: "compact" }))}
${sec("Pertanyaan untuk dokter", lines(4))}
${sec("Hasil pemeriksaan & saran dokter", lines(4))}`,
};

/* ======================================================================
 * Bab 8 — Tracker berat & tinggi · Tabel milestone (= Lampiran C)
 * ==================================================================== */
const tracker = {
  id: "tracker-berat-dan-tinggi-badan",
  css: "table.form.compact td{height:5.6mm;padding:.5mm 2mm}.head{margin-bottom:3mm}",
  file: "MomBabyKit-Tracker-Berat-dan-Tinggi-Badan",
  html: () => `
${head({ title: "Tracker Berat & Tinggi Badan", art: "babyscale", tone: "sage", lead: "Catat hasil penimbangan dan pengukuran setiap bulan, setelah posyandu. Yang penting: apakah angkanya naik.", ref: "Bab 8: Memantau tumbuh kembang" })}
${fields([["Nama", ""], ["Tanggal lahir", "s"], ["Berat lahir", "s"], ["Panjang lahir", "s"]])}
${table([W("Usia", "9%"), W("Tanggal", "13%"), W("Berat (kg)", "12%"), W("Naik?", "8%", 1), W("Panjang / tinggi (cm)", "14%"), W("Lingkar kepala (cm)", "14%"), W("Vit. A / obat cacing", "13%"), W("Catatan", "17%")], Array.from({ length: 25 }, (_, i) => [i === 0 ? "lahir" : `${i} bln`, "", "", i === 0 ? "" : CB, "", "", "", ""]).concat([["30 bln", "", "", CB, "", "", "", ""], ["36 bln", "", "", CB, "", "", "", ""]]), { cls: "compact" })}
${note(ul(["Sampai usia 2 tahun, panjang badan diukur sambil berbaring.", "Lingkar kepala diukur saat kontrol ke bidan atau dokter, terutama di 2 tahun pertama.", "**Vitamin A** di posyandu setiap **Februari dan Agustus**: kapsul biru (6–11 bulan), kapsul merah (1–5 tahun). Obat cacing mulai sekitar 1 tahun.", "Foto halaman grafik pertumbuhan di Buku KIA setiap selesai posyandu, sebagai cadangan."]), "Ingat")}`,
};

const MS = [
  ["3 bulan", "Mengangkat kepala saat tengkurap", "Membuka genggaman, tangan ke mulut", "Bersuara “ooh” “aah”, menoleh ke suara", "Tersenyum saat diajak bicara"],
  ["6 bulan", "Berguling, duduk dengan bantuan", "Meraih mainan, memindahkan antar tangan", "Tertawa, mengoceh “ba-ba” “ma-ma”", "Mengenali wajah orang terdekat"],
  ["9 bulan", "Duduk sendiri, merangkak, berdiri berpegangan", "Mengambil benda kecil dengan ibu jari & telunjuk", "Merespons saat dipanggil namanya", "Malu pada orang asing, senang cilukba"],
  ["12 bulan", "Berdiri sendiri, melangkah berpegangan", "Memasukkan benda ke wadah", "1–2 kata bermakna, menunjuk dengan jari", "Melambai “dadah”, meniru gerakan"],
  ["18 bulan", "Berjalan sendiri, naik tangga dibantu", "Mencoret, menumpuk 2–3 balok", "Beberapa kata selain “mama” “papa”", "Menunjuk yang diinginkan, makan sendiri dengan sendok"],
  ["24 bulan", "Berlari, menendang bola", "Menumpuk 4–6 balok, membalik halaman", "Kalimat 2 kata (“mama mandi”)", "Bermain pura-pura, meniru orang dewasa"],
  ["36 bulan", "Melompat dua kaki, naik tangga kaki bergantian", "Menggambar lingkaran", "Kalimat 3 kata atau lebih, sebagian besar dimengerti", "Bermain bersama teman, mulai bergiliran"],
];
const milestone = {
  id: "tabel-milestone-0-36-bulan",
  file: "MomBabyKit-Tabel-Milestone-0-36-Bulan",
  landscape: true,
  css: ".ms td{vertical-align:top;font-size:8.2pt;height:auto;padding:1.6mm 2mm}.ms td .cb{margin-right:1.4mm}.ms td:first-child{font:700 9pt Fraunces,serif;color:var(--accd)}",
  html: () => `
${head({ title: "Tabel Milestone 0–36 Bulan", art: "footprints", lead: "Centang kemampuan yang sudah bisa dilakukan si kecil dan tulis tanggalnya. Usia di tabel = usia ketika sebagian besar anak sudah bisa, jadi wajar bila si kecil sedikit lebih cepat atau lebih lambat.", ref: "Bab 8.6 · Lampiran C" })}
${table([W("Usia", "9%"), W("Gerak kasar", "22.75%"), W("Gerak halus", "22.75%"), W("Bicara dan bahasa", "22.75%"), W("Sosial dan kemandirian", "22.75%")], MS.map((r) => [r[0], ...r.slice(1).map((x) => `${CB} ${x}<br><span class="small">tgl ……</span>`)]), { cls: "ms" })}
<div class="pb"></div>
${alert("Tanda bahaya perkembangan: perlu segera diperiksa", ul([
  "**6 bulan:** belum tersenyum atau tertawa, tidak bersuara sama sekali, kepala belum tegak saat digendong",
  "**9 bulan:** belum bisa duduk sendiri",
  "**12 bulan:** belum mengoceh, tidak menoleh saat dipanggil, belum menunjuk dengan jari",
  "**16 bulan:** belum mengucapkan satu kata pun yang bermakna",
  "**18 bulan:** belum bisa berjalan, atau belum bermain pura-pura",
  "**24 bulan:** belum membuat kalimat 2 kata yang bermakna (bukan sekadar menirukan)",
  "**Usia berapa pun:** kehilangan kemampuan yang sebelumnya sudah bisa, jarang menatap mata, satu sisi tubuh lebih lemah, lingkar kepala tidak bertambah",
]))}
${p("Tanda bahaya bukan berarti si kecil pasti mengalami gangguan, tetapi ia perlu segera diperiksa, karena penanganan sejak dini memberi hasil paling baik. Bawa Buku KIA saat ke posyandu atau dokter.", "small")}
${sec("Catatan Bunda", lines(5))}`,
};

/* ======================================================================
 * Bab 9 — Checklist baby-proofing rumah
 * ==================================================================== */
const babyproof = {
  id: "checklist-baby-proofing-rumah",
  file: "MomBabyKit-Checklist-Baby-Proofing-Rumah",
  html: () => `
${head({ title: "Checklist Baby-Proofing Rumah", art: "safehome", tone: "sage", lead: "Periksa setiap ruangan, centang yang sudah aman. Ulangi setiap kali si kecil naik tahap: berguling, merangkak, berjalan, memanjat.", ref: "Bab 9: Rumah aman untuk si kecil" })}
${note(`<p>Coba merangkak keliling rumah setinggi si kecil. Bunda akan terkejut melihat benda kecil, kabel, dan sudut tajam yang tidak terlihat dari ketinggian orang dewasa.</p>`, "Tips Ummi")}
${table([W("Diperiksa saat", "34%"), W("Berguling", "16.5%"), W("Merangkak", "16.5%"), W("Berjalan", "16.5%"), W("Memanjat", "16.5%")], [["Tanggal", "", "", "", ""]])}
${sec("Mencegah jatuh", check(["Si kecil tidak ditinggal sendirian di kasur, sofa, atau meja ganti popok", "Pagar pengaman di ujung atas dan bawah tangga", "Kursi, meja, kasur dijauhkan dari jendela; teralis atau kunci jendela terpasang", "Pelindung sudut di ujung meja yang tajam"]))}
${sec("Mencegah luka bakar", check(["Kompor, termos, dispenser air panas, setrika, *rice cooker* di luar jangkauan", "Gagang panci mengarah ke dalam kompor", "Tidak menggendong si kecil sambil memasak atau memegang minuman panas", "Korek api, lilin, obat nyamuk bakar di tempat tinggi"]))}
${sec("Mencegah tenggelam", check(["Ember dan baskom dikosongkan setelah dipakai", "Bak mandi ditutup atau pintu kamar mandi dikunci", "Si kecil tidak pernah ditinggal di dekat air, walau sebentar"]))}
${sec("Mencegah tersetrum", check(["Stopkontak yang tidak dipakai ditutup penutup khusus", "Kabel dirapikan; pengisi daya HP tidak dibiarkan tercolok"]))}
${sec("Mencegah keracunan", check(["Obat, vitamin, pembersih, deterjen, pemutih, pestisida, racun tikus, minyak tanah di lemari tinggi terkunci", "Tidak ada cairan berbahaya di botol air minum atau gelas", "Obat tidak disebut “permen”"]))}
${sec("Mencegah tertimpa dan terjepit", check(["Lemari, rak buku, meja TV dikunci ke dinding", "TV di dinding atau meja kokoh dan rendah", "Waspada pintu, laci, dan kursi lipat yang bisa menjepit jari"]))}
${sec("Mencegah tercekik dan sesak napas", check(["Kantong plastik, balon, dan tali gorden dijauhkan", "Tidak ada kalung, gelang, atau tali empeng melingkar di leher", "Benda kecil (koin, kancing, kelereng, jepit, tutup pulpen, mainan kakak) disimpan tertutup", "**Baterai kancing dan magnet kecil** aman: penutup baterai remote, timbangan, mainan disekrup"]))}
${sec("Di kendaraan", check(["Car seat di kursi belakang; si kecil tidak dipangku di kursi depan", "Si kecil tidak pernah ditinggal sendirian di mobil"]))}
${sec("Tambahan", check(["Langkah pertolongan tersedak dicetak dan ditempel di dekat meja makan", "Bunda dan Ayah terdaftar kelas pertolongan pertama bayi dan anak", "Kotak P3K si kecil lengkap (Bab 7)", "Nomor 119 dan IGD terdekat tersimpan di HP Bunda dan Ayah"]))}
<div class="pb"></div>
${head({ title: "Pertolongan Tersedak", art: "choke", tone: "cream", lead: "Tempel di dekat meja makan. Bila si kecil masih bisa batuk kuat, menangis, atau bersuara, biarkan ia terus batuk dan awasi. Tolong bila ia tidak bisa batuk, menangis, atau bersuara.", ref: "Bab 9.3" })}
${p("**Minta orang di sekitar menelepon 119 sambil Bunda menolong.**")}
<div class="two">${box("Bayi di bawah 1 tahun", ol(["Telungkupkan di lengan bawah, kepala lebih rendah dari dada. Topang rahang, jangan menekan leher. Sandarkan lengan di paha.", "**5 tepukan kuat** di punggung, di antara tulang belikat, dengan pangkal telapak tangan.", "Balikkan menjadi telentang di lengan, kepala tetap lebih rendah.", "**5 hentakan dada:** dua jari di tengah tulang dada, tepat di bawah garis puting, tekan ke dalam dengan cepat.", "Ulangi bergantian sampai bendanya keluar, atau si kecil tidak sadar."]))}
${box("Anak di atas 1 tahun", ol(["**5 tepukan kuat** di punggung, di antara tulang belikat, tubuh dicondongkan ke depan.", "**5 hentakan perut:** dari belakang, lingkarkan lengan, kepalan tangan sedikit di atas pusar, hentakkan ke dalam dan ke atas.", "Ulangi bergantian sampai bendanya keluar, atau si kecil tidak sadar."]))}</div>
${alert("Bila si kecil tidak sadar", p("Baringkan di permukaan keras, pastikan bantuan sudah dipanggil, mulai RJP bila pernah dilatih. **Jangan mengorek mulut dengan jari** kecuali bendanya terlihat jelas dan mudah diambil. Setelah berhasil, tetap periksakan ke dokter."))}
${sec("Mencegah tersedak saat makan", ul(["Duduk saat makan dan selalu diawasi", "Anggur dan tomat ceri dibelah empat; sosis dipotong memanjang lalu kecil", "Di bawah 4 tahun hindari: kacang utuh, popcorn, permen keras, permen karet, jeli cup kecil (terutama konjak), buah berbiji seperti rambutan dan kelengkeng"]), { keep: true })}`,
};

/* ======================================================================
 * Bab 10 — Planner menu MPASI mingguan · Catatan makanan baru & reaksi
 * ==================================================================== */
const mpasi = {
  id: "planner-menu-mpasi-mingguan",
  file: "MomBabyKit-Planner-Menu-MPASI-Mingguan",
  landscape: true,
  css: ".mp td{height:15mm;vertical-align:top;font-size:7.6pt}.mp td:first-child{font-weight:700;color:var(--accd)}.ex td{font-size:7.8pt;height:auto;padding:1.1mm 1.6mm}",
  html: () => `
${head({ title: "Planner Menu MPASI Mingguan", art: "bowl", lead: "Rencanakan menu seminggu sekaligus daftar belanjanya. Setiap kali makan: makanan pokok + protein hewani + protein nabati/sayur + lemak tambahan.", ref: "Bab 10: MPASI pertama" })}
${fields([["Minggu", "s"], ["Usia si kecil", "s"], ["Tekstur minggu ini", ""]])}
${table([W("Hari", "10%"), W("Makan pagi", "20%"), W("Makan siang", "20%"), W("Makan sore", "20%"), W("Camilan", "15%"), W("Bahan baru?", "15%")], days.map((d) => [d, "", "", "", "", ""]), { cls: "mp" })}
<div class="pb"></div>
<div class="two">
<div>${sec("Daftar belanja", table([W("", "8%", 1), W("Bahan", "62%"), W("Jumlah", "30%")], [G("Makanan pokok"), ...Array(3).fill([CB, "", ""]), G("Protein hewani (wajib setiap hari)"), ...Array(4).fill([CB, "", ""]), G("Protein nabati & sayur/buah"), ...Array(4).fill([CB, "", ""]), G("Lemak tambahan"), ...Array(2).fill([CB, "", ""])], { cls: "compact" }))}</div>
<div>${sec("Tekstur, frekuensi, porsi", info([W("Usia", "18%"), W("Tekstur", "38%"), W("Sehari", "22%"), W("Porsi", "22%")], [
  ["6 bln", "Bubur kental disaring halus", "2–3× makan", "Mulai 2–3 sdm"],
  ["6–8 bln", "Saring → lumat kasar, *finger food* lunak", "2–3× + 1–2 camilan", "Sampai ½ mangkuk 250 ml"],
  ["9–11 bln", "Cincang halus → kasar, bisa digenggam", "3–4× + 1–2 camilan", "½–¾ mangkuk"],
  ["12–23 bln", "Makanan keluarga, dipotong kecil", "3–4× + 1–2 camilan", "¾–1 mangkuk"],
]))}
${note(ul(["Garam, gula: tidak perlu ditambahkan; **madu tidak untuk bayi di bawah 1 tahun**", "Masak sekali untuk 2–3 hari; bekukan kaldu per porsi", "Ambil dari masakan keluarga sebelum diberi bumbu pedas dan banyak garam", "ASI tetap diberikan sesering si kecil mau"]), "Tips Ummi")}</div>
</div>
<div class="pb"></div>
${sec("Contoh menu seminggu (usia 6–8 bulan)", info([W("Hari", "10%"), W("Pagi", "22%"), W("Siang", "24%"), W("Sore", "24%"), W("Camilan", "20%")], [
  ["Senin", "Bubur nasi + telur + tahu + minyak", "Bubur nasi + hati ayam + labu siam + santan", "Bubur nasi + telur + bayam + mentega", "Pisang dilumatkan"],
  ["Selasa", "Bubur nasi + ikan kembung + tempe + minyak", "Bubur kentang + ayam + wortel + mentega", "Bubur nasi + ikan kembung + tahu + santan", "Pepaya dilumatkan"],
  ["Rabu", "Bubur nasi + telur + kacang hijau + santan", "Bubur nasi + daging sapi giling + buncis + minyak", "Bubur ubi + telur + tempe + mentega", "Alpukat dilumatkan"],
  ["Kamis", "Bubur nasi + ikan lele + tahu + minyak", "Bubur nasi + hati ayam + brokoli + santan", "Bubur nasi + ikan lele + wortel + mentega", "Biskuit bayi dilumatkan dengan ASI"],
  ["Jumat", "Bubur nasi + telur + tempe + mentega", "Bubur kentang + ikan + bayam + keju", "Bubur nasi + ayam + kacang merah + santan", "Pisang dilumatkan"],
  ["Sabtu", "Bubur nasi + ayam + tahu + minyak", "Bubur nasi + udang + labu kuning + santan", "Bubur jagung + telur + tempe + mentega", "Mangga matang dilumatkan"],
  ["Minggu", "Bubur nasi + ikan kembung + kacang hijau + minyak", "Bubur nasi + daging sapi + wortel + keju", "Bubur nasi + hati ayam + tahu + santan", "Pepaya dilumatkan"],
], { cls: "ex" }) + p("Usia 9–11 bulan: bahan yang sama dicincang. 12 bulan ke atas: ikut menu keluarga dengan bumbu lebih ringan. Bahan yang belum pernah dimakan (udang, kacang): satu bahan baru dalam satu waktu.", "small"))}`,
};

const makananBaru = {
  id: "template-catatan-makanan-baru-dan-reaksi",
  file: "MomBabyKit-Template-Catatan-Makanan-Baru-dan-Reaksi",
  landscape: true,
  html: () => `
${head({ title: "Catatan Makanan Baru & Reaksi", art: "spoon", lead: "Satu bahan baru dalam satu waktu, di pagi atau siang hari, mulai 1–2 sendok teh. Tunggu 2–3 hari sebelum bahan baru berikutnya. Bawa catatan ini saat kontrol.", ref: "Bab 10.6: Mengenalkan makanan baru dan mengenali alergi" })}
${table([W("Bahan baru", "16%"), W("Tanggal pertama", "11%"), W("Jumlah", "9%"), W("Hari 1", "7%", 1), W("Hari 2", "7%", 1), W("Hari 3", "7%", 1), W("Reaksi (jam muncul, seperti apa)", "27%"), W("Aman?", "7%", 1), W("Catatan", "9%")], [], { blank: 12, cls: "compact" })}
<div class="two">
${alert("Ringan: hentikan bahan itu, catat, konsultasikan", p("Kemerahan atau bentol di sekitar mulut dan wajah, gatal, muntah sekali, diare ringan. Ruam di sekitar mulut setelah tomat atau jeruk sering hanya iritasi karena asam."), "amb")}
${alert("Berat: segera ke IGD atau telepon 119", p("Bengkak di bibir, lidah, atau wajah, sesak napas, napas berbunyi, batuk terus-menerus, muntah berulang, tampak lemas atau pucat. Jangan menunggu reaksinya hilang sendiri."))}
</div>
${p("Telur, ikan, udang, dan kacang boleh dikenalkan sejak 6 bulan dengan tekstur yang sesuai. Kacang tanah utuh berbahaya karena mudah tersedak: pakai selai yang diencerkan atau bubuk. Si kecil dengan eksim berat atau pernah bereaksi terhadap makanan: konsultasikan dulu ke dokter anak.", "small")}`,
};

/* ======================================================================
 * Bab 11 — Jadwal makan harian toddler
 * ==================================================================== */
const toddler = {
  id: "checklist-jadwal-makan-harian-toddler",
  file: "MomBabyKit-Checklist-Jadwal-Makan-Harian-Toddler",
  landscape: true,
  html: () => `
${head({ title: "Jadwal Makan Harian Toddler", art: "highchair", lead: "Tulis jam makan utama, camilan, dan susu si kecil, lalu centang setiap hari selama dua minggu supaya polanya terbentuk.", ref: "Bab 11.2: Jadwal makan, camilan, dan susu setelah 1 tahun" })}
${table([W("Contoh jam", "9%"), W("Jam kami", "9%"), W("Kegiatan", "18%"), ...Array.from({ length: 14 }, (_, i) => W(`H${i + 1}`, "4.57%", 1))], [
  ["06.00", "", "ASI atau susu", ...Array(14).fill(CB)],
  ["07.30", "", "Makan pagi", ...Array(14).fill(CB)],
  ["10.00", "", "Camilan", ...Array(14).fill(CB)],
  ["12.00", "", "Makan siang, lalu tidur siang", ...Array(14).fill(CB)],
  ["15.00", "", "ASI atau susu + camilan", ...Array(14).fill(CB)],
  ["18.00", "", "Makan malam", ...Array(14).fill(CB)],
  ["20.00", "", "ASI/susu, sikat gigi, tidur", ...Array(14).fill(CB)],
], { cls: "compact" })}
${p("Jam bisa digeser mengikuti kebiasaan keluarga. Yang penting jaraknya teratur dan konsisten setiap hari.", "small")}
<div class="two">
${box("Aturan makan yang membantu", ul(["Makan tanpa HP dan TV, disepakati bersama Ayah, kakek-nenek, dan pengasuh", "Duduk saat makan, di kursi makan, dengan sendok kecil dan gelas latihan", "Tidak memaksa; menolak makan sesekali itu wajar"]))}
${box("Catatan 3 hari (bila mau konsultasi karena susah makan)", table([W("Hari", "18%"), W("Menu & jumlah yang dimakan", "82%")], [["1", ""], ["2", ""], ["3", ""]], { cls: "compact" }))}
</div>`,
};

/* ======================================================================
 * Bab 12 — Planner menyapih bertahap
 * ==================================================================== */
const sapih = {
  id: "planner-menyapih-bertahap",
  file: "MomBabyKit-Planner-Menyapih-Bertahap",
  html: () => `
${head({ title: "Planner Menyapih Bertahap", art: "weaning", lead: "Pelan-pelan, tanpa paksaan, dan tanpa membohongi si kecil. Bisa beberapa minggu sampai beberapa bulan. Tidak apa-apa.", ref: "Bab 12: Menyapih dengan cinta" })}
${fields([["Tanggal mulai", "s"], ["Usia si kecil", "s"], ["Kalimat yang kami ulang setiap hari", "l"]])}
${p("<i>Contoh: “Adik sudah besar, sebentar lagi umur 2 tahun. Nanti Adik minum susunya pakai gelas, ya. Bunda tetap peluk Adik.”</i>", "small")}
${sec("Sesi menyusu si kecil saat ini, dan urutan menguranginya", table([W("Urutan", "10%"), W("Sesi (jam / situasi)", "26%"), W("Diganti dengan", "30%"), W("Mulai tanggal", "16%"), W("Lepas", "8%", 1), W("Catatan", "10%")], [], { blank: 7, tall: true }) + p("Mulai dari sesi yang paling tidak penting baginya (biasanya siang saat asyik bermain). Tunggu 3–7 hari sebelum mengurangi sesi berikutnya. **Sesi menjelang tidur dan malam hari, terakhir.**", "small"))}
${sec("Empat tahap", info([W("Tahap", "30%"), W("Yang dilakukan", "70%")], [
  ["**1. Siapkan si kecil** (2–4 minggu sebelumnya)", "Ajak bicara dengan kalimat sederhana setiap hari. Bacakan buku tentang menyapih, atau kaitkan dengan ulang tahunnya."],
  ["**2. Jangan menawarkan, jangan menolak**", "Susui hanya bila ia meminta. Tunda sebentar dengan lembut. Perpendek waktu menyusu sedikit demi sedikit."],
  ["**3. Kurangi satu sesi setiap kali**", "Ganti dengan kegiatan atau camilan: bermain di luar, buku, air atau susu di gelas, buah potong."],
  ["**4. Sesi tidur dan malam, terakhir**", "Rutinitas baru: mandi, sikat gigi, berdoa, buku, dipeluk sambil bersenandung atau bershalawat. Libatkan Ayah untuk menidurkan."],
]), { keep: true })}
<div class="pb"></div>
${sec("Perkembangan setiap minggu", table([W("Minggu", "12%"), W("Sesi tersisa", "16%"), W("Bagaimana si kecil", "28%"), W("Bagaimana payudara & perasaan Bunda", "28%"), W("Langkah minggu depan", "16%")], Array.from({ length: 8 }, (_, i) => [`${i + 1}`, "", "", "", ""]), { tall: true }))}
<div class="two">
${box("Pembagian tugas dengan Ayah", fields([["Menidurkan malam", "l"], ["Menemani saat terbangun", "l"], ["Buku & lagu tidur baru", "l"]]))}
${box("Yang sebaiknya tidak dilakukan", ul(["Mengoles brotowali, jamu pahit, lipstik, obat merah, plester di puting", "Pergi meninggalkan si kecil berhari-hari", "Berbohong: “Nenen Bunda sudah rusak”"]))}
</div>
${note(p("Si kecil sakit atau rewel sekali di tengah jalan? Tidak apa-apa mundur selangkah. Menyusui lagi sebentar saat ia sakit bukan berarti gagal. Siapkan kompres dingin dan bra yang nyaman untuk Bunda."), "Tips Ummi")}`,
};

/* ======================================================================
 * Bab 13 — Kalender aktivitas stimulasi
 * ==================================================================== */
const STIM = [
  ["0–3 bulan", "Mengenal wajah dan suara, mengangkat kepala", ["Tatap mata dari jarak 20–30 cm sambil tersenyum dan bicara", "Tummy time beberapa kali sehari (saat bangun, diawasi)", "Gerakkan kain berwarna kontras perlahan agar diikuti matanya", "Ajak ngobrol sepanjang hari: ceritakan yang Bunda kerjakan", "Nyanyikan lagu atau selawat sambil menimang"]],
  ["3–6 bulan", "Meraih, berguling, mengoceh", ["Letakkan mainan sedikit di luar jangkauannya", "Balas ocehannya seperti sedang mengobrol", "Kerincingan dari botol bekas berisi beras, tertutup rapat", "Bacakan buku bergambar 10 menit", "Tummy time dengan mainan di depannya"]],
  ["6–9 bulan", "Duduk, memindahkan benda, ciluk-ba", ["Ciluk-ba dengan kain", "Wadah plastik dan sendok untuk dipukul-pukul", "Sembunyikan mainan di bawah kain, ajak mencari", "Sebut nama benda yang ia pegang", "Bacakan buku 10 menit"]],
  ["9–12 bulan", "Merangkak, berdiri berpegangan, menunjuk, memasukkan benda", ["Masukkan dan keluarkan benda dari kardus atau baskom", "Terowongan bantal untuk dirangkak", "Tunjuk dan sebut nama benda di sekitar rumah", "Lagu dengan gerakan tangan", "Bacakan buku 10 menit"]],
  ["12–18 bulan", "Berjalan, menumpuk, meniru, kata pertama", ["Menumpuk 2–3 gelas plastik atau kotak", "Menarik mainan bertali sambil berjalan", "Meniru pekerjaan rumah: menyapu, mengelap meja", "Bernyanyi dan bermain kata", "Bacakan buku 10 menit"]],
  ["18–24 bulan", "Berlari, mencoret, 2 kata, bermain pura-pura", ["Mencoret dengan krayon besar di kertas bekas", "Masak-masakan dengan panci kecil", "Menyortir tutup botol berdasarkan warna (selalu diawasi)", "Jalan-jalan sambil menyebut yang dilihat", "Bacakan buku 10 menit"]],
  ["2–3 tahun", "Melompat, kalimat pendek, berimajinasi, bermain bersama", ["Bermain peran: dokter-dokteran, jualan, telepon-teleponan", "Puzzle 3–6 keping", "Menyanyi sambil bergerak", "Membantu menyiram tanaman atau mencuci sayur", "Bacakan buku 10 menit"]],
];
const stimulasi = {
  id: "kalender-aktivitas-stimulasi",
  file: "MomBabyKit-Kalender-Aktivitas-Stimulasi",
  landscape: true,
  css: ".cal td{height:10mm;font-size:7.2pt;vertical-align:top;padding:.8mm 1mm}.cal th{text-align:center}.idea{display:grid;grid-template-columns:repeat(5,1fr);gap:2.4mm;margin:0 0 3mm}.idea div{background:var(--blush);border-radius:2mm;padding:2mm;font-size:8pt;break-inside:avoid}.idea b{display:block;color:var(--accd);font-size:7pt;letter-spacing:.08em;text-transform:uppercase;margin-bottom:.6mm}",
  html: () => STIM.map(([usia, belajar, ide], i) => `${i ? '<div class="pb"></div>' : ""}
${head({ title: `Kalender Stimulasi · ${usia}`, art: ["rattle", "rattle", "blocks", "ball", "blocks", "crayon", "reading"][i], tone: ["rose", "sage", "gold", "cream"][i % 4], lead: `Yang sedang dipelajari: **${belajar}**. Pilih satu aktivitas sederhana setiap hari, lalu centang. Bayi dan balita senang pengulangan.`, ref: "Bab 13.2: Ide bermain sesuai usia" })}
<div class="idea">${ide.map((x, k) => `<div><b>Ide ${k + 1}</b>${L.md(x)}</div>`).join("")}</div>
${fields([["Bulan", "s"], ["Usia si kecil", "s"]])}
${table(days.map((d) => W(d, "14.28%")), Array.from({ length: 5 }, () => Array(7).fill(`${CB} ide no. ……`)), { cls: "cal" })}`).join("") + `
<p class="small" style="margin-top:3mm">Benda kecil (tutup botol, kancing, manik-manik) hanya dengan pengawasan penuh. Tukar sebagian mainan setiap minggu supaya terasa “baru” lagi.</p>`,
};

/* ======================================================================
 * Bab 14 — Kesepakatan keluarga soal gawai
 * ==================================================================== */
const gawai = {
  id: "template-kesepakatan-keluarga-soal-gawai",
  file: "MomBabyKit-Template-Kesepakatan-Keluarga-Soal-Gawai",
  html: () => `
${head({ title: "Kesepakatan Keluarga Soal Gawai", art: "nophone", lead: "Isi bersama Ayah, lalu bicarakan dengan kakek-nenek dan pengasuh. Tempel di tempat yang mudah terlihat.", ref: "Bab 14.7: Kesepakatan keluarga soal gawai" })}
${sec("Anjuran screen time (IDAI dan WHO)", info([W("Usia", "18%"), W("Anjuran", "40%"), W("Catatan", "42%")], [
  ["Di bawah 1 tahun", "**Tidak dianjurkan sama sekali**", "Termasuk video lagu atau kartun “untuk bayi”"],
  ["1–2 tahun", "**Sebaiknya tidak ada**", "Kecuali video call dengan keluarga dekat, didampingi"],
  ["2–3 tahun", "**Paling lama 1 jam sehari**", "Didampingi, ada interaksi, konten berkualitas dan sesuai usia"],
]) + p("Berlaku juga untuk TV yang menyala di ruang keluarga, bukan hanya HP.", "small"), { keep: true })}
${sec("Kesepakatan kami", `
<h3>1. Berapa lama si kecil boleh menonton, dan kapan</h3>${lines(2)}
<h3>2. Waktu dan tempat bebas layar</h3>${check(["Saat makan", "Di kamar tidur", "1 jam sebelum tidur", "Lainnya: ……………………"], { cols: true })}
<h3>3. Konten yang boleh ditonton, dan siapa yang memilih</h3>${lines(2)}
<h3>4. Saat si kecil rewel, pengasuh melakukan ini sebagai pengganti HP</h3>${lines(3)}
<h3>5. Aturan HP untuk orang dewasa saat bersama si kecil</h3>${lines(2)}
<h3>6. Tempat parkir HP di rumah kami</h3>${lines(1)}
`)}
${sec("3 kegiatan pengganti HP (saat Bunda memasak, mandi, atau bekerja)", table([W("Saat", "30%"), W("Kegiatan", "70%")], [["", ""], ["", ""], ["", ""]], { tall: true }), { keep: true })}
${sec("Kami sepakat", table([W("Nama", "40%"), W("Peran", "30%"), W("Paraf", "30%")], [["", "Ayah", ""], ["", "Bunda", ""], ["", "", ""], ["", "", ""]], { tall: true }), { keep: true })}
${p("<i>“Dokter anak menyarankan begini, Bu. Kami minta tolong dibantu, ya.”</i> Sampaikan kepada kakek-nenek dengan lembut dan penuh hormat.", "small")}
${check(["Fitur putar otomatis di aplikasi video sudah dimatikan", "Batas waktu layar di HP sudah dipasang"])}`,
};

/* ======================================================================
 * Bab 15 — Kesiapan toilet training · Tracker toilet training
 * ==================================================================== */
const kesiapanTT = {
  id: "checklist-kesiapan-toilet-training",
  file: "MomBabyKit-Checklist-Kesiapan-Toilet-Training",
  html: () => `
${head({ title: "Kesiapan Toilet Training", art: "potty", lead: "Centang tanda kesiapan si kecil setiap minggu. Mulai saat sebagian besar sudah tercentang. Memulai terlalu dini justru membuat prosesnya lebih lama.", ref: "Bab 15.5: Toilet training" })}
${table([W("Tanda si kecil siap", "52%"), W("Mgg 1", "8%", 1), W("Mgg 2", "8%", 1), W("Mgg 3", "8%", 1), W("Mgg 4", "8%", 1), W("Mgg 5", "8%", 1), W("Mgg 6", "8%", 1)], [
  ["Popok kering 2 jam atau lebih, atau kering setelah tidur siang", ...Array(6).fill(CB)],
  ["Jadwal BAB cukup teratur", ...Array(6).fill(CB)],
  ["Memberi tanda saat akan/sedang buang air (diam, jongkok, bersembunyi, bilang “pup”)", ...Array(6).fill(CB)],
  ["Tidak nyaman memakai popok basah atau kotor", ...Array(6).fill(CB)],
  ["Tertarik melihat orang lain ke kamar mandi, ingin ikut", ...Array(6).fill(CB)],
  ["Bisa menurunkan dan menaikkan celana sendiri", ...Array(6).fill(CB)],
  ["Bisa duduk tenang beberapa menit, memahami perintah sederhana", ...Array(6).fill(CB)],
], { tall: true })}
${fields([["Tanggal minggu 1", "s"], ["Rencana mulai", "s"]])}
${sec("Langkah demi langkah", ol([
  "**Kenalkan kata-katanya:** “pipis” dan “pup”. Hindari menyebutnya jorok.",
  "**Siapkan pispot atau dudukan toilet** dengan pijakan kaki. Biarkan ia mengenalnya dulu.",
  "**Ajak duduk di pispot** setelah bangun tidur, 15–30 menit setelah makan, sebelum mandi, sebelum tidur. Cukup 3–5 menit.",
  "**Ganti popok dengan celana dalam** di siang hari.",
  "**Tanggapi tandanya dengan cepat**, ajak ke kamar mandi dengan tenang.",
  "**Ajarkan kebersihan:** cebok yang benar (anak perempuan dari depan ke belakang), cuci tangan dengan sabun, adab dan doa kamar mandi.",
  "**Puji usahanya, bukan hanya hasilnya.**",
  "**Malam hari menyusul belakangan.** Tetap pakai popok saat tidur malam.",
]), { keep: true })}
${note(p("Pilih waktu saat Bunda punya beberapa hari longgar di rumah. Hindari memulai saat ada perubahan besar: punya adik, pindah rumah, sakit, atau mulai dititipkan."), "Tips Ummi")}`,
};

const trackerTT = {
  id: "tracker-toilet-training",
  file: "MomBabyKit-Tracker-Toilet-Training",
  landscape: true,
  css: ".tt td{height:8.6mm;font-size:7.4pt;text-align:center}.tt td:first-child{text-align:left}",
  html: () => `
${head({ title: "Tracker Toilet Training", art: "potty", tone: "sage", lead: "Catat jam si kecil pipis dan pup, di pispot atau tidak, supaya Bunda bisa melihat polanya. Tulis jam di kotak: ✓ = berhasil di pispot, ✗ = kecelakaan.", ref: "Bab 15.5" })}
${table([W("Hari / tgl", "10%"), W("Bangun tidur", "10%"), W("Setelah makan pagi", "10%"), W("Pagi", "10%"), W("Setelah makan siang", "10%"), W("Siang", "10%"), W("Sebelum mandi", "10%"), W("Setelah makan malam", "10%"), W("Sebelum tidur", "10%"), W("Malam: popok kering?", "10%", 1)], days.concat(days).map((d, i) => [`${d}${i > 6 ? " (2)" : ""}`, "", "", "", "", "", "", "", "", CB]), { cls: "tt" })}
${p("Mengompol dan pup di celana adalah bagian normal dari belajar. Bersihkan dengan tenang: <i>“Tidak apa-apa, nanti kita coba lagi di pispot, ya.”</i> Memarahi membuat si kecil takut dan malah menahan BAB.", "small")}`,
};

/* ======================================================================
 * Bab 16 — Kartu doa harian anak (DRAF: teks Arab ditambahkan, perlu ditinjau)
 * ==================================================================== */
const DOA = [
  ["Sebelum makan", "بِسْمِ اللَّهِ · اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ", "Bismillah. Allahumma baarik lanaa fiimaa razaqtanaa wa qinaa ‘adzaaban naar", "Dengan nama Allah. Ya Allah, berkahilah kami dalam rezeki yang Engkau berikan, dan lindungilah kami dari siksa api neraka.", "bowl"],
  ["Sesudah makan", "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ", "Alhamdulillaahil ladzii ath’amanaa wa saqaanaa wa ja’alanaa muslimiin", "Segala puji bagi Allah yang telah memberi kami makan dan minum, dan menjadikan kami orang Islam.", "plate"],
  ["Sebelum tidur", "بِاسْمِكَ اللَّهُمَّ أَحْيَا وَأَمُوتُ", "Bismika Allahumma ahyaa wa amuut", "Dengan nama-Mu, ya Allah, aku hidup dan aku mati.", "moonbaby"],
  ["Bangun tidur", "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ", "Alhamdulillaahil ladzii ahyaanaa ba’da maa amaatanaa wa ilaihin nusyuur", "Segala puji bagi Allah yang telah menghidupkan kami setelah mematikan kami (menidurkan kami), dan kepada-Nya kami akan kembali.", "sunbaby"],
  ["Masuk kamar mandi", "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ", "Allahumma innii a’uudzu bika minal khubutsi wal khabaaits", "Ya Allah, aku berlindung kepada-Mu dari setan laki-laki dan setan perempuan.", "bath"],
  ["Keluar kamar mandi", "غُفْرَانَكَ", "Ghufraanaka", "Aku memohon ampunan-Mu.", "bath"],
  ["Keluar rumah", "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", "Bismillaahi tawakkaltu ‘alallaah, laa haula wa laa quwwata illaa billaah", "Dengan nama Allah, aku bertawakal kepada Allah. Tiada daya dan kekuatan kecuali dengan pertolongan Allah.", "house"],
  ["Doa untuk Ayah dan Bunda", "رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا", "Rabbighfir lii wa li waalidayya warhamhumaa kamaa rabbayaanii shaghiiraa", "Ya Tuhanku, ampunilah aku dan kedua orang tuaku, dan sayangilah mereka sebagaimana mereka menyayangiku di waktu kecil.", "family"],
];
const kartuDoa = {
  id: "kartu-doa-harian-anak",
  file: "MomBabyKit-Kartu-Doa-Harian-Anak",
  draft: "DRAF · teks Arab ditambahkan Ummi sesuai catatan penulis Bab 16.3. Bacaan dan terjemahan perlu diperiksa ustazah sebelum terbit.",
  css: ".cards{display:grid;grid-template-columns:1fr 1fr;gap:5mm}.cut{display:flex;flex-direction:column;min-height:118mm}.cut .ic{width:30mm;margin:0 auto 1mm}.cut .ic svg{width:100%;height:auto}.cut h2{text-align:center;margin-bottom:2mm}.cut .ar{text-align:center;font-size:16pt}.cut .lat,.cut .arti{text-align:center}.cut .arti{color:var(--soft)}",
  html: () => `
${head({ title: "Kartu Doa Harian Anak", art: "duaHands", lead: "Cetak, potong mengikuti garis putus-putus, lalu tempel di tempat yang sesuai: doa makan di meja makan, doa tidur di kamar, doa kamar mandi di pintunya. Untuk usia 1–2 tahun, cukup kalimat pendeknya.", ref: "Bab 16.3: Doa harian pertama untuk si kecil" })}
${note(p("Bunda membacanya dengan suara jelas setiap kali melakukan kegiatan itu. Lama-lama si kecil akan ikut menirukan. Kuncinya contoh: ia akan berdoa bila sering mendengar Ayah dan Bunda berdoa."), "Cara memakai")}
<div class="pb"></div>
${[0, 4].map((s) => `${s ? '<div class="pb"></div>' : ""}<div class="cards">${DOA.slice(s, s + 4).map(([k, ar, lat, arti, ic]) => `<div class="cut"><div class="ic">${window.ILLUS.compose(ic, { tone: "rose" })}</div><h2>${L.esc(k)}</h2><p class="ar">${ar}</p><p class="lat">${L.md(lat)}</p><p class="arti">“${L.md(arti)}”</p></div>`).join("")}</div>`).join("")}`,
};

/* ======================================================================
 * Bab 17 — Jurnal perasaan Bunda
 * ==================================================================== */
const jurnalBunda = {
  id: "jurnal-perasaan-bunda",
  file: "MomBabyKit-Jurnal-Perasaan-Bunda",
  css: ".jb td{height:7mm;font-size:8pt}.jb .mood{font-size:7.6pt}.mood{letter-spacing:.2em;color:var(--muted)}",
  html: () => `
${head({ title: "Jurnal Perasaan Bunda", art: "selfcare", lead: "Setiap hari: suasana hati, jam tidur, dan satu hal yang Bunda syukuri. Bila selama 2 minggu berturut-turut lebih banyak hari yang berat, bawa jurnal ini saat berkonsultasi.", ref: "Bab 17: Pemulihan dan kesehatan mental Bunda" })}
${p("Suasana hati: lingkari 1 (sangat berat) sampai 5 (ringan, bahagia).", "small")}
${table([W("Hari", "9%"), W("Tgl", "9%"), W("Suasana hati", "18%"), W("Tidur (jam)", "11%"), W("Satu hal yang aku syukuri", "38%"), W("Hari berat?", "15%", 1)], Array.from({ length: 14 }, (_, i) => [`${i + 1}`, "", '<span class="mood">1 2 3 4 5</span>', "", "", CB]), { cls: "jb" })}
<div class="pb"></div>
<div class="two">
${box("Baby blues", ul(["Muncul 2–5 hari setelah melahirkan", "Membaik sendiri dalam **2 minggu**", "Mudah menangis, sensitif, cemas, mudah kesal, tapi masih ada saat bahagia", "Butuh: istirahat, dukungan, didengarkan"]))}
${box("Depresi pascamelahirkan", ul(["Kapan saja di tahun pertama, paling sering 3 bulan pertama", "Berlangsung **lebih dari 2 minggu**", "Sedih dalam hampir setiap hari, hampa, kehilangan minat, sangat lelah, sulit tidur meski bayi tidur, merasa bersalah, sulit merasa dekat dengan bayi", "Butuh: **bantuan tenaga kesehatan**"]))}
</div>
${alert("Hari ini juga cari bantuan bila", p("Muncul pikiran untuk menyakiti diri sendiri atau si kecil, atau ingin menghilang. Hubungi **Healing119 (119 ekstensi 8)**, gratis 24 jam, atau ke IGD terdekat / **119**. Ini bukan tanda lemah iman atau ibu yang buruk. Ini tanda Bunda butuh dan layak mendapat bantuan."))}
${sec("Daftar “5 menit untukku”", `${p("Hal kecil yang menyegarkan Bunda dalam 5 menit. Tempel di kulkas.", "small")}${lines(5, "tight")}`, { keep: true })}
${sec("Ke mana aku bisa pergi", table([W("Tempat", "40%"), W("Nama & nomor", "60%")], [["Bidan atau puskesmas", ""], ["Dokter kandungan / dokter umum", ""], ["Psikolog klinis", ""], ["Psikiater", ""], ["Healing119", "**119 ekstensi 8**"], ["IGD terdekat", ""]]), { keep: true })}`,
};

/* ======================================================================
 * Bab 18 — Pembagian tugas rumah tangga
 * ==================================================================== */
const tugas = {
  id: "template-pembagian-tugas-rumah-tangga",
  file: "MomBabyKit-Template-Pembagian-Tugas-Rumah-Tangga",
  html: () => `
${head({ title: "Pembagian Tugas Rumah Tangga", art: "balance", lead: "Tulis semua tugas mingguan bersama Ayah, termasuk tugas “memikirkan”. Bagi, tempel, dan evaluasi setiap bulan.", ref: "Bab 18.3: Membagi tugas rumah tangga dengan adil" })}
${fields([["Bulan", "s"], ["Evaluasi berikutnya", "s"]])}
${table([W("Tugas", "46%"), W("Bunda", "11%", 1), W("Ayah", "11%", 1), W("Gantian", "11%", 1), W("Kapan / catatan", "21%")], [
  G("Mengasuh si kecil"),
  ["Menyusui", CB, CB, CB, ""], ["Bangun malam: ganti popok dan menyendawakan", CB, CB, CB, ""], ["Memandikan si kecil", CB, CB, CB, ""], ["Membacakan buku dan menidurkan", CB, CB, CB, ""], ["Mengantar ke posyandu atau dokter", CB, CB, CB, ""],
  G("Rumah"),
  ["Memasak / MPASI", CB, CB, CB, ""], ["Belanja mingguan", CB, CB, CB, ""], ["Mencuci dan melipat baju", CB, CB, CB, ""], ["Membersihkan rumah", CB, CB, CB, ""], ["Cuci piring", CB, CB, CB, ""],
  G("Memikirkan (beban yang tidak terlihat)"),
  ["Merencanakan menu", CB, CB, CB, ""], ["Mengingat jadwal imunisasi dan posyandu", CB, CB, CB, ""], ["Cek stok popok, tisu, kebutuhan si kecil", CB, CB, CB, ""], ["Membayar tagihan", CB, CB, CB, ""],
], { cls: "compact", blank: 5 })}
${note(ul(["**Bagi berdasarkan waktu dan kemampuan**, bukan “tugas perempuan / tugas laki-laki”.", "**Serahkan tugas secara utuh:** memandikan berarti juga menyiapkan air, handuk, dan baju ganti.", "**Hargai cara masing-masing.** Mengkritik setiap hal kecil membuat pasangan enggan membantu."]), "Aturan main")}
<div class="pb"></div>
${sec("Support system Bunda", table([W("Nama", "28%"), W("Nomor", "24%"), W("Bantuan yang bisa diminta", "48%")], [], { blank: 5, tall: true }), { keep: true })}
${sec("Evaluasi bulanan", table([W("Bulan", "14%"), W("Yang sudah berjalan baik", "30%"), W("Yang perlu diubah", "30%"), W("Kencan di rumah", "26%")], [], { blank: 6, tall: true }))}
<p class="end">Banyak pertengkaran setelah punya bayi bukan karena kurang cinta, tetapi karena beban yang tidak terlihat. 🤍</p>`,
};

const MAIN = [perlengkapan, planner40, perawatan, kapanDokter, jurnalMenyusui, asip, catatanTidur, rutinitas, menangis, imunisasi, tandaBahaya, catatanSakit, tracker, milestone, babyproof, mpasi, makananBaru, toddler, sapih, stimulasi, gawai, kesiapanTT, trackerTT, kartuDoa, jurnalBunda, tugas];
const AYAH = require("./ayah")(L);
const ALL = MAIN.concat(AYAH);

if (require.main === module) {
  L.render(ALL, {
    out: path.join(__dirname, "pdf"),
    label: (b) => (b.theme === "ayah" ? "Ayah Siaga · Mom & Baby Kit · Teman Ummi" : "Mom & Baby Kit · Teman Ummi"),
    color: (b) => (b.theme === "ayah" ? "#8a8f84" : "#958a9b"),
  });
}
module.exports = ALL;
