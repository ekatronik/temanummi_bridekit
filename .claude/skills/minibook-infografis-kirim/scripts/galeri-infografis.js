#!/usr/bin/env node
// Galeri semua infografis & ikon langkah dari src/infographics.js + deteksi teks keluar kanvas.
// Pakai: node galeri-infografis.js <folder-kit> <folder-keluaran>
// Hasil: <keluaran>/g00.png … (satu per infografis, terakhir = semua ikon). Lihat gambarnya!
const path = require("path"), fs = require("fs");
const { chromium } = require("playwright");
const kit = path.resolve(process.argv[2] || "."), out = path.resolve(process.argv[3] || "galeri");
fs.mkdirSync(out, { recursive: true });
global.window = {};
require(path.join(kit, "src", "infographics.js"));
const I = window.INFO;
if (!I || !I.names.length) { console.error("INFO kosong — cek `node --check src/infographics.js`."); process.exit(1); }
const html = `<html><head><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet"><style>body{margin:0;background:#eee;font-family:sans-serif}div{background:#fff;margin:8px;padding:6px;width:680px}svg{width:680px;outline:1px dashed #f00}.ic svg{width:64px;outline:1px dashed #ccc;margin:2px}</style></head><body>${I.names.map((n) => `<div><b>${n}</b>${I.render(n)}</div>`).join("")}<div class="ic">${I.icons.map((n) => `<span title="${n}">${I.icon(n)}</span>`).join("")}</div></body></html>`;
const file = path.join(out, "galeri.html");
fs.writeFileSync(file, html);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 700, height: 800 } });
  await p.goto("file://" + file);
  await p.waitForTimeout(1500);
  const divs = await p.$$("div");
  for (let i = 0; i < divs.length; i++) await divs[i].screenshot({ path: path.join(out, `g${String(i).padStart(2, "0")}.png`) });
  const over = await p.evaluate(() => [...document.querySelectorAll("svg.ig")].map((s) => {
    const vb = s.viewBox.baseVal;
    const bad = [...s.querySelectorAll("text")].filter((t) => { const bb = t.getBBox(); return bb.x < 0 || bb.x + bb.width > vb.width || bb.y < 0 || bb.y + bb.height > vb.height; }).map((t) => t.textContent);
    return bad.length ? (s.getAttribute("aria-label") || "").slice(0, 40) + ": " + bad.join(" | ") : null;
  }).filter(Boolean));
  console.log(`${I.names.length} infografis, ${I.icons.length} ikon → ${out}`);
  console.log(over.length ? "TEKS KELUAR KANVAS:\n" + over.join("\n") : "Tidak ada teks keluar kanvas.");
  await b.close();
})();
