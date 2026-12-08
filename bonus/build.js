#!/usr/bin/env node
/*
 * LEMBAR SIAP CETAK — bonus Bride Kit & minibook Untuk Calon Suami · Teman Ummi
 * --------------------------------------------------------------------------
 * Pakai:   node bonus/build.js            → semua PDF ke bonus/pdf/
 *          node bonus/build.js anggaran   → satu bonus saja (cocokkan dengan id)
 * Isi setiap lembar diambil dari naskah (content/*.md). Bila naskah berubah, sesuaikan di sini.
 * Butuh Playwright + Chromium (sudah terpasang di lingkungan kerja).
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(__dirname, "pdf");
global.window = {};
require(path.join(ROOT, "src", "illustrations.js"));
require(path.join(ROOT, "src", "infographics.js"));
const ILLUS = window.ILLUS, INFO = window.INFO;

/* ---------------- helper ---------------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");
const CB = '<span class="cb"></span>';
const tag = (t) => (t ? `<span class="tag">${esc(t)}</span>` : "");

function head(o) {
  const art = o.icon ? `<div class="art icon">${INFO.icon(o.icon)}</div>` : o.art ? `<div class="art">${ILLUS.compose(o.art, { tone: o.tone || "rose", seed: o.seed || 0 })}</div>` : "";
  return `<header class="head">
    <div class="ht">
      <p class="kicker">${esc(o.kicker || "Bride Kit · Teman Ummi")} <span>· Lembar siap cetak</span></p>
      <h1>${esc(o.title)}</h1>
      ${o.lead ? `<p class="lead">${md(o.lead)}</p>` : ""}
      ${o.ref ? `<p class="ref">Pendamping ${esc(o.ref)}</p>` : ""}
    </div>${art}
  </header>`;
}
const sec = (title, body, o = {}) =>
  `<section class="sec${o.keep ? " keep" : ""}${o.cls ? " " + o.cls : ""}"><h2>${md(title)}${o.sub ? ` <small>${md(o.sub)}</small>` : ""}</h2>${body}</section>`;
const note = (html, title) => `<div class="note">${title ? `<p class="nt">${esc(title)}</p>` : ""}${html}</div>`;
const p = (s, cls) => `<p${cls ? ` class="${cls}"` : ""}>${md(s)}</p>`;
const ul = (items) => `<ul class="dots">${items.map((i) => `<li>${md(i)}</li>`).join("")}</ul>`;
const lines = (n, cls = "") => `<div class="lines ${cls}">${"<i></i>".repeat(n)}</div>`;
const field = (label, w = "") => `<span class="field ${w}"><em>${md(label)}</em><i></i></span>`;
const fields = (arr) => `<div class="fields">${arr.map((f) => (Array.isArray(f) ? field(f[0], f[1]) : field(f))).join("")}</div>`;

// daftar centang: item = "teks" | { t, tag, date }
function check(items, o = {}) {
  return `<ul class="check${o.cols ? " cols" : ""}">${items
    .map((it) => {
      const x = typeof it === "string" ? { t: it } : it;
      return `<li>${CB}<span class="ct">${md(x.t)}${x.sub ? `<small>${md(x.sub)}</small>` : ""}</span>${tag(x.tag)}${o.date ? '<span class="dt">tgl ……</span>' : ""}</li>`;
    })
    .join("")}</ul>`;
}

// tabel isian: cols = [{h, w}], rows = isi awal (array of array), blank = baris kosong
function table(cols, rows = [], o = {}) {
  const colg = `<colgroup>${cols.map((c) => `<col style="width:${c.w || "auto"}">`).join("")}</colgroup>`;
  const th = `<thead><tr>${cols.map((c) => `<th>${c.h.includes("<br>") ? c.h : md(c.h)}</th>`).join("")}</tr></thead>`;
  const cell = (v) => (v === CB ? `<td class="c">${CB}</td>` : `<td>${v == null ? "" : md(v)}</td>`);
  const body = rows.map((r) => `<tr${r.group ? ' class="grp"' : ""}>${r.group ? `<td colspan="${cols.length}">${md(r.group)}</td>` : r.map(cell).join("")}</tr>`).join("");
  const blank = Array.from({ length: o.blank || 0 }, () => `<tr>${cols.map((c) => (c.cb ? `<td class="c">${CB}</td>` : "<td></td>")).join("")}</tr>`).join("");
  const foot = o.total ? `<tfoot><tr>${o.total.map((v) => `<td>${md(v)}</td>`).join("")}</tr></tfoot>` : "";
  return `<table class="form${o.tall ? " tall" : ""}${o.cls ? " " + o.cls : ""}">${colg}${th}<tbody>${body}${blank}</tbody>${foot}</table>`;
}
const G = (group) => ({ group });

/* ---------------- gaya ---------------- */
const CSS = `
:root{--ink:#3b2f33;--soft:#6f5f64;--muted:#9a8a8f;--acc:#c46f7e;--accd:#a4505f;--accs:#f6e3e5;--blush:#fcefee;--sage:#7f9c86;--sages:#e7efe8;--gold:#c9a46a;--line:#e8d9d5;--paper:#fff}
body.suami{--ink:#27313a;--soft:#56636e;--muted:#87939c;--acc:#3f6e8c;--accd:#2c4f68;--accs:#dde8f0;--blush:#f3e9d7;--gold:#b98c4c;--line:#d9e1e7}
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font:400 9.6pt/1.45 "Plus Jakarta Sans",system-ui,sans-serif;color:var(--ink);background:var(--paper)}
b{font-weight:700}
.head{display:flex;gap:6mm;align-items:center;border-bottom:1.4pt solid var(--acc);padding-bottom:4mm;margin-bottom:5mm}
.ht{flex:1}
.kicker{margin:0 0 1mm;font:700 7.6pt/1 "Plus Jakarta Sans";letter-spacing:.12em;text-transform:uppercase;color:var(--accd)}
.kicker span{color:var(--muted);font-weight:600}
h1{margin:0;font:600 23pt/1.1 Fraunces,Georgia,serif;color:var(--ink)}
.lead{margin:2mm 0 0;color:var(--soft);font-size:9.6pt;max-width:125mm}
.ref{margin:1.6mm 0 0;font-size:8pt;color:var(--muted)}
.art{width:38mm;flex:none}.art svg{width:100%;height:auto;display:block}
.art.icon{width:22mm;background:var(--accs);border-radius:50%;padding:3mm}
h2{font:600 13pt/1.2 Fraunces,Georgia,serif;color:var(--accd);margin:0 0 2.4mm;break-after:avoid}
h2 small{font:500 8.4pt "Plus Jakarta Sans";color:var(--muted);margin-left:1.5mm}
h3{font:700 9.6pt/1.3 "Plus Jakarta Sans";margin:3mm 0 1.4mm;color:var(--ink);break-after:avoid}
.sec{margin:0 0 5.5mm}.sec.keep{break-inside:avoid}
p{margin:0 0 2mm}
.note{background:var(--blush);border-radius:3mm;padding:3mm 4mm;margin:0 0 4.5mm;font-size:8.9pt;color:var(--soft);break-inside:avoid}
.note p{margin:0 0 1.2mm}.note p:last-child{margin:0}
.note .nt{font:700 7.6pt "Plus Jakarta Sans";letter-spacing:.1em;text-transform:uppercase;color:var(--accd);margin-bottom:1.2mm}
.note ul{margin:0;padding-left:4mm}
ul.dots{margin:0 0 2mm;padding-left:4.4mm}ul.dots li{margin:0 0 .8mm}
.cb{display:inline-block;width:3.6mm;height:3.6mm;border:1.1pt solid var(--acc);border-radius:.9mm;flex:none;vertical-align:-.6mm;background:#fff}
ul.check{list-style:none;margin:0;padding:0}
ul.check li{display:flex;gap:2.4mm;align-items:flex-start;padding:1.5mm 0;border-bottom:.6pt solid var(--line);break-inside:avoid}
ul.check li .cb{margin-top:.4mm}
ul.check .ct{flex:1}ul.check .ct small{display:block;color:var(--muted);font-size:8pt;margin-top:.3mm}
ul.check.cols{columns:2;column-gap:8mm}ul.check.cols li{break-inside:avoid}
.tag{flex:none;font:600 7pt/1 "Plus Jakarta Sans";color:var(--accd);background:var(--accs);border-radius:9pt;padding:1mm 2mm;margin-top:.2mm}
.dt{flex:none;font-size:7.6pt;color:var(--muted);width:17mm;text-align:right}
table.form{width:100%;border-collapse:collapse;table-layout:fixed;margin:0 0 2mm;font-size:8.8pt}
table.form th{background:var(--accs);color:var(--accd);font:700 7.8pt/1.25 "Plus Jakarta Sans";text-align:left;padding:1.8mm 2mm;border:.6pt solid var(--line)}
table.form td{border:.6pt solid var(--line);padding:1.3mm 2mm;height:7.2mm;vertical-align:middle}
table.form.tall td{height:9.5mm}
table.form.compact td{height:6.3mm;padding:.9mm 2mm}
table.form td.c{text-align:center}
table.form tr{break-inside:avoid}
table.form tr.grp td{background:var(--blush);font:700 8pt "Plus Jakarta Sans";color:var(--accd);height:auto;padding:1.4mm 2mm}
table.form tfoot td{font-weight:700;background:var(--blush)}
.fields{display:flex;flex-wrap:wrap;gap:2.6mm 6mm;margin:0 0 3.5mm}
.field{display:flex;align-items:flex-end;gap:2mm;flex:1 1 70mm;min-width:0}
.field.s{flex:1 1 38mm}.field.l{flex:1 1 100%}
.field em{font-style:normal;font-size:8.4pt;color:var(--soft);white-space:nowrap}
.field i{flex:1;border-bottom:.7pt solid var(--muted);height:5mm}
.lines i{display:block;height:7mm;border-bottom:.6pt solid var(--line)}
.lines.tight i{height:6mm}
.two{display:grid;grid-template-columns:1fr 1fr;gap:6mm}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}
.box{border:.8pt solid var(--line);border-radius:3mm;padding:3mm;break-inside:avoid}
.box h3{margin-top:0}
.pb{break-before:page}
.draft{border:1.2pt dashed #b5533c;color:#b5533c;background:#fff5f2;border-radius:2mm;padding:2mm 3mm;margin:0 0 4mm;font:700 8.4pt/1.35 "Plus Jakarta Sans"}
.end{margin-top:6mm;text-align:center;font:italic 500 9.4pt Fraunces,Georgia,serif;color:var(--soft)}
.small{font-size:8pt;color:var(--muted)}
.q{break-inside:avoid;margin:0 0 3.2mm}
.q .qq{display:flex;gap:2mm;font-weight:600;margin-bottom:1mm}
.q .qq b{color:var(--acc)}
.q .ans{display:grid;grid-template-columns:1fr 1fr;gap:5mm}
.q .ans div{font-size:7.4pt;color:var(--muted);text-transform:uppercase;letter-spacing:.08em}
.q .ans .lines i{height:6.4mm}
`;

/* ======================================================================
 * 1. CHECKLIST 12 BULAN MENUJU AKAD — peta.js + Bab 7.1, 8.1, 9.4, 10.1
 * ==================================================================== */
