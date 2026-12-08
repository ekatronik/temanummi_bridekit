#!/usr/bin/env node
/*
 * LEMBAR SIAP CETAK — bonus Smart Kids Kit · Teman Ummi
 * --------------------------------------------------------------------------
 * Pakai:   node bonus/build.js              → semua PDF ke bonus/pdf/
 *          node bonus/build.js gawai        → satu bonus saja (cocokkan dengan id)
 *          HTML=1 node bonus/build.js       → sekalian simpan versi HTML untuk diperiksa
 * Isi setiap lembar diambil dari naskah (content/*.md). Bila naskah berubah, sesuaikan di sini.
 * Pola sama dengan bonus/build.js Bride Kit. Butuh Playwright + Chromium.
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(__dirname, "pdf");
global.window = {};
require(path.join(ROOT, "src", "illustrations.js"));
for (const f of fs.readdirSync(path.join(ROOT, "src")).filter((f) => /^illus-.*\.js$/.test(f)).sort()) require(path.join(ROOT, "src", f));
require(path.join(ROOT, "src", "infographics.js"));
const ILLUS = window.ILLUS, INFO = window.INFO;
const LABEL = "Smart Kids Kit · Teman Ummi";

/* ---------------- helper ---------------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");
const CB = '<span class="cb"></span>';
const tag = (t) => (t ? `<span class="tag">${esc(t)}</span>` : "");

function head(o) {
  const art = o.icon ? `<div class="art icon">${INFO.icon(o.icon)}</div>` : o.art ? `<div class="art">${ILLUS.compose(o.art, { tone: o.tone || "rose", seed: o.seed || 0 })}</div>` : "";
  return `<header class="head">
    <div class="ht">
      <p class="kicker">${esc(o.kicker || LABEL)} <span>· Lembar siap cetak</span></p>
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

// daftar centang: item = "teks" | { t, sub, tag }
function check(items, o = {}) {
  return `<ul class="check${o.cols ? " cols" : ""}">${items
    .map((it) => {
      const x = typeof it === "string" ? { t: it } : it;
      return `<li>${CB}<span class="ct">${md(x.t)}${x.sub ? `<small>${md(x.sub)}</small>` : ""}</span>${tag(x.tag)}${o.date ? '<span class="dt">tgl ……</span>' : ""}</li>`;
    })
    .join("")}</ul>`;
}

// tabel isian: cols = [{h, w, cb}], rows = isi awal (array of array; CB = kotak centang), blank = baris kosong
function table(cols, rows = [], o = {}) {
  const colg = `<colgroup>${cols.map((c) => `<col style="width:${c.w || "auto"}">`).join("")}</colgroup>`;
  const th = `<thead><tr>${cols.map((c) => `<th${c.c ? ' class="c"' : ""}>${c.h.includes("<br>") ? c.h : md(c.h)}</th>`).join("")}</tr></thead>`;
  const cell = (v) => (v === CB ? `<td class="c">${CB}</td>` : v && v.raw ? `<td>${v.raw}</td>` : `<td>${v == null ? "" : md(v)}</td>`);
  const body = rows.map((r) => `<tr${r.group ? ' class="grp"' : ""}>${r.group ? `<td colspan="${cols.length}">${md(r.group)}</td>` : r.map(cell).join("")}</tr>`).join("");
  const blank = Array.from({ length: o.blank || 0 }, () => `<tr>${cols.map((c) => (c.cb ? `<td class="c">${CB}</td>` : "<td></td>")).join("")}</tr>`).join("");
  return `<table class="form${o.tall ? " tall" : ""}${o.cls ? " " + o.cls : ""}">${colg}${th}<tbody>${body}${blank}</tbody></table>`;
}
const G = (group) => ({ group });
const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Ahad"];
const dayCols = (first, w = "20%", days = HARI) => [{ h: first, w }, ...days.map((d) => ({ h: d.slice(0, 3), c: true, cb: true }))];
const dayRows = (items) => items.map((t) => [t, ...HARI.map(() => CB)]);
const sign = (names) => `<div class="signs">${names.map((n) => `<div class="sign"><i></i><em>${md(n)}</em></div>`).join("")}</div>`;

// wajah perasaan sederhana (dilingkari/diwarnai anak)
const FACE = {
  senang: '<path d="M15 26 Q24 35 33 26"/>',
  sedih: '<path d="M15 32 Q24 24 33 32"/><path d="M14 22 l0 4" stroke-width="1.6"/>',
  marah: '<path d="M16 31 L32 31"/><path d="M12 13 L20 17 M36 13 L28 17"/>',
  takut: '<ellipse cx="24" cy="30" rx="4.5" ry="5.5"/>',
  kecewa: '<path d="M16 31 Q24 27 32 31"/>',
  malu: '<path d="M18 29 Q24 32 30 29"/><circle cx="12" cy="25" r="3" fill="#f8c0ad" stroke="none"/><circle cx="36" cy="25" r="3" fill="#f8c0ad" stroke="none"/>',
  cemburu: '<path d="M16 30 Q20 27 24 30 Q28 33 32 30"/>',
};
const face = (k) => `<svg viewBox="0 0 48 48" width="40" height="40"><circle cx="24" cy="24" r="21" fill="#fff8e6" stroke="#33433f" stroke-width="2"/><g fill="none" stroke="#33433f" stroke-width="2" stroke-linecap="round"><circle cx="17" cy="19" r="1.8" fill="#33433f"/><circle cx="31" cy="19" r="1.8" fill="#33433f"/>${FACE[k]}</g></svg>`;
const faces = (keys) => `<div class="faces">${keys.map((k) => `<div>${face(k)}<em>${k}</em></div>`).join("")}</div>`;
const star = '<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 2.6l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17l-5.7 3.1 1.2-6.4L2.8 9.3l6.4-.8z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>';

/* ---------------- gaya (palet "Taman Pagi" Smart Kids Kit) ---------------- */
const CSS = `
:root{--ink:#33433f;--soft:#5d6d69;--muted:#8a9894;--acc:#3e8a84;--accd:#2a6461;--accs:#e0efec;--blush:#f1f7f4;--sky:#5b8ec4;--skys:#e4edf7;--gold:#e0a93b;--golds:#fdf1d8;--peach:#ec8b6e;--line:#dbe5e1;--paper:#fff}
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
.note ul,.note ol{margin:0;padding-left:4.4mm}
.note.warn{background:#fbeae5}.note.warn .nt{color:#b5533c}
ul.dots{margin:0 0 2mm;padding-left:4.4mm}ul.dots li{margin:0 0 .8mm}
ol.steps{margin:0 0 2mm;padding-left:5mm}ol.steps li{margin:0 0 1mm}
.cb{display:inline-block;width:3.6mm;height:3.6mm;border:1.1pt solid var(--acc);border-radius:.9mm;flex:none;vertical-align:-.6mm;background:#fff}
ul.check{list-style:none;margin:0;padding:0}
ul.check li{display:flex;gap:2.4mm;align-items:flex-start;padding:1.4mm 0;border-bottom:.6pt solid var(--line);break-inside:avoid}
ul.check li .cb{margin-top:.4mm}
ul.check .ct{flex:1}ul.check .ct small{display:block;color:var(--muted);font-size:8pt;margin-top:.3mm}
ul.check.cols{columns:2;column-gap:8mm}ul.check.cols li{break-inside:avoid}
.tag{flex:none;font:600 7pt/1 "Plus Jakarta Sans";color:var(--accd);background:var(--accs);border-radius:9pt;padding:1mm 2mm;margin-top:.2mm}
.dt{flex:none;font-size:7.6pt;color:var(--muted);width:17mm;text-align:right}
table.form{width:100%;border-collapse:collapse;table-layout:fixed;margin:0 0 2mm;font-size:8.8pt}
table.form th{background:var(--accs);color:var(--accd);font:700 7.8pt/1.25 "Plus Jakarta Sans";text-align:left;padding:1.8mm 2mm;border:.6pt solid var(--line)}
table.form th.c{text-align:center;padding:1.8mm .5mm}
table.form td{border:.6pt solid var(--line);padding:1.3mm 2mm;height:7.2mm;vertical-align:middle}
table.form.tall td{height:9.5mm}
table.form.compact td{height:6.3mm;padding:.9mm 2mm}
table.form td.c{text-align:center;padding:1mm .5mm}
table.form tr{break-inside:avoid}
table.form tr.grp td{background:var(--blush);font:700 8pt "Plus Jakarta Sans";color:var(--accd);height:auto;padding:1.4mm 2mm}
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
.faces{display:flex;gap:3mm;flex-wrap:wrap;margin:0 0 3mm}
.faces div{text-align:center;width:16mm}.faces svg{width:11mm;height:11mm;display:block;margin:0 auto}
.faces em{font-style:normal;font-size:7.6pt;color:var(--soft)}
.signs{display:flex;gap:8mm;margin-top:6mm}
.sign{flex:1;text-align:center}.sign i{display:block;height:14mm;border-bottom:.8pt solid var(--muted)}
.sign em{font-style:normal;font-size:8pt;color:var(--soft)}
.stars{display:grid;grid-template-columns:repeat(7,1fr);gap:2mm;margin:2mm 0 1mm}
.stars div{border:.8pt solid var(--line);border-radius:2.4mm;padding:1mm 1mm 1.4mm;text-align:center;color:var(--gold)}
.stars div span{display:block;font:600 7pt "Plus Jakarta Sans";color:var(--muted);margin-bottom:.6mm}
.stars div svg{width:11mm;height:11mm}
`;

/* ======================================================================
 * 1. PLANNER RUTINITAS HARIAN ANANDA — Bab 2.2, 6.4, 7.4 (+ minibook Ayah, Gawai)
 * ==================================================================== */
