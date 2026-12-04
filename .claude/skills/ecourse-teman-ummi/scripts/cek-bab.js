// Muat dist/index.html di Chromium, buka setiap bab, hitung ilustrasi/infografis/ikon alur,
// lalu tampilkan error dan peringatan [tata letak] (sisipan/kutipan yang tidak ketemu).
// Pakai: node cek-bab.js <folder-kit>      contoh: node cek-bab.js mombabykit
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const dir = path.resolve(process.argv[2] || '.');
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const msgs = [];
  p.on('console', m => { if (['warning', 'error'].includes(m.type())) msgs.push(m.type() + ': ' + m.text()); });
  p.on('pageerror', e => msgs.push('PAGEERROR: ' + e.message));
  await p.goto('file://' + path.join(dir, 'dist/index.html'));
  await p.waitForTimeout(800);
  const ids = await p.evaluate(() => window.BOOK_CONFIG.chapters.filter(c => c.file).map(c => c.id));
  for (const id of ids) {
    await p.evaluate(i => (location.hash = i), id);
    await p.waitForTimeout(300);
    const n = await p.evaluate(() => ({
      kepala: document.querySelectorAll('.sh-art svg').length,
      sisipan: document.querySelectorAll('figure.spot').length,
      infografis: document.querySelectorAll('figure.info').length,
      ikonAlur: document.querySelectorAll('ol.flow svg').length,
      review: document.querySelectorAll('.sec.reflection textarea').length,
    }));
    console.log(id.padEnd(10), JSON.stringify(n));
  }
  console.log(msgs.length ? msgs.join('\n') : 'Tidak ada error/peringatan.');
  await b.close();
})();