const checklist12 = {
  id: "checklist-12-bulan",
  file: "BrideKit-Checklist-12-Bulan-Menuju-Akad",
  css: "ul.check li{padding:1.05mm 0} h3{margin:2.2mm 0 .8mm} .sec{margin-bottom:4.5mm}",
  html: () => `
${head({ title: "Checklist 12 Bulan Menuju Akad", art: "calendar", tone: "gold", lead: "Peta persiapan dari setahun sebelum akad sampai H-1. Patokan umum: geser dan padatkan sesuai waktu persiapanmu.", ref: "Pembuka (Peta Perjalanan), Bab 7, 8, 9, dan 10" })}
${note(`<p><b>Tanggal akad:</b> ……………………………  <b>Waktu persiapan:</b> …… bulan</p><p>Waktumu kurang dari 12 bulan? Tidak apa-apa. Padatkan saja tahapnya. Kalau persiapanmu hanya enam bulan, tahap pertama dan kedua bisa dikerjakan bersamaan di bulan-bulan awal.</p>`, "Cara memakai")}
${sec("12–9 bulan sebelum akad", check([
  { t: "Luruskan niat menikah", tag: "Bab 1" },
  { t: "Bekali ilmu agama tentang pernikahan: rukun, mahar, hak dan kewajiban", tag: "Bab 2" },
  { t: "Ngobrol soal visi, uang, anak, tempat tinggal, dan karier (lima persimpangan)", tag: "Bab 3" },
  { t: "Kenali calon mertua dan adat kedua keluarga", tag: "Bab 5" },
  { t: "Tentukan tanggal dan tempat acara", sub: "Tanya daftar vendor rekanan dan biaya vendor luar sebelum membayar sewa tempat.", tag: "Bab 8" },
  { t: "Pesan wedding organizer (bila memakai WO) dan katering", sub: "Terutama kalau katering tidak satu paket dengan gedung.", tag: "Bab 8" },
], { date: true }), { sub: "Menata hati dan saling mengenal" })}
${sec("9–6 bulan sebelum akad", check([
  { t: "Sepakati skala acara: sederhana, sedang, atau besar", tag: "Bab 6" },
  { t: "Lakukan latihan tiga kata bersama calon suami", tag: "Bab 6" },
  { t: "Susun amplop anggaran: isi amplop inti, lalu jaga-jaga, baru yang lain", tag: "Bab 6" },
  { t: "Sisihkan dana untuk kehidupan setelah akad sebelum menghitung anggaran pesta", tag: "Bab 6" },
  { t: "Pesan fotografer dan videografer, perias (MUA), serta busana pengantin", sub: "Perias dan fotografer populer biasanya paling cepat penuh.", tag: "Bab 8" },
  { t: "Mulai cek kesehatan dan konsultasi vaksin (sekitar 6–7 bulan sebelum akad)", sub: "Sebagian vaksin butuh beberapa dosis.", tag: "Bab 4" },
], { date: true }), { sub: "Menyusun anggaran dan memesan yang utama" })}
${sec("6–3 bulan sebelum akad", check([
  { t: "Cek kesehatan pranikah berdua, termasuk skrining thalasemia bila dianjurkan", tag: "Bab 4" },
  { t: "Ikuti bimbingan perkawinan dan simpan sertifikatnya", tag: "Bab 7" },
  { t: "Pesan dekorasi, MC, hiburan atau pengisi acara, dan desain undangan", tag: "Bab 8" },
  { t: "Siapkan konsep foto: tiga kata suasana, palet warna, moodboard", tag: "Bab 9" },
  { t: "Sepakati kuota tamu tiap pihak dan buat satu daftar tamu induk", tag: "Bab 9" },
], { date: true }), { sub: "Mengurus bekal dan merancang kenangan" })}
${sec("3–1 bulan sebelum akad", check([
  { t: "Cek kesamaan data di KTP, KK, akta kelahiran, dan ijazah (berdua, termasuk data wali)", tag: "Bab 7" },
  { t: "Mulai urus dokumen nikah (saran Ummi: 2–3 bulan sebelum akad)", tag: "Bab 7" },
  { t: "Daftarkan kehendak nikah di KUA atau SIMKAH, paling lambat 10 hari kerja sebelum akad", tag: "Bab 7" },
  { t: "Cetak undangan, pesan suvenir, siapkan seserahan, dan sewa kendaraan", tag: "Bab 8" },
  { t: "Kirim undangan dan pantau konfirmasi kehadiran", tag: "Bab 9" },
  { t: "Konfirmasi ulang semua vendor dan kumpulkan nomor penanggung jawab tiap vendor di hari H", tag: "Bab 8" },
], { date: true }), { sub: "Mendaftar ke KUA dan menyebar undangan" })}
${sec("Minggu tenang: H-30 sampai H-1", `
<h3>H-30: memastikan semua di jalurnya</h3>
${check(["Konfirmasi ulang semua vendor: tanggal, jam, lokasi, dan rincian layanan", "Pastikan urusan KUA beres: pendaftaran, bimbingan perkawinan, dan jadwal pemeriksaan nikah", "Fitting busana terakhir, termasuk sepatu dan aksesori", "Susun draf rundown akad dan resepsi", "Kirim undangan kalau belum"])}
<h3>H-14: mengunci angka</h3>
${check(["Kirim jumlah tamu final ke katering", "Adakan pertemuan teknis bersama WO dan vendor utama, kalau memakai WO", "Lakukan pembayaran sesuai jadwal di kontrak, dan simpan buktinya", "Siapkan mahar dan seserahan", "Kalau akad di luar KUA: pastikan biaya PNBP sudah dibayar dan jadwal penghulu sudah pasti"])}
<h3>H-7: membagi tugas</h3>
${check(["Kumpulkan panitia dan keluarga untuk pembagian peran", "Siapkan amplop untuk konsumsi dan ucapan terima kasih bagi kru dan panitia", "Ambil busana yang disewa atau dijahit", "Mulai siapkan tas darurat hari H"])}
<h3>H-3: cek ulang dan rawat diri</h3>
${check(["Konfirmasi langsung ke gedung dan katering bahwa pesanan sudah tercatat dan lunas sesuai jadwal", "Kirim rundown final kepada semua vendor dan panitia inti", "Rawat diri secukupnya. Jangan mencoba skincare atau perawatan wajah baru"])}
<h3>H-1: istirahat</h3>
${check(["Kumpulkan semua barang hari H di satu tempat: busana, dokumen, mahar, dan tas darurat", "Serahkan urusan koordinasi kepada panitia", "Makan dengan cukup dan tidur lebih awal", "Mintalah doa restu kepada ayah dan ibu"])}
`, { sub: "Bab 10.1" })}
<p class="end">Bukan waktunya menambah ide baru. Ini waktunya mengecek ulang, merapikan, dan menjaga tubuh tetap sehat. 🤍</p>`,
};

/* ======================================================================
 * 2. LEMBAR ANGGARAN PERNIKAHAN — Bab 6.2, 6.3, 6.4, 6.6
 * ==================================================================== */
const COLS_ANG = [{ h: "Pos", w: "38%" }, { h: "Perkiraan (Rp)", w: "17%" }, { h: "Realisasi (Rp)", w: "17%" }, { h: "Catatan", w: "28%" }];
const amplop = (rows, blank = 2) => table(COLS_ANG, rows.map((r) => [r, "", "", ""]), { blank, total: ["Jumlah amplop", "", "", ""] });
const anggaran = {
  id: "lembar-anggaran",
  file: "BrideKit-Lembar-Anggaran-Pernikahan",
  html: () => `
${head({ title: "Lembar Anggaran Pernikahan", art: "envelopes", tone: "gold", lead: "Disusun mengikuti amplop-amplop di Bab 6: **setiap rupiah punya tugas, dan setiap tugas punya batas.**", ref: "Bab 6: Anggaran Pernikahan" })}
${sec("Sebelum mengisi", `
<div class="two">
  <div class="box"><h3>Skala acara yang kami pilih</h3>
    ${check(["**Akad dan syukuran sederhana**", "**Akad dan resepsi sedang** (sekitar 200–500 tamu)", "**Akad dan resepsi besar**"])}
    <p class="small" style="margin-top:2mm">Tidak ada skala yang lebih berkah daripada yang lain. Yang berkah adalah yang sesuai kemampuan dan tidak meninggalkan beban.</p>
  </div>
  <div class="box"><h3>Latihan tiga kata</h3>
    <p class="small">Tulis sendiri-sendiri dulu tiga hal paling penting dari hari pernikahan, lalu bandingkan.</p>
    <div class="two" style="gap:4mm"><div><p class="small"><b>Aku</b></p>${lines(3, "tight")}</div><div><p class="small"><b>Calon suami</b></p>${lines(3, "tight")}</div></div>
    <p class="small" style="margin-top:2mm">Yang muncul di kedua daftar: ……………………………………</p>
  </div>
</div>
${fields([["Total anggaran yang tersedia: Rp"], ["Perkiraan jumlah tamu:", "s"], ["Sumber dana (tabungan, keluarga, dll.):", "l"]])}
${note("<p><b>Urutan mengisi amplop:</b> isi dulu amplop inti, lalu amplop jaga-jaga, baru sisanya dibagi ke amplop lain sesuai prioritas. Jangan dibalik. Kalau amplop jaga-jaga diisi paling akhir, biasanya ia tidak pernah terisi.</p><p><b>Mahar adalah hak penuh istri.</b> Kalau mahar berupa uang atau emas, ia tidak masuk ke amplop anggaran pesta.</p>")}
`)}
${sec("1. Amplop inti", amplop(["Biaya nikah KUA (gratis di kantor KUA pada jam kerja, atau Rp600.000)", "Mahar (dicatat terpisah, bukan dari dana pesta)", "Dokumen: fotokopi, pas foto, surat pengantar"], 1), { keep: true, sub: "yang tidak bisa ditiadakan" })}
${sec("2. Amplop jaga-jaga", `${p("Sisihkan **sekitar 10% dari total anggaran** untuk hal tak terduga. Kalau tidak terpakai, alhamdulillah: pindahkan menjadi dana awal rumah tangga.")}${amplop(["Dana jaga-jaga (± 10% × total = Rp ……………)"], 0)}`, { keep: true, sub: "diisi kedua, bukan terakhir" })}
${sec("3. Amplop adat dan keluarga", amplop(["Acara lamaran", "Seserahan (rinciannya di lembar Daftar Seserahan)", "Biaya adat: uang panai / jujuran / sinamot / uang japuik (bila dijalankan)"]), { keep: true })}
${sec("4. Amplop jamuan", `${p("Biasanya yang paling tebal. **Daftar tamu adalah alat penghemat paling ampuh:** menambah 100 tamu berarti menambah 100 porsi, kursi, dan suvenir.", "small")}${amplop(["Tempat acara", "Konsumsi / katering (…… porsi × Rp ……)"])}`, { keep: true, sub: "biasanya yang paling tebal" })}
${sec("5. Amplop penampilan dan kenangan", amplop(["Busana pengantin", "Rias (MUA)", "Dekorasi dan pelaminan", "Dokumentasi foto dan video", "Undangan", "Suvenir"], 1), { keep: true })}
${sec("6. Amplop pendukung", amplop(["MC dan pengisi acara", "Transportasi rombongan", "Penginapan keluarga dari luar kota", "Konsumsi panitia", "Sewa kendaraan pengantin", "Uang terima kasih untuk tetangga atau saudara yang membantu"], 1), { keep: true, sub: "yang sering terlupa" })}
${sec("Rekap", table([{ h: "Amplop", w: "40%" }, { h: "Perkiraan (Rp)", w: "20%" }, { h: "Realisasi (Rp)", w: "20%" }, { h: "Selisih (Rp)", w: "20%" }],
  [["1. Inti", "", "", ""], ["2. Jaga-jaga", "", "", ""], ["3. Adat dan keluarga", "", "", ""], ["4. Jamuan", "", "", ""], ["5. Penampilan dan kenangan", "", "", ""], ["6. Pendukung", "", "", ""]],
  { total: ["Total", "", "", ""] }), { keep: true })}
${sec("Ban serep: dana setelah akad", `${p("Sisihkan dana untuk kehidupan setelah akad **sebelum** menghitung anggaran pesta. Anggap dana ini bagian dari biaya menikah, bukan sisa dari biaya menikah.")}
${table([{ h: "Kebutuhan", w: "46%" }, { h: "Perkiraan (Rp)", w: "20%" }, { h: "Sudah disisihkan (Rp)", w: "20%" }, { h: "", w: "14%" }],
  [["Tempat tinggal: sewa rumah, kontrakan, atau kos berdua", "", "", ""], ["Perabot dan perlengkapan dasar (pilih yang paling perlu dulu)", "", "", ""], ["Biaya hidup bulan-bulan pertama", "", "", ""], ["Dana darurat (tujuan: ± 6 × pengeluaran bulanan; mulai dari 1–2 bulan pun tidak apa-apa)", "", "", ""]], { total: ["Total", "", "", ""] })}
<p class="small">Simpan dana darurat di rekening terpisah yang tidak terhubung dengan kartu debit harian.</p>`, { keep: true, sub: "Bab 6.6" })}
<div class="pb"></div>
${sec("Catatan pengeluaran", `${p("Isi setiap kali membayar, sekecil apa pun. Kebocoran anggaran jarang datang dari satu pengeluaran besar. Biasanya ia datang dari puluhan pengeluaran kecil yang tidak dicatat.", "small")}
${table([{ h: "Tanggal", w: "13%" }, { h: "Untuk apa", w: "37%" }, { h: "Amplop", w: "14%" }, { h: "Jumlah (Rp)", w: "18%" }, { h: "Bukti disimpan", w: "18%", cb: true }], [], { blank: 26 })}`)}`,
};