const planner = {
  id: "planner-rutinitas-harian",
  file: "SmartKidsKit-Planner-Rutinitas-Harian-Ananda",
  html: () => `
${head({ title: "Planner Rutinitas Harian Ananda", art: "routine", lead: "Anak merasa aman jika tahu apa yang akan terjadi berikutnya. Isi bersama ananda, lalu tempel di tempat yang mudah dilihat.", ref: "Bab 2.2, Bab 6.4, Bab 7.4" })}
${note(ul(["Urutan yang kurang lebih sama setiap hari mengurangi tawar-menawar, karena “memang begitu urutannya”.", "Untuk anak yang belum bisa membaca: tempel foto atau gambar ananda saat melakukan tiap kegiatan.", "Tidur cukup: sekitar **10–13 jam** per hari (termasuk tidur siang) untuk usia 3–5 tahun, **9–12 jam** untuk usia 6 tahun ke atas."]), "Cara memakai")}
${sec("Versi usia 4–6 tahun", `
${table([{ h: "Waktu", w: "14%" }, { h: "Contoh dari Bab 2", w: "40%" }, { h: "Rutinitas kita (isi bersama ananda)", w: "46%" }], [
  ["**Pagi**", "Bangun, ke kamar mandi, cuci muka dan gosok gigi, berpakaian, sarapan, pakai sepatu", ""],
  ["**Siang**", "Pulang, cuci tangan, ganti baju, makan siang, istirahat atau tidur siang", ""],
  ["**Sore**", "Mandi, bermain, membereskan mainan", ""],
  ["**Malam**", "Makan malam, gosok gigi, siapkan baju untuk besok, baca buku, berdoa, tidur", ""],
], { tall: true })}
${fields([["Jam tidur malam", "s"], ["Jam bangun", "s"], ["Waktu layar (bila ada)", "s"]])}`, { keep: true })}
${sec("Centang sepekan", table(dayCols("Kegiatan", "34%"), [], { blank: 9, cls: "compact" }), { sub: "tulis kegiatan yang sedang dilatih, centang setiap hari" })}
<section class="sec pb">${head({ title: "Rutinitas Usia Sekolah", art: "backpackkid", tone: "sage", lead: "Perbarui rutinitas sesuai jam sekolah yang baru. Waktunya tidak harus sama dengan contoh, yang penting kurang lebih sama setiap hari.", ref: "Bab 7.4, Bab 11.5, Minibook Ayah dan Ananda dan Gawai" })}</section>
${sec("Contoh jadwal sore kelas 1–2", table([{ h: "Waktu", w: "22%" }, { h: "Contoh dari Bab 7", w: "38%" }, { h: "Jadwal kita", w: "40%" }], [
  ["Sepulang sekolah", "Cuci tangan, ganti baju, makan siang, istirahat", ""],
  ["Setelah istirahat", "Bermain bebas, sebaiknya di luar ruangan", ""],
  ["Setelah Asar", "Belajar atau mengerjakan PR, sekitar 15–30 menit", ""],
  ["Sore", "Mandi, membereskan tas untuk besok", ""],
  ["Malam", "Makan malam, mengaji atau membaca buku, berdoa, tidur", ""],
], { tall: true }), { keep: true })}
${sec("Waktu khusus yang perlu dijadwalkan", table([{ h: "Kegiatan", w: "44%" }, { h: "Hari", w: "28%" }, { h: "Jam", w: "28%" }], [
  ["Mengaji 10–15 menit setiap hari (Bab 11.5)", "", ""],
  ["Waktu layar yang disepakati (Bab 4, minibook Gawai)", "", ""],
  ["Waktu bersama Ayah (minibook Ayah)", "", ""],
  ["Waktu ngobrol 10 menit sepulang sekolah (minibook Bullying)", "", ""],
  ["Waktu berdua 15 menit dengan setiap anak, minimal dua kali sepekan", "", ""],
  ["Pemeriksaan gawai pekanan 10 menit (minibook Gawai)", "", ""],
  ["", "", ""],
]), { keep: true })}
<p class="end">Sedikit, tetapi setiap hari. Begitulah kebiasaan baik tumbuh. 🌱</p>`,
};

/* ======================================================================
 * 2. JURNAL PERASAAN ANANDA — Bab 1.1, 1.4, 1.6 (+ Bab 8, minibook Bullying 1)
 * ==================================================================== */
const PERASAAN = ["senang", "sedih", "marah", "takut", "kecewa", "malu", "cemburu"];
const jurnal = {
  id: "jurnal-perasaan",
  file: "SmartKidsKit-Jurnal-Perasaan-Ananda",
  html: () => `
${head({ title: "Jurnal Perasaan Ananda", art: "feelings", tone: "gold", lead: "Lima menit setiap malam bersama ananda: hari ini ia merasa apa, dan kenapa. Semua perasaan boleh dirasakan. Yang kita ajarkan adalah cara mengungkapkannya dengan aman.", ref: "Bab 1, Bab 8, Minibook Lindungi Ananda dari Bullying" })}
${note(`<p>Ajak ananda melingkari atau mewarnai wajah yang paling cocok. Untuk anak yang belum bisa menulis, Bunda yang menuliskan jawabannya.</p>${faces(PERASAAN)}<p>Pertanyaan pembuka: <b>“Siapa yang membuatmu senang hari ini? Siapa yang membuatmu sedih?”</b></p>`, "Cara memakai")}
${sec("Catatan sepekan", table([{ h: "Hari / tgl", w: "13%" }, { h: "Hari ini aku merasa …", w: "22%" }, { h: "Karena …", w: "35%" }, { h: "Yang membantuku tenang", w: "30%" }], HARI.map((d) => [`**${d}**`, "", "", ""]), { tall: true }))}
${sec("Setelah badai reda", `<ol class="steps">
<li><b>Sebut perasaannya.</b> “Tadi kamu marah dan kecewa karena tidak boleh beli es krim, ya.”</li>
<li><b>Terima perasaannya, bukan perilakunya.</b> “Boleh kok marah. Tapi menendang itu tidak boleh, karena bisa menyakiti.”</li>
<li><b>Ajarkan cara lain.</b> “Lain kali kalau marah, kamu bisa bilang ‘Aku marah!’ atau peluk bantal.”</li>
<li><b>Tutup dengan kasih sayang.</b> “Bunda tetap sayang kamu, walaupun kamu sedang marah.”</li></ol>
${p("**Napas balon:** tarik napas lewat hidung sambil membayangkan perut menjadi balon yang mengembang, lalu buang perlahan lewat mulut. Latih saat ia sedang tenang.", "small")}`, { keep: true, sub: "Bab 1.4" })}
<section class="sec pb">${head({ title: "Catatan Tantrum Dua Pekan", icon: "note", lead: "Catat setiap tantrum selama dua pekan: jam, pemicu, dan berapa lama. Polanya akan terlihat.", ref: "Bab 1.1–1.3, 1.6" })}</section>
${note(`<p>Pemicu yang paling sering justru sederhana: <b>lapar · lelah atau kurang tidur · bosan · frustrasi · ingin sesuatu atau ingin menghindari sesuatu</b>.</p>`, "Pemicu yang sering muncul")}
${table([{ h: "Tgl", w: "9%" }, { h: "Jam", w: "8%" }, { h: "Di mana", w: "14%" }, { h: "Pemicu", w: "24%" }, { h: "Lama (menit)", w: "10%" }, { h: "Yang Bunda lakukan / yang membantu", w: "35%" }], [], { blank: 16 })}
${note(`<p>Bicarakan dengan dokter anak atau psikolog anak bila tantrum masih terjadi hampir setiap hari setelah usia 5 tahun atau makin sering, sering lebih dari 15 menit dan sangat sulit ditenangkan, atau ananda melukai dirinya atau orang lain. Daftar lengkapnya ada di <b>Checklist Kapan Minta Bantuan Ahli</b>.</p>`, "Kapan perlu bantuan")}
<p class="end">Bukan anak yang tidak pernah marah, melainkan anak yang perlahan tahu namanya marah, dan tahu Bunda tetap ada di sisinya. 💛</p>`,
};

/* ======================================================================
 * 3. TRACKER IBADAH & HAFALAN — Bab 3.3, 11.2, 11.3, 11.5, 11.6
 * ==================================================================== */
