/* Infografis & ikon langkah — "Minibook untuk Ayah" · Mom To Be Kit · Teman Ummi.
 * INFO.render(nama) → SVG selebar kolom (dipasang lewat `spots` di content/tata-letak.js, kolom `info`).
 * INFO.icon(nama)   → ikon 64×64 untuk alur langkah (kolom `flows` di tata-letak.js).
 * Semua angka & label diambil dari naskah (naskah/untuk-ayah.md → content/ay-*.md); bila naskah berubah, sesuaikan di sini.
 * Palet C "Greige & Taupe", sama dengan tema minibook di style.css (body[data-book="ayah"]).
 * Kerangka & helper dari minibook "Untuk Calon Suami" (Bride Kit).
 */
(function () {
  "use strict";
  const INK = "#373230", SOFT = "#6e6661", MUTE = "#8e857f";
  const N = "#efe8e3", ND = "#9a8679", NDD = "#76645a";
  const SA = "#f3e9d7", SAD = "#b98c4c";
  const SG = "#e9efe7", SGD = "#5f7a5c";
  const RS = "#f8ebe8", RED = "#b4554a";
  const YS = "#fbefc8", YD = "#d4a02a";
  const W = "#ffffff", BG = "#f7f4f1", SKIN = "#f1d2b8", LINE = "#e8e1dc";
  const L = `stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"`;
  const LN = `${L} fill="none"`;
  const SANS = `font-family="Plus Jakarta Sans, system-ui, sans-serif"`;
  const SERIF = `font-family="Fraunces, Georgia, serif"`;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  /* ---------- helper ---------- */
  // teks; opsi: size, w (weight), fill, anchor, serif, italic
  const T = (x, y, s, o = {}) =>
    `<text x="${x}" y="${y}" ${o.serif ? SERIF : SANS} font-size="${o.size || 13}" font-weight="${o.w || 600}" fill="${o.fill || INK}" text-anchor="${o.anchor || "middle"}"${o.italic ? ' font-style="italic"' : ""}>${esc(s)}</text>`;
  const TL = (x, y, lines, o = {}) => lines.map((l, i) => T(x, y + i * (o.lh || (o.size || 13) * 1.3), l, o)).join("");
  function wrap(s, n) {
    const out = [""];
    s.split(" ").forEach((w) => {
      if ((out[out.length - 1] + " " + w).trim().length > n && out[out.length - 1]) out.push(w);
      else out[out.length - 1] = (out[out.length - 1] + " " + w).trim();
    });
    return out;
  }
  const svg = (w, h, body, label) =>
    `<svg class="ig" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label || "")}">${body}</svg>`;
  const card = (x, y, w, h, fill = W, stroke = LINE, r = 16) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
  const arrow = (x1, y1, x2, y2, c = MUTE, sw = 2.4) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 8;
    return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"/>
      <path d="M${x2} ${y2} l${(-h * Math.cos(a - .5)).toFixed(1)} ${(-h * Math.sin(a - .5)).toFixed(1)} M${x2} ${y2} l${(-h * Math.cos(a + .5)).toFixed(1)} ${(-h * Math.sin(a + .5)).toFixed(1)}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"/>`;
  };
  const check = (x, y, c = SGD, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r * .45} ${y} l${r * .32} ${r * .32} l${r * .6} ${-r * .64}" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cross = (x, y, c = RED, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r * .4} ${y - r * .4} l${r * .8} ${r * .8} M${x + r * .4} ${y - r * .4} l${-r * .8} ${r * .8}" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`;
  const badge = (x, y, n, fill = ND, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>${T(x, y + r * .36, String(n), { size: r, fill: "#fff", w: 700, serif: true })}`;
  const heart = (x, y, s = 1, fill = RED) =>
    `<path d="M${x} ${y + 6 * s} l${-8 * s} ${-8 * s} a${5 * s} ${5 * s} 0 0 1 ${8 * s} ${-7 * s} a${5 * s} ${5 * s} 0 0 1 ${8 * s} ${7 * s}z" fill="${fill}"/>`;
  const head = (x, y, r = 10, fill = SKIN) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${L} stroke-width="2"/>`;
  const person = (x, y, s = 1, shirt = N) =>
    `<g transform="translate(${x} ${y}) scale(${s})">${head(0, -18, 9)}<path d="M-15 16 q1 -22 15 -24 q14 2 15 24z" fill="${shirt}" ${L} stroke-width="2"/></g>`;
  // ikon 64×64 ditempel di dalam infografis
  const place = (name, x, y, size = 48) => (IB[name] ? `<g transform="translate(${x - size / 2} ${y - size / 2}) scale(${size / 64})">${IB[name]()}</g>` : "");
  const title = (s, y = 30) => T(340, y, s, { size: 17, serif: true, w: 600 });
  // garis waktu mendatar: nilai (hari/minggu/bulan) → x
  const scale = (x0, x1, v0, v1) => (v) => x0 + ((v - v0) / (v1 - v0)) * (x1 - x0);

  /* =====================================================================
     ISI IKON (kotak 64×64) — dipakai di alur langkah dan di dalam infografis
     ===================================================================== */
  const IB = {
    stands: () => `<path d="M6 54 h52 M6 54 v-10 h52 v10 M14 44 v-10 h36 v10 M22 34 v-10 h20 v10" fill="${N}" ${L} stroke-width="2"/>${[16, 32, 48].map((x) => `<circle cx="${x}" cy="39" r="3.4" fill="${SKIN}" ${L} stroke-width="1.4"/>`).join("")}<circle cx="32" cy="18" r="3.4" fill="${SKIN}" ${L} stroke-width="1.4"/><path d="M24 12 l-4 -6 M40 12 l4 -6" ${LN} stroke="${MUTE}" stroke-width="2"/>`,
    coach: () => `${head(24, 16, 8)}<path d="M8 56 q1 -24 16 -26 q15 2 16 26z" fill="${SG}" ${L} stroke-width="2"/><rect x="44" y="24" width="10" height="22" rx="3" fill="#dbe8ef" ${L} stroke-width="2"/><path d="M46 24 v-4 h6 v4" ${LN} stroke-width="2"/><path d="M36 36 l8 -2" ${LN} stroke-width="2"/>`,
    noSmoke: () => `<rect x="10" y="30" width="36" height="8" rx="2" fill="${W}" ${L} stroke-width="2"/><rect x="38" y="30" width="8" height="8" fill="${SAD}"/><path d="M50 28 q4 -6 0 -12" ${LN} stroke="${MUTE}" stroke-width="2"/><circle cx="32" cy="34" r="24" fill="none" stroke="${RED}" stroke-width="4"/><path d="M15 17 l34 34" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>`,
    plate: () => `<circle cx="32" cy="34" r="22" fill="${W}" ${L}/><circle cx="32" cy="34" r="14" fill="${SG}" ${L} stroke-width="1.8"/><path d="M26 34 q6 -10 12 0 M30 30 v8" ${LN} stroke="${SGD}" stroke-width="2"/><path d="M6 14 v16 M10 14 v16 M6 22 h4 M58 14 v32" ${LN} stroke-width="2"/>`,
    walk: () => `${head(34, 12, 6)}<path d="M33 20 l-4 16 l8 8 l2 14 M29 36 l-8 10 l-6 2 M31 24 l-10 6 M33 24 l10 4 l4 8" ${LN} stroke-width="3"/>`,
    temp: () => `<rect x="26" y="8" width="12" height="36" rx="6" fill="${W}" ${L}/><circle cx="32" cy="48" r="9" fill="${RED}" ${L}/><path d="M32 46 v-26" stroke="${RED}" stroke-width="4" stroke-linecap="round"/><path d="M44 16 h8 M44 24 h6 M44 32 h8" ${LN} stroke-width="2"/>`,
    sleep: () => `<path d="M38 10 a20 20 0 1 0 16 30 a16 16 0 1 1 -16 -30z" fill="${YS}" ${L}/>${T(18, 22, "z", { size: 12, w: 800, fill: NDD })}${T(26, 14, "z", { size: 9, w: 800, fill: NDD })}`,
    heart: () => `${heart(32, 36, 2.3, "#d9826f")}<path d="M32 50 l-18 -18 a11 11 0 0 1 18 -15 a11 11 0 0 1 18 15z" ${LN}/>`,
    couple: () => `${head(22, 18, 8)}${head(42, 18, 8)}<path d="M8 56 q2 -24 14 -26 q12 2 14 26z" fill="${N}" ${L} stroke-width="2"/><path d="M28 56 q2 -24 14 -26 q12 2 14 26z" fill="${SA}" ${L} stroke-width="2"/><path d="M34 12 q8 -6 16 0 v12 q-8 -4 -16 0z" fill="${SG}" ${L} stroke-width="1.6"/>`,
    pressure: () => `<circle cx="28" cy="30" r="18" fill="${W}" ${L}/><path d="M28 30 l9 -8" ${LN} stroke="${RED}" stroke-width="3"/><path d="M16 30 h4 M28 18 v4 M40 30 h-4" ${LN} stroke-width="2"/><path d="M42 44 q8 4 8 12 M50 56 h6" ${LN} stroke-width="2.4"/><rect x="6" y="48" width="30" height="10" rx="4" fill="${N}" ${L} stroke-width="2"/>`,
    drop: () => `<path d="M32 8 q18 22 18 34 a18 18 0 0 1 -36 0 q0 -12 18 -34z" fill="${RS}" ${L}/><path d="M24 42 a8 8 0 0 0 8 8" ${LN} stroke="${RED}" stroke-width="2.4"/>`,
    sugar: () => `<rect x="12" y="10" width="24" height="44" rx="6" fill="${W}" ${L}/><rect x="17" y="16" width="14" height="12" rx="2" fill="${SG}" ${L} stroke-width="1.6"/>${T(24, 25.5, "mg", { size: 7.5, w: 800, fill: SGD })}<circle cx="24" cy="40" r="4" fill="${N}" ${L} stroke-width="1.6"/><path d="M40 48 l12 -16" ${LN} stroke-width="2.4"/><path d="M52 32 q4 -2 3 4 q-2 3 -5 1z" fill="${RED}"/>`,
    tree: () => `<circle cx="32" cy="12" r="6" fill="${N}" ${L} stroke-width="2"/><circle cx="16" cy="36" r="6" fill="${SA}" ${L} stroke-width="2"/><circle cx="48" cy="36" r="6" fill="${SA}" ${L} stroke-width="2"/><circle cx="10" cy="56" r="5" fill="${SG}" ${L} stroke-width="1.8"/><circle cx="26" cy="56" r="5" fill="${SG}" ${L} stroke-width="1.8"/><circle cx="48" cy="56" r="5" fill="${SG}" ${L} stroke-width="1.8"/><path d="M32 18 v8 M16 26 h32 M16 26 v4 M48 26 v4 M16 42 v4 M10 46 h16 M10 46 v5 M26 46 v5 M48 42 v9" ${LN} stroke-width="2"/>`,
    card: () => `<rect x="6" y="14" width="52" height="36" rx="6" fill="${SG}" ${L}/><rect x="12" y="22" width="14" height="14" rx="3" fill="${W}" ${L} stroke-width="1.6"/><path d="M32 24 h20 M32 31 h16 M12 42 h40" ${LN} stroke-width="2"/>`,
    docs: () => `<rect x="10" y="12" width="30" height="40" rx="3" fill="${N}" ${L}/><rect x="22" y="8" width="30" height="42" rx="3" fill="${W}" ${L}/><path d="M28 20 h18 M28 28 h18 M28 36 h12" ${LN} stroke-width="1.8"/>`,
    phone: () => `<rect x="18" y="6" width="28" height="52" rx="6" fill="${W}" ${L}/><path d="M28 52 h8" ${LN} stroke-width="2"/>${T(32, 36, "119", { size: 12, w: 800, fill: RED })}`,
    shield: () => `<path d="M32 7 l21 8 v14 q0 19 -21 28 q-21 -9 -21 -28 v-14z" fill="${N}" ${L}/><path d="M23 32 l7 7 l12 -13" ${LN} stroke="${NDD}" stroke-width="3"/>`,
    blood: () => `<path d="M32 10 q14 18 14 28 a14 14 0 0 1 -28 0 q0 -10 14 -28z" fill="${RED}" ${L} stroke-width="2"/><path d="M26 40 a6 6 0 0 0 6 6" ${LN} stroke="#fff" stroke-width="2"/>`,
    swell: () => `<path d="M24 56 v-24 q0 -4 4 -4 v-14 q0 -4 4 -4 q4 0 4 4 v-2 q0 -4 4 -4 q4 0 4 4 v2 q0 -3 4 -3 q4 0 4 4 v22 q0 18 -14 19z" fill="${SKIN}" ${L} stroke-width="2"/><path d="M8 20 q6 -6 12 0 M8 30 q6 -6 12 0" ${LN} stroke="${RED}" stroke-width="2.4"/>`,
    fever: () => `${head(28, 32, 18)}<path d="M20 30 h4 M32 30 h4 M22 40 q6 -4 12 0" ${LN} stroke-width="2"/><rect x="44" y="6" width="8" height="28" rx="4" fill="${W}" ${L} stroke-width="2"/><circle cx="48" cy="36" r="6" fill="${RED}" ${L} stroke-width="2"/>`,
    water: () => `<path d="M18 10 q0 22 14 22 q14 0 14 -22" fill="none" ${L}/>${[0, 1, 2].map((k) => `<path d="M${22 + k * 10} 40 q-4 6 0 10 q4 -4 0 -10z" fill="#bcd4e0" ${L} stroke-width="1.8"/>`).join("")}`,
    belly: () => `<path d="M22 8 q-6 14 -4 24 q2 8 -2 24 h26 q10 -6 10 -18 q0 -14 -14 -16 q-6 -1 -6 -14z" fill="${SA}" ${L}/><circle cx="38" cy="38" r="8" fill="${W}" ${L} stroke-width="1.6"/><path d="M34 38 q4 4 8 0" ${LN} stroke-width="1.6"/><path d="M52 24 l6 -4 M52 32 h7" ${LN} stroke="${RED}" stroke-width="2"/>`,
    vomit: () => `${head(26, 28, 16)}<path d="M18 24 l4 2 M30 24 l4 2 M22 36 q4 -3 8 0" ${LN} stroke-width="2"/><path d="M44 24 q8 -4 12 2 M44 34 q8 0 12 6" ${LN} stroke="${SGD}" stroke-width="2.4"/>`,
    pain: () => `${head(32, 18, 10)}<path d="M28 16 l3 2 M36 16 l-3 2 M28 24 q4 -2 8 0" ${LN} stroke-width="1.8"/><path d="M18 58 q1 -24 14 -26 q13 2 14 26z" fill="${N}" ${L} stroke-width="2"/><path d="M26 44 l4 -4 l4 6 l4 -6" ${LN} stroke="${RED}" stroke-width="2.4"/>`,
    hospital: () => `<rect x="10" y="18" width="44" height="38" rx="4" fill="${W}" ${L}/><rect x="26" y="40" width="12" height="16" fill="${N}" ${L} stroke-width="2"/><rect x="24" y="22" width="16" height="16" rx="3" fill="${RED}"/><path d="M32 25 v10 M27 30 h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    eye: () => `<path d="M6 32 q26 -26 52 0 q-26 26 -52 0z" fill="${W}" ${L}/><circle cx="32" cy="32" r="9" fill="${ND}" ${L} stroke-width="2"/><circle cx="32" cy="32" r="3.5" fill="${INK}"/>`,
    decide: () => `<path d="M32 6 l24 26 l-24 26 l-24 -26z" fill="${SA}" ${L}/>${T(32, 39, "?", { size: 20, w: 800, fill: NDD, serif: true })}`,
    car: () => `<path d="M8 40 l6 -14 q2 -4 6 -4 h24 q4 0 6 4 l6 14 v10 h-48z" fill="${N}" ${L}/><path d="M16 26 h32" ${LN} stroke-width="2"/><circle cx="18" cy="50" r="6" fill="${INK}"/><circle cx="46" cy="50" r="6" fill="${INK}"/><path d="M22 32 h20 v8 h-20z" fill="${W}" ${L} stroke-width="1.6"/>`,
    breathe: () => `${head(22, 30, 14)}<path d="M38 24 q8 0 10 -6 M38 32 q12 0 16 4 M38 40 q8 2 10 8" ${LN} stroke="${ND}" stroke-width="2.4"/>`,
    massage: () => `<path d="M8 50 q10 -16 26 -16 q16 0 22 16" fill="${N}" ${L}/><path d="M22 20 q4 8 10 10 M42 20 q-4 8 -10 10" ${LN} stroke-width="2.4"/><path d="M18 14 q4 -4 8 0 M38 14 q4 -4 8 0" ${LN} stroke="${SAD}" stroke-width="2.4"/>`,
    speak: () => `<path d="M10 12 h44 a6 6 0 0 1 6 6 v22 a6 6 0 0 1 -6 6 h-26 l-10 10 v-10 h-8 a6 6 0 0 1 -6 -6 v-22 a6 6 0 0 1 6 -6z" fill="${N}" ${L}/><path d="M16 24 h32 M16 33 h22" ${LN} stroke-width="2.4"/>`,
    pray: () => `<path d="M8 54 h48" stroke="${SG}" stroke-width="8" stroke-linecap="round"/>${head(32, 18, 8)}<path d="M18 52 q2 -20 14 -22 q12 2 14 22z" fill="${N}" ${L} stroke-width="2"/>`,
    medic: () => `${head(32, 18, 9)}<path d="M16 58 q1 -24 16 -26 q15 2 16 26z" fill="${W}" ${L} stroke-width="2"/><path d="M26 36 q0 10 6 12 q6 -2 6 -12" ${LN} stroke="${ND}" stroke-width="2"/><circle cx="32" cy="50" r="3" fill="${ND}"/>`,
    baby: () => `<ellipse cx="36" cy="40" rx="20" ry="13" fill="${SA}" ${L}/>${head(20, 30, 11)}<path d="M16 29 h2 M22 29 h2" ${LN} stroke-width="1.8"/><path d="M38 30 q8 4 16 2" ${LN} stroke-width="1.8"/>`,
    bottle: () => `<rect x="22" y="20" width="20" height="36" rx="6" fill="${W}" ${L}/><path d="M26 20 v-6 h12 v6 M30 14 q2 -8 4 0" fill="${N}" ${L} stroke-width="2"/><path d="M22 34 h20" ${LN} stroke-width="1.8"/><rect x="24" y="36" width="16" height="18" rx="4" fill="#e6eff3"/>`,
    diaper: () => `<path d="M8 18 h48 l-6 20 q-6 16 -18 16 q-12 0 -18 -16z" fill="${W}" ${L}/><path d="M8 18 l10 10 M56 18 l-10 10" ${LN} stroke-width="2"/><rect x="26" y="20" width="12" height="6" rx="2" fill="${SA}" ${L} stroke-width="1.6"/>`,
    goat: () => `<path d="M14 30 q0 -10 12 -10 h16 q10 0 10 10 v8 q0 6 -6 6 h-26 q-6 0 -6 -6z" fill="${W}" ${L}/><path d="M18 44 v12 M26 44 v12 M38 44 v12 M46 44 v12" ${LN} stroke-width="2.6"/><path d="M50 24 q8 -2 8 6 q0 4 -4 4 h-4" fill="${W}" ${L} stroke-width="2"/><path d="M52 22 q2 -8 8 -10" ${LN} stroke-width="2"/>`,
    scissors: () => `<circle cx="18" cy="46" r="8" fill="${W}" ${L}/><circle cx="46" cy="46" r="8" fill="${W}" ${L}/><path d="M24 40 l22 -32 M40 40 l-22 -32" ${LN} stroke-width="2.6"/>`,
    coin: () => `<circle cx="32" cy="32" r="22" fill="#dfe3e6" ${L}/><circle cx="32" cy="32" r="15" fill="none" ${L} stroke-width="1.6"/>${T(32, 37, "Ag", { size: 13, w: 800, fill: SOFT, serif: true })}`,
    name: () => `<rect x="4" y="18" width="56" height="28" rx="14" fill="${YS}" ${L}/>${T(32, 37, "Nama", { size: 12, w: 800, fill: NDD })}`,
    book: () => `<path d="M32 16 q-12 -8 -24 -4 v38 q12 -4 24 4 q12 -8 24 -4 v-38 q-12 -4 -24 4z" fill="${W}" ${L}/><path d="M32 16 v38" ${LN} stroke-width="2"/><path d="M14 22 q8 -2 13 2 M14 30 q8 -2 13 2 M37 24 q5 -4 13 -2 M37 32 q5 -4 13 -2" ${LN} stroke-width="1.6" stroke="${MUTE}"/>`,
    house: () => `<rect x="14" y="30" width="36" height="24" fill="${W}" ${L}/><path d="M8 32 l24 -20 l24 20z" fill="${ND}" ${L}/><rect x="28" y="40" width="9" height="14" fill="${SA}" ${L} stroke-width="1.8"/>`,
    hug: () => `${head(22, 18, 8)}${head(40, 22, 7)}<path d="M8 58 q2 -26 14 -30 q12 2 14 30z" fill="${N}" ${L} stroke-width="2"/><path d="M28 58 q2 -22 12 -26 q12 4 12 26z" fill="${SA}" ${L} stroke-width="2"/><path d="M14 40 q12 6 28 -2" ${LN} stroke-width="2.4"/>`,
    crib: () => `<rect x="8" y="22" width="48" height="28" rx="3" fill="${W}" ${L}/><path d="M16 22 v28 M24 22 v28 M32 22 v28 M40 22 v28 M48 22 v28" ${LN} stroke-width="1.6"/><path d="M8 50 v8 M56 50 v8" ${LN} stroke-width="3"/><rect x="12" y="40" width="40" height="6" rx="2" fill="${SG}"/>`,
  };
  const ic = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
  const ICONS = {};
  Object.keys(IB).forEach((k) => (ICONS[k] = () => ic(IB[k]())));

  /* =====================================================================
     INFOGRAFIS (lebar 680)
     ===================================================================== */
  // kotak berisi ikon + judul + teks pendek, dipakai berulang
  const tile = (x, y, w, h, bg, iconName, hd, lines, o = {}) =>
    `${card(x, y, w, h, bg, "none", 18)}${place(iconName, x + w / 2, y + 34, o.is || 46)}
     ${T(x + w / 2, y + 78, hd, { size: o.hs || 14, serif: true, fill: o.hf || INK })}
     ${TL(x + w / 2, y + 98, lines, { size: o.ls || 11.5, w: 500, fill: SOFT, lh: 15 })}`;
  // baris berisi tanda ✓/✕ + teks
  const row = (x, y, s, ok, o = {}) => `${ok ? check(x, y - 4, o.c || SGD, 8) : cross(x, y - 4, o.c || MUTE, 8)}${T(x + 14, y, s, { size: o.size || 12, w: o.w || 600, anchor: "start", fill: o.fill || INK })}`;

  const F = {
    /* ---------- Pembuka ---------- */
    tribun: () => svg(680, 214, `
      ${title("Penonton, atau orang di pinggir lapangan?", 28)}
      ${card(14, 46, 318, 156, W)}${place("stands", 66, 128, 70)}
      ${T(214, 76, "Penonton di tribun", { size: 15, serif: true, fill: MUTE })}
      ${row(128, 110, "Datang", false)}${row(128, 138, "Ikut berteriak", false)}${row(128, 166, "Pulang", false)}
      ${card(348, 46, 318, 156, SG, "none")}${place("coach", 400, 128, 70)}
      ${T(548, 76, "Orang di pinggir lapangan", { size: 15, serif: true, fill: SGD })}
      ${row(462, 110, "Memperhatikan setiap gerakan", true)}${row(462, 138, "Tahu kapan memberi air minum", true)}${row(462, 166, "Tahu kapan mengganti strategi", true)}`,
      "Istrimu tidak butuh penonton. Ia butuh orang di pinggir lapangan."),

    /* ---------- Bagian 1 ---------- */
    // 1.1 hasil kebiasaan baru terlihat 2–3 bulan lagi
    spermaWaktu: () => {
      const x = scale(60, 520, 0, 3);
      return svg(680, 196, `
      ${title("Kebiasaan hari ini, hasilnya beberapa bulan lagi", 28)}
      <path d="M${x(0)} 96 H${x(3)}" stroke="${LINE}" stroke-width="14" stroke-linecap="round"/>
      <path d="M${x(0)} 96 H${x(2)}" stroke="${ND}" stroke-width="14" stroke-linecap="round" opacity=".35"/>
      <path d="M${x(2)} 96 H${x(3)}" stroke="${SGD}" stroke-width="14" stroke-linecap="round" opacity=".55"/>
      ${[0, 1, 2, 3].map((m) => `<circle cx="${x(m)}" cy="96" r="5" fill="#fff" stroke="${INK}" stroke-width="2"/>${T(x(m), 126, m ? `bulan ke-${m}` : "hari ini", { size: 11.5, w: 600, fill: SOFT })}`).join("")}
      ${T(x(0) - 10, 70, "Ubah kebiasaan", { size: 13, w: 700, fill: NDD, anchor: "start" })}
      ${T(x(2.5), 70, "Sel sperma baru: ±2–3 bulan", { size: 13, w: 700, fill: SGD })}
      ${card(556, 48, 110, 98, SA, "none", 18)}
      ${T(611, 84, "±40%", { size: 26, serif: true, fill: SAD })}
      ${TL(611, 104, ["pasangan sulit", "hamil: faktor", "suami ikut"], { size: 10.5, w: 600, fill: SOFT, lh: 13 })}
      ${T(340, 172, "Mulai sekarang, bukan saat test pack positif. Separuh bahan datang darimu.", { size: 12.5, w: 600, fill: NDD })}`,
      "Sel sperma butuh sekitar 2–3 bulan untuk terbentuk; faktor suami ikut berperan pada sampai sekitar 40% pasangan yang sulit mendapat keturunan");
    },

    // 1.1 lima kebiasaan
    limaKebiasaan: () => svg(680, 212, `
      ${title("Lima hal yang bisa kamu mulai minggu ini", 26)}
      ${[["noSmoke", "Berhenti merokok", "termasuk rokok elektrik", RS],
        ["plate", "Makan teratur", "sayur, buah, protein, air", SG],
        ["walk", "Bergerak", "30 menit hampir tiap hari", N],
        ["temp", "Jaga suhu", "laptop, air panas, celana ketat", SA],
        ["sleep", "Tidur cukup", "dan kelola stres", YS]].map(([icn, t, d, bg], k) =>
        tile(14 + k * 132, 42, 124, 142, bg, icn, t, wrap(d, 17), { hs: 13 })).join("")}
      ${T(340, 204, "Pilih satu dulu: satu kebiasaan yang berubah lebih berarti daripada lima janji.", { size: 12, w: 600, fill: NDD })}`,
      "Lima kebiasaan calon ayah: berhenti merokok, makan teratur, bergerak, jaga suhu, tidur cukup"),

    // 1.2 periksa berdua
    periksaBerdua: () => svg(680, 196, `
      ${title("Kontrol pertama: periksa berdua", 26)}
      ${place("couple", 80, 108, 96)}
      ${[["pressure", "Tekanan darah"], ["sugar", "Gula darah"], ["drop", "Golongan darah"], ["tree", "Riwayat penyakit keluarga"]].map(([icn, t], k) => {
        const x = 150 + k * 128;
        return `${card(x, 50, 118, 108, k % 2 ? SA : N, "none", 16)}${place(icn, x + 59, 86, 44)}${TL(x + 59, 128, wrap(t, 15), { size: 12, w: 700, lh: 15 })}`;
      }).join("")}
      ${T(340, 184, "Bila periksa kesuburan: analisis sperma itu sederhana dan tidak menyakitkan.", { size: 12.5, w: 600, fill: NDD })}`,
      "Pemeriksaan sederhana untuk berdua: tekanan darah, gula darah, golongan darah, riwayat penyakit keluarga"),

    // 1.3 BPJS: masa tunggu & denda
    bpjsWaktu: () => {
      const x = scale(110, 660, 0, 45);
      return svg(680, 226, `
      ${title("BPJS: urus jauh-jauh hari, bukan menjelang persalinan", 26)}
      ${place("card", 52, 112, 64)}
      ${T(x(0), 62, "Peserta mandiri baru: daftar", { size: 11, w: 700, fill: SOFT, anchor: "start" })}
      <rect x="${x(0)}" y="70" width="${x(14) - x(0) - 3}" height="30" rx="8" fill="${SA}"/>
      <rect x="${x(14)}" y="70" width="${x(45) - x(14)}" height="30" rx="8" fill="${SG}"/>
      ${T((x(0) + x(14)) / 2, 90, "masa tunggu 14 hari", { size: 11.5, w: 700, fill: SAD })}
      ${T((x(14) + x(45)) / 2, 90, "kartu sudah bisa dipakai ✓", { size: 12, w: 700, fill: SGD })}
      ${T(x(0), 126, "Kartu nonaktif lalu diaktifkan lagi", { size: 11, w: 700, fill: SOFT, anchor: "start" })}
      <rect x="${x(0)}" y="134" width="${x(45) - x(0)}" height="30" rx="8" fill="${RS}"/>
      ${T((x(0) + x(45)) / 2, 154, "45 hari pertama: rawat inap kena denda layanan 5%", { size: 12, w: 700, fill: RED })}
      ${T(340, 206, "Cek dua kartu (kamu & istri): aktif, iuran tidak menunggak.", { size: 12.5, w: 600, fill: NDD })}`,
      "Peserta mandiri baru: masa tunggu 14 hari. Kartu yang diaktifkan lagi: denda 5% bila rawat inap dalam 45 hari");
    },

    /* ---------- Bagian 2 ---------- */
    // 2.1 peta tiga trimester
    tigaTrimester: () => {
      const x = scale(14, 666, 1, 41);
      const tri = [[1, 14, "Trimester 1", "mgg 1–13", N, NDD], [14, 28, "Trimester 2", "mgg 14–27", SA, SAD], [28, 41, "Trimester 3", "mgg 28–40", SG, SGD]];
      const ayah = [["Ambil alih memasak,", "jauhkan bau & asap rokok,", "temani K1 & USG pertama"], ["Jalan kaki bersama,", "bicara & berdoa di dekat", "perut, rencanakan persalinan"], ["Pijat punggung & kaki,", "kenali gerakan & kontraksi,", "siapkan tas & rute"]];
      return svg(680, 256, `
      ${title("Peta singkat tiga trimester untuk Ayah", 26)}
      ${tri.map(([a, b, t, w, bg, fg]) => `<rect x="${x(a) + 2}" y="44" width="${x(b) - x(a) - 4}" height="44" rx="12" fill="${bg}"/>${T((x(a) + x(b)) / 2, 64, t, { size: 14, serif: true, fill: fg })}${T((x(a) + x(b)) / 2, 80, w, { size: 11, w: 600, fill: SOFT })}`).join("")}
      <path d="M${x(9)} 92 v12" stroke="${RED}" stroke-width="2"/>${T(x(9), 120, "mual terberat ±mgg 9", { size: 10.5, w: 700, fill: RED })}
      <rect x="${x(16)}" y="94" width="${x(24) - x(16)}" height="8" rx="4" fill="${SAD}" opacity=".6"/>${T((x(16) + x(24)) / 2, 120, "gerakan pertama mgg 16–24", { size: 10.5, w: 700, fill: SAD })}
      ${T(x(34.5), 120, "sulit tidur, sesak, pegal", { size: 10.5, w: 700, fill: SGD })}
      ${tri.map(([a, b], k) => `${card(x(a) + 2, 134, x(b) - x(a) - 4, 108, W)}${T(x(a) + 14, 156, "Yang bisa kamu lakukan", { size: 10.5, w: 700, fill: MUTE, anchor: "start" })}${TL(x(a) + 14, 178, ayah[k], { size: 11.5, w: 600, anchor: "start", lh: 18 })}`).join("")}`,
      "Tiga trimester: apa yang dialami istri dan apa yang bisa dilakukan ayah");
    },

    // 2.2 jadwal kontrol minimal 6 kali
    jadwalKontrol: () => {
      const vis = [[1, 119], [2, 276], [3, 354], [4, 476], [5, 546], [6, 616]];
      return svg(680, 220, `
      ${title("Kontrol hamil minimal 6 kali: 1 · 2 · 3", 26)}
      <rect x="24" y="64" width="190" height="40" rx="12" fill="${N}"/><rect x="220" y="64" width="190" height="40" rx="12" fill="${SA}"/><rect x="416" y="64" width="240" height="40" rx="12" fill="${SG}"/>
      ${T(34, 56, "Trimester 1", { size: 11, w: 700, fill: NDD, anchor: "start" })}${T(230, 56, "Trimester 2", { size: 11, w: 700, fill: SAD, anchor: "start" })}${T(426, 56, "Trimester 3", { size: 11, w: 700, fill: SGD, anchor: "start" })}
      ${vis.map(([n, cx]) => `${badge(cx, 84, n, n === 1 || n === 5 ? NDD : ND, 14)}${n === 1 || n === 5 ? T(cx, 122, "USG dokter", { size: 10.5, w: 700, fill: NDD }) : ""}${[1, 4, 5, 6].includes(n) ? place("coach", cx, 146, 30) : ""}`).join("")}
      ${card(24, 172, 632, 36, BG, "none", 12)}
      ${place("coach", 46, 190, 26)}${T(64, 195, "= usahakan ikut: kunjungan pertama, USG, dan kontrol-kontrol di trimester ketiga.", { size: 12, w: 600, anchor: "start" })}`,
      "Kontrol minimal 6 kali: 1 di trimester pertama, 2 di trimester kedua, 3 di trimester ketiga; USG dokter di kunjungan 1 dan 5");
    },

    // 2.3 cuaca hati
    cuacaHati: () => svg(680, 290, `
      ${title("Membaca cuaca hatinya", 26)}
      ${card(14, 42, 300, 156, SA, "none", 18)}
      ${T(164, 68, "Wajar: naik turun", { size: 15, serif: true, fill: SAD })}
      <path d="M44 118 q20 -36 40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="${SAD}" stroke-width="3" stroke-linecap="round"/>
      ${TL(164, 164, ["Menangis karena hal kecil,", "tertawa lima menit kemudian."], { size: 12, w: 600, fill: SOFT, lh: 16 })}
      ${card(328, 42, 338, 156, RS, "none", 18)}
      ${T(497, 68, "Perlu bantuan: lebih dari 2 minggu", { size: 14.5, serif: true, fill: RED })}
      ${TL(344, 94, ["• sedih, cemas, atau kosong hampir setiap hari", "• hilang minat pada hal yang biasa ia sukai", "• sulit tidur atau tidur berlebihan", "   (bukan karena kehamilan)", "• merasa tak berharga, putus asa,", "   atau bicara tentang menyakiti diri"], { size: 11.5, w: 600, anchor: "start", lh: 16 })}
      ${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => person(30 + k * 22, 250, .6, k === 0 ? "#e9b3a9" : N)).join("")}
      ${T(204, 240, "±1 dari 8 ibu hamil", { size: 14, serif: true, anchor: "start", fill: RED })}
      ${T(204, 258, "mengalami masalah kesehatan jiwa", { size: 11, w: 600, anchor: "start", fill: SOFT })}
      ${card(424, 212, 242, 66, W)}${place("phone", 450, 245, 40)}
      ${TL(474, 240, ["Ceritakan ke bidan/dokter", "Healing119: 119 ekst. 8"], { size: 11.5, w: 700, anchor: "start", lh: 17 })}`,
      "Emosi naik turun itu wajar; tanda yang perlu bantuan bila lebih dari dua minggu"),

    /* ---------- Bagian 3 ---------- */
    // 3.2 tujuh tanda bahaya
    tujuhTanda: () => svg(680, 300, `
      ${title("Tujuh tanda bahaya: hafalkan, lalu berangkat", 26)}
      ${[["blood", "Perdarahan", "sedikit atau banyak"], ["swell", "Bengkak + sakit kepala", "hebat, pandangan kabur, atau kejang"], ["fever", "Demam tinggi", ""], ["water", "Ketuban keluar", "sebelum waktunya"],
        ["belly", "Gerakan janin", "berkurang atau tidak terasa"], ["vomit", "Muntah terus", "sampai tak bisa makan & minum"], ["pain", "Nyeri perut hebat", "sesak napas, atau pingsan"]].map(([icn, t, d], k) => {
        const col = k < 4 ? k : k - 4, rowi = k < 4 ? 0 : 1;
        const x = (rowi ? 96 : 14) + col * 164, y = 44 + rowi * 112;
        return `${card(x, y, 156, 102, RS, "none", 16)}${place(icn, x + 30, y + 34, 40)}${badge(x + 142, y + 16, k + 1, RED, 10)}${TL(x + 56, y + (wrap(t, 13).length > 1 ? 30 : 38), wrap(t, 13), { size: 12.5, w: 700, anchor: "start", lh: 15, fill: "#7a332b" })}${TL(x + 12, y + 76, wrap(d, 24), { size: 11, w: 500, anchor: "start", lh: 14, fill: SOFT })}`;
      }).join("")}
      <rect x="14" y="270" width="652" height="26" rx="13" fill="${RED}"/>
      ${T(340, 288, "Gawat darurat → langsung IGD (BPJS: tanpa rujukan) · Layanan darurat 119", { size: 12.5, w: 700, fill: "#fff" })}`,
      "Tujuh tanda bahaya kehamilan yang harus segera dibawa ke fasilitas kesehatan"),

    // 3.3 tiga terlambat
    tigaTerlambat: () => svg(680, 244, `
      ${title("Tiga terlambat yang bisa dicegah", 26)}
      ${[["eye", "Terlambat", "mengenali bahaya", "Hafalkan tujuh tanda", N, NDD], ["decide", "Terlambat", "memutuskan berangkat", "Bila ragu, berangkat", SA, SAD], ["car", "Terlambat", "sampai", "Rencana P4K di pintu", SG, SGD]].map(([icn, a, b, fix, bg, fg], k) => {
        const x = 14 + k * 222;
        return `${card(x, 44, 208, 112, bg, "none", 18)}${place(icn, x + 104, 78, 48)}${T(x + 104, 122, a, { size: 12, w: 600, fill: SOFT })}${T(x + 104, 140, b, { size: 14, serif: true, fill: fg })}
          ${k < 2 ? arrow(x + 210, 100, x + 220, 100, MUTE, 2) : ""}
          ${card(x, 166, 208, 34, W)}${check(x + 20, 183, fg, 9)}${T(x + 36, 188, fix, { size: 12, w: 700, anchor: "start" })}`;
      }).join("")}
      <path d="M14 214 h430" stroke="${NDD}" stroke-width="2" stroke-dasharray="4 4"/>${T(229, 234, "dua yang pertama ada di tanganmu", { size: 12, w: 700, fill: NDD })}
      <path d="M458 214 h208" stroke="${SGD}" stroke-width="2" stroke-dasharray="4 4"/>${T(562, 234, "dikurangi dengan rencana", { size: 12, w: 700, fill: SGD })}`,
      "Terlambat mengenali bahaya, terlambat memutuskan berangkat, terlambat sampai"),

    /* ---------- Bagian 4 ---------- */
    // 4.1 hitung tendangan
    hitungTendangan: () => svg(680, 226, `
      ${title("Menghitung gerakan janin (trimester ketiga)", 26)}
      ${card(14, 44, 250, 126, SG, "none", 18)}
      <circle cx="70" cy="100" r="38" fill="#fff" ${L}/><path d="M70 100 V68" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M70 100 l14 8" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M70 68 A32 32 0 0 1 97.7 116" fill="none" stroke="${SGD}" stroke-width="6" stroke-linecap="round" opacity=".55"/>
      ${T(182, 92, "≥ 10 gerakan", { size: 18, serif: true, fill: SGD })}${T(182, 114, "dalam 2 jam", { size: 13, w: 700 })}
      ${T(139, 160, "belum 10? terus hitung sampai 12 jam", { size: 11.5, w: 600, fill: SOFT })}
      ${card(278, 44, 388, 58, W)}${place("belly", 306, 73, 42)}
      ${TL(334, 68, ["Setelah makan malam: istri berbaring miring ke kiri,", "tanganmu di perutnya, hitung bersama."], { size: 12, w: 600, anchor: "start", lh: 17 })}
      ${card(278, 112, 388, 58, RS, "none", 16)}${place("hospital", 306, 141, 38)}
      ${T(334, 136, "Lebih penting dari angka: perubahan pola.", { size: 13, w: 700, anchor: "start", fill: RED })}
      ${T(334, 156, "Jauh lebih pendiam? Ke faskes hari itu juga.", { size: 12, w: 600, anchor: "start" })}
      ${T(340, 204, "Banyak ayah merasakan tendangan pertama anaknya di momen seperti ini.", { size: 12.5, w: 600, fill: NDD, italic: true })}`,
      "Setidaknya 10 gerakan dalam 2 jam; yang lebih penting adalah perubahan pola"),

    // 4.2 kapan berangkat
    kapanBerangkat: () => svg(680, 296, `
      ${title("Kapan berangkat? Makin genting tandanya, makin cepat tindakannya", 26)}
      ${[["Kontraksi tidak teratur, hilang saat istirahat atau ganti posisi", "Temani, catat, ikuti arahan bidan", SG, SGD, "Latihan"],
        ["Kontraksi teratur ±tiap 6 menit, ≥30 detik, selama 1 jam; atau lendir bercampur darah", "Hubungi bidan/dokter, siap berangkat", YS, "#8a6a12", "Mulai"],
        ["Air ketuban keluar, merembes atau mengalir", "Berangkat sekarang", SA, SAD, "Ketuban"],
        ["Perdarahan banyak, gerakan janin berkurang, tanda bahaya Bagian 3", "Langsung ke IGD", RS, RED, "Darurat"]].map(([sig, act, bg, fg, tag], k) => {
        const y = 210 - k * 54;
        const lines = wrap(sig, 50);
        return `${card(14, y, 652, 46, bg, "none", 12)}${T(28, y + 28, tag, { size: 13, serif: true, fill: fg, anchor: "start" })}
          ${TL(104, y + (lines.length > 1 ? 20 : 28), lines, { size: 11, w: 600, anchor: "start", lh: 14, fill: SOFT })}
          ${T(654, y + 28, act, { size: 12, w: 700, anchor: "end", fill: fg })}`;
      }).join("")}
      ${arrow(8, 250, 8, 56, MUTE, 2)}
      ${T(340, 284, "Anak pertama: persalinan rata-rata ±12 jam. Tenang, tapi jangan menunda.", { size: 12, w: 600, fill: NDD })}`,
      "Tanda persalinan dan tindakan ayah: dari kontraksi latihan sampai gawat darurat"),

    // 4.4 di ruang bersalin
    ruangBersalin: () => svg(680, 218, `
      ${title("Di ruang bersalin: ia butuh suami yang hadir", 26)}
      ${[["heart", "Tenang", "nada suaramu menular"], ["breathe", "Bantu napas", "hitung bersama"], ["massage", "Pijat & minum", "kipasi, seka keringat"],
        ["speak", "Penyambung", "sesuai rencana persalinan"], ["pray", "Doakan", "“Bismillah, kamu hebat”"], ["medic", "Ikuti tim medis", "diminta keluar? tenang"]].map(([icn, t, d], k) =>
        tile(14 + k * 110, 42, 102, 146, [N, SA, SG, N, SA, SG][k], icn, t, wrap(d, 14), { hs: 12.5, ls: 10.5, is: 42 })).join("")}
      ${T(340, 208, "Tidak perlu tahu semua istilah medis. Yang ia butuhkan: kamu hadir di sampingnya.", { size: 12, w: 600, fill: NDD })}`,
      "Enam peran pendamping di ruang bersalin"),

    /* ---------- Bagian 5 ---------- */
    // 5.1 ronda malam & tidur aman
    rondaMalam: () => svg(680, 280, `
      ${title("Ronda malam & tidur aman", 26)}
      ${card(14, 42, 318, 226, "#3a3431", "none", 20)}
      ${T(173, 66, "Bergiliran, supaya istri bisa tidur 3–4 jam", { size: 12, w: 700, fill: "#efe8e3" })}
      ${[["bottle", "Istri menyusui", "kamu bawakan minum"], ["diaper", "Sendawa & popok", "giliranmu"], ["sleep", "Istri tidur", "3–4 jam tanpa terbangun"], ["baby", "Gendong & tidurkan", "giliranmu"]].map(([icn, t, d], k) => {
        const cx = [94, 252, 94, 252][k], cy = [112, 112, 210, 210][k];
        return `<circle cx="${cx}" cy="${cy - 8}" r="24" fill="#fff"/>${place(icn, cx, cy - 8, 36)}${T(cx, cy + 32, t, { size: 11.5, w: 700, fill: "#fff" })}${T(cx, cy + 46, d, { size: 10, w: 500, fill: "#cfc6bd" })}`;
      }).join("")}
      ${arrow(124, 104, 222, 104, "#cfc6bd", 2)}${arrow(252, 164, 252, 178, "#cfc6bd", 2)}${arrow(222, 202, 124, 202, "#cfc6bd", 2)}${arrow(94, 178, 94, 164, "#cfc6bd", 2)}
      ${card(346, 42, 320, 226, W)}
      ${T(506, 68, "Aturan tidur aman", { size: 14, serif: true })}
      ${place("crib", 390, 104, 46)}
      ${row(430, 98, "Telentang", true)}${row(430, 120, "Kasur rata & padat", true)}
      ${row(366, 150, "Sekamar, tapi tempat tidur sendiri", true)}${T(380, 166, "sekitar 6 bulan pertama", { size: 10.5, w: 500, fill: SOFT, anchor: "start" })}
      ${row(366, 194, "Bantal, selimut tebal, boneka", false, { c: RED })}
      ${row(366, 218, "Tertidur di sofa sambil menggendong", false, { c: RED })}
      ${row(366, 242, "Asap rokok di rumah", false, { c: RED })}`,
      "Jadwal jaga malam bergiliran dan aturan tidur aman bayi"),

    // 5.3 jadwal kunjungan nifas
    jadwalKF: () => {
      const x = scale(40, 640, 0, 42);
      const kf = [["KF1", 0.25, 2, "6 jam–2 hari"], ["KF2", 3, 7, "3–7 hari"], ["KF3", 8, 28, "8–28 hari"], ["KF4", 29, 42, "29–42 hari"]];
      return svg(680, 200, `
      ${title("Kunjungan nifas istri: catat dan antar", 26)}
      <path d="M${x(0)} 112 H${x(42)}" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/>
      ${[0, 7, 14, 21, 28, 35, 42].map((d) => `<path d="M${x(d)} 106 v12" stroke="${MUTE}" stroke-width="1.6"/>${T(x(d), 134, d ? `hari ${d}` : "lahir", { size: 10.5, w: 600, fill: MUTE })}`).join("")}
      ${kf.map(([t, a, b, d], k) => {
        const fg = [NDD, SAD, SGD, "#8a6a12"][k];
        const w = Math.max(x(b) - x(a), 10), cx = k === 0 ? x(a) + 14 : k === 1 ? x(a) + w / 2 + 22 : x(a) + w / 2;
        return `<rect x="${x(a)}" y="96" width="${w}" height="16" rx="8" fill="${fg}" opacity=".8"/>${T(cx, 66, t, { size: 14, serif: true, fill: fg })}${T(cx, 82, d, { size: 10.5, w: 600, fill: SOFT })}`;
      }).join("")}
      ${card(40, 152, 600, 36, BG, "none", 12)}
      ${T(340, 175, "Bicarakan KB berdua sebelum KF4 (KB pascapersalinan bisa dimulai sampai hari ke-42).", { size: 12, w: 600, fill: NDD })}`,
      "Kunjungan nifas: KF1 6 jam–2 hari, KF2 3–7 hari, KF3 8–28 hari, KF4 29–42 hari");
    },

    // 5.4 baby blues vs depresi
    babyBlues: () => {
      const x = scale(150, 660, 0, 5);
      return svg(680, 216, `
      ${title("Baby blues atau depresi setelah melahirkan?", 26)}
      ${T(20, 83, "Baby blues", { size: 14, serif: true, anchor: "start", fill: SAD })}
      <rect x="${x(0)}" y="66" width="${x(2) - x(0)}" height="24" rx="10" fill="${SA}"/>${T((x(0) + x(2)) / 2, 83, "mudah menangis, cemas → mereda", { size: 11, w: 700, fill: SAD })}
      ${T(20, 129, "Perlu bantuan", { size: 14, serif: true, anchor: "start", fill: RED })}
      <rect x="${x(0)}" y="112" width="${x(5) - x(0)}" height="24" rx="10" fill="${RS}"/>${T((x(2) + x(5)) / 2, 129, "menetap, makin berat, sulit merawat diri & bayi", { size: 11, w: 700, fill: RED })}
      <path d="M${x(2)} 56 V146" stroke="${INK}" stroke-width="2" stroke-dasharray="4 4"/>${T(x(2), 162, "±2 minggu", { size: 12, w: 700 })}
      ${T(x(0), 162, "lahir", { size: 10.5, w: 600, fill: MUTE })}
      ${card(14, 176, 652, 32, BG, "none", 12)}
      ${T(340, 197, "Kondisi medis, bukan tanda lemah. Bidan/dokter · Healing119 (119 ekst. 8) · Ayah juga bisa mengalaminya.", { size: 11.5, w: 600, fill: NDD })}`,
      "Baby blues biasanya mereda dalam sekitar dua minggu; bila menetap atau makin berat, cari bantuan");
    },

    // 5.5 dokumen bayi
    dokumenBayi: () => {
      const x = scale(40, 560, 0, 60);
      return svg(680, 216, `
      ${title("Surat-surat si kecil: tugasmu selama istri nifas", 26)}
      <path d="M${x(0)} 124 H${x(60)}" stroke="${LINE}" stroke-width="4" stroke-linecap="round"/>
      ${[0, 14, 28, 42, 60].map((d) => `<path d="M${x(d)} 118 v12" stroke="${MUTE}" stroke-width="1.6"/>${T(x(d), 146, d ? `hari ${d}` : "lahir", { size: 10.5, w: 600, fill: MUTE })}`).join("")}
      <rect x="${x(0)}" y="94" width="${x(28) - x(0)}" height="16" rx="8" fill="${SGD}" opacity=".8"/>
      ${T((x(0) + x(28)) / 2, 66, "BPJS bayi ≤ 28 hari", { size: 14, serif: true, fill: SGD })}${T((x(0) + x(28)) / 2, 84, "bisa didaftarkan sejak dalam kandungan", { size: 10.5, w: 600, fill: SOFT })}
      <rect x="${x(0)}" y="158" width="${x(60) - x(0)}" height="16" rx="8" fill="${ND}" opacity=".8"/>
      ${T((x(0) + x(60)) / 2, 196, "Akta kelahiran ≤ 60 hari · gratis", { size: 14, serif: true, fill: NDD })}
      ${arrow(x(60) + 6, 166, 588, 166, MUTE, 2)}
      ${card(594, 52, 72, 150, SA, "none", 14)}${place("docs", 630, 86, 40)}${TL(630, 126, ["KK baru", "& NIK", "bayi"], { size: 11.5, w: 700, lh: 15 })}${TL(630, 180, ["setelah", "akta"], { size: 10, w: 600, fill: SOFT, lh: 12 })}`,
      "BPJS bayi paling lambat 28 hari, akta kelahiran paling lambat 60 hari (gratis), lalu KK baru dan NIK bayi");
    },

    // 5.6 aqiqah dan nama
    aqiqah: () => svg(680, 240, `
      ${title("Aqiqah & nama: kamu yang menyiapkan", 26)}
      ${[["7", "hari ketujuh", NDD], ["14", "bila belum", ND], ["21", "mampu", ND], ["…", "sebelum baligh", MUTE]].map(([d, s, c], k) => {
        const cx = 60 + k * 92;
        return `<circle cx="${cx}" cy="76" r="${k ? 18 : 24}" fill="${k ? N : SA}" stroke="${c}" stroke-width="2"/>${T(cx, 82, d, { size: k ? 14 : 18, serif: true, fill: c })}${T(cx, 116, s, { size: 10.5, w: 600, fill: SOFT })}${k < 3 ? `<path d="M${cx + (k ? 22 : 28)} 76 h${k ? 48 : 42}" stroke="${LINE}" stroke-width="2" stroke-dasharray="3 4"/>` : ""}`;
      }).join("")}
      ${card(392, 44, 274, 88, SG, "none", 16)}
      ${place("goat", 424, 70, 36)}${place("goat", 458, 70, 36)}${T(494, 76, "anak laki-laki", { size: 12, w: 700, anchor: "start" })}
      ${place("goat", 424, 108, 36)}${T(494, 113, "anak perempuan", { size: 12, w: 700, anchor: "start" })}
      ${T(340, 154, "Pada hari yang sama, dianjurkan:", { size: 12, w: 700, fill: SOFT })}
      ${[["scissors", "Cukur rambut bayi"], ["coin", "Sedekah perak seberat rambut"], ["name", "Beri nama (≤ 60 huruf)"]].map(([icn, t], k) => {
        const x = 14 + k * 222;
        return `${card(x, 164, 208, 42, W)}${place(icn, x + 24, 185, 28)}${T(x + 44, 190, t, { size: 11.5, w: 700, anchor: "start" })}`;
      }).join("")}
      ${T(340, 230, "Dana belum cukup? Aqiqah boleh ditunda. Jangan berutang sampai memberatkan.", { size: 12, w: 600, fill: NDD })}`,
      "Aqiqah hari ketujuh (atau 14, 21, sebelum baligh), dua kambing untuk laki-laki dan satu untuk perempuan"),

    /* ---------- Bagian 6 ---------- */
    // 6.1 peran ayah
    empatPeran: () => svg(680, 262, `
      <path d="M40 74 L340 16 L640 74 Z" fill="${N}" ${L} stroke-width="2"/>
      ${T(340, 62, "Ayah yang hadir", { size: 17, serif: true, fill: NDD })}
      ${[["book", "Pendidik", "QS Luqman 12–19"], ["shield", "Pelindung", "QS At-Tahrim 6"], ["hug", "Penyayang", "HR Bukhari & Muslim"], ["house", "Teladan", "HR Tirmidzi"]].map(([icn, t, d], k) => {
        const x = 56 + k * 148;
        return `${card(x, 86, 124, 114, W)}${place(icn, x + 62, 120, 44)}${T(x + 62, 162, t, { size: 14, serif: true })}${T(x + 62, 182, d, { size: 10.5, w: 600, fill: MUTE })}`;
      }).join("")}
      <rect x="40" y="210" width="600" height="40" rx="8" fill="${SA}" ${L} stroke-width="2"/>
      ${T(340, 235, "Fondasi: nafkah dengan cara yang patut (QS Al-Baqarah 233)", { size: 13, w: 700, fill: SAD })}`,
      "Peran ayah: nafkah sebagai fondasi, lalu pendidik, pelindung, penyayang, dan teladan"),

    // 6.2 tiga pintu hubungan suami istri setelah melahirkan
    tigaPintu: () => svg(680, 266, `
      ${title("Kembali berhubungan: tiga pintu harus terbuka", 26)}
      ${[["Fikih", "Darah nifas sudah berhenti dan istri sudah mandi wajib", "Syafi'i: paling lama 60 hari, kebanyakan ±40 hari", N, NDD],
        ["Kesehatan", "Biasanya setelah pemeriksaan nifas terakhir (±6 minggu)", "Bicarakan KB dulu: subur bisa kembali sebelum haid", SA, SAD],
        ["Hati", "Istri merasa siap", "Tanyakan, jangan menuntut: “Aku bisa menunggu”", SG, SGD]].map(([t, a, b, bg, fg], k) => {
        const x = 14 + k * 222, la = wrap(a, 30);
        return `${card(x, 44, 208, 178, bg, "none", 18)}<path d="M${x + 80} 112 v-30 a24 24 0 0 1 48 0 v30" fill="#fff" stroke="${fg}" stroke-width="3"/>${check(x + 104, 96, fg, 11)}
          ${T(x + 104, 136, t, { size: 15, serif: true, fill: fg })}
          ${TL(x + 104, 158, la, { size: 11.5, w: 700, lh: 15 })}
          ${TL(x + 104, 158 + la.length * 15 + 6, wrap(b, 32), { size: 10.5, w: 500, fill: SOFT, lh: 14 })}`;
      }).join("")}
      ${T(340, 248, "Nyeri? Berhenti, konsultasikan. Sisihkan waktu berdua, walau 15 menit minum teh.", { size: 12, w: 600, fill: NDD })}`,
      "Hubungan suami istri setelah melahirkan: fikih, kesehatan, dan hati"),
  };

  window.INFO = {
    render: (name) => (F[name] ? F[name]() : ""),
    icon: (name) => (ICONS[name] ? ICONS[name]() : ""),
    names: Object.keys(F),
    icons: Object.keys(ICONS),
  };
})();
