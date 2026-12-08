/*
 * MESIN LEMBAR SIAP CETAK — Teman Ummi
 * --------------------------------------------------------------------------
 * Helper + gaya + render PDF yang dipakai bonus/build.js (pola sama dengan Bride Kit).
 * Berkas ini identik di setiap seri; isi lembar ada di bonus/build.js masing-masing.
 */
const fs = require("fs");
const path = require("path");

/* ---------------- helper ---------------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");
const CB = '<span class="cb"></span>';
const tag = (t) => (t ? `<span class="tag">${esc(t)}</span>` : "");

let ART = () => "";
let KICKER = "Teman Ummi";
function setup(o) {
  if (o.art) ART = o.art;
  if (o.kicker) KICKER = o.kicker;
}

function head(o) {
  const art = o.art ? `<div class="art">${ART(o.art, o.tone, o.seed)}</div>` : "";
  return `<header class="head">
    <div class="ht">
      <p class="kicker">${esc(o.kicker || KICKER)} <span>· Lembar siap cetak</span></p>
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
const ol = (items) => `<ol class="steps">${items.map((i) => `<li>${md(i)}</li>`).join("")}</ol>`;
const lines = (n, cls = "") => `<div class="lines ${cls}">${"<i></i>".repeat(n)}</div>`;
const field = (label, w = "") => `<span class="field ${w}"><em>${md(label)}</em><i></i></span>`;
const fields = (arr) => `<div class="fields">${arr.map((f) => (Array.isArray(f) ? field(f[0], f[1]) : field(f))).join("")}</div>`;
const box = (title, body, cls = "") => `<div class="box ${cls}">${title ? `<h3>${md(title)}</h3>` : ""}${body}</div>`;
const alert = (title, body, lvl = "red") => `<div class="alert ${lvl}"><p class="at">${md(title)}</p>${body}</div>`;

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
  const th = `<thead><tr>${cols.map((c) => `<th>${c.h.includes("<br>") ? c.h : md(c.h)}</th>`).join("")}</tr></thead>`;
  // isi sel: teks markdown; CB dan <br> di dalam teks dibiarkan sebagai HTML
  const rich = (v) => String(v).split(/(<[^>]+>)/).map((x) => (x.startsWith("<") ? x : md(x))).join("");
  const cell = (v) => (v === CB ? `<td class="c">${CB}</td>` : `<td>${v == null ? "" : rich(v)}</td>`);
  const body = rows.map((r) => `<tr${r.group ? ' class="grp"' : ""}>${r.group ? `<td colspan="${cols.length}">${md(r.group)}</td>` : r.map(cell).join("")}</tr>`).join("");
  const blank = Array.from({ length: o.blank || 0 }, () => `<tr>${cols.map((c) => (c.cb ? `<td class="c">${CB}</td>` : "<td></td>")).join("")}</tr>`).join("");
  const foot = o.total ? `<tfoot><tr>${o.total.map((v) => `<td>${md(v)}</td>`).join("")}</tr></tfoot>` : "";
  return `<table class="form${o.tall ? " tall" : ""}${o.cls ? " " + o.cls : ""}">${colg}${th}<tbody>${body}${blank}</tbody>${foot}</table>`;
}
const G = (group) => ({ group });

// tabel info (bukan isian): baris tidak dipaksa tinggi
const info = (cols, rows, o = {}) => table(cols, rows, { ...o, cls: `info ${o.cls || ""}` });

/* ---------------- gaya ---------------- */
const CSS = `
:root{--ink:#2f2838;--soft:#625a69;--muted:#958a9b;--acc:#8e6c9f;--accd:#6a4c7c;--accs:#eee7f2;--blush:#f6f1f7;--line:#e6dceb;--gold:#c9a46a;--red:#b5533c;--reds:#fbeae5;--amb:#a87a1c;--ambs:#fbf1dc;--grn:#4f7a5a;--grns:#e6efe7;--paper:#fff}
body.ayah{--ink:#2a2f28;--soft:#5a6157;--muted:#8a8f84;--acc:#5a7a62;--accd:#36503f;--accs:#e3ebe0;--blush:#f2ede3;--line:#e0ddd2;--gold:#b07a4a}
body.mtb{--ink:#34332e;--soft:#66625a;--muted:#8f8a80;--acc:#7a9283;--accd:#566e60;--accs:#e6ede7;--blush:#f5ede4;--line:#e6e0d4;--gold:#c4a676}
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
ol.steps{margin:0 0 2mm;padding-left:5mm}ol.steps li{margin:0 0 1.2mm;padding-left:.6mm}ol.steps li::marker{font-weight:700;color:var(--accd)}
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
table.form.info td{height:auto;padding:1.5mm 2mm;vertical-align:top;font-size:8.5pt}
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
.alert{border-radius:3mm;padding:3mm 4mm;margin:0 0 3.5mm;break-inside:avoid;border-left:2.4pt solid}
.alert .at{font:700 10pt/1.3 "Plus Jakarta Sans";margin:0 0 1.4mm}
.alert ul{margin:0;padding-left:4.4mm}.alert li{margin:0 0 .8mm}
.alert.red{background:var(--reds);border-color:var(--red)}.alert.red .at{color:var(--red)}
.alert.amb{background:var(--ambs);border-color:var(--amb)}.alert.amb .at{color:var(--amb)}
.alert.grn{background:var(--grns);border-color:var(--grn)}.alert.grn .at{color:var(--grn)}
.pb{break-before:page}
.draft{border:1.2pt dashed #b5533c;color:#b5533c;background:#fff5f2;border-radius:2mm;padding:2mm 3mm;margin:0 0 4mm;font:700 8.4pt/1.35 "Plus Jakarta Sans"}
.end{margin-top:6mm;text-align:center;font:italic 500 9.4pt Fraunces,Georgia,serif;color:var(--soft)}
.small{font-size:8pt;color:var(--muted)}
.q{break-inside:avoid;margin:0 0 3.4mm}
.q .qq{display:flex;gap:2mm;font-weight:600;margin-bottom:.6mm}
.q .qq b{color:var(--acc);flex:none}
.q .qq em{font-style:normal;font:600 7pt "Plus Jakarta Sans";color:var(--accd);background:var(--accs);border-radius:9pt;padding:.7mm 1.8mm;margin-left:1mm;white-space:nowrap;align-self:flex-start}
.q .lines i{height:6.4mm}
.cut{border:1pt dashed var(--muted);border-radius:3mm;padding:4mm;break-inside:avoid}
.ar{font:400 15pt/1.9 Amiri,serif;direction:rtl;text-align:right;color:var(--ink);margin:0 0 1.4mm}
.lat{font:italic 500 9.6pt/1.45 Fraunces,Georgia,serif;color:var(--accd);margin:0 0 1.2mm}
.arti{margin:0 0 1.2mm;font-size:9pt}
.src{margin:0;font:700 7.2pt "Plus Jakarta Sans";letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.big{font:600 15pt/1.2 Fraunces,Georgia,serif;color:var(--accd)}
`;