const SALAT = ["Subuh", "Zuhur", "Asar", "Magrib", "Isya"];
const ibadah = {
  id: "tracker-ibadah-hafalan",
  file: "SmartKidsKit-Tracker-Ibadah-dan-Hafalan",
  html: () => `
${head({ title: "Tracker Ibadah & Hafalan", art: "prayerkid", tone: "gold", lead: "Yang dicatat adalah **usahanya**, misalnya “hari ini ikut salat Magrib”, bukan kesempurnaan gerakannya. Pakai stiker atau warna.", ref: "Bab 3.3 dan Bab 11" })}
${sec("Doa harian", table([{ h: "Doa", w: "46%" }, { h: "Mulai dilatih", w: "18%" }, { h: "Sudah lancar", w: "18%" }, { h: "Stiker", w: "18%" }], [
  ["Doa sebelum dan sesudah makan", "", "", ""],
  ["Doa sebelum dan bangun tidur", "", "", ""],
  ["Doa masuk dan keluar kamar mandi", "", "", ""],
  ["Doa naik kendaraan", "", "", ""],
  ["", "", "", ""],
]), { sub: "satu doa baru setiap satu atau dua pekan sudah cukup" })}
${sec("Hafalan surat pendek", table([{ h: "Surat", w: "46%" }, { h: "Mulai menghafal", w: "18%" }, { h: "Sudah lancar", w: "18%" }, { h: "Dibaca saat salat", w: "18%" }], [
  ["Al-Fatihah", "", "", ""], ["Al-Ikhlas", "", "", ""], ["Al-Falaq", "", "", ""], ["An-Nas", "", "", ""],
  ["", "", "", ""], ["", "", "", ""],
]), { sub: "satu surat sampai lancar, baru lanjut" })}
${sec("Ikut salat bersama (usia 4–6 tahun)", table(dayCols("Pekan ke-", "16%"), [["1", ...HARI.map(() => CB)], ["2", ...HARI.map(() => CB)], ["3", ...HARI.map(() => CB)], ["4", ...HARI.map(() => CB)]], { cls: "compact" }), { keep: true, sub: "centang setiap hari ananda ikut salat, walaupun gerakannya belum lengkap" })}
${sec("Latihan puasa", table([{ h: "Tanggal", w: "16%" }, { h: "Sampai waktu", w: "22%" }, { h: "Catatan (sahur, kegiatan siang, perasaannya)", w: "62%" }], [], { blank: 3, cls: "compact" }) + p("Mulai dari setengah hari (berbuka di waktu Zuhur), perlahan diperpanjang sampai Asar, lalu sampai Magrib. Hentikan puasa jika ananda sakit atau tampak sangat lemas, pusing, atau pucat.", "small"), { keep: true, sub: "Bab 11.6" })}
<section class="sec pb">${head({ title: "Latihan Salat Usia 7–10 Tahun", icon: "pray", lead: "Usia tujuh sampai sepuluh tahun adalah masa latihan sekitar tiga tahun. Pilih satu target salat untuk bulan ini dari tabel tahapan.", ref: "Bab 11.1–11.3" })}</section>
${sec("Tahapan latihan salat", table([{ h: "Usia", w: "10%" }, { h: "Fokus latihan", w: "34%" }, { h: "Contoh target", w: "46%" }, { h: "Target kita", w: "10%", c: true }], [
  ["7 tahun", "Wudu dan gerakan salat; ikut salat berjamaah di rumah", "Rutin ikut salat Magrib dan Isya bersama keluarga", CB],
  ["8 tahun", "Bacaan salat dan surat pendek", "Ditambah salat Asar; mulai salat Subuh di akhir pekan", CB],
  ["9 tahun", "Salat lima waktu dengan pengingat", "Salat lima waktu, Bunda cukup mengingatkan dengan lembut", CB],
  ["10 tahun", "Salat atas kesadaran sendiri", "Salat lima waktu dengan sedikit pengingat", CB],
]) + p("Setiap anak berbeda. Tabel ini hanya contoh langkah bertahap yang bisa disesuaikan.", "small"), { keep: true })}
${fields([["Target bulan ini", "l"], ["Bulan", "s"], ["Perayaan kalau tercapai", ""]])}
${sec("Salat sepekan", `<div class="two">${[1, 2].map((n) => table([{ h: `Pekan ${n}`, w: "22%" }, ...SALAT.map((s) => ({ h: s, c: true, cb: true }))], HARI.map((d) => [d, ...SALAT.map(() => CB)]), { cls: "compact" })).join("")}</div>`, { keep: true, sub: "catat salat yang dikerjakan, bukan yang terlewat" })}
${sec("Mengaji harian (10–15 menit)", table(dayCols("Pekan", "16%"), [["1", ...HARI.map(() => CB)], ["2", ...HARI.map(() => CB)], ["3", ...HARI.map(() => CB)], ["4", ...HARI.map(() => CB)]], { cls: "compact" }) + fields([["Metode / jilid yang dipakai", ""], ["Capaian (khatam Iqra, surat baru, juz)", ""]]), { keep: true })}
<p class="end">Yang kita tanam sekarang adalah rasa cinta. Gerakan bisa diperbaiki, tetapi hati yang sudah takut sulit dilembutkan. 🤍</p>`,
  css: ".sec{margin-bottom:4mm}.end{margin-top:3mm}",
};

/* ======================================================================
 * 4. REWARD CHART KEBIASAAN BAIK — Bab 2.5, minibook Gawai 2.4
 * ==================================================================== */
const chart = (n) => `<div class="box chart">
  ${fields([["Kebiasaan baik yang dilatih", "l"], ["Mulai tanggal", "s"], ["Hadiah setelah 7 bintang (kegiatan bersama)", ""]])}
  ${[1, 2].map((w) => `<p class="small" style="margin:1mm 0 0">Pekan ${w}</p><div class="stars">${HARI.map((d) => `<div><span>${d}</span>${star}</div>`).join("")}</div>`).join("")}
</div>`;
const reward = {
  id: "reward-chart",
  file: "SmartKidsKit-Reward-Chart-Kebiasaan-Baik",
  html: () => `
${head({ title: "Reward Chart Kebiasaan Baik", art: "starchart", tone: "gold", lead: "Pilih **satu** kebiasaan baru, pantau selama dua pekan. Warnai atau tempel stiker di bintang setiap kali ananda berhasil.", ref: "Bab 2.5, Bab 7, Minibook Ananda dan Gawai (Bab 2.4)" })}
${note(ul(["**Puji usahanya, bukan hanya hasilnya.** “Kamu sudah berusaha keras memasang kancingnya sendiri!”", "Setelah terkumpul tujuh tanda, beri hadiah berupa **kegiatan bersama**, bukan tambahan waktu layar.", "Stiker atau pujian membantu di awal. Lama-lama tujuannya ananda melakukannya karena merasa itu tanggung jawabnya.", "Contoh kebiasaan: membereskan mainan sebelum mandi sore, menyiapkan tas sendiri setiap malam, berhenti main gawai tepat waktu."]), "Cara memakai")}
${chart()}
<div style="height:5mm"></div>
${chart()}
<p class="end">Amalan yang paling dicintai Allah adalah yang terus-menerus walaupun sedikit. ⭐</p>`,
  css: ".chart{margin-bottom:0}.chart .fields{margin-bottom:2mm}",
};

/* ======================================================================
 * 5. KESEPAKATAN GAWAI KELUARGA — Bab 4.4, 9.6, minibook Gawai 2.2–2.5, 3.6
 * ==================================================================== */
const Q6 = [
  ["**Kapan** boleh?", "Setelah mandi sore, sebelum magrib", "Setelah PR dan salat Asar selesai"],
  ["**Berapa lama?**", "30 menit, maksimal 1 jam sehari", "1 jam di hari sekolah, 1,5 jam di akhir pekan"],
  ["**Di mana?**", "Di ruang keluarga, ditemani Bunda", "Di ruang keluarga, pintu kamar terbuka"],
  ["**Apa** yang boleh?", "Video dan aplikasi yang Bunda pilihkan", "Daftar aplikasi dan game yang sudah disetujui"],
  ["**Kapan tidak boleh?**", "Saat makan, 1 jam sebelum tidur, saat salat", "Saat makan, saat belajar, setelah pukul 19.30"],
  ["**Bagaimana kalau dilanggar?**", "Besok tidak ada waktu layar", "Waktu layar besok dikurangi 30 menit"],
];
const kesepakatanPage = (ver, idx, title, art, extra) => `
${head({ title, art, tone: idx === 1 ? "rose" : "sage", lead: "Disusun bersama, ditandatangani bersama, lalu ditempel di dekat televisi atau kulkas. Tinjau ulang setiap 3 bulan, atau saat ananda naik kelas.", ref: idx === 1 ? "Bab 4.4 dan Minibook Ananda dan Gawai (Bab 2)" : "Bab 9.6 dan Minibook Ananda dan Gawai (Bab 2–3)" })}
${sec(`Kesepakatan kita (${ver})`, table([{ h: "Pertanyaan", w: "22%" }, { h: "Contoh", w: "30%" }, { h: "Kesepakatan kita", w: "48%" }], Q6.map((q) => [q[0], { raw: `<span class="small">${esc(q[idx])}</span>` }, ""])))}
${extra}
${idx === 2 ? "" : sec("Aturan keamanan (tidak bisa ditawar)", check([
  "Tidak membagikan nama lengkap, alamat, sekolah, atau foto kepada orang yang tidak dikenal.",
  "Tidak mengunduh aplikasi atau membeli apa pun tanpa izin Bunda atau Ayah.",
  "Langsung memberi tahu Bunda jika melihat sesuatu yang membuat takut, bingung, atau tidak nyaman. Ananda **tidak akan dimarahi** karena bercerita.",
]), { keep: true })}
${sec("Aturan untuk Ayah dan Bunda", check(["Tidak memegang HP saat makan bersama.", "Tidak memegang HP saat menemani ananda bermain."]), { keep: true })}
${fields([["Tanggal dibuat", "s"], ["Tinjau ulang tanggal", "s"]])}
${sign(["Ananda (tanda tangan / cap jempol)", "Ayah", "Bunda"])}`;
const gawai = {
  id: "kesepakatan-gawai",
  file: "SmartKidsKit-Kesepakatan-Gawai-Keluarga",
  html: () => `
${kesepakatanPage("usia 4–6 tahun", 1, "Kesepakatan Gawai Keluarga", "familyplan", sec("Waktu dan tempat bebas layar", check(["Tidak ada layar saat makan. Makan adalah waktu mengobrol.", "Tidak ada layar di kamar tidur.", "Tidak ada layar satu jam sebelum tidur. Ganti dengan membaca buku atau bercerita.", "Tidak ada layar sebagai “obat” tantrum."], { cols: true }), { keep: true, sub: "Bab 4.4" }))}
<div class="pb"></div>
${kesepakatanPage("usia 7–10 tahun", 2, "Kesepakatan Gawai Usia Sekolah", "tablet", sec("Aturan aman digital (dibaca bersama ananda)", `<ol class="steps">
<li><b>Rahasiakan data pribadi.</b> Jangan beri tahu nama lengkap, alamat, sekolah, nomor HP, atau foto kepada orang yang tidak dikenal.</li>
<li><b>Orang di internet belum tentu seperti yang ia katakan.</b> “Anak 10 tahun” di game bisa saja orang dewasa.</li>
<li><b>Tidak ada rahasia dengan teman internet.</b> Jika ada yang meminta rahasia, minta foto, atau mengajak bertemu, langsung cerita ke Bunda.</li>
<li><b>Tutup dan lapor.</b> Jika melihat sesuatu yang membuat takut, malu, atau bingung, tutup layarnya dan beri tahu Bunda.</li>
<li><b>Ananda tidak akan dimarahi</b> karena bercerita. Ini janji Bunda.</li></ol>`, { keep: true, sub: "Minibook Gawai 3.6" }))}
<div class="pb"></div>
${head({ title: "10 Kegiatan Seru Tanpa Layar", icon: "noscreen", lead: "Aturan terasa lebih ringan jika ada pilihan penggantinya. Tulis bersama ananda, lalu tempel di samping kesepakatan.", ref: "Minibook Ananda dan Gawai (Bab 2.2 dan 5.4)" })}
${sec("Ide dari minibook", table([{ h: "Jenis kegiatan", w: "22%" }, { h: "Usia 4–6 tahun", w: "39%" }, { h: "Usia 7–10 tahun", w: "39%" }], [
  ["Bergerak", "Main bola, petak umpet, lompat tali", "Bersepeda, berenang, bulu tangkis"],
  ["Kreatif", "Menggambar, plastisin, bermain peran", "Membuat komik, kerajinan, merakit balok"],
  ["Membaca dan bercerita", "Membaca buku bergambar bersama", "Membaca buku cerita sendiri, ke perpustakaan"],
  ["Membantu di rumah", "Menyiram tanaman, membereskan mainan", "Memasak sederhana, mencuci motor bersama Ayah"],
  ["Ibadah dan mengaji", "Belajar doa harian, mendengar kisah nabi", "Mengaji, hafalan surat pendek bersama"],
  ["Bersama teman", "Main di rumah teman atau taman", "Ikut klub olahraga, pramuka, atau ekstrakurikuler"],
]), { keep: true })}
${sec("Daftar kita", `<ol class="steps tenlist">${"<li><i></i></li>".repeat(10)}</ol>`, { keep: true })}
${note(ul(["**Di rumah kakek-nenek atau saudara:** sampaikan aturan keluarga dengan sopan.", "**Di perjalanan jauh:** boleh lebih longgar, tetapi tetap ada batasnya.", "**Di restoran atau acara keluarga:** usahakan tanpa gawai.", "**Saat sakit:** boleh sedikit lebih banyak, lalu kembali ke aturan semula setelah sembuh."]), "Saat di luar rumah")}`,
  css: ".signs{margin-top:3mm}.sign i{height:11mm}.sec{margin-bottom:4.2mm}ul.check li{padding:1mm 0}.tenlist li{margin:0}.tenlist i{display:block;height:7.4mm;border-bottom:.6pt solid var(--line)}",
};

