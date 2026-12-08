// Pastikan semua nama motif, infografis, dan ikon di content/tata-letak.js benar-benar ada.
// Pakai: node cek-nama.js <folder-kit>
const path = require('path');
const dir = path.resolve(process.argv[2] || '.');
global.window = {};
const fs = require('fs');
const src = path.join(dir, 'src');
const list = (re) => (fs.existsSync(src) ? fs.readdirSync(src).filter((f) => re.test(f)).sort().map((f) => 'src/' + f) : []);
// illustrations.js dulu, lalu semua src/illus-*.js (illus-baby, illus-kids, …) dan src/infographics-*.js
const illus = list(/^illus-.*\.js$/), extra = list(/^infographics-.+\.js$/);
for (const f of ['src/illustrations.js', ...illus, 'src/infographics.js', ...extra, 'content/tata-letak.js']) {
  try { require(path.join(dir, f)); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') { console.error(f, e.message); process.exit(1); } }
}
const motif = new Set(window.ILLUS ? window.ILLUS.names : []);
const info = new Set(window.INFO ? window.INFO.names : []), icon = new Set(window.INFO ? window.INFO.icons : []);
const bad = [];
for (const [ch, L] of Object.entries(window.BOOK_LAYOUT || {})) {
  [L.hero, ...Object.values(L.art || {})].filter(Boolean).forEach(m => motif.has(m) || bad.push(`${ch}: motif "${m}"`));
  Object.values(L.spots || {}).flat().forEach(s => {
    if (s.art && !motif.has(s.art)) bad.push(`${ch}: motif sisipan "${s.art}"`);
    if (s.info && !info.has(s.info)) bad.push(`${ch}: infografis "${s.info}"`);
  });
  Object.values(L.flows || {}).flat().forEach(n => icon.has(n) || bad.push(`${ch}: ikon "${n}"`));
}
console.log(bad.length ? bad.join('\n') : 'Semua nama valid.');
process.exit(bad.length ? 1 : 0);