const page = (b, kitCss = "") => `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${esc(b.file)}</title>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Amiri:wght@400;700&display=swap" rel="stylesheet">
<style>${CSS}${kitCss}${b.css || ""}</style></head><body class="${b.theme || ""}">${b.draft ? `<div class="draft">${esc(b.draft)}</div>` : ""}${b.html()}</body></html>`;

/* ---------------- render ---------------- */
// o.label(b) → teks footer, o.color(b) → warna footer
async function render(ALL, o) {
  const { chromium } = require("playwright");
  const only = process.argv[2];
  fs.mkdirSync(o.out, { recursive: true });
  const browser = await chromium.launch();
  const pg = await browser.newPage();
  const list = ALL.filter((x) => !only || x.id.includes(only));
  for (const b of list) {
    const html = page(b, o.css);
    if (process.env.HTML) fs.writeFileSync(path.join(o.out, b.file + ".html"), html);
    await pg.setContent(html, { waitUntil: "networkidle" });
    await pg.evaluate(() => document.fonts.ready);
    const size = b.size || { format: "A4", landscape: !!b.landscape };
    const m = b.margin || { top: "13mm", bottom: "15mm", left: "14mm", right: "14mm" };
    await pg.pdf({
      path: path.join(o.out, b.file + ".pdf"),
      ...size,
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="width:100%;font:7px sans-serif;color:${o.color(b)};padding:0 ${m.left};display:flex;justify-content:space-between"><span>${b.draft ? '<b style="color:#b5533c">DRAF, BELUM DITINJAU</b> · ' : ""}${o.label(b)} — hanya untuk pembeli, mohon tidak disebarluaskan</span><span><span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`,
      margin: m,
    });
    const buf = fs.readFileSync(path.join(o.out, b.file + ".pdf"), "latin1");
    const pages = (buf.match(/\/Type\s*\/Page[^s]/g) || []).length;
    console.log(`✓ ${b.file}.pdf  (${pages} hlm)`);
  }
  await browser.close();
  return list.length;
}

module.exports = { esc, md, CB, tag, setup, head, sec, note, p, ul, ol, lines, field, fields, box, alert, check, table, G, info, render, CSS };