/* ======================================================================
 * 6. JADWAL BELAJAR MINGGUAN — Bab 7.4, 7.5
 * ==================================================================== */
const SEKOLAH = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const jadwalBelajar = {
  id: "jadwal-belajar-mingguan",
  file: "SmartKidsKit-Jadwal-Belajar-Mingguan",
  html: () => `
${head({ title: "Jadwal Belajar Mingguan", art: "homework", tone: "sage", lead: "Tujuan di kelas awal bukan nilai sempurna, tetapi ananda terbiasa belajar dan merasa belajar itu menyenangkan. Isi bersama ananda di awal semester.", ref: "Bab 7.4 dan 7.5" })}
${fields([["Semester / tahun ajaran", ""], ["Kelas", "s"], ["Tempat belajar tetap", ""]])}
${sec("Jadwal pekan ini", table([{ h: "", w: "19%" }, ...SEKOLAH.map((d) => ({ h: d }))], [
  ["**Pulang sekolah** (jam)", ...SEKOLAH.map(() => "")],
  ["**Istirahat & main**", ...SEKOLAH.map(() => "")],
  ["**Belajar / PR** 15–30 mnt", ...SEKOLAH.map(() => "")],
  ["**Mengaji / membaca**", ...SEKOLAH.map(() => "")],
  ["**Siapkan tas**", ...SEKOLAH.map(() => "")],
  ["**Les / ekskul**", ...SEKOLAH.map(() => "")],
  ["**Tidur** (jam)", ...SEKOLAH.map(() => "")],
], { tall: true }))}
${sec("PR dan tugas pekan ini", table([{ h: "Pelajaran", w: "20%" }, { h: "Tugas", w: "46%" }, { h: "Dikumpulkan", w: "16%" }, { h: "Selesai", w: "9%", c: true, cb: true }, { h: "Paraf", w: "9%" }], [], { blank: 9, cls: "compact" }))}
${note(`<ol>
<li><b>Dampingi, jangan kerjakan.</b> Yang menulis jawaban adalah ananda.</li>
<li><b>Pecah tugas besar.</b> “Kita kerjakan lima soal dulu, lalu istirahat minum.”</li>
<li><b>Kurangi gangguan.</b> Televisi mati, HP disimpan.</li>
<li><b>Biarkan ada yang salah.</b> Kesalahan memberi informasi bagi guru.</li>
<li><b>Puji usahanya.</b> “Belum berhasil, ya. Kita coba cara lain, yuk.”</li>
<li>Jika PR selalu membuat ananda menangis berjam-jam, <b>bicarakan dengan guru</b>.</li></ol>`, "Mendampingi PR tanpa drama")}`,
};

/* ======================================================================
 * 7. DAFTAR TUGAS RUMAH SESUAI USIA — Bab 2.4, 2.5 (+ Bab 7, minibook Gawai 5.4)
 * ==================================================================== */
const tugas = {
  id: "tugas-rumah-sesuai-usia",
  file: "SmartKidsKit-Daftar-Tugas-Rumah-Sesuai-Usia",
  html: () => `
${head({ title: "Daftar Tugas Rumah Sesuai Usia", art: "chores", lead: "Lewat tugas rumah, ananda belajar bahwa ia bagian dari tim keluarga. Tempel di kulkas, lalu pilih satu atau dua tugas untuk ananda.", ref: "Bab 2.4 dan 2.5" })}
<div class="two">
${sec("Usia 4–5 tahun", check(["Membereskan mainan ke kotaknya.", "Menaruh baju kotor ke keranjang.", "Mencocokkan pasangan kaus kaki.", "Membawa piringnya sendiri ke dapur setelah makan.", "Menyiram tanaman."]) , { sub: "sederhana dan aman" })}
${sec("Usia 5–6 tahun", check(["Merapikan tempat tidur.", "Menata dan membereskan meja makan.", "Membuang sampah ke tempat sampah.", "Memberi makan hewan peliharaan.", "Menyapu bagian kecil, misalnya teras."]), { sub: "bertambah sedikit" })}
</div>
${sec("Usia sekolah", check([{ t: "Menyiapkan tas sekolah sendiri setiap malam", tag: "Bab 7" }, { t: "Membereskan tas untuk besok", tag: "Bab 7" }, { t: "Memasak sederhana", tag: "Gawai 5.4" }, { t: "Mencuci motor bersama Ayah", tag: "Gawai 5.4" }], { cols: true }), { sub: "contoh dari bab lain di kit ini" })}
${note(`<p>Hindari tugas yang berbahaya, seperti <b>memakai cairan pembersih, memegang pisau tajam, atau mengangkat piring kaca</b>.</p>`, "Jangan dulu")}
${sec("Tugas ananda pekan ini", table(dayCols("Tugas", "34%"), [], { blank: 4 }), { keep: true })}
${sec("Cara mengajarkan tanpa drama", `<ol class="steps">
<li><b>Pilih satu tugas baru dulu.</b> Setelah lancar, baru tambah yang lain.</li>
<li><b>Tunjukkan, lalu lakukan bersama.</b> “Lihat, Bunda lipat seperti ini. Sekarang kita lipat sama-sama.”</li>
<li><b>Biarkan ia mencoba sendiri.</b> Tahan keinginan untuk langsung mengambil alih.</li>
<li><b>Lakukan di waktu yang sama setiap hari.</b> Misalnya membereskan mainan selalu sebelum mandi sore.</li>
<li><b>Puji usahanya, bukan hanya hasilnya.</b></li>
<li><b>Gunakan tanda keberhasilan yang terlihat</b>, misalnya bintang di Reward Chart Kebiasaan Baik.</li></ol>`, { keep: true })}
<p class="end">Terima hasil yang “cukup baik”. Baju yang sedikit miring tidak masalah. 🧺</p>`,
};

/* ======================================================================
 * 8. MENU BEKAL SEKOLAH — Bab 6.1, 6.3
 * ==================================================================== */