/* ======================================================================
 * 3. DAFTAR SESERAHAN — Bab 6.4 (dan Bagian 4 minibook)
 * ==================================================================== */
const COLS_SES = [{ h: "Barang", w: "30%" }, { h: "Ukuran / merek / warna", w: "30%" }, { h: "Perkiraan (Rp)", w: "16%" }, { h: "Sudah dibeli", w: "12%", cb: true }, { h: "Nampan ke-", w: "12%" }];
const seserahan = {
  id: "daftar-seserahan",
  file: "BrideKit-Daftar-Seserahan",
  html: () => `
${head({ title: "Daftar Seserahan", art: "gift", tone: "rose", lead: "Bingkisan, bukan etalase. Isi bersama calon suami, supaya barangnya benar-benar terpakai.", ref: "Bab 6.4 · minibook Untuk Calon Suami, Bagian 4" })}
${fields([["Jumlah nampan yang disepakati:", "s"], ["Batas nilai seluruh seserahan: Rp", "s"], ["Kotak dan hiasan: dipinjam / disewa / dibeli", "l"]])}
${note(ul(["**Bicarakan isinya bersama.** Jangan malu memberi tahu ukuran baju, merek perlengkapan mandi yang biasa kamu pakai, atau warna mukena yang kamu suka.", "**Tentukan batas jumlah dan nilainya.** Jumlah nampan bukan ukuran cinta. Lima nampan berisi barang yang terpakai lebih baik daripada lima belas nampan yang sebagian besar menganggur.", "**Hias secukupnya.** Biaya hiasan kotak kadang hampir menyamai isinya. Pertimbangkan meminjam kotak dari kerabat atau menyewa."]), "Saran Ummi")}
${table(COLS_SES, [G("Alat salat"), ["Mukena", "", "", CB, ""], ["Sajadah", "", "", CB, ""], ["Al-Qur'an", "", "", CB, ""], ["", "", "", CB, ""],
  G("Pakaian"), ["", "", "", CB, ""], ["", "", "", CB, ""], ["", "", "", CB, ""],
  G("Perlengkapan mandi"), ["", "", "", CB, ""], ["", "", "", CB, ""], ["", "", "", CB, ""],
  G("Kosmetik dan perawatan"), ["", "", "", CB, ""], ["", "", "", CB, ""], ["", "", "", CB, ""],
  G("Sepatu dan tas"), ["Sepatu", "", "", CB, ""], ["Tas", "", "", CB, ""],
  G("Lainnya"), ["", "", "", CB, ""], ["", "", "", CB, ""]], { cls: "compact", total: ["Total", "", "", "", ""] })}
`,
};

/* ======================================================================
 * 4. LEMBAR PERTANYAAN UNTUK VENDOR — Bab 8.3
 * ==================================================================== */
const qrow = (q) => ({ t: q });
const vendor = {
  id: "pertanyaan-vendor",
  file: "BrideKit-Lembar-Pertanyaan-untuk-Vendor",
  html: () => `
${head({ title: "Lembar Pertanyaan untuk Vendor", art: "contract", tone: "sage", lead: "Tanyakan sebelum uang pertama berpindah tangan. Jawabannya sebaiknya diminta secara tertulis, minimal lewat chat.", ref: "Bab 8.3 · cetak satu lembar untuk setiap vendor" })}
${fields([["Nama vendor:"], ["Jenis layanan:", "s"], ["Penanggung jawab:"], ["Nomor kontak:", "s"], ["Alamat kantor / tempat usaha:", "l"]])}
${sec("Tentang rekam jejak", table([{ h: "Pertanyaan", w: "48%" }, { h: "Jawaban vendor", w: "52%" }], [["Sudah berapa lama usahanya berjalan? Di mana alamat kantor atau tempat usahanya?", ""], ["Bolehkah saya menghubungi dua atau tiga klien sebelumnya?", ""], ["Apakah usahanya berbadan hukum atau punya izin usaha?", ""]], { tall: true }), { keep: true })}
${sec("Tentang layanan", table([{ h: "Pertanyaan", w: "48%" }, { h: "Jawaban vendor", w: "52%" }], [["Apa saja yang termasuk dan tidak termasuk dalam paket? (minta rincian per item)", ""], ["Siapa yang benar-benar akan bertugas di hari H?", ""], ["Berapa lama durasi layanan, dan berapa biaya kalau acara molor?", ""]], { tall: true }), { keep: true })}
${sec("Tentang uang", table([{ h: "Pertanyaan", w: "48%" }, { h: "Jawaban vendor", w: "52%" }], [["Berapa DP-nya, kapan jadwal pelunasan, dan ke rekening atas nama siapa?", ""], ["Apakah ada biaya tambahan yang mungkin muncul? (transportasi, makan kru, biaya masuk gedung untuk vendor luar)", ""], ["Bagaimana kalau kami harus mengubah tanggal atau membatalkan acara?", ""]], { tall: true }), { keep: true })}
<div class="pb"></div>
${sec("Isi kontrak yang wajib ada", check(["**Identitas kedua pihak** yang jelas, termasuk nama penanggung jawab vendor dan alamat usahanya", "**Tanggal, jam, dan lokasi acara**", "**Rincian layanan** secara spesifik: jumlah porsi dan menu, jumlah foto yang diedit, ukuran dekorasi, jumlah kru", "**Harga total, jadwal pembayaran**, dan nomor rekening tujuan", "**Ketentuan perubahan jadwal dan pembatalan**: berapa uang kembali kalau kamu yang membatalkan, dan kalau vendor yang membatalkan", "**Keadaan kahar** (*force majeure*) dan apa yang terjadi pada uangmu", "**Tanda tangan kedua pihak** (meterai dianjurkan untuk kontrak bernilai besar)"]), { keep: true })}
${note(`<p>Undang-Undang Perlindungan Konsumen (UU Nomor 8 Tahun 1999) melarang klausula baku yang merugikan konsumen. Kalau kamu menemukan kalimat seperti <i>"vendor tidak bertanggung jawab atas apa pun yang terjadi di hari acara"</i>, tanyakan dan minta diubah.</p><p class="small">Klausul yang perlu ditanyakan: ……………………………………………………………………</p>`, "Waspadai klausul yang berat sebelah")}
${sec("Cara membayar yang lebih aman", check(["**Bayar bertahap**, sesuai jadwal di kontrak. Hindari melunasi jauh-jauh hari hanya karena ada diskon pelunasan", "**Transfer ke rekening atas nama usaha.** Kalau ke rekening pribadi, pastikan namanya sama dengan penanggung jawab di kontrak", "**Simpan semua bukti**: bukti transfer, kuitansi, dan tangkapan layar percakapan, dalam satu folder"]), { keep: true })}
${sec("Catatan pembayaran", table([{ h: "Tahap", w: "16%" }, { h: "Tanggal", w: "15%" }, { h: "Jumlah (Rp)", w: "19%" }, { h: "Rekening tujuan (atas nama)", w: "34%" }, { h: "Bukti disimpan", w: "16%", cb: true }], [["DP", "", "", "", CB], ["Termin", "", "", "", CB], ["Pelunasan", "", "", "", CB]], { blank: 1, total: ["Total", "", "", "", ""] }), { keep: true })}`,
};

/* ======================================================================
 * 5. TEMPLATE RUNDOWN HARI H — Bab 10.2
 * ==================================================================== */
const COLS_RD = [{ h: "Jam", w: "12%" }, { h: "Acara", w: "40%" }, { h: "Penanggung jawab", w: "22%" }, { h: "Catatan", w: "26%" }];
const rd = (arr) => arr.map((a) => ["", a, "", ""]);
const rundown = {
  id: "rundown",
  file: "BrideKit-Template-Rundown-Hari-H",
  html: () => `
${head({ title: "Template Rundown Hari H", art: "clipboard", tone: "sage", lead: "Setlist hari pernikahanmu: supaya setiap orang tahu kapan harus berada di mana dan melakukan apa, tanpa terus bertanya kepadamu.", ref: "Bab 10.2" })}
${fields([["Tanggal:", "s"], ["Lokasi akad:"], ["Lokasi resepsi:"], ["Koordinator utama & nomor HP:"]])}
${sec("Rundown akad nikah", `${table(COLS_RD, rd(["Kedatangan rombongan calon pengantin laki-laki dan penyambutan (prosesi adat bila ada)", "Pembukaan oleh pembawa acara", "Pembacaan ayat suci Al-Qur'an", "Pemeriksaan data oleh penghulu, menghadirkan wali dan dua orang saksi", "Khutbah nikah atau nasihat pernikahan", "Ijab kabul", "Pengesahan oleh saksi dan doa", "Pembacaan sighat taklik talak, kalau suami bersedia", "Penandatanganan dokumen nikah dan penyerahan buku nikah", "Penyerahan mahar, lalu seserahan", "Doa penutup, sungkeman atau permohonan restu kepada orang tua"]), { blank: 1 })}
<p class="small">Urutan bisa sedikit berbeda di tiap daerah dan tiap penghulu. Penghulu biasanya memandu jalannya akad. Kalau ayah khawatir grogi, bicarakan jauh-jauh hari apakah pengucapan ijab diwakilkan kepada penghulu.</p>`)}
${sec("Rundown resepsi", table(COLS_RD, rd(["Kedatangan tamu dan pengisian buku tamu", "Pengantin dan keluarga memasuki ruangan", "Pembukaan, pembacaan ayat suci, dan doa", "Sambutan keluarga (durasi: …… menit)", "Ramah tamah, makan bersama, dan tamu memberi selamat", "Foto bersama keluarga dan tamu", "Penutup"]), { blank: 2 }), { keep: true })}
${sec("Sebelum rundown dibagikan", check(["**Waktu cadangan** sekitar 15 menit di setiap peralihan acara", "**Waktu salat** untuk pengantin, keluarga, dan kru, beserta tempat salat yang layak", "**Waktu makan pengantin** sepuluh menit, dan satu porsi disisihkan katering", "**Durasi sambutan** sudah disampaikan dengan sopan kepada keluarga yang memberi sambutan", "**Rundown final dibagikan** ke vendor, panitia, MC, dan keluarga inti dalam bentuk yang mudah dibuka di ponsel"]), { keep: true })}
${sec("Daftar sesi foto", `${p("Serahkan kepada fotografer dan satu orang panitia yang mengenal keluarga.", "small")}${table([{ h: "Urutan", w: "10%" }, { h: "Kelompok yang berfoto", w: "50%" }, { h: "Siapa yang memanggil", w: "28%" }, { h: "Selesai", w: "12%", cb: true }], [["1", "Keluarga inti perempuan", "", CB], ["2", "Keluarga inti laki-laki", "", CB], ["3", "Keluarga besar", "", CB], ["4", "Sahabat", "", CB]], { blank: 4 })}`, { keep: true })}
${sec("Kontak penting hari H", table([{ h: "Peran / vendor", w: "34%" }, { h: "Nama", w: "33%" }, { h: "Nomor HP", w: "33%" }], [["Koordinator utama", "", ""], ["Penghulu / KUA", "", ""], ["MC", "", ""], ["Katering", "", ""], ["Perias (MUA)", "", ""], ["Fotografer / videografer", "", ""], ["Dekorasi", "", ""], ["Gedung / tempat acara", "", ""]], { blank: 2 }), { keep: true })}`,
};

