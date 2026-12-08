#!/usr/bin/env node
/*
 * LEMBAR SIAP CETAK — bonus Mom To Be Kit · Teman Ummi
 * --------------------------------------------------------------------------
 * Pakai:   node bonus/build.js            → semua PDF ke bonus/pdf/
 *          node bonus/build.js planner    → bonus yang id-nya memuat "planner" saja
 *          HTML=1 node bonus/build.js     → sekalian simpan HTML untuk diperiksa
 * Isi diambil dari naskah (content/*.md). Pertanyaan Lembar Refleksi di planner dibaca
 * langsung dari content/bab-*.md, jadi selalu sama dengan e-book.
 */
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "..");
global.window = {};
require(path.join(ROOT, "src", "illustrations.js"));
const L = require("./lembar");
const { head, sec, note, p, ul, ol, lines, fields, box, alert, check, table, G, info, CB } = L;
L.setup({ kicker: "Mom To Be Kit · Teman Ummi", art: (n, tone, seed) => window.ILLUS.compose(n, { tone: tone || "sage", seed: seed || 0 }) });
const W = (h, w, cb) => ({ h, w, cb });
const T = "mtb";

/* ---------------- Lembar Refleksi dari naskah ---------------- */
function refleksi() {
  return Array.from({ length: 11 }, (_, i) => {
    const src = fs.readFileSync(path.join(ROOT, "content", `bab-${i + 1}.md`), "utf8");
    const title = src.split("\n")[0].replace(/^#\s*/, "");
    const part = src.split(/^## Lembar Refleksi\s*$/m)[1] || "";
    const qs = part.split(/^## /m)[0].split("\n").filter((l) => /^\d+\.\s/.test(l)).map((l) => {
      const t = l.replace(/^\d+\.\s*/, "");
      const berdua = /^\(berdua\)\s*/.test(t);
      return { t: t.replace(/^\(berdua\)\s*/, ""), berdua };
    });
    return { title, qs };
  });
}

/* ======================================================================
 * 1. PREGNANCY PLANNER (PDF A4 + versi GoodNotes)
 * ==================================================================== */
const plannerHtml = () => {
  const R = refleksi();
  const tri = (t, qs) => box(t, check(qs));
  return `
${head({ title: "Pregnancy Planner", art: "bump", lead: "Jadwal kontrol, hasil USG, berat badan, vitamin, gerakan janin, rencana darurat, dan jawaban Lembar Refleksi, semuanya di satu tempat. Bawa saat kontrol bersama buku KIA.", ref: "Bab 4–11 · Lampiran B" })}
${sec("Tentang kehamilanku", fields([["Nama", ""], ["Suami", ""], ["HPHT", "s"], ["HPL", "s"], ["Kehamilan ke-", "s"], ["Golongan darah & rhesus", "s"], ["Berat sebelum hamil", "s"], ["Tinggi badan", "s"], ["IMT", "s"], ["Target kenaikan BB", "s"], ["Bidan / dokter", ""], ["Faskes pertama (BPJS)", ""], ["Tempat bersalin", "l"]]))}
${sec("Menghitung HPL dengan rumus Naegele", p("HPHT + 7 hari, − 3 bulan, + 1 tahun. Contoh: HPHT 10 Januari 2027 → HPL sekitar 17 Oktober 2027. HPL hanyalah perkiraan; banyak bayi lahir beberapa hari sampai dua minggu sebelum atau sesudahnya.", "small"), { keep: true })}
${sec("Target kenaikan berat badan", info([W("IMT sebelum hamil", "30%"), W("Kategori", "30%"), W("Total kenaikan", "40%")], [["Di bawah 18,5", "Berat badan kurang", "12,5–18 kg"], ["18,5–24,9", "Normal", "11,5–16 kg"], ["25–29,9", "Berat badan lebih", "7–11,5 kg"], ["30 ke atas", "Obesitas", "5–9 kg"]]) + p("IMT = berat sebelum hamil (kg) ÷ tinggi (m) ÷ tinggi (m). Tabel hanya panduan umum (acuan IOM); minta bidan atau dokter menentukan target yang tepat untukmu.", "small"), { keep: true })}
<div class="pb"></div>
${sec("Jadwal kontrol (ANC minimal 6 kali)", p("Trimester 1: minimal 1 kali (dokter, termasuk USG) · Trimester 2: minimal 2 kali · Trimester 3: minimal 3 kali (salah satunya dokter dengan USG). Jadwal di buku KIA-mu adalah patokan yang paling tepat.", "small") + table([W("Tanggal", "11%"), W("Usia hamil (mg)", "9%"), W("BB (kg)", "8%"), W("Tekanan darah", "11%"), W("Tinggi rahim", "9%"), W("DJJ", "8%"), W("Hasil & saran", "28%"), W("Kontrol berikut", "16%")], [], { blank: 14, tall: true }))}
<div class="pb"></div>
${sec("Hasil USG", table([W("Tanggal", "12%"), W("Usia hamil", "11%"), W("Dokter / tempat", "17%"), W("Yang dilihat (detak jantung, ukuran, posisi, plasenta, air ketuban, taksiran berat)", "44%"), W("Foto ditempel?", "16%", 1)], [], { blank: 8, tall: true }))}
${sec("Pertanyaan saat USG", lines(5))}
<div class="pb"></div>
${sec("Berat badanku, minggu demi minggu", `<div class="two">${[0, 1].map((h) => table([W("Minggu", "22%"), W("Tanggal", "30%"), W("BB (kg)", "24%"), W("Naik", "24%")], Array.from({ length: 19 }, (_, i) => [String(4 + h * 19 + i <= 42 ? 4 + h * 19 + i : ""), "", "", ""]).filter((r) => r[0]), { cls: "compact" })).join("")}</div>` + p("Kenaikan terbanyak terjadi di trimester kedua dan ketiga; untuk IMT normal, rata-ratanya sekitar 0,4 kg per minggu di masa ini.", "small"))}
<div class="pb"></div>
${sec("Vitamin dan tablet tambah darah", `${fields([["Suplemen yang kuminum", "l"], ["Dosis & waktu minum", "l"]])}${table([W("Bulan", "9%"), ...Array.from({ length: 31 }, (_, i) => W(String(i + 1), "2.935%"))], Array.from({ length: 9 }, (_, i) => [`ke-${i + 1}`, ...Array(31).fill("")]), { cls: "vit" })}${p("Beri tanda ✓ setiap hari setelah minum. Asam folat sebaiknya dimulai sejak sebelum hamil; tablet tambah darah diteruskan sesuai anjuran, karena kebutuhan zat besi naik di trimester kedua.", "small")}`)}
${sec("Keluhanku, untuk ditanyakan saat kontrol", table([W("Tanggal", "14%"), W("Keluhan", "44%"), W("Lampu (hijau/kuning/merah)", "20%"), W("Ditanyakan", "22%", 1)], [], { blank: 7 }))}
<div class="pb"></div>
${sec("Menghitung gerakan janin (mulai 28 minggu)", note(ol(["Pilih waktu saat si kecil biasanya aktif, misalnya setelah makan.", "Berbaring miring atau duduk tenang, tangan di perut.", "Hitung setiap tendangan, geliat, atau dorongan. Target **minimal 10 gerakan dalam 2 jam**.", "Belum 10 gerakan dalam 2 jam? Ulangi 2 jam berikutnya, sampai paling lama 12 jam.", "**Dalam 12 jam belum 10 gerakan → segera ke fasilitas kesehatan.** Gerakan jelas berkurang atau berubah? Jangan menunggu 12 jam."])) + table([W("Tanggal", "15%"), W("Usia hamil", "12%"), W("Jam mulai", "14%"), W("Jam gerakan ke-10", "17%"), W("Lama", "12%"), W("Catatan", "30%")], [], { blank: 20, cls: "compact" }))}
<div class="pb"></div>
${sec("Rencana darurat kami (salin ke stiker P4K)", table([W("Yang perlu diputuskan", "38%"), W("Isian kami", "62%")], [["Tempat bersalin yang direncanakan", ""], ["Rumah sakit rujukan darurat (kebidanan 24 jam & perawatan bayi)", ""], ["Penolong persalinan & nomornya", ""], ["Pendamping persalinan + cadangan", ""], ["Transportasi utama, cadangan, sopir, nomor ambulans/taksi", ""], ["Waktu tempuh siang / malam / macet", ""], ["Calon pendonor darah (2–3 orang, golongan darah sama)", ""], ["Biaya: BPJS/asuransi & dana cadangan", ""], ["Yang menjaga rumah", ""]], { tall: true }))}
${sec("Nomor penting", table([W("Kontak", "45%"), W("Nomor", "55%")], [["Bidan / dokter", ""], ["IGD tempat bersalin", ""], ["IGD rumah sakit rujukan", ""], ["Layanan darurat", "**119**"], ["Ambulans / taksi", ""], ["Suami", ""], ["Orang tua / mertua", ""], ["Tetangga dekat", ""], ["Care Center BPJS", "**165**"]], { cls: "compact" }), { keep: true })}
<div class="pb"></div>
${sec("Pertanyaan untuk dibawa saat kontrol", `<div class="two">
${tri("Trimester pertama (minggu 1–13)", ["Berapa usia kehamilan saya, dan kapan HPL-nya?", "Apakah kehamilan di dalam rahim, dan detak jantung janin sudah terlihat?", "Suplemen apa, berapa dosisnya, kapan waktu terbaik meminumnya?", "Apakah obat yang sedang saya minum aman?", "Bagaimana mengatasi mual? Kapan dianggap berlebihan?", "Pemeriksaan laboratorium apa yang perlu saya jalani?", "Makanan atau aktivitas apa yang perlu dihindari?", "Bolehkah tetap berpuasa, bekerja, atau berolahraga?", "Kapan jadwal kontrol berikutnya?"])}
${tri("Trimester kedua (minggu 14–27)", ["Apakah pertumbuhan janin sesuai usia kehamilannya?", "Apakah kenaikan berat badan saya sudah sesuai?", "Bagaimana hasil tekanan darah dan laboratorium?", "Kapan saya mulai bisa merasakan gerakan janin?", "Bagaimana letak plasenta?", "Bolehkah bepergian jauh atau naik pesawat?", "Adakah imunisasi yang dianjurkan selama hamil?", "Bagaimana mengatasi sakit punggung, sembelit, atau kram kaki?"])}
${tri("Trimester ketiga (minggu 28–40)", ["Bagaimana posisi janin? Kalau sungsang, apa yang bisa dilakukan?", "Berapa perkiraan berat janin?", "Bagaimana menghitung gerakan janin, kapan harus khawatir?", "Bagaimana membedakan kontraksi palsu dan tanda persalinan?", "Kapan saya harus berangkat ke tempat bersalin?", "Adakah kondisi yang membuat saya perlu bersalin di RS atau caesar?", "Pilihan apa untuk mengurangi rasa sakit saat persalinan?", "Apakah fasilitas ini mendukung IMD dan rawat gabung?", "KB apa yang cocok setelah melahirkan?", "Dokumen apa yang harus dibawa saat persalinan?"])}
${tri("Setelah melahirkan (kunjungan nifas)", ["Apakah perdarahan nifas saya normal?", "Bagaimana merawat luka jahitan atau luka operasi?", "Apakah pelekatan menyusui saya sudah benar?", "Kapan boleh kembali beraktivitas dan berhubungan suami istri?", "Perasaan saya sering sedih atau cemas. Normalkah, dan ke mana minta bantuan?"])}
</div>`)}
${R.map((b, i) => `<div class="pb"></div>${sec(`Lembar Refleksi · ${b.title}`, `${i === 0 ? p("Jawab dengan jujur. Pertanyaan bertanda **berdua** paling baik dijawab bersama suami.", "small") : ""}${b.qs.map((q, k) => `<div class="q"><div class="qq"><b>${k + 1}.</b><span>${L.md(q.t)}</span>${q.berdua ? "<em>berdua</em>" : ""}</div>${lines(2)}</div>`).join("")}`)}`).join("")}
<p class="end">Pelan-pelan saja, Bun. Satu kontrol, satu catatan, satu doa setiap kali. 🤍</p>`;
};
const plannerCss = ".vit td{height:6.2mm;padding:0}.vit th{padding:1mm .2mm;text-align:center;font-size:6.4pt}.vit td:first-child{font-size:7.4pt;padding:0 1mm;white-space:nowrap}";
const planner = { id: "planner-pdf", file: "MomToBeKit-Pregnancy-Planner", theme: T, css: plannerCss, html: plannerHtml };
const plannerGN = {
  id: "planner-goodnotes", file: "MomToBeKit-Pregnancy-Planner-GoodNotes", theme: `${T} gn`, html: plannerHtml,
  size: { width: "180mm", height: "240mm" }, margin: { top: "10mm", bottom: "12mm", left: "10mm", right: "10mm" },
  css: plannerCss + "body.gn{font-size:9.2pt}.gn h1{font-size:21pt}.gn .art{width:32mm}.gn .lines i{height:8mm}.gn .q{margin-bottom:2.2mm}.gn .q .lines i{height:5.6mm}",
};

/* ======================================================================
 * 2. BUMP JOURNAL — Bab 5.1, 6.1, 7.1
 * ==================================================================== */
const BULAN = [
  ["Bulan pertama", "minggu 1–4", "Biji wijen", ["Pembuahan terjadi, calon janin menempel di dinding rahim.", "Tubuhmu mulai membuat hormon kehamilan hCG.", "Di akhir bulan, ukurannya baru sekitar sebutir biji wijen."]],
  ["Bulan kedua", "minggu 5–8", "Kacang polong → anggur kecil", ["Tabung saraf menutup sekitar minggu ke-6.", "Jantung mulai berdetak dengan irama teratur.", "Tangan, kaki, mata, telinga, dan wajah mulai terbentuk.", "Minggu 8: sekitar 1,1–1,4 cm, seukuran anggur kecil."]],
  ["Bulan ketiga", "minggu 9–13", "Stroberi → plum atau jeruk nipis", ["Jari tangan dan kaki mulai terpisah, siku bisa ditekuk.", "Sebutannya berubah dari embrio menjadi janin.", "Minggu 12: sekitar 5,4 cm dari kepala sampai bokong."]],
  ["Bulan keempat", "minggu 14–17", "Alpukat", ["Sidik jari mulai terbentuk.", "Gerakan tangan dan kakinya makin terkoordinasi.", "Minggu 17: sekitar 150 gram, kira-kira seberat alpukat."]],
  ["Bulan kelima", "minggu 18–22", "Pisang", ["Banyak bergerak, bisa merespons suara keras dari luar.", "Kulit dilapisi bulu halus dan lapisan lemak pelindung.", "Minggu 20: dari kepala sampai tumit kira-kira sepanjang pisang."]],
  ["Bulan keenam", "minggu 23–27", "Jagung", ["Lemak di bawah kulit mulai bertambah.", "Ia punya waktu tidur dan bangun sendiri.", "Menjelang akhir trimester kedua, kira-kira sebesar jagung."]],
  ["Bulan ketujuh", "minggu 28–31", "Terong ungu", ["Matanya mulai bisa membuka dan menutup.", "Merespons cahaya terang dan suara dari luar, termasuk suaramu.", "Kira-kira sebesar terong ungu, lalu terus bertambah."]],
  ["Bulan kedelapan", "minggu 32–35", "Ruang yang makin sempit", ["Lemak terus bertambah, kulitnya tidak lagi keriput.", "Paru-parunya terus matang.", "Gerakannya terasa seperti dorongan dan geliat, bukan lagi jungkir balik."]],
  ["Bulan kesembilan", "minggu 36–40", "Siap bertemu: 2,5–4 kg", ["Minggu 37: kehamilan sudah dianggap cukup bulan.", "Kebanyakan bayi sudah dalam posisi kepala di bawah.", "Berat lahir normal umumnya 2,5 sampai 4 kg."]],
];
const bump = {
  id: "bump-journal", file: "MomToBeKit-Bump-Journal-per-Bulan", theme: T,
  css: ".bj{display:grid;grid-template-columns:1.05fr 1fr;gap:6mm;margin-top:2mm}.photo{border:1.2pt dashed var(--acc);border-radius:4mm;height:120mm;display:flex;align-items:center;justify-content:center;color:var(--muted);font-size:8.6pt;text-align:center;background:var(--blush)}.size{background:var(--accs);border-radius:3mm;padding:3mm 4mm;margin:0 0 3mm}.size small{display:block;font:700 7.2pt 'Plus Jakarta Sans';letter-spacing:.1em;text-transform:uppercase;color:var(--accd)}.size b{font:600 15pt/1.25 Fraunces,serif;color:var(--ink)}.mh{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:1.4pt solid var(--acc);padding-bottom:2mm}.mh h1{font-size:26pt}.mh span{font:600 10pt 'Plus Jakarta Sans';color:var(--muted)}",
  html: () => `
${head({ title: "Bump Journal", art: "bump", lead: "Satu halaman untuk setiap bulan kehamilan. Tempel foto perutmu, lalu tulis perasaanmu di samping perbandingan ukuran si kecil.", ref: "Bab 5.1, 6.1, 7.1" })}
${note(ul(["Ambil foto di tempat dan posisi yang sama setiap bulan, supaya perubahannya terlihat.", "Ukuran-ukuran ini hanya gambaran. Bidan atau dokter memantau pertumbuhan si kecil lewat tinggi rahim dan USG.", "Ajak suami menulis satu kalimat di setiap halaman."]), "Cara memakai")}
${fields([["Nama si kecil (panggilan sementara)", ""], ["HPL", "s"]])}
${sec("Doa kami untuk si kecil", lines(6))}
${BULAN.map(([b, mg, size, dev], i) => `<div class="pb"></div>
<div class="mh"><h1>${L.esc(b)}</h1><span>${L.esc(mg)}</span></div>
<div class="bj"><div><div class="photo">tempel foto perutku di sini<br>tanggal foto: ……………</div>${fields([["Berat badanku", "s"], ["Usia kehamilan", "s"]])}</div>
<div><div class="size"><small>Si kecil kira-kira seukuran</small><b>${L.esc(size)}</b></div>${ul(dev)}
<h3>Perasaanku bulan ini</h3>${lines(4, "tight")}<h3>Yang paling kuingat</h3>${lines(2, "tight")}<h3>Pesan untuk si kecil${i > 2 ? " (dari Ayah juga)" : ""}</h3>${lines(3, "tight")}</div></div>`).join("")}`,
};

/* ======================================================================
 * 3. CHECKLIST TANDA BAHAYA — Lampiran C + Bab 9.2–9.3
 * ==================================================================== */
const bahaya = {
  id: "tanda-bahaya", file: "MomToBeKit-Checklist-Tanda-Bahaya", theme: T,
  css: "body{font-size:8.8pt}.alert{padding:2.4mm 3.4mm;margin-bottom:2.6mm}.alert li{margin:0 0 .3mm}.head{margin-bottom:3mm;padding-bottom:3mm}h1{font-size:20pt}",
  html: () => `
${head({ title: "Tanda Bahaya Kehamilan", art: "traffic", tone: "rose", lead: "Tempel di kulkas atau dinding kamar. Bila ada salah satu tanda ini, segera ke fasilitas kesehatan terdekat atau IGD, atau hubungi 119. Jangan menunggu jadwal kontrol.", ref: "Bab 9 · Lampiran C" })}
${alert("Selama hamil", ul(["Perdarahan dari jalan lahir, sedikit ataupun banyak", "Bengkak di wajah, tangan, atau kaki disertai sakit kepala hebat, pandangan kabur, nyeri ulu hati, atau kejang", "Demam tinggi", "Air ketuban keluar sebelum waktunya", "Gerakan janin berkurang, berubah dari biasanya, atau tidak terasa", "Muntah terus-menerus sampai tidak bisa makan dan minum", "Nyeri perut hebat", "Kontraksi teratur sebelum usia kehamilan 37 minggu", "Sesak napas, jantung berdebar sangat kencang, atau nyeri dada"]))}
<div class="two">
${alert("Saat persalinan", ul(["Perdarahan banyak", "Tali pusat atau tangan bayi keluar dari jalan lahir", "Air ketuban keruh, hijau, atau berbau", "Ibu kejang", "Ibu tidak kuat mengejan, atau persalinan sangat lama", "Ibu demam tinggi atau menggigil"]))}
${alert("Bayi baru lahir", ul(["Tidak mau menyusu, sangat lemah, atau memuntahkan semua", "Kejang; lemas atau sulit dibangunkan", "Napas 60×/menit atau lebih, sesak, merintih, dada tertarik", "Demam, atau tubuh teraba dingin", "Kuning di hari pertama atau sampai telapak", "Tali pusat merah ke perut, bernanah, berbau", "Diare, mata cekung, pipis jauh berkurang", "Bibir atau kulit kebiruan"]))}
</div>
${alert("Masa nifas (sampai 42 hari)", ul(["Perdarahan banyak (pembalut penuh dalam waktu singkat) atau gumpalan darah besar; demam tinggi; cairan berbau busuk", "Nyeri perut hebat; luka jahitan/operasi merah, bengkak, bernanah, terbuka", "Bengkak wajah, tangan, kaki dengan sakit kepala hebat, pandangan kabur, atau kejang", "Payudara bengkak, merah, panas, sangat nyeri, terutama dengan demam; nyeri dan bengkak di satu betis; sesak atau nyeri dada", "Sedih, cemas, atau hampa yang berat, atau pikiran menyakiti diri atau bayi → bicarakan segera, atau **Healing119 (119 ekst. 8)**"]))}
<div class="two">
${box("Lampu kuning: hubungi bidan hari ini", p("Flek sedikit tanpa nyeri, demam, muntah sampai sulit minum, perih saat buang air kecil, bengkak bertambah, keputihan berbau atau gatal, kontraksi belum teratur di akhir kehamilan. **Ragu? Anggap merah.**"))}
${table([W("Nomor penting", "50%"), W("", "50%")], [["Bidan / dokter", ""], ["IGD rumah sakit", ""], ["Darurat", "**119**"], ["Suami", ""], ["Yang mengantar", ""]], { cls: "compact" })}
</div>
${p("Bawa ke IGD: buku KIA, KTP, KK, kartu BPJS/asuransi, ponsel & pengisi daya, obat yang sedang diminum. **Jangan menyetir sendiri.** Lebih baik datang lalu dinyatakan baik-baik saja, daripada menunggu lalu terlambat.", "small")}`,
};

/* ======================================================================
 * 4. KARTU DOA — Lampiran D (teks Arab dari naskah)
 * ==================================================================== */
const DOA = [
  ["Doa sebelum berhubungan suami istri", "بِسْمِ اللَّهِ، اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ، وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا", "Bismillaah, allaahumma jannibnasy syaithaana wa jannibisy syaithaana maa razaqtanaa.", "Dengan nama Allah. Ya Allah, jauhkanlah kami dari setan, dan jauhkanlah setan dari anak yang Engkau karuniakan kepada kami.", "HR. Bukhari dan Muslim"],
  ["Doa Nabi Zakariya memohon keturunan", "رَبِّ هَبْ لِي مِنْ لَدُنْكَ ذُرِّيَّةً طَيِّبَةً ۖ إِنَّكَ سَمِيعُ الدُّعَاءِ", "Rabbi hab lii min ladunka dzurriyyatan thayyibah, innaka samii'ud du'aa'.", "Ya Tuhanku, karuniakanlah kepadaku dari sisi-Mu keturunan yang baik. Sungguh, Engkau Maha Mendengar doa.", "QS. Ali 'Imran: 38"],
  ["Doa Nabi Zakariya", "رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنْتَ خَيْرُ الْوَارِثِينَ", "Rabbi laa tadzarnii fardan wa anta khairul waaritsiin.", "Ya Tuhanku, janganlah Engkau biarkan aku hidup seorang diri (tanpa keturunan), dan Engkaulah sebaik-baik pewaris.", "QS. Al-Anbiya: 89"],
  ["Doa Nabi Ibrahim", "رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ", "Rabbi hab lii minash shaalihiin.", "Ya Tuhanku, anugerahkanlah kepadaku anak yang termasuk orang-orang saleh.", "QS. Ash-Shaffat: 100"],
  ["Doa penyejuk mata", "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا", "Rabbanaa hab lanaa min azwaajinaa wa dzurriyyaatinaa qurrata a'yun, waj'alnaa lil muttaqiina imaamaa.", "Ya Tuhan kami, anugerahkanlah kepada kami pasangan dan keturunan yang menjadi penyejuk mata kami, dan jadikanlah kami pemimpin bagi orang-orang yang bertakwa.", "QS. Al-Furqan: 74"],
  ["Doa Nabi Yunus, saat hati terasa sempit", "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ", "Laa ilaaha illaa anta subhaanaka innii kuntu minazh zhaalimiin.", "Tidak ada Tuhan selain Engkau. Mahasuci Engkau. Sungguh, aku termasuk orang-orang yang zalim.", "QS. Al-Anbiya: 87"],
  ["Doa untuk diri, orang tua, dan anak keturunan", "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَصْلِحْ لِي فِي ذُرِّيَّتِي ۖ إِنِّي تُبْتُ إِلَيْكَ وَإِنِّي مِنَ الْمُسْلِمِينَ", "Rabbi auzi'nii an asykura ni'matakallatii an'amta 'alayya wa 'alaa waalidayya wa an a'mala shaalihan tardhaahu wa ashlih lii fii dzurriyyatii, innii tubtu ilaika wa innii minal muslimiin.", "Ya Tuhanku, berilah aku petunjuk agar dapat mensyukuri nikmat-Mu kepadaku dan kepada kedua orang tuaku, agar aku dapat beramal saleh yang Engkau ridai, dan berilah kebaikan kepadaku melalui anak keturunanku. Sungguh, aku bertobat kepada-Mu, dan sungguh aku termasuk orang Muslim.", "QS. Al-Ahqaf: 15"],
  ["Doa agar menegakkan salat", "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ", "Rabbij'alnii muqiimash shalaati wa min dzurriyyatii, rabbanaa wa taqabbal du'aa'.", "Ya Tuhanku, jadikanlah aku dan anak cucuku orang-orang yang tetap menegakkan salat. Ya Tuhan kami, perkenankanlah doaku.", "QS. Ibrahim: 40"],
  ["Doa memohon kemudahan, menjelang persalinan", "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا", "Allaahumma laa sahla illaa maa ja'altahu sahlaa, wa anta taj'alul hazna idzaa syi'ta sahlaa.", "Ya Allah, tidak ada yang mudah kecuali yang Engkau jadikan mudah, dan Engkau menjadikan yang sulit, jika Engkau kehendaki, menjadi mudah.", "HR. Ibnu Hibban · derajat riwayatnya dinilai berbeda oleh ulama hadis; tetap boleh dibaca sebagai doa"],
];
const kartuDoa = {
  id: "kartu-doa", file: "MomToBeKit-Kartu-Doa", theme: T,
  css: ".cards{display:grid;grid-template-columns:1fr 1fr;gap:4mm}.cut{display:flex;flex-direction:column;justify-content:center;min-height:78mm;text-align:center}.cut h3{margin:0 0 2mm;color:var(--accd);font:600 10.4pt Fraunces,serif}.cut .ar{text-align:center;font-size:14.5pt;line-height:1.8}.cut .arti{font-size:8.4pt;color:var(--soft)}",
  html: () => `
${head({ title: "Kartu Doa", art: "lantern", tone: "gold", lead: "Doa-doa di ebook ini dalam kartu kecil. Cetak, potong mengikuti garis putus-putus, lalu selipkan di dompet, mukena, atau tas persalinan.", ref: "Lampiran D: Kumpulan Doa (Bab 2, 3, 7, 8)" })}
${note(p("Berdoa boleh dengan bahasa apa pun dan kata-kata sendiri, Bun. Doa-doa ini adalah contoh yang diajarkan Al-Qur'an dan hadits, untuk dibaca kapan pun hatimu ingin mengadu."))}
<div class="cards">${DOA.slice(0, 2).map(card).join("")}</div>
<div class="pb"></div><div class="cards">${DOA.slice(2, 6).map(card).join("")}</div>
<div class="pb"></div><div class="cards">${DOA.slice(6).map(card).join("")}</div>`,
};
function card([t, ar, lat, arti, src]) {
  return `<div class="cut"><h3>${L.esc(t)}</h3><p class="ar">${ar}</p><p class="lat">${L.md(lat)}</p><p class="arti">“${L.md(arti)}”</p><p class="src">${L.esc(src)}</p></div>`;
}

/* ======================================================================
 * 5. CHECKLIST PERLENGKAPAN BAYI — Bab 11.1
 * ==================================================================== */
const COLS_B = [W("Perlengkapan", "50%"), W("Jumlah", "14%"), W("Ada", "8%", 1), W("Beli", "8%", 1), W("Pinjam / kado", "10%", 1), W("Harga", "10%")];
const row = (t, n = "") => [t, n, CB, CB, CB, ""];
const bayi = {
  id: "checklist-bayi", file: "MomToBeKit-Checklist-Perlengkapan-Bayi", theme: T,
  html: () => `
${head({ title: "Checklist Perlengkapan Bayi", art: "onesie", lead: "Belanja secukupnya, bukan semampunya. Beli yang dibutuhkan di bulan pertama; sisanya belakangan, setelah tahu kebiasaan si kecil. Bawa saat berbelanja.", ref: "Bab 11.1–11.2" })}
${table(COLS_B, [
  G("Pakaian dan popok"), row("Baju dan celana bayi, katun lembut", "6–8 set"), row("Popok sekali pakai ukuran newborn, atau popok kain"), row("Bedong atau kain panjang", "4–6"), row("Topi, sarung tangan, sarung kaki", "beberapa pasang"), row("Selimut tipis", "2–3"),
  G("Tidur (lihat aturan tidur aman)"), row("Tempat tidur bayi / boks dengan **kasur rata dan padat**", "1"), row("Seprai yang pas", "2–3"),
  G("Mandi dan perawatan"), row("Bak mandi bayi", "1"), row("Handuk lembut", "2–3"), row("Sabun bayi lembut tanpa pewangi", "1"), row("Kapas dan wadah air bersih"), row("Gunting kuku khusus bayi", "1"), row("Termometer digital", "1"),
  G("Bepergian"), row("Gendongan yang menopang kepala dan leher", "1"), row("Kursi mobil bayi (bila sering naik mobil)", "1"), row("Tas popok kecil", "1"),
], { cls: "compact", blank: 2, total: ["Total belanja", "", "", "", "", ""] })}
<div class="two">
${box("Yang bisa menunggu", ul(["**Pompa ASI, botol, sterilisasi:** bila akan kembali bekerja atau dianjurkan memerah", "**Kereta dorong:** saat mulai sering jalan-jalan", "**Kursi goyang / ayunan:** opsional, bayi tetap tidur di kasur rata", "**Mainan:** wajah dan suara orang tua sudah cukup", "**Sepatu bayi:** sampai belajar berjalan", "**Baju banyak:** cepat kekecilan, sering dapat hadiah"]))}
${box("Yang sebaiknya tidak dibeli", ul(["Bantal, guling, bantal anti-peyang untuk tidur bayi", "Pembatas boks yang empuk", "Bedak tabur (bisa terhirup)", "Ramuan atau benda untuk tali pusat (koin, ramuan); cukup bersih dan kering"]))}
</div>
${note(ul(["Lungsuran keluarga boleh: baju, bak mandi, gendongan. Kasur bayi dan kursi mobil: pastikan kondisi baik dan tidak rusak.", "Buat daftar keinginan untuk keluarga yang ingin memberi hadiah, supaya tidak dobel.", "Cocokkan dengan anggaran di subbab 1.3 dan 4.5."]), "Hemat tanpa mengurangi keamanan")}`,
};

/* ======================================================================
 * 6. CHECKLIST TAS RUMAH SAKIT — Bab 10.3
 * ==================================================================== */
const tas = {
  id: "checklist-tas", file: "MomToBeKit-Checklist-Tas-Rumah-Sakit", theme: T,
  html: () => `
${head({ title: "Checklist Tas Rumah Sakit", art: "suitcase", lead: "Siapkan sebelum usia kehamilan 36 minggu. Taruh di tempat yang diketahui suami dan keluarga, atau langsung di kendaraan.", ref: "Bab 10.3: Koper yang selalu siap" })}
${fields([["Tas siap tanggal", "s"], ["Letak tas", ""], ["Dicek bersama suami", "s"]])}
${p("Tanyakan dulu ke tempat bersalin apa yang sudah disediakan (pembalut nifas, popok, baju bayi), supaya tas tidak terlalu berat.", "small")}
<div class="two">
<div>${sec("Untuk ibu", check(["Baju ganti longgar berkancing depan, 2–3 set", "Jilbab instan dan kaus kaki", "Bra menyusui, 2–3 buah", "Celana dalam sekali pakai atau longgar", "Pembalut nifas tebal, satu bungkus", "Sandal yang tidak licin", "Perlengkapan mandi, sisir, handuk kecil", "Kain panjang atau sarung", "Mukena dan sajadah kecil", "Bantal kecil untuk menyangga punggung saat menyusui", "Kurma dan air minum dalam botol bersedotan", "Camilan ringan", "Ponsel, pengisi daya, kabel panjang", "Obat rutin, kalau ada", "Kartu doa dari kit ini"]))}</div>
<div>${sec("Untuk bayi", check(["Baju bayi dan celana panjang, 3–4 set", "Popok newborn atau popok kain", "Bedong atau kain selimut, 2–3", "Topi, sarung tangan, sarung kaki", "Baju dan selimut untuk perjalanan pulang", "Tisu basah tanpa pewangi, atau kapas dan wadah air", "Kursi mobil bayi, kalau pulang naik mobil"]))}
${sec("Untuk pendamping", check(["Baju ganti dan perlengkapan mandi", "Uang tunai secukupnya", "Daftar nomor penting (subbab 9.3)", "Camilan"]))}
${sec("Dokumen", p("Pakai lembar **Checklist Dokumen Persalinan**, lalu masukkan mapnya ke tas ini.", "small"))}</div>
</div>
${note(ul(["Perhiasan dan barang berharga yang tidak diperlukan", "Terlalu banyak baju bayi", "Bedak, minyak, atau parfum bayi"]), "Yang tidak perlu dibawa")}`,
};

/* ======================================================================
 * 7. CHECKLIST DOKUMEN PERSALINAN — Bab 10.3 + 11.4
 * ==================================================================== */
const dokumen = {
  id: "checklist-dokumen", file: "MomToBeKit-Checklist-Dokumen-Persalinan", theme: T,
  html: () => `
${head({ title: "Checklist Dokumen Persalinan", art: "envelope", lead: "Satu map khusus sejak trimester ketiga. Masukkan ke tas persalinan atau titipkan ke suami, supaya ia bisa langsung bergerak tanpa mencari di lemari.", ref: "Bab 10.3 · Bab 11.4" })}
${sec("Dibawa saat bersalin", table([W("", "6%", 1), W("Dokumen", "56%"), W("Asli", "9%", 1), W("Fotokopi", "11%", 1), W("Catatan", "18%")], [
  [CB, "**Buku KIA**", CB, "", ""], [CB, "KTP ibu dan suami", CB, CB, ""], [CB, "Kartu Keluarga", CB, CB, ""], [CB, "Kartu BPJS atau kartu asuransi", CB, CB, ""], [CB, "Surat rujukan, kalau ada", CB, "", ""], [CB, "Hasil USG dan hasil lab terakhir", CB, "", ""], [CB, "Salinan rencana persalinan (subbab 10.2)", "", CB, ""], [CB, "Buku nikah, untuk akta kelahiran (tanyakan apakah diperlukan)", CB, CB, ""],
], { tall: true }), { keep: true })}
${sec("Setelah si kecil lahir", table([W("", "6%", 1), W("Dokumen si kecil", "32%"), W("Batas waktu / catatan", "40%"), W("Selesai tgl", "22%")], [
  [CB, "**Surat keterangan lahir**", "Dari tempat bersalin. Periksa ejaan nama, tanggal lahir, nama orang tua sebelum pulang", ""],
  [CB, "**Akta kelahiran**", "Lapor paling lambat **60 hari** sejak lahir. Tidak dipungut biaya", ""],
  [CB, "**KK baru dan NIK si kecil**", "Biasanya terbit bersamaan dengan akta", ""],
  [CB, "**BPJS Kesehatan si kecil**", "Paling lambat **28 hari** setelah lahir. Cek aturan terbaru di Mobile JKN / Care Center 165", ""],
  [CB, "**Kartu Identitas Anak (KIA)**", "Setelah akta terbit, bila tidak terbit sekaligus", ""],
], { tall: true, cls: "info" }), { keep: true })}
${sec("Syarat akta kelahiran (umumnya)", check(["Surat keterangan lahir dari dokter, bidan, atau faskes", "Buku nikah atau akta perkawinan orang tua", "KK dan KTP elektronik kedua orang tua", "Di beberapa daerah: KTP dua saksi atau surat pernyataan tanggung jawab mutlak"]) + p("Syarat bisa berbeda antar daerah: cek situs atau media sosial Dukcapil kota/kabupatenmu. Tanyakan juga ke tempat bersalin apakah layanan akta, KK, dan KIA sekaligus dari faskes sudah tersedia di sana (diperluas bertahap sejak Agustus 2026).", "small"), { keep: true })}
${fields([["Yang mengurus akta & KK", ""], ["Yang mendaftarkan BPJS", ""]])}`,
};

/* ======================================================================
 * 8. DAFTAR NAMA BAYI ISLAMI — DRAF (naskah tidak memuat daftarnya)
 * ==================================================================== */
const LK = [["Abdullah", "Hamba Allah"], ["Abdurrahman", "Hamba Yang Maha Pengasih"], ["Abdul Malik", "Hamba Yang Maha Merajai"], ["Abdul Aziz", "Hamba Yang Mahaperkasa"], ["Muhammad", "Yang terpuji"], ["Ahmad", "Yang paling terpuji"], ["Ibrahim", "Nama nabi, kekasih Allah (Khalilullah)"], ["Yusuf", "Nama nabi"], ["Yahya", "Nama nabi; dari akar kata hidup"], ["Sulaiman", "Nama nabi"], ["Ismail", "Nama nabi"], ["Hasan", "Baik, bagus"], ["Ali", "Tinggi, luhur"], ["Hamzah", "Kuat, teguh"], ["Salman", "Selamat, damai"], ["Rasyid", "Yang mendapat petunjuk, lurus"], ["Hakim", "Bijaksana"], ["Karim", "Mulia, dermawan"], ["Zaid", "Bertambah"], ["Yasir", "Mudah, memudahkan"], ["Anas", "Keramahan, keakraban"], ["Faris", "Penunggang kuda, kesatria"], ["Nabil", "Mulia, cerdas"], ["Zaki", "Suci, cerdas"]];
const PR = [["Maryam", "Nama ibunda Nabi Isa"], ["Khadijah", "Nama istri pertama Rasulullah ﷺ"], ["Aisyah", "Yang hidup"], ["Fatimah", "Nama putri Rasulullah ﷺ"], ["Zainab", "Nama putri Rasulullah ﷺ"], ["Ruqayyah", "Nama putri Rasulullah ﷺ"], ["Sumayyah", "Nama syahidah pertama dalam Islam"], ["Jamilah", "Cantik (nama yang diberikan Rasulullah ﷺ)"], ["Hana", "Bahagia"], ["Salma", "Selamat, damai"], ["Nur", "Cahaya"], ["Huda", "Petunjuk"], ["Rahmah", "Kasih sayang"], ["Sakinah", "Ketenangan"], ["Aliyah", "Tinggi, mulia"], ["Nabila", "Mulia, cerdas"], ["Kamila", "Sempurna"], ["Afifah", "Yang menjaga kehormatan diri"], ["Farah", "Kegembiraan"], ["Syifa", "Kesembuhan, penawar"], ["Hanifah", "Yang lurus (condong pada kebenaran)"], ["Qanita", "Yang taat"], ["Zahra", "Bunga, yang bercahaya"], ["Shafiyyah", "Yang suci, pilihan"]];
const nama = {
  id: "nama-bayi", file: "MomToBeKit-Daftar-Nama-Bayi-Islami", theme: T, css: ".info td,.info th{padding:1.1mm 2mm;font-size:8.4pt}",
  draft: "DRAF · daftar nama dan makna disusun Ummi sebagai titik awal; naskah belum memuat daftarnya. Cek ulang ke ustadz/ustadzah atau kamus bahasa Arab tepercaya sebelum terbit.",
  html: () => `
${head({ title: "Daftar Nama Bayi Islami & Maknanya", art: "star", tone: "gold", lead: "Nama akan dipanggil puluhan ribu kali seumur hidup, dan setiap kali dipanggil, maknanya ikut disebut. Pakai daftar ini sebagai titik awal, lalu cek ulang maknanya ke ustadz atau ustadzah.", ref: "Bab 11.3: Mencari nama bayi dan maknanya" })}
<div class="two">
<div>${sec("Laki-laki", table([W("Nama", "38%"), W("Makna", "62%")], LK, { cls: "info compact" }))}</div>
<div>${sec("Perempuan", table([W("Nama", "38%"), W("Makna", "62%")], PR, { cls: "info compact" }))}</div>
</div>
<div class="two">
${box("Tuntunan dalam Islam", ul(["Nama yang paling dicintai Allah: **Abdullah** dan **Abdurrahman** (HR. Muslim)", "Nama para nabi dan orang saleh", "Nama dengan makna yang baik: Rasulullah ﷺ pernah mengganti nama yang maknanya kurang baik menjadi Jamilah (HR. Muslim)", "**Hindari:** nama yang hanya pantas untuk Allah, yang menyiratkan penghambaan kepada selain Allah, atau yang maknanya buruk atau menyombongkan diri", "Waktu memberi nama: di hari ketujuh bersama aqiqah, atau di malam kelahiran; keduanya boleh"]))}
${box("Aturan nama di dokumen (Permendagri 73/2022)", ul(["Mudah dibaca, tidak bermakna negatif, tidak bermakna ganda", "Paling banyak **60 huruf** termasuk spasi", "Dianjurkan paling sedikit dua kata (imbauan)", "**Tanpa angka dan tanda baca**, termasuk tanda petik seperti “Ni'mah”", "Tidak disingkat, misalnya “Muh.”"]))}
</div>
${sec("Nama yang sedang kami pertimbangkan", table([W("Nama lengkap", "30%"), W("Panggilan", "14%"), W("Makna (sudah dicek ke …)", "30%"), W("Doa yang kami titipkan", "26%")], [], { blank: 6, tall: true }))}
${sec("Uji sebelum memutuskan", check(["Diucapkan lantang, seperti memanggil anak dari dapur: enak diucapkan?", "Ditulis lengkap: ejaan Latin konsisten, tidak membingungkan saat dieja", "Nama panggilannya juga bermakna baik", "Dipilih berdua dengan suami; usulan kakek-nenek didengarkan dengan hormat", "Ada cadangan: satu nama laki-laki dan satu perempuan"], { cols: true }), { keep: true })}
${fields([["Nama pilihan kami", "l"], ["Maknanya", "l"]])}`,
};

const ALL = [planner, plannerGN, bump, bahaya, kartuDoa, bayi, tas, dokumen, nama];

if (require.main === module) {
  L.render(ALL, {
    out: path.join(__dirname, "pdf"),
    css: "",
    label: () => "Mom To Be Kit · Teman Ummi",
    color: () => "#8f8a80",
  });
}
module.exports = ALL;