const HS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat"];
const bekal = {
  id: "menu-bekal-sekolah",
  file: "SmartKidsKit-Menu-Bekal-Sekolah",
  html: () => `
${head({ title: "Menu Bekal Sekolah", art: "lunchbox", tone: "gold", lead: "Isi setiap akhir pekan untuk lima hari ke depan. Bekal adalah kesempatan bagus untuk menerapkan Isi Piringku dalam porsi ananda.", ref: "Bab 6.1 dan 6.3" })}
${note(`<p><b>Isi Piringku:</b> separuh piring sayur dan buah (sayur lebih banyak), separuh lagi makanan pokok dan lauk (makanan pokok lebih banyak). Porsi ananda lebih kecil, tetapi perbandingannya sama. Air putih sebagai minuman utama.</p>`, "Patokan")}
${[1, 2].map((n) => sec(`Pekan ${n}`, `${fields([["Tanggal", "s"]])}${table([{ h: "", w: "13%" }, { h: "Makanan pokok", w: "21%" }, { h: "Lauk", w: "21%" }, { h: "Sayur / buah", w: "21%" }, { h: "Air putih", w: "9%", c: true }, { h: "Habis?", w: "15%" }], HS.map((d) => [`**${d}**`, "", "", "", CB, ""]), { tall: true })}`, { keep: true })).join("")}
${sec("Bank ide dari Bab 6", `<div class="two">
<div>${ul(["**Makanan pokok:** nasi kepal, roti gandum, kentang rebus, ubi.", "**Lauk:** telur dadar gulung, potongan ayam, tahu atau tempe goreng tepung tipis."])}</div>
<div>${ul(["**Sayur atau buah:** potongan wortel rebus, timun, jeruk, pisang, semangka.", "**Air putih** dalam botol yang mudah dibuka sendiri."])}</div></div>
${p("Kurangi minuman manis kemasan, permen, dan jajanan tinggi gula atau garam. Bukan dilarang total, tetapi jadikan sesekali, bukan setiap hari.", "small")}`, { keep: true })}
${fields([["Makanan baru yang sedang dikenalkan", "l"]])}`,
};

/* ======================================================================
 * 9. CHECKLIST KESIAPAN MASUK SD — Bab 5.1–5.6
 * ==================================================================== */
const sdRow = (a, b, c) => [`**${a}**`, b, c, CB, CB];
const kesiapanSD = {
  id: "checklist-kesiapan-sd",
  file: "SmartKidsKit-Checklist-Kesiapan-Masuk-SD",
  html: () => `
${head({ title: "Checklist Kesiapan Masuk SD", art: "schoolgate", tone: "sage", lead: "Isi saat ananda berusia 5 tahun, lalu ulangi 6 bulan kemudian. Siap sekolah itu lebih dari calistung: lihat enam kemampuan fondasi.", ref: "Bab 5" })}
${fields([["Nama ananda", ""], ["Tanggal lahir", "s"], ["Cek 1 tgl", "s"], ["Cek 2 tgl", "s"]])}
${sec("Enam kemampuan fondasi", table([{ h: "Kemampuan fondasi", w: "22%" }, { h: "Seperti apa di rumah", w: "33%" }, { h: "Cara melatihnya", w: "31%" }, { h: "Cek 1", w: "7%", c: true }, { h: "Cek 2", w: "7%", c: true }], [
  sdRow("Mengenal nilai agama dan budi pekerti", "Mengucap salam, berdoa sebelum kegiatan, mau meminta maaf", "Contoh sehari-hari dan doa harian (Bab 3)"),
  sdRow("Keterampilan sosial dan bahasa", "Mau bermain bergantian, bisa menyampaikan keinginan dengan kata-kata", "Bermain dengan teman, mengobrol setiap hari"),
  sdRow("Kematangan emosi", "Bisa menunggu sebentar, mulai bisa menenangkan diri saat kecewa", "Menamai perasaan dan napas balon (Bab 1)"),
  sdRow("Kematangan kognitif", "Senang bertanya, mengenal bentuk dan jumlah benda di sekitarnya", "Membacakan buku, menghitung anak tangga, bermain puzzle"),
  sdRow("Keterampilan motorik dan perawatan diri", "Memegang pensil, menggunting, ke toilet sendiri, membuka bekal sendiri", "Mewarnai, bermain plastisin, latihan kemandirian (Bab 2)"),
  sdRow("Memaknai belajar sebagai hal yang menyenangkan", "Antusias saat diajak belajar hal baru", "Belajar lewat bermain, tanpa dimarahi saat salah"),
]))}
${sec("Kemampuan kecil yang dibutuhkan di sekolah", check(["Membuka kotak bekal sendiri", "Memakai dan melepas sepatu", "Ke toilet umum sendiri", "Mengangkat tangan untuk bertanya", "Meminta tolong kepada guru", "Tahan duduk lebih lama dibanding di TK"], { cols: true }), { keep: true, sub: "Bab 5.3 dan 5.6" })}
${sec("Hitung usia per 1 Juli tahun masuk", `${fields([["Tahun rencana masuk SD", "s"], ["Usia ananda per 1 Juli", "s"]])}
${table([{ h: "Usia anak pada 1 Juli tahun masuk", w: "38%" }, { h: "Ketentuan (Permendikdasmen 3/2025 tentang SPMB)", w: "62%" }], [
  ["7 tahun", "Diprioritaskan diterima"], ["6 tahun", "Boleh mendaftar"],
  ["5 tahun 6 bulan sampai di bawah 6 tahun", "Boleh mendaftar hanya jika memiliki kecerdasan dan/atau bakat istimewa serta kesiapan psikis, dibuktikan dengan rekomendasi tertulis dari psikolog profesional, atau dari dewan guru SD jika psikolog tidak tersedia"],
])}
${p("Tidak boleh ada tes calistung atau tes lainnya untuk masuk kelas 1 SD. Ijazah TK tidak wajib. Aturan teknis bisa berbeda per daerah: selalu cek portal SPMB kabupaten/kota Bunda.", "small")}`, { keep: true, sub: "Bab 5.2" })}
<div class="pb"></div>
${sec("Saat berkunjung ke calon sekolah", `${fields([["Nama sekolah", ""], ["Tanggal kunjungan", "s"]])}${table([{ h: "Pertanyaan", w: "50%" }, { h: "Jawaban sekolah", w: "50%" }], [
  ["Bagaimana sekolah menyambut murid kelas 1 di minggu-minggu pertama?", ""],
  ["Berapa jumlah murid per kelas, dan apakah ada guru pendamping?", ""],
  ["Bagaimana sekolah menangani anak yang belum lancar membaca?", ""],
  ["Bagaimana sekolah mencegah dan menangani perundungan?", ""],
  ["Apa saja kegiatan ibadah dan pembiasaan akhlak di sekolah?", ""],
  ["Bagaimana komunikasi antara guru dan orang tua?", ""],
  ["Berapa biaya keseluruhan, termasuk biaya yang tidak tertulis di brosur?", ""],
], { tall: true })}${p("Ajak ananda ikut berkunjung. Perhatikan bagaimana guru menyapa anak-anak dan apakah anak-anak di sana terlihat nyaman.", "small")}`, { sub: "Bab 5.5" })}
${sec("Sebulan menjelang hari pertama", check([
  { t: "Geser jam tidur dan bangun secara bertahap", sub: "Mulai 2–3 pekan sebelumnya, majukan 10–15 menit setiap beberapa hari." },
  { t: "Kunjungi sekolah bersama", sub: "Lihat kelas, toilet, dan tempat jemput." },
  { t: "Siapkan perlengkapan bersama ananda", sub: "Biarkan ia memilih botol minum atau kotak bekalnya sendiri." },
  { t: "Latih kemampuan kecil yang dibutuhkan di sekolah" },
  { t: "Bacakan cerita tentang hari pertama sekolah", sub: "Bicarakan apa yang mungkin terjadi, termasuk perasaan gugup." },
  { t: "Siapkan ritual perpisahan singkat", sub: "Pelukan, doa, dan kalimat “Bunda jemput setelah kamu makan bekal”. Pamit dengan jelas, jangan menyelinap pergi." },
], { date: true }), { keep: true, sub: "Bab 5.6" })}
${fields([["Catatan dari guru TK", "l"]])}${lines(3)}
<p class="end">Masuk SD bukan lomba siapa yang paling cepat. Yang penting ananda berangkat dengan rasa ingin tahu, bukan rasa takut. 🎒</p>`,
};

/* ======================================================================
 * 10. CHECKLIST KEMANDIRIAN SESUAI USIA — Bab 2.3, Lampiran B
 * ==================================================================== */
