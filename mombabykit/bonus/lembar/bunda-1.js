/*
 * Lembar Bab 1–6: 40 hari pertama, perawatan harian, menyusui, tidur, tangisan, imunisasi.
 * Isi diambil dari content/bab-1.md … bab-6.md. Bila naskah berubah, sesuaikan di sini.
 */
const DRAF_MEDIS = "DRAF · angka dan tanda bahaya di lembar ini mengikuti naskah yang masih menunggu tinjauan bidan/dokter anak. Cocokkan dengan Buku KIA edisi terbaru sebelum dijual.";

module.exports = (H) => {
  const { head, sec, note, p, ul, ol, lines, fields, box, end, pb, check, table, G, lamp, CB } = H;

  /* 1. CHECKLIST PERLENGKAPAN BAYI — Bab 1.2 */
  const COLS_PB = [{ h: "Barang", w: "44%" }, { h: "Jumlah", w: "12%" }, { h: "Sudah ada", w: "11%", cb: true }, { h: "Perlu dicari", w: "11%", cb: true }, { h: "Dari mana (beli / kado / lungsuran)", w: "22%" }];
  const r = (t, n = "") => [t, n, CB, CB, ""];
  const perlengkapan = {
    id: "checklist-perlengkapan-bayi",
    file: "MomBabyKit-Checklist-Perlengkapan-Bayi",
    css: "table.form.compact td{height:5.6mm;padding:.5mm 2mm}table.form tr.grp td{padding:1mm 2mm}",
    html: () => `
${head({ title: "Checklist Perlengkapan Bayi", art: "onesie", tone: "rose", lead: "Yang benar-benar dipakai di minggu-minggu awal jauh lebih sedikit dari isi toko perlengkapan bayi. Centang yang sudah siap, tandai yang masih perlu dicari.", ref: "Bab 1.2: Perlengkapan inti" })}
${note("<p><b>Sebelum membeli,</b> cek dulu barang lungsuran dari keluarga atau kado. Uang yang dihemat bisa dipakai untuk makanan bergizi bagi Bunda yang sedang menyusui.</p>", "Tips Ummi")}
${table(COLS_PB, [
  G("Tidur"), r("Kasur bayi yang datar dan padat"), r("Sprei yang terpasang pas"), r("Kain bedong", "beberapa"),
  G("Pakaian"), r("Baju dan celana", "6–10 setel"), r("Kaus kaki dan sarung tangan"), r("Topi tipis"),
  G("Popok"), r("Popok kain atau popok sekali pakai ukuran newborn"), r("Kapas"), r("Waslap"), r("Krim pelindung ruam popok"),
  G("Mandi"), r("Bak mandi"), r("Handuk lembut"), r("Sabun khusus bayi yang lembut"),
  G("Menyusui"), r("Bra menyusui"), r("Breast pad"), r("Bantal menyusui (opsional)"),
  G("Kesehatan"), r("Termometer digital"), r("Gunting kuku bayi berujung tumpul atau kikir kuku"), r("Buku KIA"),
  G("Perjalanan"), r("Gendongan yang menopang leher"), r("Car seat bayi (jika sering naik mobil)"),
  G("Lainnya"),
], { cls: "compact", blank: 3 })}
${sec("Bisa ditunda atau tidak perlu", `<div class="two">
${box("Tidak perlu untuk bayi baru lahir", ul(["Bantal, guling, bumper kasur, selimut tebal (berbahaya untuk tidur bayi, lihat Bab 4)", "Bedak tabur dan tisu basah berparfum", "Aneka obat tanpa resep dokter", "Gurita yang kencang"]))}
${box("Bisa dibeli belakangan", ul(["Baju pesta dan sepatu bayi", "Sampo terpisah dan aneka lotion", "Pompa ASI elektrik, bila Bunda akan kembali bekerja (Bab 3)", "Stroller mahal di minggu pertama"]))}
</div>`, { keep: true })}
${end("Yang paling dibutuhkan si kecil di minggu pertama adalah dekapan, ASI, dan Bunda yang cukup istirahat. 🤍")}`,
  };

  /* 2. PLANNER 40 HARI PERTAMA — Bab 1.3–1.5 */
  const planner40 = {
    id: "planner-40-hari-pertama",
    file: "MomBabyKit-Planner-40-Hari-Pertama",
    html: () => `
${head({ title: "Planner 40 Hari Pertama", art: "homebaby", tone: "cream", lead: "Jadwal kontrol Bunda dan si kecil, jam berkunjung tamu, dan siapa yang membantu di rumah setiap minggu, dalam satu lembar.", ref: "Bab 1: Selamat datang di rumah" })}
${fields([["Tanggal lahir si kecil:", "s"], ["Berat lahir:", "s"], ["Tempat bersalin:"], ["Bidan / dokter yang dihubungi:"]])}
${sec("Jadwal kontrol (KN dan KF)", `${p("Kunjungan Neonatal (KN) untuk si kecil dan Kunjungan Nifas (KF) untuk Bunda. Biasanya bisa dilakukan bersamaan di puskesmas, bidan, atau dokter. **Selalu bawa Buku KIA.**", "small")}
${table([{ h: "Waktu setelah lahir", w: "21%" }, { h: "Kunjungan", w: "15%" }, { h: "Tanggal rencana", w: "15%" }, { h: "Tanggal datang", w: "15%" }, { h: "Pertanyaan untuk bidan / hasilnya", w: "34%" }],
  [["6–48 jam", "KN1 + KF1", "", "", ""], ["Hari ke-3 sampai ke-7", "KN2 + KF2", "", "", ""], ["Hari ke-8 sampai ke-28", "KN3 + KF3", "", "", ""], ["Hari ke-29 sampai ke-42", "KF4 (Bunda)", "", "", ""]], { tall: true })}
<p class="small">Yang diperiksa: berat badan, cara menyusu, tali pusat, warna kulit si kecil, serta pemulihan rahim, perdarahan, payudara, dan perasaan Bunda. Catat pertanyaan di HP sebelum berangkat: saat lelah, pertanyaan penting mudah terlupa.</p>`, { keep: true })}
${sec("Siapa membantu di rumah", table([{ h: "Minggu", w: "13%" }, { h: "Siapa yang membantu", w: "27%" }, { h: "Tugasnya (masak, cucian, jaga si kecil saat Bunda tidur, antar kontrol)", w: "60%" }],
  [["1", "", ""], ["2", "", ""], ["3", "", ""], ["4", "", ""], ["5", "", ""], ["6", "", ""]], { tall: true }), { keep: true })}
${pb}
${sec("Aturan tamu yang kami sepakati", `${fields([["Jam berkunjung:", "s"], ["Lama kunjungan paling lama:", "s"], ["Yang menyampaikan ke keluarga besar:", "l"]])}
${check(["Semua tamu mencuci tangan sebelum menyentuh atau menggendong si kecil", "Tamu yang batuk, pilek, atau demam menunda kunjungan atau tidak menggendong bayi", "Tidak ada yang mencium wajah atau tangan bayi", "Bunda boleh pamit ke kamar untuk menyusui atau tidur", "Tawaran bantuan dijawab dengan permintaan yang konkret: lauk makan malam, lipat cucian, dll."])}
${note("<p><i>“Alhamdulillah, Adik dan Bunda sehat. Terima kasih atas doa dan perhatiannya. Supaya Bunda bisa istirahat, kami menerima tamu jam [……] dan [……] ya. Mohon cuci tangan dulu sebelum menggendong, dan kalau sedang kurang sehat, doanya dari rumah saja sudah sangat berarti. 🙏”</i></p>", "Contoh pesan untuk grup WhatsApp keluarga")}`, { keep: true })}
${sec("Ritme yang normal di minggu-minggu awal", table([{ h: "", w: "22%" }, { h: "Yang biasanya terjadi", w: "78%" }],
  [["**Tidur**", "Sekitar 14–17 jam sehari, terpotong-potong 1–3 jam sekali. Belum ada bedanya antara siang dan malam"], ["**Menyusu**", "8–12 kali dalam 24 jam, sering bergerombol di sore atau malam hari"], ["**Pipis**", "Mulai hari ke-5 atau ke-6, biasanya 6 popok basah atau lebih sehari"], ["**BAB**", "Hari pertama hitam kehijauan dan lengket (mekonium), lalu berangsur kuning keemasan"], ["**Berat badan**", "Wajar turun sedikit di hari-hari pertama, lalu kembali ke berat lahir sekitar usia 10–14 hari"]], { cls: "info" }), { keep: true })}
${sec("Nomor yang disimpan di HP Bunda dan Ayah", table([{ h: "", w: "34%" }, { h: "Nama", w: "33%" }, { h: "Nomor", w: "33%" }], [["Bidan / puskesmas", "", ""], ["Dokter anak", "", ""], ["IGD terdekat", "", ""], ["Gawat darurat", "", "119"]]), { keep: true })}
${end("Empat puluh hari ini bukan ujian. Ini masa saling mengenal. 🤍")}`,
  };

  /* 3. CHECKLIST PERAWATAN HARIAN — Bab 2.1–2.7 */
  const HARI = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
  const grid = (rows) => table([{ h: "Perawatan", w: "37%" }, ...HARI.map((h) => ({ h, w: "9%", cb: true }))], rows.map((t) => [t, ...HARI.map(() => CB)]), { cls: "compact" });
  const RAWAT = ["Mandi 5–10 menit atau diseka waslap", "Lipatan leher, ketiak, dan area popok bersih dan kering", "Tali pusat: bersih, kering, terbuka", "Popok diganti setiap basah atau kotor (8–12 kali)", "Popok basah 6 kali atau lebih (mulai hari ke-5)", "Warna tinja dicek dengan kartu warna di Buku KIA", "Cek kuning di bawah cahaya siang", "Kuku dicek, dipotong saat tidur bila tajam", "Hidung dan daun telinga dibersihkan bagian luarnya", "Lidah dan mulut dicek: bercak putih bisa diseka?"];
  const perawatan = {
    id: "checklist-perawatan-harian",
    file: "MomBabyKit-Checklist-Perawatan-Harian",
    html: () => `
${head({ title: "Checklist Perawatan Harian", art: "bath", tone: "sage", lead: "Mandi, tali pusat, popok, dan kuku: centang setiap hari. Isi popok adalah “rapor harian” si kecil.", ref: "Bab 2: Perawatan harian bayi baru lahir" })}
${sec("Minggu ke-1", `${fields([["Mulai tanggal:", "s"], ["Tali pusat lepas (puput) tanggal:", "s"]])}${grid(RAWAT)}`, { keep: true })}
${sec("Minggu ke-2", `${fields([["Mulai tanggal:", "s"]])}${grid(RAWAT)}`, { keep: true })}
${pb}
${sec("Langkah memandikan", `<div class="two"><div>${ol(["**Cuci tangan**, letakkan semua perlengkapan dalam jangkauan.", "**Bersihkan mata** dengan kapas yang dibasahi air matang, dari sudut dalam ke luar. Kapas baru untuk tiap mata.", "**Bersihkan wajah tanpa sabun**, lalu bagian luar dan belakang telinga.", "**Selama tali pusat belum lepas**, seka dengan waslap atau mandikan sambil menjaga tali pusat sesedikit mungkin terkena air."])}</div><div>${ol(["**Sabuni badan** dari leher, ketiak, lipatan, lalu terakhir area popok. Topang kepala dan leher.", "**Bilas, angkat, langsung bungkus handuk.** Keringkan dengan ditepuk lembut.", "**Pakaikan popok dan baju**, lalu peluk supaya tetap hangat."].map((s) => s))}
${p("Air suam-suam kuku: cek dengan siku. **Jangan pernah meninggalkan si kecil sendirian di bak mandi.**", "small")}</div></div>`, { keep: true })}
${sec("Tali pusat & popok", `<div class="two">
${box("Tali pusat: bersih, kering, terbuka", ul(["Biarkan terbuka tanpa kasa", "Jangan diberi bedak, minyak, alkohol, atau ramuan, kecuali atas anjuran bidan atau dokter", "Lipat bagian atas popok di bawah tali pusat", "Jangan ditarik, meski hampir lepas", "Setelah puput, sedikit bercak darah atau cairan bening beberapa hari masih wajar"]))}
${box("Popok & mencegah ruam", ul(["Bersihkan dengan kapas atau waslap dan air hangat. Bayi perempuan: dari depan ke belakang", "Keringkan dulu sebelum memasang popok baru", "Dua jari masih bisa masuk di pinggang popok", "Oleskan krim pelindung ruam tipis-tipis. Hindari bedak tabur dan tisu basah berparfum"]))}
</div>`, { keep: true })}
${sec("Membaca isi popok", table([{ h: "Warna dan bentuk tinja", w: "42%" }, { h: "Kapan biasanya", w: "24%" }, { h: "Artinya", w: "34%" }],
  [["Hitam kehijauan, lengket seperti aspal (mekonium)", "1–3 hari pertama", "Normal"], ["Hijau kecokelatan", "Hari ke-3 sampai ke-5", "Normal, ASI mulai lancar"], ["Kuning keemasan, lembek, ada butiran kecil", "Bayi yang minum ASI", "Normal"], ["Kuning kecokelatan, lebih padat", "Bayi minum susu formula", "Normal"], ["**Putih, abu-abu, atau kuning sangat pucat** seperti dempul", "Kapan saja", "**Segera ke dokter**"], ["**Merah (ada darah), atau hitam** setelah masa mekonium", "Kapan saja", "**Segera ke dokter**"]], { cls: "info" }), { keep: true })}
${note("<p>Pipis bening sampai kuning muda, 6 kali atau lebih sehari mulai hari ke-5. Pipis kuning pekat atau jarang bisa berarti si kecil kurang menyusu.</p>", "Pipis")}`,
  };

  /* 4. KOTAK “KAPAN KE DOKTER” — Bab 1 & 2 (Kapan ke dokter, 2.6) */
  const kapanDokter = {
    id: "kotak-kapan-ke-dokter",
    file: "MomBabyKit-Kotak-Kapan-ke-Dokter",
    draft: DRAF_MEDIS,
    html: () => `
${head({ title: "Kapan ke Dokter? (0–3 bulan)", art: "stethoscope", tone: "sage", lead: "Tempel di dekat tempat mengganti popok, supaya Bunda, Ayah, dan siapa pun yang membantu bisa melihatnya. **Jangan menunggu jadwal kontrol berikutnya.**", ref: "Bab 1 dan Bab 2: Kapan ke dokter?" })}
${lamp("merah", "Segera bawa si kecil ke fasilitas kesehatan bila", ul(["Tidak mau menyusu, atau terus muntah setiap kali menyusu", "**Demam (37,5°C atau lebih)**, atau badan teraba sangat dingin", "Napas sangat cepat, tarikan dinding dada ke dalam, atau merintih", "Kejang, atau sangat lemas dan sulit dibangunkan", "Kuning muncul dalam 24 jam pertama, menyebar sampai telapak tangan dan kaki, atau si kecil lemas dan malas menyusu", "Tali pusat bernanah, berbau, terus berdarah, atau kemerahan menyebar ke kulit perut", "Tinja putih, abu-abu, atau pucat seperti dempul; tinja hitam setelah masa mekonium; atau ada darah di tinja", "Diare, atau popok basah jauh lebih sedikit dari biasanya"]))}
${lamp("kuning", "Periksakan dalam waktu dekat bila", ul(["Kuning tidak hilang setelah 2 minggu (3 minggu untuk bayi prematur)", "Tali pusat belum lepas setelah 3 minggu", "Setelah hari ke-5, popok basah kurang dari 6 kali sehari atau pipisnya kuning pekat", "Ruam popok melepuh, bernanah, berdarah, atau tidak membaik setelah 3 hari", "Bercak putih di mulut yang tidak bisa diseka dan si kecil sulit menyusu"]))}
${lamp("merah", "Untuk Bunda: segera periksa bila", ul(["Perdarahan banyak dari jalan lahir, atau demam", "Sakit kepala hebat atau pandangan kabur; bengkak di wajah, tangan, atau kaki", "Payudara nyeri dan kemerahan disertai demam; luka jahitan bernanah", "Perasaan sedih mendalam hingga ingin menyakiti diri sendiri atau si kecil"]))}
${sec("Nomor penting", table([{ h: "", w: "34%" }, { h: "Nama", w: "33%" }, { h: "Nomor", w: "33%" }], [["Bidan / puskesmas", "", ""], ["Dokter anak", "", ""], ["IGD terdekat", "", ""], ["Gawat darurat", "", "**119**"]]), { keep: true })}`,
  };

  /* 5. TEMPLATE JURNAL MENYUSUI — Bab 3.3–3.5 */
  const dayBlock = () => `<div class="day">
  <p class="dh"><b>Hari ke-……</b> <span>Tanggal: ……………</span></p>
  ${table([{ h: "Jam", w: "24%" }, { h: "Sisi (Ki/Ka)", w: "22%" }, { h: "Lama (mnt)", w: "22%" }, { h: "Catatan", w: "32%" }], [], { blank: 12, cls: "mini" })}
  <p class="cnt">Popok basah: ${CB.repeat(8)}</p>
  <p class="cnt">BAB: ${CB.repeat(6)} <span>warna: ………</span></p>
</div>`;
  const days4 = () => `<div class="days">${dayBlock()}${dayBlock()}${dayBlock()}${dayBlock()}</div>`;
  const jurnalMenyusui = {
    id: "template-jurnal-menyusui",
    file: "MomBabyKit-Template-Jurnal-Menyusui",
    css: `.days{display:grid;grid-template-columns:1fr 1fr;gap:5mm 6mm}.day{break-inside:avoid}.dh{margin:0 0 1.2mm;display:flex;justify-content:space-between;font-size:8.8pt}.dh span{color:var(--muted);font-size:8pt}.cnt{margin:1mm 0 0;font-size:8pt;color:var(--soft);display:flex;gap:1.2mm;align-items:center}.cnt span{margin-left:auto}`,
    html: () => `
${head({ title: "Jurnal Menyusui", art: "nursing", tone: "rose", lead: "Catat jam menyusu, sisi payudara, popok basah, dan BAB selama 2 minggu pertama, atau saat ada masalah menyusui. Bawa saat kontrol ke bidan atau dokter.", ref: "Bab 3: Menyusui dan ASI tanpa drama" })}
${sec("Tanda ASI sudah cukup", table([{ h: "Tanda", w: "22%" }, { h: "Yang Bunda perhatikan", w: "78%" }],
  [["**Popok basah**", "6 kali atau lebih sehari mulai hari ke-5, pipis bening atau kuning muda"], ["**BAB**", "Sering dan berwarna kuning di minggu-minggu awal"], ["**Berat badan**", "Kembali ke berat lahir di usia 10–14 hari, lalu terus naik sesuai grafik Buku KIA"], ["**Saat menyusu**", "Terdengar menelan, payudara terasa lebih lunak setelahnya"], ["**Perilaku**", "Tampak puas setelah menyusu, aktif saat bangun"]], { cls: "info" }), { keep: true })}
${note("<p><b>Bukan tanda ASI kurang:</b> sering minta menyusu, payudara tidak lagi terasa penuh setelah beberapa minggu, hasil pompa sedikit, atau rewel di sore hari.</p><p><b>Patokan:</b> 8–12 kali dalam 24 jam, 10–40 menit sekali menyusu. Habiskan satu payudara dulu sampai lunak. Di minggu pertama, bangunkan si kecil bila sudah lebih dari 3 jam tidak menyusu.</p>")}
${sec("Cari bantuan bila", `<div class="two">
${box("Untuk si kecil", ul(["Setelah hari ke-5, popok basah kurang dari 6 kali atau pipis kuning pekat", "Berat belum kembali ke berat lahir di usia 2 minggu", "Sangat mengantuk dan sulit dibangunkan untuk menyusu, atau terus menolak", "Bibir dan mulut kering, ubun-ubun cekung"]))}
${box("Untuk Bunda", ul(["Payudara merah, panas, dan nyeri disertai demam atau menggigil", "Puting luka bernanah", "Nyeri saat menyusui terus berlanjut meski pelekatan sudah diperbaiki"]))}
</div>${fields([["Konselor laktasi / bidan:"], ["Nomor:", "s"]])}`, { keep: true })}
${pb}${days4()}${pb}${days4()}${pb}${days4()}${pb}<div class="days">${dayBlock()}${dayBlock()}</div>
${sec("Catatan untuk kontrol berikutnya", lines(5), { keep: true })}`,
  };

  /* 6. TABEL PENYIMPANAN ASIP — Bab 3.6 */
  const tabelAsip = {
    id: "tabel-penyimpanan-asip",
    file: "MomBabyKit-Tabel-Penyimpanan-ASIP",
    draft: "DRAF · batas waktu mengikuti pedoman CDC seperti di naskah Bab 3.6. Cocokkan dengan rekomendasi IDAI terbaru sebelum dijual.",
    css: "table.big td{font-size:11pt;height:11mm}table.big td:last-child{font:700 13pt 'Plus Jakarta Sans';color:var(--accd)}",
    html: () => `
${head({ title: "Tabel Penyimpanan ASIP", art: "milkbag", tone: "sage", lead: "Tempel di pintu kulkas, supaya siapa pun yang mengasuh si kecil bisa melihatnya.", ref: "Bab 3.6: Memerah dan menyimpan ASI" })}
${table([{ h: "Tempat penyimpanan", w: "62%" }, { h: "Batas waktu", w: "38%" }],
  [["Suhu ruang (sampai 25°C)", "4 jam"], ["*Cooler bag* dengan *ice pack*", "24 jam"], ["Kulkas bagian dalam (4°C atau lebih dingin), **bukan di pintu**", "4 hari"], ["Freezer kulkas 1 pintu", "2 minggu"], ["Freezer kulkas 2 pintu (sekitar −18°C)", "3–6 bulan"], ["*Deep freezer* (−20°C atau lebih dingin)", "6–12 bulan"]], { cls: "big" })}
${sec("Aturan penting", check(["**Beri label tanggal dan jam perah** di setiap wadah. Pakai yang paling lama lebih dulu", "**Cairkan ASIP beku** di kulkas bagian bawah semalam, lalu rendam wadahnya di air hangat. **Jangan pakai microwave atau air mendidih**", "**ASIP yang sudah dicairkan** habiskan dalam 24 jam di kulkas, dan **jangan dibekukan lagi**", "**Sisa ASIP yang sudah diminum** si kecil habiskan dalam 1–2 jam, lalu buang sisanya", "**Lemak memisah ke atas itu normal.** Putar wadah pelan-pelan, tidak perlu dikocok kencang", "Beri ASIP dengan sendok, gelas kecil, atau pipet bila si kecil belum lancar menyusu (hindari bingung puting)"]), { keep: true })}
${sec("Contoh label", `<div class="three">${[1, 2, 3].map(() => `<div class="box">${fields([["Tanggal:", "l"], ["Jam perah:", "l"], ["Jumlah (ml):", "l"]])}</div>`).join("")}</div>`, { keep: true })}`,
  };

  /* 7. TEMPLATE CATATAN TIDUR — Bab 4 (+ Bab 5: tangisan panjang) */
  const JAM = Array.from({ length: 24 }, (_, i) => (i + 18) % 24);
  const tidurGrid = (n) => table([{ h: "Tanggal", w: "11%" }, ...JAM.map((j) => ({ h: `<span class="hh">${String(j).padStart(2, "0")}</span>`, w: "3.4%" })), { h: "Total tidur", w: "7.4%" }], [], { blank: n, cls: "sleep" });
  const catatanTidur = {
    id: "template-catatan-tidur",
    file: "MomBabyKit-Template-Catatan-Tidur",
    landscape: true,
    css: `table.sleep{font-size:7pt}table.sleep th{padding:1.2mm .3mm;text-align:center}table.sleep td{height:12.5mm;padding:0}table.sleep td+td{border-left:.4pt dotted var(--line)}.hh{font-size:6.6pt}.legend{display:flex;gap:6mm;font-size:8pt;color:var(--soft);margin:0 0 3mm}.legend b{display:inline-block;min-width:5mm;text-align:center;border:.6pt solid var(--line);margin-right:1.2mm}.head{margin-bottom:3mm;padding-bottom:3mm}h1{font-size:20pt}`,
    html: () => `
${head({ title: "Catatan Tidur", art: "moonbaby", tone: "sage", lead: "Catat 1–2 minggu untuk melihat pola. Kolom dimulai pukul 18.00 supaya satu malam utuh ada di satu baris.", ref: "Bab 4 (tidur) dan Bab 5 (tangisan panjang): bawa saat kontrol" })}
<div class="legend"><span><b style="background:var(--accs)">▒</b>arsir = tidur</span><span><b>M</b>menyusu</span><span><b>T</b>menangis lama (catat menitnya)</span><span><b>P</b>ganti popok</span></div>
${tidurGrid(7)}
${pb}<div class="legend"><span><b style="background:var(--accs)">▒</b>arsir = tidur</span><span><b>M</b>menyusu</span><span><b>T</b>menangis lama</span><span><b>P</b>ganti popok</span></div>
${tidurGrid(7)}
${note("<p><b>Patokan total tidur 24 jam:</b> 0–3 bulan 14–17 jam · 4–12 bulan 12–16 jam · 1–2 tahun 11–14 jam · 3 tahun 10–13 jam. Ini patokan kasar, bukan target. <b>Bawa ke dokter</b> bila tangisan panjang hampir setiap hari, mendengkur keras atau napas sering berhenti saat tidur, atau pola tidur berubah drastis disertai demam atau malas menyusu.</p>")}`,
  };

  /* 8. CONTOH RUTINITAS TIDUR — Bab 4.3–4.4 */
  const rutinitasTidur = {
    id: "contoh-rutinitas-tidur",
    file: "MomBabyKit-Contoh-Rutinitas-Tidur",
    html: () => `
${head({ title: "Rutinitas Tidur Malam", art: "crib", tone: "sage", lead: "Kegiatan yang sama, urutan yang sama, setiap malam: lama-lama menjadi sinyal bahwa sudah waktunya tidur. Cukup 20–30 menit. Sesuaikan jamnya, lalu tempel di kamar.", ref: "Bab 4.4: mulai usia 2–3 bulan" })}
${table([{ h: "Contoh jam", w: "16%" }, { h: "Jam kami", w: "16%" }, { h: "Kegiatan", w: "68%" }],
  [["18.30", "", "Mandi atau diseka dengan air hangat"], ["18.45", "", "Ganti popok dan pakaikan baju tidur"], ["18.50", "", "Menyusu di kamar dengan lampu redup"], ["19.10", "", "Bacakan doa sebelum tidur, lalu nyanyikan selawat atau bacakan buku"], ["19.20", "", "Letakkan di kasurnya saat mengantuk tapi belum terlelap"]], { tall: true })}
${note("<p><i>“Bismika Allahumma ahya wa amut.”</i> Si kecil memang belum mengerti, tetapi kebiasaan baik yang didengarnya setiap hari akan melekat sampai ia besar.</p>", "Doa sebelum tidur")}
${sec("Tidur aman: berlaku setiap kali tidur sampai usia 1 tahun", check(["**Selalu telentang.** Bila sudah bisa berguling bolak-balik sendiri, boleh dibiarkan di posisi pilihannya", "**Kasur datar dan padat**, sprei terpasang pas", "**Kasur kosong:** tanpa bantal, guling, boneka, selimut tebal, atau bumper", "**Sekamar, beda kasur**, setidaknya sampai 6 bulan, lebih baik sampai 1 tahun", "**Jangan kepanasan:** satu lapis lebih banyak dari baju Bunda, tanpa topi di dalam rumah", "**Berhenti membedong** begitu si kecil mencoba berguling", "**Rumah bebas asap rokok**, termasuk teras dan mobil", "Tertidur di gendongan, stroller, car seat, atau ayunan? **Pindahkan ke kasur datar**", "**Jangan pernah tidur bersama bayi di sofa atau kursi**"]), { keep: true })}
${sec("Tanda mengantuk", p("Menguap, mengucek mata, menarik telinga, tatapan kosong, mulai rewel. Tidurkan saat tanda ini muncul: bayi yang terlalu lelah justru lebih sulit tidur. Bayi di bawah 3 bulan biasanya hanya kuat terjaga **45–90 menit**."), { keep: true })}`,
  };

  /* 9. CHECKLIST “BAYI MENANGIS, CEK APA DULU?” — Bab 5 */
  const menangis = {
    id: "checklist-bayi-menangis-cek-apa-dulu",
    file: "MomBabyKit-Checklist-Bayi-Menangis-Cek-Apa-Dulu",
    css: "body{font-size:9pt}.art{width:30mm}ul.check li{padding:.8mm 0}ul.check .ct small{font-size:7.6pt}.lamp{padding:2.4mm 3.4mm;margin-bottom:2.6mm}.sec{margin-bottom:3.5mm}table.form td{height:6.4mm}",
    html: () => `
${head({ title: "Bayi Menangis, Cek Apa Dulu?", art: "cry", tone: "cream", lead: "Cek satu per satu dari atas. Beri waktu beberapa menit sebelum berganti cara. Tempel di kamar.", ref: "Bab 5: Memahami tangisan bayi" })}
${check([
  { t: "**Lapar?**", sub: "Membuka mulut, mencari-cari, mengisap tangan. Susui. Menangis adalah tanda lapar yang sudah terlambat." },
  { t: "**Popok basah atau kotor?**", sub: "Ganti popok, cek ruam." },
  { t: "**Mengantuk atau terlalu lelah?**", sub: "Menguap, mengucek mata, tatapan kosong. Redupkan lampu, dekap, tidurkan." },
  { t: "**Perlu sendawa atau perut kembung?**", sub: "Kaki ditekuk ke perut, banyak kentut. Sendawakan, pijat perut searah jarum jam, gerakkan kaki seperti mengayuh sepeda." },
  { t: "**Kepanasan atau kedinginan?**", sub: "Berkeringat dan dada teraba panas, atau tangan dan kaki dingin. Sesuaikan pakaian dan suhu ruangan." },
  { t: "**Terlalu ramai?**", sub: "Rewel setelah banyak tamu atau dioper ke banyak orang. Bawa ke kamar yang tenang dan redup." },
  { t: "**Ingin dipeluk?**", sub: "Langsung tenang begitu digendong. Gendong dan dekap. Ini bukan memanjakan." },
  { t: "**Ada yang mengganjal?**", sub: "Cek rambut atau benang yang melilit jari tangan, jari kaki, atau penis, dan label baju yang menggesek." },
  { t: "**Tanda sakit?**", sub: "Tangisan berbeda dari biasanya, disertai demam, muntah, atau lemas. Lihat kotak merah di bawah." },
])}
${sec("Cara menenangkan yang bisa dicoba", p("Dekap di dada · bedong kain tipis (bila belum berguling, pinggul longgar) · suara “sshh” panjang atau white noise pelan · ayun perlahan, **bukan diguncang** · menyusui · gendong tengkurap di lengan (hanya saat digendong) · ganti suasana: teras atau mandi air hangat."), { keep: true })}
${lamp("kuning", "Saat Bunda sudah di batas lelah", `${ol(["Letakkan si kecil **telentang di tempat aman**, tanpa bantal dan selimut.", "**Keluar kamar 10–15 menit.** Menangis sebentar di tempat aman tidak membahayakannya.", "Tarik napas panjang, minum air, basuh wajah atau berwudu, beristigfar.", "**Hubungi seseorang** untuk datang atau menggantikan sebentar.", "Kembali dan cek si kecil setelah lebih tenang."])}<p><b>JANGAN PERNAH MENGGUNCANG BAYI</b>, sekesal apa pun. Sampaikan aturan ini kepada semua yang ikut mengasuh.</p>${fields([["Bisa dihubungi (nama & nomor): 1."], ["2.", "s"], ["3.", "s"]])}`)}
${lamp("merah", "Segera ke IGD / dokter bila", ul(["Mungkin terjatuh atau terguncang, meski tampak baik-baik saja · kejang, sangat lemas, sulit dibangunkan · napas sangat cepat, tersengal, bibir kebiruan · ubun-ubun menonjol", "Di bawah 3 bulan dan demam 37,5°C atau lebih · tangisan melengking sangat tinggi atau justru lemah merintih · tidak bisa ditenangkan lebih dari 2–3 jam · muntah menyemprot berulang atau hijau · darah di tinja · tidak mau menyusu"]))}`,
  };

  /* 10. PLANNER JADWAL IMUNISASI — Bab 6 & Lampiran B */
  const IMR = [["Kurang dari 24 jam", "Hepatitis B (HB0)"], ["Kurang dari 1 bulan", "BCG, polio tetes 1"], ["2 bulan", "DPT-HB-Hib 1, polio tetes 2, PCV 1, rotavirus 1"], ["3 bulan", "DPT-HB-Hib 2, polio tetes 3, PCV 2, rotavirus 2"], ["4 bulan", "DPT-HB-Hib 3, polio tetes 4, polio suntik (IPV) 1, rotavirus 3"], ["9 bulan", "Campak-rubela (MR) 1, polio suntik (IPV) 2"], ["10 bulan", "Japanese encephalitis (JE), hanya di daerah endemis"], ["12 bulan", "PCV 3"], ["18 bulan", "DPT-HB-Hib 4, campak-rubela (MR) 2"]];
  const IMT = [["PCV (jadwal IDAI)", "2, 4, 6 bulan, penguat 12–15 bulan"], ["Influenza", "Mulai 6 bulan: 2 dosis berjarak 4 minggu, lalu 1 dosis setiap tahun"], ["Varisela (cacar air)", "Mulai 1 tahun, 2 dosis berjarak 3 bulan"], ["Hepatitis A", "Mulai 12 bulan, 2 dosis berjarak minimal 6 bulan"], ["Tifoid (tipes)", "Mulai 2 tahun, jadwal ulang dari dokter"], ["Japanese encephalitis", "Mulai 9 bulan, untuk daerah endemis"]];
  const imunisasi = {
    id: "planner-jadwal-imunisasi",
    file: "MomBabyKit-Planner-Jadwal-Imunisasi",
    draft: "DRAF · jadwal mengikuti naskah Bab 6, yang disusun dari ringkasan Jadwal Imunisasi IDAI 2027 dan program Kemenkes. Cocokkan dengan dokumen resmi terbaru sebelum dijual.",
    html: () => `
${head({ title: "Planner Jadwal Imunisasi", art: "vaccine", tone: "sage", lead: "Tulis tanggal rencana dan tanggal diberikan, lalu centang setelah selesai. Pasang pengingat di HP seminggu sebelum setiap jadwal.", ref: "Bab 6 dan Lampiran B" })}
${fields([["Nama si kecil:"], ["Tanggal lahir:", "s"], ["Tempat imunisasi:"], ["Halaman Buku KIA sudah difoto", "s"]])}
${sec("Imunisasi rutin dari pemerintah (0–24 bulan)", `${p("Gratis di posyandu, puskesmas, dan fasilitas kesehatan pemerintah. Nama vaksin di Buku KIA bisa sedikit berbeda (pemerintah sedang beralih ke vaksin kombinasi). Ikuti jadwal dari petugas.", "small")}
${table([{ h: "Usia", w: "17%" }, { h: "Imunisasi", w: "39%" }, { h: "Tgl rencana", w: "14%" }, { h: "Tgl diberikan", w: "14%" }, { h: "Reaksi", w: "11%" }, { h: "✓", w: "5%", cb: true }], IMR.map(([u, i]) => [`**${u}**`, i, "", "", "", CB]), { cls: "compact" })}
<p class="small">Imunisasi usia 18 bulan yang terlewat masih bisa diberikan sampai 24 bulan. Jadwal terlambat? <b>Tidak perlu mengulang dari awal</b>, lanjutkan secepatnya (imunisasi kejar). Dosis terakhir rotavirus paling lambat usia 6 bulan 29 hari.</p>`, { keep: true })}
${sec("Imunisasi tambahan yang dianjurkan IDAI", `${p("Umumnya berbayar di dokter anak atau klinik. Bila anggaran terbatas, dahulukan imunisasi rutin dari pemerintah.", "small")}
${table([{ h: "Imunisasi", w: "22%" }, { h: "Kapan", w: "38%" }, { h: "Dosis 1", w: "13%" }, { h: "Dosis 2", w: "13%" }, { h: "Berikutnya", w: "14%" }], IMT.map(([a, b]) => [`**${a}**`, b, "", "", ""]), { cls: "compact" })}`, { keep: true })}
${pb}
${sec("Sebelum berangkat", check(["Bawa Buku KIA", "Ceritakan kondisi si kecil: demam atau sakit, reaksi berat sebelumnya, alergi, pernah kejang, sedang minum obat", "Baju yang mudah dibuka di paha dan lengan atas", "Susui sebelum berangkat, dan saat atau tepat setelah disuntik", "Tunggu 15–30 menit di fasilitas kesehatan setelah imunisasi"], { cols: true }), { keep: true })}
${sec("Reaksi yang wajar", table([{ h: "Reaksi", w: "34%" }, { h: "Biasanya", w: "20%" }, { h: "Yang bisa Bunda lakukan", w: "46%" }],
  [["Merah, bengkak, nyeri di bekas suntikan", "1–3 hari", "Kompres kain dibasahi air biasa. Jangan dipijat atau diurut"], ["Demam ringan dan rewel", "1–2 hari", "Susui lebih sering, baju tipis. Obat penurun panas sesuai dosis dari petugas atau dokter"], ["Bisul kecil bernanah di bekas BCG", "2–6 minggu setelahnya", "Normal. Jangan dipencet, ditutup, atau diberi salep"], ["Diare ringan atau muntah setelah rotavirus", "1–2 hari", "Tetap susui sesering mungkin"], ["Demam atau ruam ringan setelah MR", "1–2 minggu setelahnya", "Biasanya hilang sendiri dalam beberapa hari"]], { cls: "info" }), { keep: true })}
${lamp("merah", "Segera ke IGD bila setelah imunisasi", ul(["Sesak napas, wajah atau bibir bengkak, ruam gatal yang cepat menyebar", "Kejang", "Sangat lemas, pucat, atau sulit dibangunkan"]))}
${lamp("kuning", "Periksakan ke dokter bila", ul(["Demam tinggi atau lebih dari 2 hari · menangis terus lebih dari 3 jam", "Kemerahan atau bengkak makin meluas, atau tidak membaik setelah 3 hari", "Bisul BCG sangat besar, atau benjolan di ketiak terus membesar", "Setelah rotavirus: muntah terus, perut kembung, atau darah di tinja"]))}
${sec("Catatan reaksi", table([{ h: "Tanggal", w: "16%" }, { h: "Imunisasi", w: "26%" }, { h: "Reaksi dan berapa lama", w: "58%" }], [], { blank: 4 }), { keep: true })}`,
  };

  return [perlengkapan, planner40, perawatan, kapanDokter, jurnalMenyusui, tabelAsip, catatanTidur, rutinitasTidur, menangis, imunisasi];
};
