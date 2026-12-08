#!/usr/bin/env node
/*
 * LEMBAR SIAP CETAK — bonus Mom & Baby Kit & minibook Ayah Siaga · Teman Ummi
 * --------------------------------------------------------------------------
 * Pakai:   node bonus/build.js              → semua PDF ke bonus/pdf/
 *          node bonus/build.js imunisasi    → hanya bonus yang id-nya mengandung kata itu
 *          HTML=1 node bonus/build.js       → sekalian simpan versi HTML untuk diperiksa
 * Isi setiap lembar diambil dari naskah (content/*.md). Bila naskah berubah, sesuaikan di bonus/lembar/*.js.
 * Butuh Playwright + Chromium (sudah terpasang di lingkungan kerja).
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(__dirname, "pdf");
global.window = {};
for (const f of ["illustrations", "illus-baby", "infographics", "infographics-ayah"]) require(path.join(ROOT, "src", f + ".js"));
const ILLUS = window.ILLUS, INFO = window.INFO;

/* ---------------- helper ---------------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");
const CB = '<span class="cb"></span>';
const tag = (t) => (t ? `<span class="tag">${esc(t)}</span>` : "");
const KB = "Mom & Baby Kit · Teman Ummi";
const KA = "Ayah Siaga · Teman Ummi";

function head(o) {
  const art = o.icon ? `<div class="art icon">${INFO.icon(o.icon)}</div>` : o.art ? `<div class="art">${ILLUS.compose(o.art, { tone: o.tone || "rose", seed: o.seed || 0 })}</div>` : "";
  return `<header class="head">
    <div class="ht">
      <p class="kicker">${esc(o.kicker || KB)} <span>· Lembar siap cetak</span></p>
      <h1>${esc(o.title)}</h1>
      ${o.lead ? `<p class="lead">${md(o.lead)}</p>` : ""}
      ${o.ref ? `<p class="ref">Pendamping ${esc(o.ref)}</p>` : ""}
    </div>${art}
  </header>`;
}
const sec = (title, body, o = {}) =>
  `<section class="sec${o.keep ? " keep" : ""}${o.cls ? " " + o.cls : ""}"><h2>${md(title)}${o.sub ? ` <small>${md(o.sub)}</small>` : ""}</h2>${body}</section>`;
const note = (html, title, cls = "") => `<div class="note ${cls}">${title ? `<p class="nt">${esc(title)}</p>` : ""}${html}</div>`;
const p = (s, cls) => `<p${cls ? ` class="${cls}"` : ""}>${md(s)}</p>`;
const ul = (items) => `<ul class="dots">${items.map((i) => `<li>${md(i)}</li>`).join("")}</ul>`;
const ol = (items) => `<ol class="steps">${items.map((i) => `<li>${md(i)}</li>`).join("")}</ol>`;
const lines = (n, cls = "") => `<div class="lines ${cls}">${"<i></i>".repeat(n)}</div>`;
const field = (label, w = "") => `<span class="field ${w}"><em>${md(label)}</em><i></i></span>`;
const fields = (arr) => `<div class="fields">${arr.map((f) => (Array.isArray(f) ? field(f[0], f[1]) : field(f))).join("")}</div>`;
const box = (title, body, cls = "") => `<div class="box ${cls}">${title ? `<h3>${md(title)}</h3>` : ""}${body}</div>`;
const end = (s) => `<p class="end">${md(s)}</p>`;
const pb = '<div class="pb"></div>';

// daftar centang: item = "teks" | { t, sub, tag }
function check(items, o = {}) {
  return `<ul class="check${o.cols ? " cols" : ""}">${items
    .map((it) => {
      const x = typeof it === "string" ? { t: it } : it;
      return `<li>${CB}<span class="ct">${md(x.t)}${x.sub ? `<small>${md(x.sub)}</small>` : ""}</span>${tag(x.tag)}${o.date ? '<span class="dt">tgl ……</span>' : ""}</li>`;
    })
    .join("")}</ul>`;
}

// tabel isian: cols = [{h, w, cb}], rows = isi awal, blank = baris kosong
function table(cols, rows = [], o = {}) {
  const colg = `<colgroup>${cols.map((c) => `<col style="width:${c.w || "auto"}">`).join("")}</colgroup>`;
  const th = `<thead><tr>${cols.map((c) => `<th>${c.h.includes("<") ? c.h : md(c.h)}</th>`).join("")}</tr></thead>`;
  const cell = (v, i) => (v === CB ? `<td class="c">${CB}</td>` : `<td${cols[i] && cols[i].cls ? ` class="${cols[i].cls}"` : ""}>${v == null ? "" : String(v).startsWith("<") ? v : md(v)}</td>`);
  const body = rows.map((r) => `<tr${r.group ? ' class="grp"' : ""}>${r.group ? `<td colspan="${cols.length}">${md(r.group)}</td>` : r.map(cell).join("")}</tr>`).join("");
  const blank = Array.from({ length: o.blank || 0 }, () => `<tr>${cols.map((c) => (c.cb ? `<td class="c">${CB}</td>` : "<td></td>")).join("")}</tr>`).join("");
  const foot = o.total ? `<tfoot><tr>${o.total.map((v) => `<td>${md(v)}</td>`).join("")}</tr></tfoot>` : "";
  return `<table class="form${o.tall ? " tall" : ""}${o.cls ? " " + o.cls : ""}">${colg}${th}<tbody>${body}${blank}</tbody>${foot}</table>`;
}
const G = (group) => ({ group });
// lampu: kotak berwarna merah/kuning/hijau
const lamp = (kind, title, body) => `<div class="lamp ${kind}"><p class="lt">${md(title)}</p>${body}</div>`;

const H = { esc, md, CB, tag, KB, KA, head, sec, note, p, ul, ol, lines, field, fields, box, end, pb, check, table, G, lamp, ILLUS, INFO };

/* ---------------- gaya ---------------- */
const CSS = `
:root{--ink:#2f2838;--soft:#625a6c;--muted:#978fa0;--acc:#8e6c9f;--accd:#6a4c7c;--accs:#eee7f2;--blush:#f6f1f7;--sage:#6f93a8;--sages:#e3edf2;--gold:#c4a170;--peach:#e3a487;--line:#e6dde6;--paper:#fff}
body.ayah{--ink:#2a2f28;--soft:#5a6157;--muted:#8a8f84;--acc:#5a7a62;--accd:#36503f;--accs:#e3ebe0;--blush:#f2ede3;--gold:#b07a4a;--peach:#c98f62;--line:#dedbd0}
body.ayah .art svg{filter:saturate(.8)}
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
.note.warn{background:#fdf0ec;color:#7a3b2c}.note.warn .nt{color:#b5533c}
ul.dots{margin:0 0 2mm;padding-left:4.4mm}ul.dots li{margin:0 0 .8mm}
ol.steps{margin:0 0 2mm;padding-left:5mm}ol.steps li{margin:0 0 1mm;padding-left:1mm}ol.steps li::marker{font-weight:700;color:var(--accd)}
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
table.form.info td{height:auto;padding:1.6mm 2mm;vertical-align:top}
table.form.mini{font-size:7.8pt}table.form.mini th{font-size:7pt;padding:1.2mm 1.2mm}table.form.mini td{height:6mm;padding:.6mm 1.2mm}
table.form td.c{text-align:center}
table.form td.b{font-weight:700;color:var(--accd)}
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
.box.fill{background:var(--blush);border:0}
.pb{break-before:page}
.lamp{border-radius:3mm;padding:3mm 4mm;margin:0 0 3.5mm;break-inside:avoid;border-left:2.4mm solid}
.lamp .lt{font:700 10pt/1.3 "Plus Jakarta Sans";margin:0 0 1.4mm}
.lamp ul{margin:0;padding-left:4.4mm}.lamp li{margin:0 0 .7mm}
.lamp.merah{background:#fbebe8;border-color:#c0553f}.lamp.merah .lt{color:#a3402c}
.lamp.kuning{background:#fbf3e1;border-color:#d4a43c}.lamp.kuning .lt{color:#8f6a14}
.lamp.hijau{background:#e9f1ea;border-color:#6f9a78}.lamp.hijau .lt{color:#3f6b49}
.draft{border:1.2pt dashed #b5533c;color:#b5533c;background:#fff5f2;border-radius:2mm;padding:2mm 3mm;margin:0 0 4mm;font:700 8.4pt/1.35 "Plus Jakarta Sans"}
.end{margin-top:6mm;text-align:center;font:italic 500 9.4pt Fraunces,Georgia,serif;color:var(--soft)}
.small{font-size:8pt;color:var(--muted)}
.big119{font:700 15pt/1.2 "Plus Jakarta Sans";color:#a3402c}
`;