const kmRow = (t) => [t, CB, CB, CB];
const KM_COLS = [{ h: "Kemampuan", w: "70%" }, { h: "Cek 1", w: "10%", c: true }, { h: "Cek 2", w: "10%", c: true }, { h: "Cek 3", w: "10%", c: true }];
const kemandirian = {
  id: "checklist-kemandirian",
  file: "SmartKidsKit-Checklist-Kemandirian-Sesuai-Usia",
  html: () => `
${head({ title: "Checklist Kemandirian Sesuai Usia", art: "dressing", lead: "Centang sekarang, lalu ulangi setiap 6 bulan untuk melihat kemajuannya. Ini gambaran umum, **bukan ujian**: gunakan untuk memilih apa yang bisa dilatih berikutnya.", ref: "Bab 2.3 dan Lampiran B" })}
${fields([["Nama ananda", ""], ["Cek 1 tgl", "s"], ["Cek 2 tgl", "s"], ["Cek 3 tgl", "s"]])}
${sec("Usia 4–6 tahun", table(KM_COLS, [
  G("Ke toilet"), kmRow("Ke toilet sendiri di siang hari, mencuci tangan setelahnya"), kmRow("**Menuju 6 tahun:** cebok sendiri dengan benar, menyiram toilet"),
  G("Makan"), kmRow("Makan sendiri dengan sendok dan garpu, menuang air dengan diawasi"), kmRow("**Menuju 6 tahun:** menyiapkan piring sendiri, membereskan piring setelah makan"),
  G("Berpakaian"), kmRow("Memakai baju dan celana yang longgar, membuka dan mengancingkan beberapa kancing"), kmRow("**Menuju 6 tahun:** memakai baju sekolah lengkap, memakai sepatu, memilih baju sesuai cuaca"),
  G("Kebersihan diri"), kmRow("Gosok gigi dengan dibantu, mencuci tangan dan muka"), kmRow("**Menuju 6 tahun:** mandi dengan sedikit bantuan, menyisir rambut"),
  G("Barang pribadi"), kmRow("Menaruh tas dan sepatu di tempatnya"), kmRow("**Menuju 6 tahun:** menyiapkan tas sekolah dan bekal dengan diingatkan"),
  G("Tugas rumah"), kmRow("Mengerjakan tugas rumah sederhana, seperti mencocokkan kaus kaki atau membereskan piring"),
], { cls: "compact" }) + p("Gosok gigi pada usia ini sebaiknya tetap dibantu atau dicek ulang oleh Bunda.", "small"), { sub: "Bab 2.3" })}
${sec("Usia 7–10 tahun", table(KM_COLS, [
  kmRow("Menyiapkan tas sekolah sendiri"),
  kmRow("Mengerjakan PR dengan pendampingan, lalu makin mandiri"),
  kmRow("Hafal nomor HP orang tua dan alamat rumah"),
  kmRow("Hafal dan menerapkan aturan emas internet"),
  kmRow("Tahu ke mana melapor jika diganggu"),
  kmRow("Wudu dan gerakan salat dengan benar"),
  kmRow("Salat lima waktu dengan sedikit pengingat"),
], { cls: "compact" }), { keep: true, sub: "Lampiran B" })}
${note(`<p>Bicarakan dengan dokter anak, psikolog anak, atau guru TK jika ananda <b>kehilangan kemampuan yang sebelumnya sudah ia kuasai</b>, di usia 5 tahun masih sangat kesulitan melakukan sebagian besar kemampuan dasar di atas walaupun sudah sering dilatih, atau masih sering mengompol di siang hari setelah usia 5 tahun.</p>`, "Kapan perlu bantuan")}
<p class="end">Bulan ini ananda bisa melakukan satu hal sendiri yang bulan lalu masih Bunda kerjakan. Itu sudah luar biasa. 👏</p>`,
};

/* ======================================================================
 * 11. CHECKLIST TANDA ANANDA DIRUNDUNG — Bab 10.1–10.3, 10.8, minibook Bullying 1.5
 * ==================================================================== */
const dirundung = {
  id: "checklist-tanda-dirundung",
  file: "SmartKidsKit-Checklist-Tanda-Ananda-Dirundung",
  html: () => `
${head({ title: "Checklist Tanda Ananda Dirundung", art: "alone", tone: "sage", lead: "Banyak anak tidak langsung bercerita. Mereka “bercerita” lewat perubahan perilaku. Cek setiap kali Bunda melihat perubahan, dan catat tanggalnya supaya polanya terlihat.", ref: "Bab 10 dan Minibook Lindungi Ananda dari Bullying" })}
${note(`<p>Perundungan bisa dikenali dari tiga ciri: <b>disengaja</b>, <b>berulang</b>, dan <b>ada ketimpangan kekuatan</b>. Bentuknya bisa fisik, verbal, sosial, atau siber.</p>`, "Apa itu perundungan")}
${sec("Tanda yang Bunda lihat", table([{ h: "Yang Bunda lihat", w: "22%" }, { h: "Seperti apa", w: "40%" }, { h: "Yang perlu dilakukan", w: "26%" }, { h: "Tgl terlihat", w: "12%" }], [
  ["**Perubahan suasana hati**", "Lebih murung, mudah marah, atau menangis tanpa sebab yang jelas", "Ajak mengobrol di waktu santai, tanpa memaksa", ""],
  ["**Menghindari sekolah**", "Sering sakit perut atau pusing di pagi hari sekolah, minta pindah sekolah", "Cari tahu penyebabnya, hubungi wali kelas", ""],
  ["**Barang hilang atau rusak**", "Alat tulis, uang jajan, atau seragam sering hilang atau sobek", "Catat, lalu tanyakan dengan lembut", ""],
  ["**Luka yang tidak jelas**", "Memar atau luka dengan penjelasan yang tidak masuk akal", "Periksakan, catat, dan segera hubungi sekolah", ""],
  ["**Menarik diri dari teman**", "Tidak mau membicarakan teman, tidak lagi diundang bermain", "Perhatikan, kenali teman-temannya", ""],
  ["**Perubahan di dunia digital**", "Tiba-tiba menghindari gawai atau tampak gelisah setelah membaca pesan", "Tanyakan dengan tenang, lihat bersama", ""],
  ["**Tidur dan makan berubah**", "Sulit tidur, mimpi buruk, bekal tidak dimakan", "Gabungkan dengan tanda lain, lalu bertindak", ""],
  ["**Lainnya**", "Kembali mengompol, sering minta uang jajan lebih, takut ke tempat mengaji atau les, melampiaskan kesal ke adiknya", "Catat bersama tanda lain", ""],
]) + p("Satu tanda saja belum tentu berarti bullying. Namun jika beberapa tanda muncul bersamaan dan berlangsung lebih dari dua minggu, saatnya Bunda mengajak ananda bicara.", "small"))}
<div class="pb"></div>
${sec("Jika ananda dirundung", check([
  "**Dengarkan dengan tenang.** Tahan rasa marah atau panik.",
  "**Percayai dan jangan menyalahkan.** “Bunda percaya. Ini bukan salahmu.”",
  "**Jangan menyuruh membalas dengan kekerasan.**",
  "**Catat kejadiannya** dan simpan bukti seperti foto luka atau tangkapan layar pesan.",
  "**Hubungi sekolah** dengan membawa catatan. Minta rencana tindak lanjut yang jelas dan sepakati waktu memeriksa perkembangannya.",
  "**Jangan mendatangi atau memarahi anak pelaku sendiri.**",
  "**Jika sekolah tidak menangani,** laporkan ke dinas pendidikan setempat atau ke SAPA 129.",
  "**Pulihkan rasa percaya dirinya** lewat kegiatan dan pertemanan yang membuatnya merasa berharga.",
]), { keep: true, sub: "Bab 10.3" })}
${sec("Catatan kejadian", table([{ h: "Tgl / jam", w: "13%" }, { h: "Di mana", w: "15%" }, { h: "Siapa saja", w: "17%" }, { h: "Apa yang terjadi", w: "35%" }, { h: "Bukti disimpan", w: "20%" }], [], { blank: 6, tall: true }))}
${sec("Ke mana melapor", table([{ h: "Situasi", w: "38%" }, { h: "Tempat melapor", w: "62%" }], [
  ["Perundungan atau kekerasan di sekolah", "Wali kelas dan kepala sekolah; jika tidak ditangani, dinas pendidikan kabupaten/kota"],
  ["Kekerasan terhadap anak, di mana pun", "**SAPA 129** KemenPPPA: telepon **129** atau WhatsApp **08111-129-129**; atau UPTD PPA di daerah Bunda"],
  ["Keadaan darurat atau anak dalam bahaya saat itu juga", "Polisi **110**"],
  ["Luka fisik atau dugaan kekerasan seksual", "Puskesmas atau rumah sakit terdekat, sekaligus melapor"],
]), { keep: true, sub: "Bab 10.8" })}
${note(`<p>Segera minta bantuan jika ananda terluka secara fisik atau mendapat ancaman serius, ada dugaan kekerasan seksual (termasuk diminta foto atau video bagian pribadi), atau ananda berbicara tentang ingin menyakiti dirinya sendiri atau tidak ingin hidup lagi. Hubungi tenaga kesehatan atau psikolog sesegera mungkin.</p>`, "Segera")}`,
};

/* ======================================================================
 * 12. CHECKLIST KEAMANAN DIGITAL — Bab 9.3–9.6, minibook Gawai 3.2, 3.3, 4.2–4.6
 * ==================================================================== */