/* ======================================================================
 * 6. DAFTAR PERTANYAAN SEBELUM AKAD — Bab 3.1
 * ==================================================================== */
function qa(n, q) {
  return `<div class="q"><div class="qq"><b>${n}</b><span>${md(q)}</span></div><div class="ans"><div>Jawabanku${lines(2)}</div><div>Jawabannya${lines(2)}</div></div></div>`;
}
const PERSIMPANGAN = [
  ["1. Visi: rumah tangga seperti apa yang ingin dibangun?", ["Apa arti keluarga yang bahagia menurutmu?", "Peran agama seperti apa yang ingin kita hidupkan di rumah?", "Lima atau sepuluh tahun lagi, kita ingin berada di mana?", "Siapa pasangan suami istri yang ingin kamu teladani, dan kenapa?"]],
  ["2. Keuangan: uangnya mengalir ke mana?", ["Berapa kira-kira penghasilan masing-masing, dan apakah ada utang atau cicilan?", "Siapa yang akan mengatur keuangan rumah tangga?", "Bagaimana dengan penghasilan istri, kalau aku bekerja?", "Apakah ada tanggungan keluarga, misalnya membiayai orang tua atau adik? Berapa porsinya?", "Bagaimana kebiasaanmu soal menabung, berbelanja, dan berutang?"]],
  ["3. Anak: kapan, berapa, dan bagaimana?", ["Apakah ingin langsung punya anak, atau menunda dulu? Kalau menunda, sampai kapan?", "Kalau Allah belum memberi anak dalam beberapa tahun, apa yang akan kita lakukan?", "Bagaimana kita ingin mendidik anak-anak kelak?", "Bagaimana pembagian peran mengasuh anak di antara kita?"]],
  ["4. Tempat tinggal: di mana kita akan pulang?", ["Setelah menikah, kita tinggal di mana? Sendiri, bersama orang tuamu, atau bersama orang tuaku?", "Kalau tinggal bersama orang tua, untuk berapa lama?", "Apakah ada kemungkinan pindah kota karena pekerjaan?"]],
  ["5. Karier dan peran istri", ["Bagaimana pandanganmu tentang istri yang bekerja?", "Kalau nanti punya anak, apakah aku tetap bekerja, berhenti, atau mencari pekerjaan yang lebih fleksibel?", "Bagaimana kita akan membagi pekerjaan rumah jika kita berdua sama-sama sibuk?"]],
];
const pertanyaanAkad = {
  id: "pertanyaan-sebelum-akad",
  file: "BrideKit-Daftar-Pertanyaan-Sebelum-Akad",
  html: () => `
${head({ title: "Daftar Pertanyaan Sebelum Akad", art: "map", tone: "cream", lead: "Lima persimpangan yang paling sering membuat pasangan berselisih. Kalian tidak harus sepakat tentang semua hal, tapi setidaknya tahu di mana jalannya bercabang.", ref: "Bab 3.1 · untuk diisi berdua" })}
${note(ul(["**Cicil saja**, satu topik dalam satu obrolan. Tidak perlu dibahas dalam satu kali duduk.", "**Bergantian menjawab.** Jangan hanya kamu yang bertanya. Jawab juga pertanyaanmu sendiri.", "**Pilih suasana santai**, misalnya sambil jalan sore bersama keluarga atau makan bersama.", "**Dengarkan untuk memahami, bukan untuk menilai.** Kalau jawabannya mengejutkan, tanyakan \"kenapa kamu berpikir begitu?\" sebelum bereaksi.", "**Libatkan perantara** kalau kalian masih dalam proses ta'aruf."]), "Supaya tidak terasa seperti wawancara kerja")}
${PERSIMPANGAN.map(([t, qs], i) => `<section class="sec${i && i < 4 ? " pb" : ""}"><h2>${md(t)}</h2>${qs.map((q, j) => qa(`${i + 1}.${j + 1}`, q)).join("")}<div class="box" style="background:var(--blush);border:0"><h3>Yang kami sepakati</h3>${lines(2, "tight")}<p class="small" style="margin:1.5mm 0 0">Dibahas pada tanggal: ……………………</p></div></section>`).join("")}
<p class="end">Bertanya sebelum menikah itu seperti memeriksa peta sebelum perjalanan jauh. 🤍</p>`,
};

/* ======================================================================
 * 7. RIWAYAT KESEHATAN & PERTANYAAN UNTUK DOKTER — Bab 4.1–4.3
 * ==================================================================== */
const riwayat = {
  id: "riwayat-kesehatan",
  file: "BrideKit-Riwayat-Kesehatan-dan-Pertanyaan-untuk-Dokter",
  html: () => `
${head({ title: "Riwayat Kesehatan & Pertanyaan untuk Dokter", art: "stethoscope", tone: "sage", lead: "Dokter hanya bisa memberi saran terbaik kalau kamu datang dengan cerita yang lengkap dan pertanyaan yang jelas. Cetak dua: untukmu dan untuk calon suami.", ref: "Bab 4 · minibook Untuk Calon Suami, Bagian 3" })}
${fields([["Nama:"], ["Tanggal lahir:", "s"], ["Golongan darah & rhesus (bila tahu):", "s"], ["Tanggal konsultasi:", "s"], ["Dokter / fasilitas kesehatan:"]])}
${sec("Penyakit yang pernah atau sedang diderita", table([{ h: "Penyakit / keluhan", w: "32%" }, { h: "Sejak kapan", w: "16%" }, { h: "Pengobatan yang pernah dijalani", w: "38%" }, { h: "Masih berlangsung", w: "14%", cb: true }], [], { blank: 5 }), { keep: true })}
${sec("Obat yang diminum rutin", table([{ h: "Nama obat / vitamin / suplemen herbal", w: "42%" }, { h: "Dosis", w: "20%" }, { h: "Untuk apa", w: "38%" }], [], { blank: 4 }), { keep: true })}
${sec("Riwayat operasi besar atau penyakit serius", lines(2), { keep: true })}
${sec("Yang dibawa saat konsultasi", check(["Catatan riwayat kesehatan ini", "Daftar obat, termasuk dosis, vitamin, dan suplemen", "Hasil pemeriksaan lama (laboratorium, USG, dll.)", "Buku imunisasi masa kecil, bila masih ada", "Catatan pohon kesehatan keluarga"], { cols: true }), { keep: true })}
<div class="pb"></div>
${sec("Perlu konsultasi khusus?", `${p("Centang yang berlaku untukmu. Isian ini hanya untukmu dan doktermu.", "small")}${check(["**Penyakit kronis**, misalnya diabetes, hipertensi, asma, gangguan tiroid, penyakit jantung, ginjal, atau autoimun", "**Obat yang diminum rutin**, apa pun penyakitnya", "**Epilepsi** atau riwayat kejang", "**Masalah reproduksi**, misalnya kista, mioma, endometriosis, PCOS, haid sangat tidak teratur, atau nyeri haid hebat (calon suami: keluhan pada organ reproduksi)", "**Riwayat operasi besar** atau penyakit serius di masa lalu"])}`, { keep: true })}
${sec("Riwayat imunisasi", `${p("Tanyakan kepada ibumu atau cari buku imunisasi masa kecil. Kalau tidak ada catatan sama sekali, tidak apa-apa: dokter bisa membantu menentukan langkahnya.", "small")}
${table([{ h: "Vaksin", w: "30%" }, { h: "Pernah", w: "10%", cb: true }, { h: "Tidak tahu", w: "12%", cb: true }, { h: "Tanggal / catatan dari dokter", w: "48%" }], [["Tetanus (TT/Td)", CB, CB, ""], ["MMR atau MR (campak, gondongan, rubela)", CB, CB, ""], ["Varisela (cacar air)", CB, CB, ""], ["Hepatitis B", CB, CB, ""], ["HPV", CB, CB, ""], ["Influenza", CB, CB, ""]])}
<p class="small">Kebutuhan vaksin setiap orang berbeda. Setelah vaksin MMR/MR dan varisela, kehamilan perlu ditunda sesuai anjuran doktermu.</p>`, { keep: true })}
${sec("Pertanyaan untuk dokter", `${check(["Apakah kondisi saya memengaruhi hubungan suami istri?", "Apakah kondisi ini memengaruhi kesuburan atau kehamilan?", "Apakah obat yang saya minum aman kalau saya hamil? Kalau tidak, kapan sebaiknya diganti?", "Apa yang perlu diketahui calon suami/istri saya tentang kondisi ini?", "Tanda bahaya apa yang perlu saya dan keluarga waspadai?"])}<h3>Pertanyaanku sendiri</h3>${lines(2)}<h3>Jawaban dan saran dokter</h3>${lines(3)}`)}
<p class="small">Lembar ini alat bantu mencatat, bukan pengganti pemeriksaan dan nasihat tenaga kesehatan.</p>`,
};

/* ======================================================================
 * 8. POHON KESEHATAN KELUARGA — Bab 4.4
 * ==================================================================== */
function tree(label) {
  const box = (x, y, w, t) => `<g><rect x="${x}" y="${y}" width="${w}" height="66" rx="8" fill="#fff" stroke="#e8c9cf" stroke-width="1.4"/>
    <text x="${x + 8}" y="${y + 16}" font-family="Plus Jakarta Sans" font-size="10.5" font-weight="700" fill="#a4505f">${t}</text>
    ${[34, 50].map((dy) => `<line x1="${x + 8}" x2="${x + w - 8}" y1="${y + dy}" y2="${y + dy}" stroke="#ead9d6" stroke-width="1"/>`).join("")}</g>`;
  const L = 'stroke="#d9b7bd" stroke-width="1.6" fill="none"';
  const gp = ["Kakek (dari ayah)", "Nenek (dari ayah)", "Kakek (dari ibu)", "Nenek (dari ibu)"];
  return `<svg viewBox="0 0 680 430" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto">
    ${gp.map((t, i) => box(8 + i * 168, 8, 160, t)).join("")}
    <path d="M88 74 v18 h168 v-18 M172 92 v20" ${L}/><path d="M424 74 v18 h168 v-18 M508 92 v20" ${L}/>
    ${box(92, 112, 160, "Ayah")}${box(428, 112, 160, "Ibu")}
    <path d="M172 178 v20 h336 v-20 M340 198 v20" ${L}/>
    <path d="M100 218 h480 M100 218 v18 M580 218 v18 M340 218 v18" ${L}/>
    ${box(20, 236, 160, "Saudara kandung")}${box(260, 236, 160, label)}${box(500, 236, 160, "Saudara kandung")}
    <text x="340" y="330" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="10" fill="#9a8a8f">Tulis penyakit yang pernah ada, sejak usia berapa, dan apakah orangnya masih hidup.</text>
    <text x="340" y="346" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="10" fill="#9a8a8f">Tambahkan paman, bibi, atau sepupu di kolom catatan bila ada penyakit yang berulang di keluarga.</text>
  </svg>`;
}
const condRow = (who) => table([{ h: "Kondisi yang ditanyakan", w: "36%" }, { h: "Ada di keluarga", w: "14%", cb: true }, { h: "Siapa (hubungan) dan catatan", w: "50%" }],
  ["Thalasemia atau pembawa sifat thalasemia", "Hemofilia (gangguan pembekuan darah)", "Diabetes", "Hipertensi", "Penyakit jantung", "Kanker (jenisnya)", "Gangguan kesehatan jiwa", "Lainnya: ……………………"].map((c) => [c, CB, ""]), { cls: who });
