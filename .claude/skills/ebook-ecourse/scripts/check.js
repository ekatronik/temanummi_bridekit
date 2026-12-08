/*
 * Cek cepat hasil build e-course (Playwright, Chromium bawaan).
 * Pakai:  node check.js /path/ke/proyek/dist/index.html [--shots /folder/screenshot]
 *
 * Per bab mencetak jumlah elemen yang dihasilkan dari naskah, supaya mudah melihat
 * apa yang TIDAK terdeteksi (mis. checklist 0 padahal di config ada 3):
 *   cl     jumlah butir per checklist      doa/arab  kartu doa & teks Arab
 *   alarm  kotak tanda bahaya              warn/tip  kotak "Penting" / "Tips"
 *   toc    tautan "Dalam bab ini"          feat      kartu fitur
 *   pq     pull quote                      q         kolom refleksi
 *   info   ikon ⓘ                          editor    bagian catatan penulis yang masih tampil
 * Lalu: peringatan console (mis. "[tata letak] kutipan … tidak ditemukan"), error JS,
 * sisa penanda mentah ({{i:, **, ](http) di teks yang tampil.
 */
const { chromium } = require('playwright');
const path = require('path');

const file = process.argv[2];
if (!file) { console.error('pakai: node check.js dist/index.html [--shots folder]'); process.exit(1); }
const shotsIdx = process.argv.indexOf('--shots');
const shots = shotsIdx > 0 ? process.argv[shotsIdx + 1] : null;
const url = 'file://' + path.resolve(file);

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  // lewati popup disclaimer kunjungan pertama
  await ctx.addInitScript(() => {
    try { const k = (window.BOOK_CONFIG || {}).storageKey; if (k) localStorage.setItem(k + '-disclaimer', '1'); } catch (e) {}
    window.addEventListener('DOMContentLoaded', () => {
      try { localStorage.setItem(window.BOOK_CONFIG.storageKey + '-disclaimer', '1'); } catch (e) {}
    });
  });
  const p = await ctx.newPage();
  const logs = [];
  p.on('console', (m) => { if (m.type() !== 'log') logs.push(m.type() + ': ' + m.text()); });
  p.on('pageerror', (e) => logs.push('PAGEERROR ' + e.message));
  await p.goto(url);
  await p.waitForTimeout(600);
  const ids = await p.evaluate(() => window.BOOK_CONFIG.chapters.filter((c) => !c.comingSoon).map((c) => c.id));
  for (const id of ids) {
    await p.evaluate((h) => (location.hash = h), '#' + id);
    await p.waitForTimeout(300);
    const r = await p.evaluate(() => {
      const q = (s) => document.querySelectorAll('#content ' + s).length;
      const txt = document.querySelector('#content').innerText;
      return {
        cl: [...document.querySelectorAll('#content .checklist')].map((x) => x.querySelectorAll('li').length).join(','),
        doa: q('.doa'), arab: q('.doa-arab'), alarm: q('.callout.alarm'), warn: q('.callout.warn'), tip: q('.callout.tip'),
        toc: q('.toc-card a'), feat: q('.feature-grid'), pq: q('.pq'), q: q('textarea[data-answer]'), info: q('.info-tip'),
        editor: q('.editor-sec'),
        raw: ['{{i:', '**', '](http'].filter((m) => txt.includes(m)),
        meta: (document.querySelector('.hero-meta') || {}).textContent?.replace(/\s+/g, ' ').trim(),
      };
    });
    console.log(id.padEnd(12), JSON.stringify(r));
    if (shots) await p.screenshot({ path: path.join(shots, `${id}.png`) });
  }
  console.log(logs.length ? logs.join('\n') : 'console: bersih');
  await b.close();
})();