const digital = {
  id: "checklist-keamanan-digital",
  file: "SmartKidsKit-Checklist-Keamanan-Digital",
  html: () => `
${head({ title: "Checklist Keamanan Digital", art: "wifishield", tone: "sage", lead: "Isi sebelum memberi ananda perangkat, akun, atau aplikasi baru. Pagar teknologi bisa ditembus. Kedekatan dan kebiasaan bercerita tetap menjadi pagar utama.", ref: "Bab 9 dan Minibook Ananda dan Gawai (Bab 3–4)" })}
${fields([["Perangkat / aplikasi", ""], ["Tanggal dicek", "s"]])}
${sec("Sebelum memberi HP sendiri", check([
  "Apakah ananda benar-benar membutuhkannya, misalnya untuk dihubungi saat pulang sekolah sendiri?",
  "Apakah ia sudah bisa mengikuti aturan waktu layar tanpa selalu diingatkan?",
  "Apakah ia jujur tentang apa yang ia tonton dan mainkan?",
  "Apakah ia mau bercerita jika melihat sesuatu yang membuatnya tidak nyaman?",
  "Apakah Bunda siap mendampingi dan mengatur perangkatnya?",
]) + p("Jika belum: pakai tablet atau HP keluarga yang disimpan di ruang bersama, atau HP sederhana yang hanya untuk menelepon dan mengirim pesan kepada keluarga.", "small"), { keep: true, sub: "Bab 9.3" })}
${sec("1. Perangkat dan akun", check([
  "Buat akun khusus anak di perangkat, bukan memakai akun Bunda.",
  "Hubungkan akun anak ke akun orang tua.",
  "Buat kata sandi atau PIN orang tua yang tidak diketahui ananda.",
  "Perbarui sistem perangkat ke versi terbaru.",
  "HP lama milik Bunda: kembalikan ke pengaturan pabrik dan hapus semua akun Bunda.",
]), { keep: true, sub: "Gawai 4.2" })}
${sec("2. Batas waktu dan jam henti", check([
  "Atur batas waktu harian sesuai Kesepakatan Gawai Keluarga.",
  "Atur jam henti, misalnya pukul 19.30 sampai 06.00.",
  "Atur batas per aplikasi, misalnya game maksimal 30 menit.",
  "Izinkan aplikasi penting selalu bisa dipakai, seperti telepon ke orang tua.",
]), { keep: true, sub: "Gawai 4.3" })}
${sec("3. Unduhan dan pembelian", check([
  "Aktifkan “minta izin untuk mengunduh” di toko aplikasi.",
  "Atur batas usia aplikasi sesuai usia ananda.",
  "Wajibkan persetujuan untuk setiap pembelian, termasuk di dalam game.",
  "Tidak menyimpan kartu kredit, rekening, atau dompet digital di perangkat ananda.",
]), { keep: true, sub: "Gawai 4.4" })}
${sec("4. Aplikasi video", check([
  "Pakai aplikasi atau mode khusus anak dengan kelompok usia yang sesuai.",
  "Putar otomatis dimatikan.",
  "Kanal dibatasi pada yang sudah Bunda kenal.",
  "Aktifkan pencarian aman (*SafeSearch*) di mesin pencari dan aplikasi video.",
]), { keep: true, sub: "Bab 9.6, Gawai 3.3" })}
${sec("5. Game", check([
  { t: "Label usia sesuai", sub: "IGRS (Indonesia Game Rating System): 3+, 7+, 13+, 15+, 18+. Label bukan jaminan sempurna." },
  "Fitur chat dengan orang asing dimatikan atau dibatasi pada teman yang dikenal.",
  "Pembelian dalam aplikasi (koin, *skin*, *gacha*) harus disetujui orang tua.",
  "Mode bermain sendiri atau bersama teman yang dikenal.",
  "Bunda sudah mencoba game ini 10–15 menit, atau menonton ulasannya.",
  "Waspadai judi berkedok game: kotak hadiah acak berbayar, ajakan “main dapat duit”.",
]), { keep: true, sub: "Bab 9.4, Gawai 3.2" })}
${sec("6. Jaringan dan rumah", check([
  "Penyaring konten di Wi-Fi rumah (tanyakan ke penyedia internet).",
  "Berbagi lokasi dimatikan di aplikasi yang tidak memerlukannya.",
  "Perangkat dipakai di ruang keluarga, bukan di kamar.",
  "Semua gawai disimpan di luar kamar tidur di malam hari.",
  "Tidak ada akun media sosial sendiri untuk ananda (PP Tunas: di bawah 13 tahun hanya platform berisiko rendah dengan persetujuan orang tua).",
]), { keep: true, sub: "Bab 9.2, 9.6, Gawai 4.5" })}
${sec("7. Aturan emas internet (dibahas bersama ananda)", check([
  "Jangan memberikan data pribadi: nama lengkap, alamat, sekolah, nomor HP, dan foto.",
  "Jangan mengirim foto atau video diri kepada siapa pun yang dikenal lewat internet.",
  "Jangan pernah bertemu langsung dengan orang yang hanya dikenal di internet.",
  "Teman di internet belum tentu seperti yang ia katakan.",
  "Jika ada yang membuatmu takut, bingung, atau memintamu merahasiakan sesuatu, ceritakan ke Bunda. Kamu tidak akan dimarahi dan HP-mu tidak akan langsung disita.",
]), { keep: true, sub: "Bab 9.5" })}
${sec("Pemeriksaan pekanan (10 menit)", table([{ h: "Yang dicek", w: "52%" }, ...["Pekan 1", "Pekan 2", "Pekan 3", "Pekan 4"].map((h) => ({ h, c: true }))], [
  ["Laporan waktu layar: aplikasi apa yang paling lama dipakai", CB, CB, CB, CB],
  ["Aplikasi baru yang diminta atau terpasang", CB, CB, CB, CB],
  ["Pengaturan yang berubah", CB, CB, CB, CB],
  ["Mengobrol santai dengan ananda tentang hasilnya", CB, CB, CB, CB],
], { cls: "compact" }), { keep: true, sub: "Gawai 4.6" })}
${note(`<p>Ada orang yang meminta foto atau video ananda, mengajak bertemu, atau meminta merahasiakan percakapan: <b>simpan buktinya, jangan hapus</b>, lalu laporkan ke SAPA 129 (telepon 129 atau WhatsApp 08111-129-129) atau ke polisi.</p>`, "Segera bertindak")}`,
  css: "ul.check li{padding:.85mm 0}.sec{margin-bottom:3.6mm}h2{margin-bottom:1.6mm}",
};

/* ======================================================================
 * 13. CHECKLIST KAPAN MINTA BANTUAN AHLI — bagian "Kapan minta bantuan ahli?" Bab 1–12
 * ==================================================================== */