const pohon = {
  id: "pohon-kesehatan",
  file: "BrideKit-Pohon-Kesehatan-Keluarga",
  html: () => `
${head({ title: "Pohon Kesehatan Keluarga", art: "tree", tone: "sage", lead: "Tanyakan kepada orang tua dan kakek-nenek penyakit apa saja yang pernah ada di keluarga. Ajak calon suami melakukan hal yang sama, lalu bawa catatan ini saat pemeriksaan pranikah.", ref: "Bab 4.4" })}
${sec("Keluargaku", tree("Aku"), { keep: true })}
${sec("Kondisi yang perlu ditanyakan", condRow(""), { keep: true })}
<div class="pb"></div>
${sec("Keluarga calon suami", tree("Calon suami"), { keep: true })}
${sec("Kondisi yang perlu ditanyakan", condRow(""), { keep: true })}
${note("<p><b>Kecenderungan bukan kepastian.</b> Riwayat keluarga hanya memberi tahu kalian untuk lebih waspada dan menjaga gaya hidup sejak dini. Pembawa sifat thalasemia juga bukan orang sakit. Kalau kalian berdua pembawa sifat, atau ada riwayat penyakit keturunan yang serius, mintalah rujukan untuk konseling genetik.</p>")}`,
};

/* ======================================================================
 * 9. CHECKLIST DOKUMEN KUA — Bab 7 (PMA 30/2024) + minibook Bagian 5
 * ==================================================================== */
const COLS_KUA = [{ h: "Dokumen", w: "52%" }, { h: "Calon istri", w: "12%", cb: true }, { h: "Calon suami", w: "12%", cb: true }, { h: "Catatan", w: "24%" }];
const kua = {
  id: "checklist-kua",
  file: "BrideKit-Checklist-Dokumen-KUA",
  html: () => `
${head({ title: "Checklist Dokumen KUA", art: "beads", tone: "gold", lead: "Setiap surat adalah satu manik. Kumpulkan semua manik sejak awal, dan rangkai sesuai urutannya. Saran Ummi: mulai **dua sampai tiga bulan sebelum akad.**", ref: "Bab 7 · minibook Untuk Calon Suami, Bagian 5 · menurut PMA 30/2024" })}
${fields([["Tanggal akad:", "s"], ["KUA tempat akad:"], ["Batas daftar (H-10 hari kerja):", "s"], ["Tanggal pemeriksaan nikah:", "s"]])}
${sec("Manik pertama: cek kesamaan data", `${p("Bandingkan **nama, tanggal lahir, dan nama orang tua** di semua dokumen. Ejaannya harus sama persis, termasuk huruf dobel, spasi, dan gelar.", "small")}
${table([{ h: "Dokumen", w: "40%" }, { h: "Calon istri", w: "15%", cb: true }, { h: "Calon suami", w: "15%", cb: true }, { h: "Wali (ayah)", w: "15%", cb: true }, { h: "Beda ejaan?", w: "15%" }], [["KTP", CB, CB, CB, ""], ["Kartu Keluarga", CB, CB, CB, ""], ["Akta kelahiran", CB, CB, "", ""], ["Ijazah terakhir", CB, CB, "", ""]])}`, { keep: true })}
${sec("Dokumen dasar", table(COLS_KUA, [["Surat pengantar nikah dari desa/kelurahan (N1–N4), diawali pengantar RT dan RW", CB, CB, ""], ["Fotokopi akta kelahiran", CB, CB, ""], ["Fotokopi KTP", CB, CB, ""], ["Fotokopi Kartu Keluarga", CB, CB, ""], ["Surat keterangan sehat dari fasilitas kesehatan", CB, CB, ""], ["Persetujuan calon pengantin", CB, CB, ""], ["Surat rekomendasi nikah dari KUA domisili (bila akad di luar kecamatan tempat tinggal)", CB, CB, ""], ["Pas foto (ukuran & warna latar: tanyakan ke KUA)", CB, CB, ""], ["Sertifikat bimbingan perkawinan", CB, CB, ""]]), { keep: true })}
${sec("Untuk wali dan saksi", table([{ h: "Dokumen", w: "64%" }, { h: "Sudah", w: "12%", cb: true }, { h: "Catatan", w: "24%" }], [["Fotokopi KTP wali", CB, ""], ["Fotokopi buku nikah orang tua (untuk memeriksa data wali)", CB, ""], ["Fotokopi KTP saksi 1", CB, ""], ["Fotokopi KTP saksi 2", CB, ""]]), { keep: true })}
<div class="pb"></div>
${sec("Alur dari awal sampai buku nikah", table([{ h: "Langkah", w: "64%" }, { h: "Tanggal", w: "18%" }, { h: "Selesai", w: "18%", cb: true }], [
  ["1. Urus surat pengantar di kelurahan/desa masing-masing", "", CB], ["2. Minta surat rekomendasi dari KUA domisili (bila akad di kecamatan lain)", "", CB], ["3. Periksa kesehatan dan dapatkan surat keterangan sehat", "", CB], ["4. Daftarkan kehendak nikah di KUA tempat akad atau SIMKAH, **paling lambat 10 hari kerja sebelum akad**", "", CB], ["5. Ikuti bimbingan perkawinan dan simpan sertifikatnya", "", CB], ["6. Datang ke pemeriksaan nikah: calon suami, calon istri, dan wali wajib hadir. Bawa sertifikat bimwin", "", CB], ["7. Kehendak nikah diumumkan oleh KUA", "", CB], ["8. Akad nikah, pencatatan, dan menerima buku nikah", "", CB]]), { keep: true })}
<p class="small">Kalau saat pemeriksaan masih ada dokumen yang kurang, KUA memberi tahu secara tertulis. Kekurangan itu harus dilengkapi paling lambat satu hari kerja sebelum akad.</p>
${sec("Keadaan khusus", `${p("Centang yang berlaku, lalu siapkan dokumennya lebih awal.", "small")}${table([{ h: "Keadaan", w: "34%" }, { h: "Yang perlu disiapkan", w: "54%" }, { h: "Sudah", w: "12%", cb: true }], [
  ["Akad di luar kecamatan domisili", "Surat rekomendasi nikah dari KUA kecamatan tempat tinggal", CB],
  ["Daftar kurang dari 10 hari kerja", "Surat dispensasi dari camat, atau surat pernyataan pertanggungjawaban bermeterai beserta alasannya", CB],
  ["Belum berusia 21 tahun", "Izin tertulis dari orang tua atau wali", CB],
  ["Belum berusia 19 tahun", "Dispensasi kawin dari Pengadilan", CB],
  ["Janda atau duda", "Akta cerai dari Pengadilan Agama, atau akta kematian pasangan sebelumnya (perempuan: masa iddah sudah selesai)", CB],
  ["Wali hakim", "Datang ke KUA lebih awal dan ceritakan keadaanmu (mis. wali adhal ditetapkan Pengadilan; wali tidak diketahui: surat pernyataan bermeterai + dua saksi)", CB],
  ["Calon suami anggota TNI/Polri", "Surat izin dari atasan atau kesatuan. Mulai paling awal", CB],
  ["Calon suami tidak bisa hadir", "Surat kuasa / prosedur perwakilan bersama KUA. Wakil berusia minimal 21 tahun", CB],
  ["Calon suami WNA", "Surat keterangan tidak ada halangan menikah dari kedutaan (apostille bila berlaku), akta kelahiran, fotokopi paspor, data orang tua; terjemahan resmi", CB],
  ["Calon istri bercadar", "Sampaikan kepada petugas KUA sebelum jadwal pemeriksaan, tanyakan tata cara yang paling nyaman", CB]])}`, { keep: true })}
${note("<p>Kalau keadaanmu tidak ada di daftar ini, datanglah ke KUA, ceritakan dengan jujur, dan minta penjelasan tertulis tentang dokumen yang dibutuhkan. Ketentuan bisa berbeda antar-KUA.</p><p class='small'>Rujukan: PMA Nomor 30 Tahun 2024; UU Nomor 16 Tahun 2019.</p>")}`,
};

/* ======================================================================
 * 10. DAFTAR TAMU — Bab 9.4 & 6.5 (A4 mendatar)
 * ==================================================================== */
const COLS_TAMU = [{ h: "No", w: "4%" }, { h: "Nama tamu", w: "19%" }, { h: "Hubungan", w: "12%" }, { h: "Pihak<br>P / L / K", w: "8%" }, { h: "Lingkaran<br>1 / 2 / 3", w: "8%" }, { h: "Jumlah orang", w: "7%" }, { h: "Bentuk<br>cetak / digital", w: "9%" }, { h: "Terkirim", w: "6%", cb: true }, { h: "Konfirmasi<br>hadir / tidak / belum", w: "11%" }, { h: "Catatan khusus", w: "16%" }];
const tamuRows = (from, n) => Array.from({ length: n }, (_, i) => [String(from + i), "", "", "", "", "", "", CB, "", ""]);
const tamu = {
  id: "daftar-tamu",
  file: "BrideKit-Daftar-Tamu",
  landscape: true,
  html: () => `
${head({ title: "Daftar Tamu", art: "envelope", tone: "rose", lead: "Satu daftar induk untuk semua pihak, supaya tidak tersebar di catatan ponsel ibu, chat keluarga, dan kertas di laci ayah.", ref: "Bab 9.4 dan 6.5" })}
<div class="three">
  <div class="box"><h3>Kuota tamu</h3>${fields([["P · Keluarga perempuan:", "l"], ["L · Keluarga laki-laki:", "l"], ["K · Kami berdua:", "l"], ["Total (kapasitas tempat):", "l"]])}</div>
  <div class="box"><h3>Tiga lingkaran</h3>${ul(["**1** Keluarga dan sahabat yang pasti diundang", "**2** Kenalan yang sebaiknya diundang", "**3** Diundang karena sungkan: lingkaran yang paling bisa dikurangi"])}</div>
  <div class="box"><h3>Konfirmasi kehadiran</h3>${fields([["Batas konfirmasi:", "l"]])}<p class="small">Setelah lewat, minta satu orang di tiap keluarga menelepon tamu yang belum menjawab. Telepon singkat sering lebih efektif daripada formulir RSVP.</p></div>
</div>
${table(COLS_TAMU, tamuRows(1, 8))}
<div class="pb"></div>${table(COLS_TAMU, tamuRows(9, 17))}
<div class="pb"></div>${table(COLS_TAMU, tamuRows(26, 17))}
<div class="pb"></div>
${sec("Rekap untuk katering", table([{ h: "Pihak", w: "28%" }, { h: "Diundang (orang)", w: "18%" }, { h: "Konfirmasi hadir", w: "18%" }, { h: "Belum menjawab", w: "18%" }, { h: "Tidak hadir", w: "18%" }], [["P · Keluarga perempuan", "", "", "", ""], ["L · Keluarga laki-laki", "", "", "", ""], ["K · Kami berdua", "", "", "", ""]], { total: ["Total", "", "", "", ""] }), { keep: true })}
${note("<p>Tidak semua orang yang diundang akan datang, dan sebagian datang membawa keluarga. Diskusikan dengan katering cara menghitung jumlah porsi. Kalau acara hanya untuk tamu yang namanya tertulis, misalnya tanpa anak-anak, tuliskan dengan sopan di undangan.</p><p class='small'>Butuh lebih banyak baris? Cetak ulang halaman 2–3.</p>")}`,
};

