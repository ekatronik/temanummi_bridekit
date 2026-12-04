// Render semua infografis (INFO.render) dan ikon langkah (INFO.icon) ke beberapa screenshot,
// untuk mengecek teks terpotong/tumpang tindih. Pakai: node galeri-infografis.js <folder-kit> <folder-output>
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
(async () => {
  const dir = path.resolve(process.argv[2] || '.'), out = path.resolve(process.argv[3] || 'galeri');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('file://' + path.join(dir, 'dist/index.html'));
  await p.waitForTimeout(500);
  await p.evaluate(() => {
    const I = window.INFO;
    document.body.innerHTML = '<div id=g style="display:grid;grid-template-columns:repeat(2,680px);gap:16px;padding:16px;background:#f9f6f4">' +
      I.names.map(n => `<div style="background:#fff;border:1px solid #ddd"><div style="font:12px sans-serif">${n}</div>${I.render(n)}</div>`).join('') +
      '<div style="background:#fff;grid-column:span 2;display:flex;flex-wrap:wrap;gap:6px">' +
      I.icons.map(n => `<div style="width:64px;font:9px sans-serif;text-align:center">${I.icon(n)}${n}</div>`).join('') + '</div></div>';
    document.querySelectorAll('svg.ig').forEach(s => (s.style.width = '100%'));
  });
  const h = await p.evaluate(() => document.getElementById('g').scrollHeight);
  let i = 0;
  for (let y = 0; y < h; y += 1100, i++)
    await p.screenshot({ path: path.join(out, `galeri-${i}.png`), clip: { x: 0, y, width: 1410, height: Math.min(1100, h - y) }, fullPage: true });
  console.log(`${i} gambar di ${out}`);
  await b.close();
})();