/* ---------------- daftar lembar ---------------- */
const ALL = ["bunda-1", "bunda-2", "bunda-3", "ayah"].flatMap((f) => {
  const file = path.join(__dirname, "lembar", f + ".js");
  return fs.existsSync(file) ? require(file)(H) : [];
});

/* ---------------- render ---------------- */
const page = (b) => `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${esc(b.file)}</title>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Amiri:wght@400;700&display=swap" rel="stylesheet">
<style>${CSS}${b.css || ""}</style></head><body class="${b.theme || ""}">${b.draft ? `<div class="draft">${esc(b.draft)}</div>` : ""}${b.html()}</body></html>`;

if (require.main === module) (async () => {
  const only = process.argv[2];
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const pg = await browser.newPage();
  for (const b of ALL.filter((x) => !only || x.id.includes(only))) {
    const html = page(b);
    if (process.env.HTML) fs.writeFileSync(path.join(OUT, b.file + ".html"), html);
    await pg.setContent(html, { waitUntil: "networkidle" });
    await pg.evaluate(() => document.fonts.ready);
    const label = b.theme === "ayah" ? KA : KB;
    const color = b.theme === "ayah" ? "#8a8f84" : "#978fa0";
    await pg.pdf({
      path: path.join(OUT, b.file + ".pdf"),
      format: "A4",
      landscape: !!b.landscape,
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="width:100%;font:7px sans-serif;color:${color};padding:0 14mm;display:flex;justify-content:space-between"><span>${b.draft ? '<b style="color:#b5533c">DRAF, BELUM DITINJAU</b> · ' : ""}${esc(label)} — hanya untuk pembeli, mohon tidak disebarluaskan</span><span><span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`,
      margin: { top: "13mm", bottom: "15mm", left: "14mm", right: "14mm" },
    });
    const buf = fs.readFileSync(path.join(OUT, b.file + ".pdf"), "latin1");
    const pages = (buf.match(/\/Type\s*\/Page[^s]/g) || []).length;
    console.log(`✓ ${b.file}.pdf  (${pages} hlm)${b.draft ? "  DRAF" : ""}`);
  }
  await browser.close();
})();

module.exports = { ALL };