/* ======================================================================
 * MINIBOOK UNTUK CALON SUAMI (tema biru dongker & pasir)
 * ==================================================================== */
const KS = "Untuk Calon Suami · Teman Ummi";

// 11. LEMBAR HITUNG KESIAPAN — Bagian 1.2, 4.4, 6.2 + Bab 6.3, 6.6
const COLS_HK = [{ h: "Pos", w: "52%" }, { h: "Jumlah (Rp)", w: "22%" }, { h: "Catatan", w: "26%" }];
const hitung = {
  id: "hitung-kesiapan",
  file: "UntukCalonSuami-Lembar-Hitung-Kesiapan",
  theme: "suami",
  html: () => `
${head({ kicker: KS, title: "Lembar Hitung Kesiapan", icon: "coins", lead: "Mahar, seserahan, biaya adat, biaya KUA, nafkah bulan pertama, dan dana darurat. Lembar ini menunjukkan sisa atau kekuranganmu. Isi berdua dengan calon istrimu.", ref: "Bagian 1.2 dan 4 · Bride Kit Bab 6" })}
${sec("Penghasilan dan tanggungan", table([{ h: "", w: "52%" }, { h: "Jumlah per bulan (Rp)", w: "22%" }, { h: "Catatan / kapan lunas", w: "26%" }], [["Penghasilan bersih", "", ""], ["Cicilan atau utang yang berjalan", "", ""], ["", "", ""], ["Tanggungan keluarga (orang tua, adik)", "", ""]]), { keep: true, sub: "angka jujur lebih menenangkan daripada janji besar" })}
${sec("A. Yang sudah ada", table(COLS_HK, [["Tabungan yang bisa dipakai untuk menikah", "", ""], ["Bantuan keluarga (bila ada)", "", ""], ["Lainnya: ……………………", "", ""]], { total: ["Total A", "", ""] }), { keep: true })}
${sec("B. Biaya menuju akad", table(COLS_HK, [["Mahar (milik penuh istri: ringan bagimu, bermakna baginya)", "", ""], ["Seserahan (sepakati jumlah nampan)", "", ""], ["Biaya adat: uang panai / jujuran / sinamot (bila ada)", "", ""], ["Acara lamaran", "", ""], ["Biaya KUA (gratis di kantor KUA pada jam kerja, atau Rp600.000)", "", ""], ["Lainnya bagianmu: ……………………", "", ""]], { total: ["Total B", "", ""] }), { keep: true })}
${sec("C. Setelah akad", `${table(COLS_HK, [G("Anggaran bulan pertama"), ["Tabungan dan dana darurat (diisi lebih dulu)", "", ""], ["Kebutuhan pokok", "", ""], ["Tempat tinggal", "", ""], ["Cicilan", "", ""], ["Sedekah dan bantuan orang tua", "", ""], ["Uang saku masing-masing", "", ""], ["Hiburan", "", ""],
  G("Dana darurat awal"), ["Tujuan: ± 6 × pengeluaran bulanan. Mulai dari 1–2 bulan pun tidak apa-apa", "", ""]], { total: ["Total C", "", ""] })}`, { keep: true })}
${sec("D. Hasilnya", `<div class="box" style="background:var(--blush);border:0">
  <p style="font-size:11pt;margin:1mm 0 3mm"><b>A − (B + C) = Rp ………………………………</b></p>
  <div class="two"><div>${check(["**Sisa.** Alhamdulillah. Masukkan ke dana darurat."])}</div><div>${check(["**Kurang.** Pilih langkah di bawah, bukan utang."])}</div></div>
</div>`, { keep: true })}
${sec("Kalau kurang: langkah yang bisa diambil", check(["**Cari tahu kisaran** mahar, seserahan, dan biaya adat sebelum lamaran resmi, lewat calon istrimu atau perantara", "**Jujur kepada calon istrimu** tentang batas kemampuanmu. Kalimat dari anak perempuan sendiri sering lebih didengar orang tuanya", "**Pakai perantara yang dihormati** untuk mencari jalan tengah tanpa ada yang kehilangan muka", "**Ajak melihat rencana pesta.** Pesta yang lebih sederhana bisa menurunkan angka yang dibutuhkan", "**Jangan berutang, apalagi pinjol atau paylater.** Utang pernikahan menjadi beban kalian berdua sejak bulan pertama"]), { keep: true })}
<div class="pb"></div>
${sec("Cek kesiapanmu dari empat sisi", table([{ h: "Sisi", w: "14%" }, { h: "Pertanyaan untuk dirimu", w: "50%" }, { h: "Sudah", w: "9%", cb: true }, { h: "Yang perlu dibenahi", w: "27%" }], [["Ibadah", "Apakah shalat wajibku sudah terjaga? Apakah aku paham dasar-dasar fikih rumah tangga?", CB, ""], ["Keuangan", "Apakah penghasilanku cukup untuk kebutuhan pokok berdua? Apakah aku punya utang yang belum jelas pelunasannya?", CB, ""], ["Emosi", "Bagaimana caraku saat marah? Apakah aku bisa meminta maaf lebih dulu?", CB, ""], ["Keluarga", "Apakah orang tuaku sudah setuju dan ikut mendukung?", CB, ""]], { tall: true }), { keep: true })}
${note(`<p>"Dik, gaji Abang sekarang segini. Cicilan Abang tinggal ini. Abang mau kita mulai dari yang sederhana dulu, tanpa utang. Menurutmu gimana?"</p>`, "Kalimat yang bisa kamu ucapkan")}`,
};

// 12. TRACKER 30 HARI LATIHAN IMAM — Bagian 1.3
const tracker = {
  id: "tracker-imam",
  file: "UntukCalonSuami-Tracker-30-Hari-Latihan-Imam",
  theme: "suami",
  html: () => `
${head({ kicker: KS, title: "Tracker 30 Hari Latihan Imam", icon: "target", lead: "Sulit mengajak istri shalat Subuh tepat waktu kalau kamu sendiri masih sering kesiangan. Pilih satu kebiasaan dan jaga selama 30 hari.", ref: "Bagian 1.3: Menjadi imam sejak sebelum akad" })}
${sec("Kebiasaan yang kupilih", `${check(["Shalat berjamaah di masjid (…………)", "Membaca satu halaman Al-Qur'an setiap hari", "Dzikir pagi dan petang", "Lainnya: ……………………………………"], { cols: true })}${fields([["Mulai tanggal:", "s"], ["Teman yang mendoakan:", "s"]])}`, { keep: true })}
<div class="grid30">${Array.from({ length: 30 }, (_, i) => `<div class="day"><span class="n">${i + 1}</span><span class="dd">tgl ……</span><span class="ok"></span></div>`).join("")}</div>
${sec("Catatan tiap pekan", `<div class="two">${[1, 2, 3, 4].map((w) => `<div class="box"><h3>Pekan ${w}</h3>${lines(2, "tight")}</div>`).join("")}</div>`, { keep: true })}
${note(`<p>"Wahai orang-orang yang beriman, peliharalah dirimu dan keluargamu dari api neraka" (QS At-Tahrim: 6). Perhatikan urutannya: dirimu dulu, baru keluargamu.</p><p><b>Kalimat yang bisa kamu ucapkan:</b> "Dik, Abang lagi latihan shalat Subuh di masjid 30 hari. Doakan Abang istiqamah, ya. Kamu mau ikut target juga?"</p>`)}`,
  css: `.grid30{display:grid;grid-template-columns:repeat(6,1fr);gap:2.4mm;margin:0 0 5mm}
.day{border:.9pt solid var(--line);border-radius:2.4mm;height:17mm;padding:1.6mm 2mm;position:relative;break-inside:avoid}
.day .n{font:600 13pt/1 Fraunces,Georgia,serif;color:var(--accd)}.day .dd{display:block;font-size:6.8pt;color:var(--muted);margin-top:1mm}
.day .ok{position:absolute;right:2mm;bottom:2mm;width:5.4mm;height:5.4mm;border:1.1pt solid var(--acc);border-radius:50%}`,
};

// 13. KARTU LATIHAN QABUL — Bagian 5.2
const card = () => `<div class="qcard">
  <div class="qf">
    <p class="qk">Kartu Latihan Qabul</p>
    <p class="qs">"Saya terima nikah dan kawinnya</p>
    <p class="qline"><i></i></p>
    <p class="qs">binti <span class="qline in"><i></i></span></p>
    <p class="qs">dengan mas kawin <span class="qline in"><i></i></span></p>
    <p class="qline"><i></i></p>
    <p class="qs">dibayar tunai."</p>
  </div>
  <div class="qb">
    <p class="qk">Cara berlatih</p>
    <ol><li><b>Ucapkan dengan suara keras</b>, beberapa kali sehari.</li><li><b>Latih dengan jabat tangan</b>, ada yang berperan sebagai wali.</li><li><b>Tunggu ijab selesai.</b> Tarik napas pendek, lalu jawab.</li><li><b>Atur ritme:</b> nama dan binti — lalu — mas kawin, dibayar tunai.</li><li><b>Rekam dirimu</b>, dengarkan nama yang sering terselip.</li></ol>
    <p class="qn">Nama sesuai dokumen, bukan panggilan. Mahar persis seperti di berkas.</p>
  </div>
</div>`;
const qabul = {
  id: "kartu-qabul",
  file: "UntukCalonSuami-Kartu-Latihan-Qabul",
  theme: "suami",
  html: () => `
${head({ kicker: KS, title: "Kartu Latihan Qabul", icon: "speak", lead: "Kalimat kabul hanya satu tarikan napas. Obat gugupnya hanya satu: latihan. Gunting di garis putus-putus, lipat di tengah, lalu bawa kartunya ke mana-mana selama seminggu terakhir.", ref: "Bagian 5.2: Latihan qabul" })}
<div class="cards">${card()}${card()}${card()}</div>
<div class="pb"></div>
${sec("Yang harus kamu hafal persis", table([{ h: "", w: "34%" }, { h: "Tulis persis seperti di dokumen", w: "66%" }], [["Nama lengkap calon istri", ""], ["Nama lengkap ayahnya (setelah \"binti\")", ""], ["Mahar, persis seperti yang disepakati dan tertulis di berkas", ""], ["Redaksi dan bahasa yang dipakai penghulu (Indonesia / Arab)", ""]], { tall: true }), { keep: true })}
${sec("Atur ritme: dua bagian", `<div class="box" style="background:var(--blush);border:0"><p style="font-size:10.5pt;margin:0 0 2mm">① "Saya terima nikah dan kawinnya <b>[nama]</b> binti <b>[nama ayah]</b>" —</p><p style="font-size:10.5pt;margin:0">② "dengan mas kawin <b>[mahar]</b>, dibayar tunai."</p></div>
<p class="small" style="margin-top:2mm">Versi bahasa Arab: <i>Qabiltu nikāha-hā wa tazwīja-hā bil-mahril madzkūr, ḥālan.</i> Tanyakan kepada penghulu bahasa dan redaksi mana yang akan dipakai, lalu latih yang itu saja.</p>`, { keep: true })}
${sec("Catatan latihan pekan terakhir", table([{ h: "Hari", w: "16%" }, { h: "Suara keras", w: "14%", cb: true }, { h: "Dengan jabat tangan", w: "17%", cb: true }, { h: "Direkam & didengar", w: "17%", cb: true }, { h: "Yang masih terselip", w: "36%" }], ["H-7", "H-6", "H-5", "H-4", "H-3", "H-2", "H-1"].map((d) => [d, CB, CB, CB, ""])), { keep: true })}
${note("<p><b>Kalau terbata-bata</b>, penghulu akan meminta kalian mengulang ijab dan kabul. Itu hal biasa, dan tamu pun maklum. Senyum, tarik napas, dan ulangi dengan tenang. Calon istrimu tidak akan mengingat berapa kali kamu mengulang. Ia akan mengingat suaramu saat akhirnya kalimat itu selesai.</p>")}`,
  css: `.cards{display:flex;flex-direction:column;gap:5mm;align-items:center}
.qcard{display:flex;width:172mm;height:55mm;border:1pt dashed var(--muted);break-inside:avoid}
.qf,.qb{width:86mm;padding:4mm 5mm;position:relative}
.qf{border-right:1pt dotted var(--acc);background:var(--accs)}
.qk{margin:0 0 2mm;font:700 7pt "Plus Jakarta Sans";letter-spacing:.12em;text-transform:uppercase;color:var(--accd)}
.qs{margin:0 0 1.4mm;font:600 9.4pt/1.3 Fraunces,Georgia,serif;display:flex;gap:1.5mm;align-items:flex-end}
.qline{margin:0 0 1.6mm;display:flex}.qline i{flex:1;border-bottom:.8pt solid var(--accd);height:4.6mm}
.qline.in{flex:1;margin:0}
.qb ol{margin:0;padding-left:4mm;font-size:7.4pt;line-height:1.35}.qb li{margin-bottom:.5mm}
.qn{position:absolute;left:5mm;right:5mm;bottom:3mm;margin:0;font-size:6.8pt;color:var(--muted)}`,
};