const ahliSec = (bab, judul, siapa, items, o = {}) => sec(`${bab} · ${judul}`, `<p class="who">${md(siapa)}</p>${check(items)}`, { keep: true, ...o });
const ahli = {
  id: "checklist-minta-bantuan-ahli",
  file: "SmartKidsKit-Checklist-Kapan-Minta-Bantuan-Ahli",
  html: () => `
${head({ title: "Checklist Kapan Minta Bantuan Ahli", icon: "heart", lead: "Kumpulan bagian “Kapan minta bantuan ahli?” dari setiap bab. Centang yang Bunda lihat, isi catatan di halaman terakhir, lalu bawa saat berkonsultasi. Rasa khawatir Bunda layak didengar.", ref: "Bab 1–12" })}
${note(`<p><b>Darurat:</b> Polisi 110 · Ambulans 119 · <b>SAPA 129</b> (telepon 129, WhatsApp 08111-129-129) untuk melapor kekerasan terhadap anak.</p><p>Satu tanda saja tidak selalu berarti ada masalah besar, tetapi tetap layak ditanyakan. Lebih baik bertanya dan ternyata tidak ada apa-apa, daripada diam.</p>`, "Nomor penting")}
${ahliSec("Bab 1", "Tantrum dan emosi", "Bicarakan dengan dokter anak atau psikolog anak jika:", [
  "Tantrum masih terjadi hampir setiap hari setelah ananda berusia 5 tahun, atau malah makin sering.",
  "Tantrum sering berlangsung lebih dari 15 menit dan sangat sulit ditenangkan.",
  "Ananda melukai dirinya sendiri (misalnya membenturkan kepala) atau melukai orang lain saat tantrum.",
  "Ananda menahan napas sampai bibirnya membiru atau sampai pingsan.",
  "Tantrum disertai keterlambatan bicara, sulit berinteraksi dengan orang lain, atau kemunduran kemampuan yang sudah dikuasai.",
  "Rasa takut membuatnya tidak bisa tidur, tidak mau sekolah, atau tidak mau lepas dari Bunda selama berminggu-minggu.",
  "Bunda sering merasa kehilangan kendali atau sangat tertekan saat menghadapi tantrumnya.",
])}
${ahliSec("Bab 2", "Kemandirian", "Bicarakan dengan dokter anak, psikolog anak, atau guru TK jika:", [
  "Ananda kehilangan kemampuan yang sebelumnya sudah ia kuasai, misalnya kembali mengompol terus-menerus.",
  "Di usia 5 tahun, ia masih sangat kesulitan melakukan sebagian besar kemampuan dasar, walaupun sudah sering dilatih.",
  "Ia masih sering mengompol di siang hari setelah usia 5 tahun.",
  "Ia sangat sulit mengikuti perintah sederhana dua langkah, misalnya “ambil sepatu lalu bawa ke sini”.",
  "Ia mendengkur keras hampir setiap malam atau tetap sangat mengantuk di siang hari walaupun jam tidurnya cukup.",
])}
${ahliSec("Bab 3", "Keselamatan tubuh", "**Segera** hubungi dokter anak, psikolog anak, atau layanan pengaduan resmi jika:", [
  "Ananda bercerita ada orang yang menyentuh bagian pribadinya atau memintanya merahasiakan sesuatu yang membuatnya takut.",
  "Ada nyeri, luka, kemerahan, atau cairan yang tidak biasa di area kelamin atau dubur.",
  "Tiba-tiba ia sangat takut atau menolak bertemu orang tertentu atau pergi ke tempat tertentu.",
  "Ia menunjukkan pengetahuan atau perilaku seksual yang tidak sesuai usianya.",
  "Muncul perubahan besar yang menetap, seperti kembali mengompol, mimpi buruk berulang, atau menjadi sangat pendiam dan murung.",
])}
${ahliSec("Bab 4", "Layar pertama", "Bicarakan dengan dokter anak atau psikolog anak jika:", [
  "Ananda mengamuk hebat dan berkepanjangan setiap kali waktu layar dihentikan, walaupun aturan sudah konsisten berminggu-minggu.",
  "Ia tidak lagi tertarik bermain hal lain selain gawai.",
  "Kemampuan bicaranya terasa tertinggal dibanding anak seusianya, atau ia jarang menanggapi saat diajak bicara.",
  "Tidurnya terganggu terus-menerus.",
  "Ia meniru adegan kekerasan atau adegan dewasa yang ia lihat di layar.",
  "Ia menjadi sangat menarik diri dari keluarga dan teman.",
])}
${ahliSec("Bab 5", "Siap masuk SD", "Bicarakan dengan guru TK, psikolog anak, atau dokter anak jika:", [
  "Menjelang usia masuk SD, ananda masih sangat kesulitan berpisah dari Bunda, misalnya menangis hebat setiap hari selama berminggu-minggu di TK.",
  "Ia sangat sulit memusatkan perhatian walau untuk kegiatan yang ia sukai, dan ini dikeluhkan juga oleh guru TK.",
  "Kemampuan bicaranya sulit dipahami orang lain di luar keluarga.",
  "Ia kesulitan sekali memegang pensil, menggunting, atau berlari dan melompat dibanding teman sebayanya.",
  "Bunda berencana mendaftarkan ananda di usia 5 tahun 6 bulan (rekomendasi tertulis psikolog atau dewan guru diperlukan).",
])}
${ahliSec("Bab 6", "Makan, tidur, dan tumbuh", "Bicarakan dengan dokter anak atau ahli gizi jika:", [
  "Berat badan ananda tidak naik atau malah turun dalam beberapa kali penimbangan berturut-turut.",
  "Grafik pertumbuhannya keluar dari jalur normal di Buku KIA, baik terlalu rendah maupun terlalu tinggi.",
  "Ia hanya mau makan sangat sedikit jenis makanan sampai Bunda khawatir gizinya tidak cukup.",
  "Ia sering tampak pucat, lemas, atau mudah sakit.",
  "Ia tersedak atau kesulitan menelan makanan bertekstur.",
  "Ia mendengkur keras hampir setiap malam, sering terbangun, atau tetap sangat mengantuk di siang hari.",
  "Ada gigi berlubang atau keluhan sakit gigi.",
])}
${ahliSec("Bab 7", "Awal SD dan belajar", "Bicarakan dengan wali kelas, psikolog anak, atau dokter anak jika:", [
  "Ananda menolak sekolah lebih dari satu pekan walaupun sudah dicoba langkah-langkah di Bab 7.",
  "Keluhan fisik seperti sakit perut atau sakit kepala terus berulang di hari sekolah.",
  "Ada tanda ia diganggu atau disakiti di sekolah (lihat Bab 10).",
  "Ia tampak sangat sedih, menarik diri, atau kehilangan minat pada hal-hal yang biasa ia sukai selama lebih dari dua pekan.",
  "Di akhir kelas 2, ia masih sangat kesulitan membaca, menulis, atau berhitung dibanding teman sekelasnya, walaupun sudah rutin berlatih.",
  "Guru dan Bunda sama-sama melihat ia sangat sulit memusatkan perhatian, baik di rumah maupun di sekolah.",
  "Ia sering menyipitkan mata, mengeluh tulisan di papan tidak terlihat, atau sering sakit kepala saat membaca. Periksakan penglihatannya.",
])}
${ahliSec("Bab 8", "Teman dan saudara", "Bicarakan dengan wali kelas, guru BK, atau psikolog anak jika:", [
  "Pertengkaran antar-saudara sering berujung kekerasan fisik yang berbahaya.",
  "Konflik anak-anak sudah sangat mengganggu suasana rumah atau hubungan Bunda dan Ayah.",
  "Ananda terus-menerus dikucilkan atau tidak punya teman sama sekali dan tampak sangat kesepian selama berminggu-minggu.",
  "Ananda sering menyakiti, mengancam, atau mengejek teman dengan sengaja.",
  "Ia tiba-tiba menjauh dari semua teman yang dulu dekat dengannya, disertai perubahan suasana hati yang besar.",
  "Ada tanda ia dirundung atau merundung (lihat Bab 10).",
])}
${ahliSec("Bab 9", "Gawai dan internet", "**Segera bertindak** dan minta bantuan jika:", [
  "Ada orang yang meminta foto atau video ananda, mengajak bertemu, atau meminta merahasiakan percakapan. Simpan buktinya, jangan hapus, lalu laporkan ke SAPA 129 atau polisi.",
  "Ananda menjadi korban perundungan siber.",
  "Ananda terpapar judi online.",
])}
${ahliSec("Bab 9", "Gawai dan internet", "Bicarakan dengan psikolog anak atau dokter anak jika:", [
  "Ananda marah hebat, berbohong, atau mencuri waktu untuk bermain gawai secara berulang.",
  "Nilai sekolah turun, tidur terganggu, atau ia meninggalkan kegiatan yang dulu ia sukai karena gawai.",
  "Ia tampak cemas, sedih, atau menarik diri setelah memakai gawai.",
])}
${ahliSec("Bab 10", "Perundungan", "**Segera** minta bantuan jika:", [
  "Ananda terluka secara fisik atau mendapat ancaman yang serius.",
  "Ada dugaan kekerasan seksual, termasuk diminta foto atau video bagian pribadi.",
  "Ananda berbicara tentang ingin menyakiti dirinya sendiri atau tidak ingin hidup lagi. Hubungi tenaga kesehatan atau psikolog sesegera mungkin.",
])}
${ahliSec("Bab 10", "Perundungan", "Bicarakan dengan psikolog anak jika:", [
  "Perundungan sudah berhenti, tetapi ananda masih sangat cemas, murung, atau takut ke sekolah selama berminggu-minggu.",
  "Ananda berulang kali merundung teman walaupun sudah diberi konsekuensi.",
  "Prestasi, tidur, atau nafsu makannya terganggu dalam waktu lama.",
])}
${ahliSec("Bab 11", "Ibadah", "Bicarakan dengan psikolog anak atau ustaz/ustazah yang Bunda percaya jika:", [
  "Ananda sangat cemas atau ketakutan berlebihan tentang dosa, misalnya mengulang wudu atau salat berkali-kali karena merasa tidak pernah benar.",
  "Ananda menolak semua bentuk ibadah dengan marah besar dan menetap, padahal pendekatan sudah lembut.",
  "Ada tanda ananda mengalami pengalaman buruk di tempat mengaji, seperti takut pergi atau perubahan perilaku setelah pulang.",
])}
${ahliSec("Bab 11", "Latihan puasa", "Bicarakan dengan dokter anak jika:", [
  "Ananda punya kondisi kesehatan tertentu dan Bunda ingin melatihnya berpuasa.",
  "Saat latihan puasa ia pernah pingsan, sangat lemas, atau muntah-muntah.",
])}
${ahliSec("Bab 12", "Pubertas", "Bicarakan dengan dokter anak jika:", [
  "Anak perempuan menunjukkan tanda pubertas, seperti payudara tumbuh, sebelum usia 8 tahun.",
  "Anak laki-laki menunjukkan tanda pubertas, seperti testis atau penis membesar, sebelum usia 9 tahun.",
  "Pubertas sudah dimulai lalu tampak berhenti.",
  "Anak perempuan mengalami haid yang sangat banyak atau nyeri haid hebat sampai tidak bisa beraktivitas.",
  "Belum ada tanda pubertas sama sekali di usia 13 tahun pada anak perempuan atau 14 tahun pada anak laki-laki.",
])}
${ahliSec("Bab 12", "Pubertas", "Bicarakan dengan psikolog anak jika:", [
  "Ananda sangat cemas atau malu dengan perubahan tubuhnya sampai menghindari sekolah atau teman.",
  "Ia menjadi sangat khawatir tentang berat badan atau bentuk tubuh, atau pola makannya berubah drastis.",
  "Ia tampak sedih, murung, atau menarik diri selama lebih dari dua pekan.",
])}
<div class="pb"></div>
${head({ title: "Catatan Sebelum Konsultasi", icon: "note", lead: "Isi sebelum bertemu dokter anak, psikolog, atau guru. Catatan yang jelas membantu mereka memahami ananda lebih cepat.", ref: "Bab 12 dan Lampiran B" })}
${fields([["Nama ananda", ""], ["Usia", "s"], ["Tanggal konsultasi", "s"], ["Bertemu dengan", ""]])}
${sec("Yang Bunda lihat", table([{ h: "Tanda / perilaku", w: "34%" }, { h: "Sejak kapan", w: "16%" }, { h: "Seberapa sering", w: "18%" }, { h: "Situasi saat muncul", w: "32%" }], [], { blank: 6, tall: true }))}
${sec("Yang sudah dicoba di rumah", lines(4))}
${sec("Pertanyaan untuk ahli", lines(4))}
${sec("Saran dan langkah berikutnya", `${lines(4)}${fields([["Kontrol berikutnya", "s"], ["Nomor yang bisa dihubungi", ""]])}`)}
<p class="end">Bunda merasa ada yang berbeda dan tidak tenang? Rasa khawatir itu layak didengar. 🤍</p>`,
  css: ".who{margin:0 0 1mm;font-weight:600;color:var(--soft);font-size:8.8pt}.sec{margin-bottom:4.5mm}ul.check li{padding:1.1mm 0}",
};

const ALL = [planner, jurnal, ibadah, reward, gawai, jadwalBelajar, tugas, bekal, kesiapanSD, kemandirian, dirundung, digital, ahli];

/* ---------------- render ---------------- */
const page = (b) => `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${esc(b.file)}</title>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>${CSS}${b.css || ""}</style></head><body>${b.draft ? `<div class="draft">${esc(b.draft)}</div>` : ""}${b.html()}</body></html>`;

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
    await pg.pdf({
      path: path.join(OUT, b.file + ".pdf"),
      format: "A4",
      landscape: !!b.landscape,
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="width:100%;font:7px sans-serif;color:#8a9894;padding:0 14mm;display:flex;justify-content:space-between"><span>${b.draft ? '<b style="color:#b5533c">DRAF, BELUM DITINJAU</b> · ' : ""}${LABEL} — hanya untuk pembeli, mohon tidak disebarluaskan</span><span><span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`,
      margin: { top: "13mm", bottom: "15mm", left: "14mm", right: "14mm" },
    });
    const pages = (fs.readFileSync(path.join(OUT, b.file + ".pdf"), "latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
    console.log(`✓ ${b.file}.pdf  (${pages} hlm)`);
  }
  await browser.close();
})();