/* ======================================================================
 * 14. DOA-DOA PILIHAN (TEKS ARAB LENGKAP) — Bab 2.5, 9.3, 10.5, 11 · minibook 1.4, 5.3, 6, Penutup
 * Arti doa diambil persis dari naskah. Teks Arab = DRAF, wajib ditinjau ustadz sebelum terbit
 * (lihat catatan penulis di Bab 10 dan Bab 11). Setelah ditinjau: hapus `draft` di bawah.
 * ==================================================================== */
function doa(o) {
  return `<div class="doa">
    <div class="dh"><h3>${md(o.title)}</h3><span class="hafal">${CB} sudah hafal</span></div>
    ${o.when ? `<p class="when">${md(o.when)}</p>` : ""}
    <p class="ar" lang="ar" dir="rtl">${esc(o.ar)}</p>
    <p class="lat">${md(o.lat)}</p>
    <p class="arti">"${md(o.arti)}"</p>
    <p class="src">${md(o.src)}</p>
    ${o.note ? `<p class="dn">${md(o.note)}</p>` : ""}
  </div>`;
}
const doaDoa = {
  id: "doa-istikharah",
  file: "BrideKit-Doa-Doa-Pilihan",
  draft: "DRAF · teks Arab, transliterasi, dan terjemahan doa istikharah serta QS Ar-Rum: 21 menunggu tinjauan ustadz. Jangan dibagikan sebelum ditinjau.",
  html: () => `
${head({ title: "Doa-Doa Pilihan", art: "lantern", tone: "gold", lead: "Doa-doa yang disebut di dalam buku, lengkap dengan teks Arab. Baca setelah shalat, di sepertiga malam, atau di sela-sela antrean fitting baju. Tidak perlu menunggu momen khusus.", ref: "Bab 2.5, 10.5, dan 11 · minibook Untuk Calon Suami" })}
${sec("Masa persiapan", [
  doa({ title: "Saat memikirkan masa depan bersamanya", when: "Manis sekali kalau dibaca berdua, dan terus dibaca sampai kalian beruban nanti.", ar: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا", lat: "*Rabbanā hab lanā min azwājinā wa dzurriyyātinā qurrata a'yun, waj'alnā lil-muttaqīna imāmā.*", arti: "Ya Tuhan kami, anugerahkanlah kepada kami pasangan dan keturunan sebagai penyejuk hati kami, dan jadikanlah kami pemimpin bagi orang-orang yang bertakwa.", src: "QS Al-Furqan: 74" }),
  doa({ title: "Saat merasa butuh pertolongan", when: "Doa Nabi Musa saat sendirian, lelah, dan jauh dari kampung halaman.", ar: "رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ", lat: "*Rabbi innī limā anzalta ilayya min khairin faqīr.*", arti: "Ya Tuhanku, sesungguhnya aku sangat membutuhkan kebaikan apa pun yang Engkau turunkan kepadaku.", src: "QS Al-Qashash: 24" }),
  doa({ title: "Saat gugup", when: "Sebelum bertemu calon mertua, sebelum acara lamaran, sebelum membicarakan hal sensitif, atau sesaat sebelum akad.", ar: "رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي ۝ يَفْقَهُوا قَوْلِي", lat: "*Rabbisyrah lī shadrī, wa yassir lī amrī, wahlul 'uqdatam min lisānī, yafqahū qaulī.*", arti: "Ya Tuhanku, lapangkanlah dadaku, mudahkanlah urusanku, dan lepaskanlah kekakuan dari lidahku, agar mereka memahami perkataanku.", src: "QS Thaha: 25–28" }),
].join(""))}
${sec("Saat hati masih bimbang: doa istikharah", `
${p("Shalat istikharah dua rakaat, lalu baca doa ini. Pada kalimat *hādzal-amra* (\"urusan ini\"), sebutkan urusanmu di dalam hati, misalnya \"pernikahanku dengan [nama]\". Istikharah tidak harus menunggu mimpi. Setelah berdoa, melangkahlah, sambil perhatikan apakah jalannya terasa dimudahkan atau justru terus tersendat.", "small")}
${doa({ title: "Doa istikharah", ar: "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ، وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ، وَتَعْلَمُ وَلَا أَعْلَمُ، وَأَنْتَ عَلَّامُ الْغُيُوبِ. اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي، فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي، ثُمَّ بَارِكْ لِي فِيهِ. وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي، فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ، وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ، ثُمَّ أَرْضِنِي بِهِ", lat: "*Allāhumma innī astakhīruka bi'ilmika, wa astaqdiruka biqudratika, wa as'aluka min fadhlikal-'azhīm. Fa innaka taqdiru wa lā aqdiru, wa ta'lamu wa lā a'lamu, wa anta 'allāmul-ghuyūb. Allāhumma in kunta ta'lamu anna hādzal-amra khairun lī fī dīnī wa ma'āsyī wa 'āqibati amrī, faqdurhu lī wa yassirhu lī, tsumma bārik lī fīh. Wa in kunta ta'lamu anna hādzal-amra syarrun lī fī dīnī wa ma'āsyī wa 'āqibati amrī, fashrifhu 'annī washrifnī 'anhu, waqdur liyal-khaira haitsu kān, tsumma ardhinī bih.*", arti: "Ya Allah, aku memohon pilihan kepada-Mu dengan ilmu-Mu, memohon kekuatan dengan kuasa-Mu, dan memohon kepada-Mu sebagian karunia-Mu yang agung. Sesungguhnya Engkau Mahakuasa sedangkan aku tidak kuasa, Engkau Maha Mengetahui sedangkan aku tidak mengetahui, dan Engkaulah Yang Maha Mengetahui perkara gaib. Ya Allah, jika Engkau mengetahui bahwa urusan ini baik bagiku dalam agamaku, kehidupanku, dan akhir urusanku, maka takdirkanlah ia untukku, mudahkanlah, lalu berkahilah aku di dalamnya. Dan jika Engkau mengetahui bahwa urusan ini buruk bagiku dalam agamaku, kehidupanku, dan akhir urusanku, maka jauhkanlah ia dariku dan jauhkanlah aku darinya, takdirkanlah kebaikan untukku di mana pun ia berada, kemudian jadikanlah aku ridha dengannya.", src: "HR Bukhari" })}`)}
${sec("Hari akad", doa({ title: "Doa untuk pengantin", when: "Doa yang akan sering kamu dengar dari tamu. Aminkan dengan sepenuh hati, lalu suatu hari ucapkan untuk adik, sahabat, atau anakmu sendiri.", ar: "بَارَكَ اللَّهُ لَكَ، وَبَارَكَ عَلَيْكَ، وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ", lat: "*Bārakallāhu laka wa bāraka 'alaika wa jama'a bainakumā fī khair.*", arti: "Semoga Allah memberkahimu, melimpahkan keberkahan atasmu, dan mengumpulkan kalian berdua dalam kebaikan.", src: "HR Abu Dawud dan Tirmidzi", note: "Untuk pengantin perempuan: بَارَكَ اللَّهُ لَكِ وَبَارَكَ عَلَيْكِ · *bārakallāhu laki wa bāraka 'alaiki*." }))}
${sec("Malam pertama", [
  doa({ title: "Saat suami meletakkan tangan di ubun-ubun istri", ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا جَبَلْتَهَا عَلَيْهِ، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا جَبَلْتَهَا عَلَيْهِ", lat: "*Allāhumma innī as'aluka khairahā wa khaira mā jabaltahā 'alaih, wa a'ūdzu bika min syarrihā wa syarri mā jabaltahā 'alaih.*", arti: "Ya Allah, aku memohon kepada-Mu kebaikannya dan kebaikan watak yang Engkau ciptakan padanya, dan aku berlindung kepada-Mu dari keburukannya dan keburukan watak yang Engkau ciptakan padanya.", src: "HR Abu Dawud" }),
  doa({ title: "Sebelum berhubungan", ar: "بِسْمِ اللَّهِ، اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ، وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا", lat: "*Bismillāh, Allāhumma jannibnasy-syaithāna wa jannibisy-syaithāna mā razaqtanā.*", arti: "Dengan nama Allah. Ya Allah, jauhkanlah kami dari setan dan jauhkanlah setan dari apa yang Engkau karuniakan kepada kami.", src: "HR Bukhari dan Muslim" }),
].join(""), { sub: "Bab 11 · minibook Bagian 6" })}
${sec("Ayat yang sering dicantumkan di undangan", doa({ title: "QS Ar-Rum: 21", when: "Untuk undangan cetak, sebagian keluarga memilih hanya menuliskan terjemahannya (Bab 9.3).", ar: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِقَوْمٍ يَتَفَكَّرُونَ", lat: "*Wa min āyātihī an khalaqa lakum min anfusikum azwājal litaskunū ilaihā wa ja'ala bainakum mawaddataw wa rahmah, inna fī dzālika la'āyātil liqaumiy yatafakkarūn.*", arti: "Di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berpikir.", src: "QS Ar-Rum: 21" }))}
<p class="end">Doa itulah bensinnya, Dik. Kita boleh berusaha sekuat tenaga, tapi yang menggerakkan semuanya tetap Allah. 🤍</p>`,
  css: `.doa{border:.8pt solid var(--line);border-radius:3mm;padding:3.4mm 4.4mm;margin:0 0 3.6mm;break-inside:avoid}
.doa .dh{display:flex;justify-content:space-between;align-items:baseline;gap:4mm}.doa h3{margin:0;font:600 11.5pt/1.25 Fraunces,Georgia,serif;color:var(--accd)}
.hafal{font-size:7.6pt;color:var(--muted);white-space:nowrap}.hafal .cb{width:3mm;height:3mm;margin-right:1mm}
.when{margin:1mm 0 0;font-size:8.4pt;color:var(--soft)}
.ar{font:400 19pt/2.05 Amiri,"Scheherazade New","Noto Naskh Arabic",serif;text-align:right;margin:2.4mm 0 1.6mm;color:var(--ink)}
.lat{margin:0 0 1.4mm;color:var(--accd);font-size:9.2pt}
.arti{margin:0 0 1.2mm;font-size:9.2pt}
.src{margin:0;font:700 7.4pt "Plus Jakarta Sans";letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.dn{margin:1.6mm 0 0;font-size:8.4pt;color:var(--soft);border-top:.6pt dashed var(--line);padding-top:1.6mm}`,
};

/* ======================================================================
 * 15. NASKAH BICARA — minibook Untuk Calon Suami, Bagian 4 (+ Bab 2.4, 6.4, 10.2)
 * Naskah tidak memuat teksnya: ini DRAF Ummi, perlu disesuaikan dengan adat dan ditinjau
 * (tokoh adat/ustadz) sebelum terbit. Setelah ditinjau: hapus `draft` di bawah.
 * ==================================================================== */
const say = (lines) => `<div class="say">${lines.map((l) => (l.startsWith("~") ? `<p class="cue">${md(l.slice(1))}</p>` : `<p>${md(l)}</p>`)).join("")}</div>`;
const SALAM = "*Bismillāhirrahmānirrahīm. Assalāmu'alaikum warahmatullāhi wabarakātuh.*";
const PENUTUP = "*Wabillāhit taufīq wal hidāyah. Wassalāmu'alaikum warahmatullāhi wabarakātuh.*";
const bicara = {
  id: "naskah-bicara",
  file: "UntukCalonSuami-Naskah-Bicara",
  theme: "suami",
  draft: "DRAF · contoh kalimat ini disusun Ummi dan perlu disesuaikan dengan adat keluarga serta ditinjau sebelum terbit.",
  html: () => `
${head({ kicker: KS, title: "Naskah Bicara", icon: "voice", lead: "Contoh kalimat lamaran dan kata sambutan keluarga. Ini kerangka, bukan hafalan: ganti kata-katanya dengan bahasa keluargamu sendiri, dan isi bagian dalam kurung siku.", ref: "Bagian 4: Menjadi Jembatan Dua Keluarga" })}
${note(ul(["**Tanyakan adatnya dulu.** Di banyak daerah, lamaran disampaikan oleh juru bicara keluarga atau tetua, lengkap dengan urutan dan bahasa daerahnya. Tanyakan kepada calon istrimu dan orang tuamu.", "**Pendek lebih baik.** Sambutan yang singkat dan tulus lebih diingat daripada yang panjang.", "**Angka bukan untuk hari lamaran.** Kisaran mahar, seserahan, dan biaya adat sebaiknya sudah diketahui sebelum lamaran resmi, bukan saat keluarga sudah duduk berhadapan.", "**Baca doa Nabi Musa sebelum berbicara:** *Rabbisyrah lī shadrī, wa yassir lī amrī, wahlul 'uqdatam min lisānī, yafqahū qaulī* (QS Thaha: 25–28)."]), "Sebelum memakai naskah ini")}
${sec("1. Menyampaikan niat kepada ayahnya", `${p("Diucapkan sendiri, saat berkunjung sebelum lamaran resmi.", "small")}${say(["\"Pak, saya serius ingin menikahi putri Bapak. Saya tahu saya belum sempurna. Saya ingin belajar dari Bapak, bagaimana menjaga dia seperti Bapak menjaganya selama ini.\"", "~Lanjutkan dengan rencanamu: pekerjaan, rencana tempat tinggal, dan kapan keluargamu siap datang melamar. Lalu minta nasihat beliau."])}`, { keep: true })}
${sec("2. Lamaran: juru bicara keluarga laki-laki", say([SALAM,
  "Alhamdulillāh, segala puji bagi Allah yang telah mempertemukan kita dalam suasana penuh kekeluargaan ini. Shalawat dan salam semoga tercurah kepada Nabi Muhammad ﷺ.",
  "Yang kami hormati Bapak **[nama ayah calon istri]** dan Ibu **[nama ibu]**, beserta keluarga besar.",
  "Perkenankan saya, **[nama juru bicara]**, **[hubungan, mis. paman]** dari **[nama calon suami]**, mewakili keluarga untuk menyampaikan maksud kedatangan kami. Terlebih dahulu kami berterima kasih atas sambutan yang begitu hangat.",
  "Bapak dan Ibu, kami datang membawa niat yang baik. Putra kami, **[nama calon suami]** bin **[nama ayahnya]**, telah mengenal putri Bapak dan Ibu dengan cara yang baik, dan ingin membangun rumah tangga bersamanya dengan niat ibadah. Maka dengan segala kerendahan hati, kami datang untuk melamar **[nama calon istri]** binti **[nama ayahnya]** untuk putra kami.",
  "Kami menyadari putra kami masih memiliki banyak kekurangan. Namun ia bersungguh-sungguh untuk belajar menjadi suami yang bertanggung jawab, dan kami sekeluarga siap mendampinginya.",
  "~Bila membawa bingkisan atau cincin (tradisi, bukan syarat agama):",
  "Sebagai tanda kesungguhan, kami membawa sedikit bingkisan. Mohon diterima dengan lapang hati.",
  "Kami menantikan jawaban Bapak, Ibu, dan tentu saja **[nama calon istri]** sendiri. Apa pun jawabannya, kami terima dengan baik. Mohon maaf atas segala kekurangan kata dan sikap kami.",
  PENUTUP]))}
${sec("3. Jawaban keluarga perempuan", `
<h3>Bila menerima</h3>${say([SALAM, "Terima kasih atas kedatangan dan niat yang mulia ini. Karena yang akan menjalani adalah putri kami, izinkan kami menanyakan langsung kepadanya.",
  "~Ayah bertanya kepada putrinya, dan ia menyampaikan jawabannya.",
  "Alhamdulillāh, putri kami menerima. Dengan memohon ridha Allah, kami sekeluarga menerima lamaran **[nama calon suami]** untuk putri kami, **[nama calon istri]**. Selanjutnya, mari kita musyawarahkan bersama rencana akad dan hal-hal yang perlu disiapkan.", PENUTUP])}
<h3>Bila perlu waktu</h3>${say(["Kami sangat menghargai niat baik ini. Karena ini keputusan besar bagi putri kami, izinkan kami bermusyawarah dan shalat istikharah terlebih dahulu. Insya Allah jawabannya kami sampaikan dalam **[waktu]** melalui **[perantara]**."])}
<h3>Bila tidak dilanjutkan: kalimat untuk pihak laki-laki</h3>${say(["\"Kami menghormati keputusan Bapak dan Ibu. Semoga Allah memberikan yang terbaik untuk putri Bapak dan Ibu, dan untuk putra kami. Insya Allah silaturahmi kita tetap terjaga.\"", "~Apa yang sudah diceritakan selama proses tetap menjadi amanah. Jaga rahasianya."])}`)}
${sec("4. Setelah lamaran diterima: yang dimusyawarahkan", check(["Tanggal dan tempat akad, serta rencana resepsi bila ada", "Mahar: bentuk dan jumlahnya, ditulis persis untuk berkas dan kalimat kabul", "Seserahan: jumlah nampan dan batas nilainya", "Biaya adat (uang panai, jujuran, sinamot, dll.), bila dijalankan", "Skala acara dan siapa menanggung apa", "Siapa penghubung dari masing-masing keluarga"]), { keep: true })}
${sec("5. Sambutan keluarga laki-laki di hari akad atau resepsi", say([SALAM,
  "Yang kami hormati Bapak **[nama]** dan Ibu **[nama]**, keluarga besar, serta para tamu undangan.",
  "Alhamdulillāh, hari ini **[nama suami]** dan **[nama istri]** telah sah menjadi suami istri. Atas nama keluarga besar **[nama suami]**, kami mengucapkan terima kasih kepada Bapak dan Ibu yang telah mempercayakan putri tercinta kepada putra kami. Kami menerima **[nama istri]** sebagai anak kami sendiri.",
  "Terima kasih pula kepada keluarga, panitia, dan para tamu yang telah hadir dan mendoakan. Mohon doakan agar keduanya menjadi keluarga yang sakinah, mawaddah, wa rahmah. Mohon maaf atas segala kekurangan kami.",
  "Semoga Allah memberkahi keduanya, melimpahkan keberkahan atas keduanya, dan mengumpulkan keduanya dalam kebaikan.", PENUTUP]), { keep: true })}
${sec("6. Sambutan tuan rumah (keluarga perempuan)", say([SALAM,
  "Yang kami hormati keluarga besar **[nama suami]**, para sesepuh, dan para tamu undangan.",
  "Kami sekeluarga mengucapkan terima kasih atas kehadiran dan doa Bapak, Ibu, dan Saudara sekalian. Hari ini kami melepas putri kami, **[nama istri]**, untuk memulai rumah tangga bersama **[nama suami]**. Kepada **[nama suami]**: kami titipkan putri kami. Jagalah ia dengan baik, sebagaimana kami menjaganya selama ini.",
  "Silakan menikmati hidangan yang tersedia. Mohon maaf apabila ada penyambutan yang kurang berkenan.", PENUTUP]), { keep: true })}
${sec("7. Dari kamu sendiri, setelah kabul", `${say(["~Kepada ayah dan ibu mertua, sambil mencium tangan mereka:", "\"Pak, Bu, terima kasih sudah mempercayakan **[nama istri]** kepada saya. Doakan saya bisa menjaganya.\"", "~Kepada istrimu, di menit-menit berdua:", "\"Alhamdulillah, Dik. Sekarang kamu istri Abang. Terima kasih sudah mau. Abang akan berusaha menjaga kamu sebaik-baiknya.\""])}`, { keep: true })}
<p class="end">Kalimat yang tulus tidak perlu indah. Cukup jujur, singkat, dan diucapkan dengan hormat. 🤍</p>`,
  css: `.say{border-left:2.2pt solid var(--acc);background:var(--blush);border-radius:0 3mm 3mm 0;padding:3mm 4.4mm;margin:0 0 3mm}
.say p{margin:0 0 1.8mm;font:400 10pt/1.55 Fraunces,Georgia,serif}.say p:last-child{margin:0}
.say p.cue{font:600 8pt/1.4 "Plus Jakarta Sans";color:var(--soft);font-style:italic}
.say p b{font-family:"Plus Jakarta Sans";font-size:9pt;color:var(--accd);font-weight:700}`,
};

const ALL = [checklist12, anggaran, seserahan, vendor, rundown, pertanyaanAkad, riwayat, pohon, kua, tamu, hitung, tracker, qabul, doaDoa, bicara];

/* ---------------- render ---------------- */
const page = (b) => `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${esc(b.file)}</title>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Amiri:wght@400;700&display=swap" rel="stylesheet">
<style>${CSS}${b.css || ""}</style></head><body class="${b.theme || ""}">${b.draft ? `<div class="draft">${esc(b.draft)}</div>` : ""}${b.html()}</body></html>`;

(async () => {
  const only = process.argv[2];
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const pg = await browser.newPage();
  for (const b of ALL.filter((x) => !only || x.id.includes(only))) {
    const html = page(b);
    if (process.env.HTML) fs.writeFileSync(path.join(OUT, b.file + ".html"), html);
    await pg.setContent(html, { waitUntil: "networkidle" });
    await pg.evaluate(() => document.fonts.ready);
    const label = b.theme === "suami" ? "Untuk Calon Suami · Teman Ummi" : "Bride Kit · Teman Ummi";
    const color = b.theme === "suami" ? "#87939c" : "#9a8a8f";
    await pg.pdf({
      path: path.join(OUT, b.file + ".pdf"),
      format: "A4",
      landscape: !!b.landscape,
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="width:100%;font:7px sans-serif;color:${color};padding:0 14mm;display:flex;justify-content:space-between"><span>${b.draft ? '<b style="color:#b5533c">DRAF, BELUM DITINJAU</b> · ' : ""}${label} — hanya untuk pembeli, mohon tidak disebarluaskan</span><span><span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`,
      margin: { top: "13mm", bottom: "15mm", left: "14mm", right: "14mm" },
    });
    const pages = await (async () => { const buf = fs.readFileSync(path.join(OUT, b.file + ".pdf"), "latin1"); return (buf.match(/\/Type\s*\/Page[^s]/g) || []).length; })();
    console.log(`✓ ${b.file}.pdf  (${pages} hlm)`);
  }
  await browser.close();
})();
