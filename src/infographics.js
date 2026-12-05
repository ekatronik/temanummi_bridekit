/* Infografis & ikon langkah — minibook "Untuk Calon Suami" · Teman Ummi.
 * INFO.render(nama) → SVG selebar kolom (dipasang lewat `spots` di content/tata-letak.js, kolom `info`).
 * INFO.icon(nama)   → ikon 64×64 untuk alur langkah (kolom `flows` di tata-letak.js).
 * Semua angka & label diambil dari naskah (content/cs-*.md); bila naskah berubah, sesuaikan di sini.
 * Palet "Biru Dongker & Pasir", sama dengan tema minibook di style.css.
 */
(function () {
  "use strict";
  const INK = "#27313a", SOFT = "#56636e", MUTE = "#87939c";
  const N = "#dde8f0", ND = "#3f6e8c", NDD = "#2c4f68";
  const SA = "#f3e9d7", SAD = "#b98c4c";
  const SG = "#e1ece3", SGD = "#5b8a68";
  const RS = "#f7ded8", RED = "#b5533c";
  const YS = "#fbefc8", YD = "#d4a02a";
  const W = "#ffffff", BG = "#f6f8f9", SKIN = "#f1d2b8";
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
  const card = (x, y, w, h, fill = W, stroke = "#e1e7eb", r = 16) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
  const arrow = (x1, y1, x2, y2, c = MUTE, sw = 2.4) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 8;
    return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"/>
      <path d="M${x2} ${y2} l${(-h * Math.cos(a - .5)).toFixed(1)} ${(-h * Math.sin(a - .5)).toFixed(1)} M${x2} ${y2} l${(-h * Math.cos(a + .5)).toFixed(1)} ${(-h * Math.sin(a + .5)).toFixed(1)}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"/>`;
  };
  const check = (x, y, c = SGD, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - 5} ${y} l3.5 3.5 l6.5 -7" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cross = (x, y, c = RED, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - 4.5} ${y - 4.5} l9 9 M${x + 4.5} ${y - 4.5} l-9 9" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`;
  const badge = (x, y, n, fill = ND, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>${T(x, y + 5, String(n), { size: 14, fill: "#fff", w: 700, serif: true })}`;
  const heart = (x, y, s = 1, fill = RED) =>
    `<path d="M${x} ${y + 6 * s} l${-8 * s} ${-8 * s} a${5 * s} ${5 * s} 0 0 1 ${8 * s} ${-7 * s} a${5 * s} ${5 * s} 0 0 1 ${8 * s} ${7 * s}z" fill="${fill}"/>`;
  const head = (x, y, r = 10, fill = SKIN) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${L} stroke-width="2"/>`;
  const person = (x, y, s = 1, shirt = N) =>
    `<g transform="translate(${x} ${y}) scale(${s})">${head(0, -18, 9)}<path d="M-15 16 q1 -22 15 -24 q14 2 15 24z" fill="${shirt}" ${L} stroke-width="2"/></g>`;
  // ikon 64×64 ditempel di dalam infografis
  const place = (name, x, y, size = 48) => (IB[name] ? `<g transform="translate(${x - size / 2} ${y - size / 2}) scale(${size / 64})">${IB[name]()}</g>` : "");
  // titik y pada kurva bezier kubik untuk x tertentu (dipakai untuk menaruh titik di jalan)
  function bezY(segs, x) {
    for (const [p0, p1, p2, p3] of segs) {
      if (x < p0[0] || x > p3[0]) continue;
      let lo = 0, hi = 1;
      const at = (t, i) => (1 - t) ** 3 * p0[i] + 3 * (1 - t) ** 2 * t * p1[i] + 3 * (1 - t) * t * t * p2[i] + t ** 3 * p3[i];
      for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (at(m, 0) < x) lo = m; else hi = m; }
      return at(lo, 1);
    }
    return 0;
  }
  const title = (s, y = 30) => T(340, y, s, { size: 17, serif: true, w: 600 });

  /* =====================================================================
     ISI IKON (kotak 64×64) — dipakai di alur langkah dan di dalam infografis
     ===================================================================== */
  const IB = {
    shield: () => `<path d="M32 7 l21 8 v14 q0 19 -21 28 q-21 -9 -21 -28 v-14z" fill="${N}" ${L}/><path d="M23 32 l7 7 l12 -13" ${LN} stroke="${NDD}" stroke-width="3"/>`,
    carry: () => `<rect x="17" y="12" width="30" height="22" rx="4" fill="${SA}" ${L}/><path d="M17 20 h30" ${LN} stroke-width="1.8"/><path d="M8 44 q8 -8 18 -6 l8 2 M56 44 q-8 -8 -18 -6 l-8 2" ${LN}/><path d="M8 44 v10 M56 44 v10" ${LN}/>`,
    house: () => `<rect x="14" y="30" width="36" height="24" fill="${W}" ${L}/><path d="M8 32 l24 -20 l24 20z" fill="${ND}" ${L}/><rect x="28" y="40" width="9" height="14" fill="${SA}" ${L} stroke-width="1.8"/>`,
    moon: () => `<path d="M38 10 a22 22 0 1 0 16 34 a17 17 0 1 1 -16 -34z" fill="${YS}" ${L}/><path d="M18 18 l2 4 l4 1 l-4 2 l-2 4 l-2 -4 l-4 -2 l4 -1z" fill="${YD}"/>`,
    coins: () => `<ellipse cx="32" cy="46" rx="18" ry="6" fill="${SA}" ${L}/><path d="M14 46 v-8 M50 46 v-8" ${LN}/><ellipse cx="32" cy="38" rx="18" ry="6" fill="${SA}" ${L}/><path d="M14 38 v-8 M50 38 v-8" ${LN}/><ellipse cx="32" cy="30" rx="18" ry="6" fill="${YS}" ${L}/>`,
    heart: () => `${heart(32, 36, 2.3, "#d9826f")}<path d="M32 50 l-18 -18 a11 11 0 0 1 18 -15 a11 11 0 0 1 18 15z" ${LN}/>`,
    family: () => `${head(22, 22, 8)}${head(42, 22, 8)}<path d="M8 54 q2 -20 14 -22 q12 2 14 22z" fill="${N}" ${L} stroke-width="2"/><path d="M28 54 q2 -20 14 -22 q12 2 14 22z" fill="${SA}" ${L} stroke-width="2"/>`,
    ear: () => `<path d="M24 50 q-8 -4 -8 -18 a16 16 0 0 1 32 0 q0 8 -6 12 q-6 4 -6 10 q0 6 -6 6 q-4 0 -6 -10z" fill="${SKIN}" ${L}/><path d="M26 32 a6 6 0 0 1 12 0 q0 4 -4 6" ${LN} stroke-width="2"/><path d="M52 22 q4 6 0 12 M57 18 q7 10 0 20" ${LN} stroke="${ND}" stroke-width="2"/>`,
    repeat: () => `<path d="M14 30 a18 18 0 0 1 32 -10" ${LN} stroke="${ND}" stroke-width="3"/><path d="M50 34 a18 18 0 0 1 -32 10" ${LN} stroke="${SAD}" stroke-width="3"/><path d="M46 10 v10 h-10" ${LN} stroke="${ND}" stroke-width="3"/><path d="M18 54 v-10 h10" ${LN} stroke="${SAD}" stroke-width="3"/>`,
    ask: () => `<path d="M10 12 h44 a6 6 0 0 1 6 6 v22 a6 6 0 0 1 -6 6 h-26 l-10 10 v-10 h-8 a6 6 0 0 1 -6 -6 v-22 a6 6 0 0 1 6 -6z" fill="${SA}" ${L}/>${T(32, 38, "?", { size: 24, w: 800, fill: NDD, serif: true })}`,
    speak: () => `<path d="M10 12 h44 a6 6 0 0 1 6 6 v22 a6 6 0 0 1 -6 6 h-26 l-10 10 v-10 h-8 a6 6 0 0 1 -6 -6 v-22 a6 6 0 0 1 6 -6z" fill="${N}" ${L}/><path d="M16 24 h32 M16 33 h22" ${LN} stroke-width="2.4"/>`,
    search: () => `<circle cx="27" cy="27" r="15" fill="${W}" ${L}/><path d="M38 38 l14 14" ${LN} stroke-width="5"/><path d="M20 27 h14 M27 20 v14" ${LN} stroke="${SAD}" stroke-width="2"/>`,
    talk: () => `<path d="M6 10 h30 a5 5 0 0 1 5 5 v12 a5 5 0 0 1 -5 5 h-16 l-8 8 v-8 h-6 a5 5 0 0 1 -5 -5 v-12 a5 5 0 0 1 5 -5z" fill="${N}" ${L} stroke-width="2"/><path d="M28 30 h24 a5 5 0 0 1 5 5 v10 a5 5 0 0 1 -5 5 h-2 v8 l-8 -8 h-14 a5 5 0 0 1 -5 -5 v-10 a5 5 0 0 1 5 -5z" fill="${SA}" ${L} stroke-width="2"/>`,
    elder: () => `${head(24, 18, 8)}<path d="M10 56 q1 -22 14 -24 q13 2 14 24z" fill="${SA}" ${L} stroke-width="2"/><path d="M42 30 l6 -6 l6 6 M48 24 v32" ${LN} stroke="${NDD}" stroke-width="2.4"/><path d="M18 14 q6 -6 12 0" ${LN} stroke-width="2"/>`,
    party: () => `<path d="M6 16 q26 10 52 0" ${LN}/>${[12, 24, 36, 48].map((x, k) => `<path d="M${x - 4} ${17 + (k % 3)} l4 10 l4 -10z" fill="${[N, SA, RS, YS][k]}" ${L} stroke-width="1.6"/>`).join("")}<rect x="14" y="36" width="36" height="18" rx="3" fill="${W}" ${L}/><path d="M22 45 h20" ${LN} stroke-width="2"/>`,
    nodebt: () => `<rect x="8" y="16" width="48" height="32" rx="5" fill="${N}" ${L}/><path d="M8 26 h48" stroke="${INK}" stroke-width="5"/><circle cx="46" cy="44" r="12" fill="${RED}"/><path d="M41 39 l10 10 M51 39 l-10 10" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>`,
    voice: () => `${head(22, 32, 14)}<path d="M28 38 q-4 3 -8 0" ${LN} stroke-width="2"/><path d="M42 24 q5 8 0 16 M49 18 q9 14 0 28 M56 12 q12 20 0 40" ${LN} stroke="${ND}" stroke-width="2.4"/>`,
    handshake: () => `<path d="M4 24 h12 l10 -4 l10 6 l-8 6 q-4 2 -6 -2" fill="${SKIN}" ${L} stroke-width="2"/><path d="M60 24 h-12 l-8 4 l-14 12 q-3 4 1 6 l3 0 l4 -3 l3 3 l4 -3 l3 3 l4 -3 l2 2 l8 -8 h8" fill="${SKIN}" ${L} stroke-width="2"/><path d="M4 22 v20 M60 22 v20" stroke="${ND}" stroke-width="6" stroke-linecap="round"/>`,
    wait: () => `<path d="M20 8 h24 M20 56 h24" ${LN} stroke-width="3"/><path d="M22 8 q0 14 10 24 q-10 10 -10 24 h20 q0 -14 -10 -24 q10 -10 10 -24z" fill="${W}" ${L}/><path d="M24 54 q8 -10 16 0z" fill="${SAD}"/><path d="M27 16 h10 l-5 8z" fill="${SAD}"/>`,
    rhythm: () => `<rect x="6" y="22" width="22" height="20" rx="6" fill="${N}" ${L}/><rect x="36" y="22" width="22" height="20" rx="6" fill="${SA}" ${L}/><circle cx="32" cy="32" r="2.4" fill="${INK}"/>${T(17, 37, "1", { size: 13, w: 800, fill: NDD })}${T(47, 37, "2", { size: 13, w: 800, fill: SAD })}`,
    record: () => `<rect x="18" y="6" width="28" height="52" rx="6" fill="${W}" ${L}/><circle cx="32" cy="28" r="9" fill="${RED}"/><path d="M24 44 q2 -6 4 0 q2 6 4 0 q2 -6 4 0 q2 6 4 0" ${LN} stroke-width="1.8"/>`,
    list: () => `<rect x="14" y="10" width="36" height="46" rx="5" fill="${W}" ${L}/><rect x="24" y="6" width="16" height="8" rx="3" fill="${N}" ${L} stroke-width="1.8"/>${[0, 1, 2, 3].map((r) => `<circle cx="22" cy="${24 + r * 8}" r="2.2" fill="${ND}"/><path d="M28 ${24 + r * 8} h16" ${LN} stroke-width="1.6"/>`).join("")}`,
    scale: () => `<path d="M32 10 v42 M20 54 h24 M12 18 h40" ${LN}/><path d="M12 18 l-8 16 h16z" fill="${N}" ${L} stroke-width="2"/><path d="M52 18 l-8 16 h16z" fill="${SA}" ${L} stroke-width="2"/>`,
    hand: () => `<path d="M20 56 v-22 q0 -4 4 -4 v-16 q0 -4 4 -4 q4 0 4 4 v-3 q0 -4 4 -4 q4 0 4 4 v3 q0 -3 4 -3 q4 0 4 4 v20 q0 18 -14 21z" fill="${SKIN}" ${L} stroke-width="2"/><path d="M8 20 l6 4 M6 32 h7" ${LN} stroke="${ND}" stroke-width="2"/>`,
    cal14: () => `<rect x="8" y="12" width="48" height="44" rx="6" fill="${W}" ${L}/><path d="M8 24 h48" ${LN}/><path d="M20 8 v8 M44 8 v8" ${LN}/>${T(32, 48, "14", { size: 18, w: 800, fill: NDD, serif: true })}`,
    cal3: () => `<rect x="8" y="12" width="48" height="44" rx="6" fill="${W}" ${L}/><path d="M8 24 h48" stroke="${RED}" stroke-width="5"/><path d="M20 8 v8 M44 8 v8" ${LN}/>${T(32, 50, "3", { size: 22, w: 800, fill: RED, serif: true })}`,
    thanks: () => `${heart(32, 30, 2.1, "#d9826f")}<path d="M10 50 q22 10 44 0" ${LN} stroke="${SAD}"/>`,
    timer: () => `<circle cx="32" cy="36" r="20" fill="${W}" ${L}/><path d="M26 8 h12 M32 8 v8 M50 18 l-4 4" ${LN}/><path d="M32 36 v-12 M32 36 l8 6" ${LN} stroke="${ND}" stroke-width="3"/>`,
    sorry: () => `${heart(32, 34, 2.2, RS)}<path d="M32 48 l-17 -17 a10 10 0 0 1 17 -14 a10 10 0 0 1 17 14z" ${LN}/><rect x="20" y="24" width="24" height="10" rx="5" transform="rotate(-30 32 29)" fill="${SA}" ${L} stroke-width="1.8"/>`,
    volcano: () => `<path d="M6 56 l16 -30 h20 l16 30z" fill="${SA}" ${L}/><path d="M22 26 q10 6 20 0" ${LN}/><path d="M26 22 q-2 -8 4 -12 M32 20 v-12 M38 22 q2 -8 -2 -12" ${LN} stroke="${RED}" stroke-width="3"/>`,
    turtle: () => `<path d="M10 44 q0 -22 22 -22 q22 0 22 22z" fill="${SG}" ${L}/><path d="M20 44 l6 -12 h12 l6 12 M26 32 l-4 -6 M38 32 l4 -6" ${LN} stroke-width="1.8"/><path d="M14 44 v6 M50 44 v6" ${LN} stroke-width="3"/><path d="M54 40 q8 -2 6 6 q-3 2 -6 0" fill="${SKIN}" ${L} stroke-width="2"/>`,
    detective: () => `<circle cx="26" cy="28" r="15" fill="${N}" ${L}/><path d="M37 39 l15 15" ${LN} stroke-width="5"/><circle cx="26" cy="28" r="8" fill="${W}" ${L} stroke-width="1.8"/>`,
    phone2: () => `<rect x="16" y="4" width="32" height="56" rx="7" fill="${W}" ${L}/><rect x="21" y="14" width="10" height="14" rx="2" fill="${N}" ${L} stroke-width="1.6"/><rect x="33" y="14" width="10" height="14" rx="2" fill="${SA}" ${L} stroke-width="1.6"/><circle cx="32" cy="50" r="2.4" fill="${INK}"/>`,
    ring: () => `<circle cx="32" cy="40" r="15" fill="none" stroke="${SAD}" stroke-width="5"/><circle cx="32" cy="40" r="15" fill="none" ${L} stroke-width="1.6"/><path d="M24 18 l8 -10 l8 10 l-8 8z" fill="${N}" ${L} stroke-width="2"/>`,
    pray: () => `<path d="M8 54 h48" stroke="${SG}" stroke-width="8" stroke-linecap="round"/>${head(32, 18, 8)}<path d="M18 52 q2 -20 14 -22 q12 2 14 22z" fill="${N}" ${L} stroke-width="2"/>`,
    couple: () => `${head(22, 18, 8)}${head(42, 18, 8, SKIN)}<path d="M8 54 q2 -24 14 -26 q12 2 14 26z" fill="${N}" ${L} stroke-width="2"/><path d="M28 54 q2 -24 14 -26 q12 2 14 26z" fill="${SA}" ${L} stroke-width="2"/><path d="M34 12 q8 -6 16 0 v12 q-8 -4 -16 0z" fill="${SG}" ${L} stroke-width="1.6"/>`,
    target: () => `<circle cx="32" cy="32" r="22" fill="${W}" ${L}/><circle cx="32" cy="32" r="13" fill="${SA}" ${L} stroke-width="2"/><circle cx="32" cy="32" r="4.5" fill="${ND}"/>`,
    docs: () => `<rect x="10" y="12" width="30" height="40" rx="3" fill="${N}" ${L}/><rect x="22" y="8" width="30" height="42" rx="3" fill="${W}" ${L}/><path d="M28 20 h18 M28 28 h18 M28 36 h12" ${LN} stroke-width="1.8"/>`,
  };
  const ic = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
  const ICONS = {};
  Object.keys(IB).forEach((k) => (ICONS[k] = () => ic(IB[k]())));

  /* =====================================================================
     INFOGRAFIS (lebar 680)
     ===================================================================== */
  // kotak berisi ikon + judul + teks pendek, dipakai berulang
  const tile = (x, y, w, h, bg, iconName, head, lines, o = {}) =>
    `${card(x, y, w, h, bg, "none", 20)}${place(iconName, x + w / 2, y + 38, 50)}
     ${T(x + w / 2, y + 86, head, { size: o.hs || 15, serif: true })}
     ${TL(x + w / 2, y + 108, lines, { size: 12, w: 500, fill: SOFT, lh: 16 })}`;

  const F = {
    /* ---------- Bagian 1 ---------- */
    // 1.1 Qawwam itu amanah, bukan pangkat
    qawwam: () => svg(680, 244, `
      ${title("Qawwam: orang yang berdiri menjaga, menanggung, dan mengurus", 28)}
      ${[["shield", "Menjaga", N], ["carry", "Menanggung", SA], ["house", "Mengurus", SG]].map(([ic, t, bg], k) => {
        const x = 30 + k * 214;
        return `${card(x, 48, 192, 120, bg, "none", 20)}${place(ic, x + 96, 92, 58)}${T(x + 96, 150, t, { size: 16, serif: true })}`;
      }).join("")}
      ${card(110, 186, 220, 44, W, "#dfe6ea", 22)}${check(136, 208)}${T(232, 213, "Penjaga", { size: 15, w: 700 })}
      ${card(350, 186, 220, 44, W, "#dfe6ea", 22)}${cross(376, 208)}${T(472, 213, "Atasan", { size: 15, w: 700, fill: MUTE })}`,
      "Qawwam artinya berdiri menjaga, menanggung, dan mengurus; lebih mirip penjaga daripada atasan"),

    // 1.2 Cek kesiapanmu dari empat sisi
    empatSisi: () => svg(680, 252, `
      ${title("Siap jalan, bukan menunggu kaya: cek empat sisi", 28)}
      ${[["moon", "Ibadah", "Shalat wajib sudah terjaga?", N],
        ["coins", "Keuangan", "Cukup untuk kebutuhan pokok berdua? Utang jelas pelunasannya?", SA],
        ["heart", "Emosi", "Bagaimana caraku saat marah? Bisa minta maaf lebih dulu?", RS],
        ["family", "Keluarga", "Orang tua sudah setuju dan ikut mendukung?", SG]].map(([ic, t, d, bg], k) =>
        tile(14 + k * 166, 46, 154, 150, bg, ic, t, wrap(d, 22))).join("")}
      ${T(340, 228, "Ada yang belum? Bukan berarti menunda: kamu jadi tahu apa yang dibenahi sebelum akad.", { size: 12.5, w: 600, fill: NDD })}`,
      "Empat sisi kesiapan: ibadah, keuangan, emosi, keluarga"),

    // 1.4 Laki-laki juga boleh cemas
    lampuIndikator: () => svg(680, 330, `
      ${card(14, 10, 652, 118, "#2f3a44", "none", 26)}
      ${T(340, 36, "Lampu indikator menjelang akad", { size: 13, w: 700, fill: "#c9d6df" })}
      ${[["nafkah", "Takut tidak sanggup", "menafkahi"], ["kabul", "Takut salah", "mengucap kabul"], ["keluarga", "Takut tidak cocok", "dengan keluarganya"], ["malam", "Takut tidak bisa", "membahagiakan istri"], ["bebas", "Takut kehilangan", "kebebasan"]].map(([, a, b], k) => {
        const x = 80 + k * 130;
        return `<circle cx="${x}" cy="66" r="13" fill="${YD}" opacity=".25"/><circle cx="${x}" cy="66" r="8" fill="${YD}"/>${T(x, 98, a, { size: 11, w: 600, fill: "#e8eef2" })}${T(x, 113, b, { size: 11, w: 600, fill: "#e8eef2" })}`;
      }).join("")}
      ${T(340, 156, "Lampu menyala bukan karena kamu lemah. Periksa, jangan cabut kabelnya:", { size: 13, w: 600, fill: SOFT })}
      ${[["list", "Tuliskan cemasmu"], ["target", "Pilih satu yang bisa dikerjakan minggu ini"], ["talk", "Ceritakan kepada orang yang kamu percaya"]].map(([ic, t], k) => {
        const x = 14 + k * 222;
        return `${card(x, 172, 208, 70, k === 1 ? SA : N, "none", 18)}${badge(x + 24, 207, k + 1)}${TL(x + 120, 202 - (wrap(t, 20).length - 1) * 8, wrap(t, 20), { size: 13, w: 700, lh: 16 })}${k < 2 ? arrow(x + 210, 207, x + 220, 207, MUTE, 2) : ""}`;
      }).join("")}
      ${card(14, 256, 652, 62, RS, "none", 18)}
      ${T(340, 280, "Lebih dari dua minggu, mengganggu tidur, makan, atau kerja?", { size: 13.5, w: 700, fill: RED })}
      ${T(340, 302, "Temui psikolog. Mulai dari puskesmas, atau Healing119: 119 ekstensi 8.", { size: 13, w: 600 })}`,
      "Cemas yang wajar menjelang akad dan kapan perlu bantuan"),

    /* ---------- Bagian 2 ---------- */
    // 2.1 Lima persimpangan
    limaPersimpangan: () => svg(680, 296, `
      ${title("Lima persimpangan yang akan ia tanyakan", 26)}
      <path d="M20 160 C 120 110, 200 210, 340 160 S 560 110, 660 160" fill="none" stroke="#d5dde2" stroke-width="22" stroke-linecap="round"/>
      <path d="M20 160 C 120 110, 200 210, 340 160 S 560 110, 660 160" fill="none" stroke="#fff" stroke-width="2.4" stroke-dasharray="10 10"/>
      ${[["Visi", "suasana rumah, ibadah, peran", 74], ["Keuangan", "penghasilan, utang, tanggungan", 207], ["Anak", "keinginanmu, putuskan berdua", 340], ["Tempat tinggal", "rencana realistis, sampai kapan", 473], ["Karier istri", "pendapat, alasan, mendengar", 606]].map(([t, d, x], k) => {
        const y = Math.round(bezY([[[20, 160], [120, 110], [200, 210], [340, 160]], [[340, 160], [480, 110], [560, 110], [660, 160]]], x));
        const up = k % 2 === 0;
        const ty = up ? 46 : 202;
        return `<path d="M${x} ${y} V${up ? ty + 62 : ty}" stroke="${MUTE}" stroke-width="2" stroke-dasharray="3 4"/>
          <circle cx="${x}" cy="${y}" r="10" fill="${[ND, SAD, SGD, ND, SAD][k]}" stroke="#fff" stroke-width="3"/>
          ${card(x - 64, ty, 128, 62, k % 2 ? SA : N, "none", 14)}
          ${T(x, ty + 24, t, { size: 14, serif: true })}
          ${TL(x, ty + 42, wrap(d, 19), { size: 10.5, w: 500, fill: SOFT, lh: 13 })}`;
      }).join("")}
      ${T(340, 286, "Siapkan jawaban yang jujur, bukan yang menurutmu ingin ia dengar.", { size: 12.5, w: 600, fill: NDD })}`,
      "Lima persimpangan: visi, keuangan, anak, tempat tinggal, karier istri"),

    // 2.2 Jujur soal hal yang berdampak
    ujiJujur: () => svg(680, 300, `
      <path d="M340 10 L556 66 L340 122 L124 66 Z" fill="${N}" ${L} stroke-width="2"/>
      ${TL(340, 52, ["Kalau suatu hari ia tahu sendiri,", "apakah ia berhak merasa ditipu?"], { size: 13.5, w: 700, lh: 19 })}
      ${arrow(220, 100, 120, 150, RED)}${T(152, 118, "Ya", { size: 13, w: 800, fill: RED })}
      ${arrow(340, 120, 340, 150, SAD)}${T(366, 140, "Ragu", { size: 13, w: 800, fill: SAD })}
      ${arrow(460, 100, 560, 150, SGD)}${T(530, 118, "Tidak", { size: 13, w: 800, fill: SGD })}
      ${card(14, 154, 220, 134, RS, "none", 18)}${T(124, 180, "Sampaikan sekarang", { size: 15, serif: true, fill: RED })}
      ${TL(30, 204, ["• utang besar & cicilan", "• pernikahan sebelumnya / anak", "• penyakit yang berdampak", "• pengobatan jangka panjang", "• kecanduan yang sedang dilawan"], { size: 11.5, w: 500, anchor: "start", lh: 16 })}
      ${card(248, 154, 184, 134, SA, "none", 18)}${TL(340, 184, ["Tanyakan kepada", "ustadz yang", "kamu percaya"], { size: 14, serif: true, lh: 20 })}
      ${card(446, 154, 220, 134, SG, "none", 18)}${T(556, 180, "Tidak wajib diceritakan", { size: 15, serif: true, fill: SGD })}
      ${TL(462, 204, ["• dosa yang sudah ditaubati", "• nama & detail mantan", "• kesalahan masa remaja"], { size: 11.5, w: 500, anchor: "start", lh: 16 })}${T(471, 252, "yang sudah ditinggalkan", { size: 11.5, w: 500, anchor: "start" })}`,
      "Uji sederhana: kalau ia tahu sendiri, berhakkah ia merasa ditipu?"),

    // 2.3 Kenali gaya marahmu
    gayaMarah: () => svg(680, 262, `
      ${title("Kamu yang mana saat kesal?", 26)}
      ${[["volcano", "Gunung berapi", "Meledak, suara meninggi, lalu cepat reda", "Jeda sebelum bicara: duduk, wudhu, atau keluar sebentar", RS],
        ["turtle", "Kura-kura", "Diam, menghilang, tidak membalas chat berhari-hari", "Minta waktu dengan jelas, tepati janji untuk kembali", SG],
        ["detective", "Detektif", "Menuntut semua dibahas tuntas malam itu juga", "Menerima: sebagian masalah perlu dibahas besok", N]].map(([ic, t, d, a, bg], k) => {
        const x = 14 + k * 222;
        return `${card(x, 42, 208, 208, bg, "none", 20)}${place(ic, x + 40, 82, 52)}${T(x + 74, 88, t, { size: 15.5, serif: true, anchor: "start" })}
          ${TL(x + 104, 132, wrap(d, 28), { size: 12, w: 500, fill: SOFT, lh: 16 })}
          <rect x="${x + 14}" y="176" width="180" height="62" rx="12" fill="#fff"/>
          ${T(x + 28, 194, "LATIH", { size: 10, w: 800, fill: NDD, anchor: "start" })}
          ${TL(x + 28, 212, wrap(a, 27), { size: 11.5, w: 600, anchor: "start", lh: 15 })}`;
      }).join("")}`,
      "Tiga gaya marah dan yang perlu dilatih"),

    // 2.4 Lampu kuning dan merah
    lampuJalan: () => svg(680, 250, `
      <rect x="26" y="20" width="84" height="210" rx="26" fill="#2f3a44"/>
      <circle cx="68" cy="66" r="26" fill="${YD}"/><circle cx="68" cy="66" r="26" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="4"/>
      <circle cx="68" cy="174" r="26" fill="${RED}"/><circle cx="68" cy="174" r="26" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="4"/>
      ${arrow(112, 66, 138, 66, YD)}${arrow(112, 174, 138, 174, RED)}
      ${card(146, 20, 520, 92, YS, "none", 18)}
      ${T(166, 46, "Lampu kuning: bicarakan dan benahi", { size: 15, serif: true, anchor: "start" })}
      ${TL(166, 70, ["Ceritakan kepada calon istrimu, lalu buat rencana yang jelas.", "Perubahan harus mulai terlihat sebelum akad, bukan dijanjikan sesudahnya."], { size: 12.5, w: 500, anchor: "start", lh: 18 })}
      ${card(146, 124, 520, 106, RS, "none", 18)}
      ${T(166, 150, "Lampu merah: berhenti dan cari bantuan sekarang", { size: 15, serif: true, anchor: "start", fill: RED })}
      ${TL(166, 174, ["Hentikan perilakunya; temui psikolog atau konselor, mulai dari puskesmas.", "Kecanduan: minta rujukan ke layanan rehabilitasi.", "Kalau perlu, tunda pernikahan sampai benar-benar pulih."], { size: 12.5, w: 500, anchor: "start", lh: 18 })}`,
      "Kalau ada yang dicentang: lampu kuning dan lampu merah"),

    /* ---------- Bagian 3 ---------- */
    // 3.1 Thalasemia: kenapa kamu juga harus periksa
    thalasemia: () => svg(680, 268, `
      ${title("Thalasemia: kenapa calon suami juga harus diperiksa", 26)}
      ${card(14, 44, 300, 170, SG, "none", 20)}
      ${T(164, 70, "Hanya satu yang pembawa sifat", { size: 14, serif: true })}
      ${person(110, 122, 1, N)}${person(218, 122, 1, SA)}${T(110, 156, "pembawa", { size: 11, w: 700, fill: ND })}${T(218, 156, "bukan pembawa", { size: 11, w: 500, fill: SOFT })}
      ${TL(164, 184, ["Anak tidak berisiko", "thalasemia berat."], { size: 12.5, w: 700, fill: SGD, lh: 16 })}
      ${card(328, 44, 338, 170, RS, "none", 20)}
      ${T(497, 70, "Ayah DAN ibu sama-sama pembawa", { size: 14, serif: true })}
      ${person(390, 122, 1, N)}${T(390, 156, "pembawa", { size: 11, w: 700, fill: ND })}${T(430, 118, "+", { size: 20, w: 700 })}${person(470, 122, 1, SA)}${T(470, 156, "pembawa", { size: 11, w: 700, fill: SAD })}
      ${arrow(508, 112, 534, 112)}
      ${[0, 1, 2, 3].map((k) => `<circle cx="${560 + (k % 2) * 34}" cy="${96 + Math.floor(k / 2) * 34}" r="13" fill="${k === 0 ? RED : "#fff"}" ${L} stroke-width="1.8"/>`).join("")}
      ${T(577, 166, "25%", { size: 22, w: 800, fill: RED, serif: true })}
      ${T(497, 196, "peluang anak thalasemia berat, di setiap kehamilan", { size: 11.5, w: 600 })}
      ${T(340, 240, "Sekitar 3 sampai 10 persen penduduk Indonesia pembawa sifat (Kemenkes),", { size: 12, w: 500, fill: SOFT })}
      ${T(340, 258, "dan biasanya tidak tahu sampai diperiksa.", { size: 12, w: 500, fill: SOFT })}`,
      "Risiko thalasemia berat baru muncul bila ayah dan ibu sama-sama pembawa sifat: 25 persen di setiap kehamilan"),

    // 3.1 Vaksin juga untukmu
    vaksinWaktu: () => svg(680, 176, `
      <path d="M40 92 H640" stroke="#d5dde2" stroke-width="8" stroke-linecap="round"/>
      <path d="M40 92 H220" stroke="${ND}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="40" cy="92" r="14" fill="${ND}" stroke="#fff" stroke-width="3"/><circle cx="640" cy="92" r="16" fill="${SAD}" stroke="#fff" stroke-width="3"/>
      ${place("ring", 640, 92, 22)}
      ${T(40, 46, "6–7 bulan sebelum akad", { size: 14, serif: true, anchor: "start" })}
      ${T(40, 66, "mulai konsultasi vaksin ke dokter", { size: 12, w: 500, fill: SOFT, anchor: "start" })}
      ${T(640, 54, "Akad", { size: 15, serif: true, anchor: "end" })}
      ${T(450, 72, "beberapa vaksin butuh beberapa dosis", { size: 12, w: 600, fill: ND, italic: true })}
      ${["MR / MMR", "Hepatitis B", "HPV", "Varisela"].map((v, k) => `${card(40 + k * 152, 120, 140, 40, k % 2 ? SA : N, "none", 20)}${T(110 + k * 152, 145, v, { size: 13.5, w: 700 })}`).join("")}`,
      "Vaksin calon suami: mulai konsultasi enam sampai tujuh bulan sebelum akad"),

    // 3.2 Beban yang dibawa diam-diam: gunung es
    gunungEs: () => svg(680, 344, `
      <rect x="0" y="128" width="680" height="216" rx="20" fill="#e4eef4"/>
      <path d="M0 128 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="${ND}" stroke-width="2" opacity=".5"/>
      <path d="M270 128 L318 52 L346 72 L366 40 L410 128 Z" fill="#fff" ${L} stroke-width="2"/>
      <path d="M250 128 L430 128 L466 200 L420 292 L270 300 L214 218 Z" fill="#c9dce8" stroke="${ND}" stroke-width="2" stroke-linejoin="round" opacity=".9"/>
      ${T(24, 30, "YANG TERLIHAT", { size: 11, w: 800, fill: NDD, anchor: "start" })}
      ${TL(24, 52, ["Mudah marah karena hal kecil", "Menarik diri, sulit bercerita", "Kerja berlebihan, lupa istirahat"], { size: 12.5, w: 600, anchor: "start", lh: 20 })}
      ${TL(656, 52, ["Begadang main game / scrolling", "Rokok bertambah,", "tidur berantakan"], { size: 12.5, w: 600, anchor: "end", lh: 20 })}
      ${T(24, 162, "YANG MUNGKIN ADA DI BALIKNYA", { size: 11, w: 800, fill: NDD, anchor: "start" })}
      ${TL(24, 188, ["Lelah atau tertekan", "yang tidak tersalurkan", "", "Takut dianggap lemah"], { size: 12.5, w: 600, anchor: "start", lh: 19, fill: NDD })}
      ${TL(656, 188, ["Menghindari pikiran", "yang mengganggu", "", "Mencari pelarian"], { size: 12.5, w: 600, anchor: "end", lh: 19, fill: NDD })}
      ${T(340, 222, "Tubuh yang", { size: 13, w: 700, fill: NDD })}${T(340, 240, "sedang kewalahan", { size: 13, w: 700, fill: NDD })}
      ${T(340, 328, "Lebih baik disadari sekarang daripada istrimu yang menanggung akibatnya nanti.", { size: 12, w: 600, fill: SOFT, italic: true })}`,
      "Gunung es: yang terlihat dan yang mungkin ada di baliknya"),

    // 3.3 Kalau kamu yang perlu terbuka
    saringan: () => svg(680, 286, `
      <path d="M150 14 H530 L410 104 H270 Z" fill="${N}" ${L} stroke-width="2"/>
      ${TL(340, 40, ["Apakah kondisi ini akan berdampak pada", "istri, anak, atau jalannya pernikahan?"], { size: 13.5, w: 700, lh: 18 })}
      ${T(340, 92, "Kalau ya: sampaikan", { size: 13, w: 800, fill: NDD })}
      ${arrow(340, 106, 340, 128, ND)}
      ${T(340, 146, "setelah hubungan serius, sebelum persiapan berjalan terlalu jauh", { size: 12, w: 600, fill: SAD, italic: true })}
      ${[["docs", "Bawa penjelasan dari dokter"], ["speak", "Sampaikan fakta, rencana, dan kebutuhanmu"], ["couple", "Tawarkan konsultasi bersama"], ["wait", "Beri ia waktu"]].map(([ic, t], k) => {
        const x = 14 + k * 166;
        return `${card(x, 160, 154, 116, k % 2 ? SA : W, k % 2 ? "none" : "#dfe6ea", 18)}${badge(x + 20, 180, k + 1, ND, 12)}${place(ic, x + 77, 196, 40)}${TL(x + 77, 236, wrap(t, 20), { size: 12, w: 700, lh: 15 })}${k < 3 ? arrow(x + 156, 212, x + 164, 212, MUTE, 2) : ""}`;
      }).join("")}`,
      "Satu saringan untuk terbuka soal kesehatan, lalu empat langkah menyampaikannya"),

    /* ---------- Bagian 4 ---------- */
    // 4.1 Kamu jembatannya
    jembatan: () => svg(680, 246, `
      <path d="M0 196 q60 -14 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 V246 H0z" fill="#e4eef4"/>
      <path d="M10 196 q40 -80 150 -90 v90z" fill="${SG}" ${L} stroke-width="2"/>
      <path d="M670 196 q-40 -80 -150 -90 v90z" fill="${SA}" ${L} stroke-width="2"/>
      <path d="M160 116 Q340 40 520 116" fill="none" stroke="${NDD}" stroke-width="6" stroke-linecap="round"/>
      ${[200, 250, 300, 340, 380, 430, 480].map((x) => { const y = 116 - Math.sin(((x - 160) / 360) * Math.PI) * 50; return `<path d="M${x} ${y.toFixed(0)} V118" stroke="${NDD}" stroke-width="2"/>`; }).join("")}
      <path d="M160 118 H520" stroke="${NDD}" stroke-width="4"/>
      ${person(318, 100, .9, N)}${person(362, 100, .9, SA)}
      ${T(340, 30, "Kamu & dia", { size: 14, serif: true })}
      ${person(70, 150, .8, N)}${person(104, 154, .7, SG)}${T(86, 96, "Keluargamu", { size: 14, serif: true })}
      ${person(576, 154, .7, SG)}${person(610, 150, .8, SA)}${T(594, 96, "Keluarganya", { size: 14, serif: true })}
      ${arrow(296, 126, 150, 134, ND)}${arrow(384, 126, 530, 134, SAD)}
      ${T(240, 152, "kamu yang menyampaikan", { size: 11.5, w: 700, fill: ND })}
      ${T(440, 152, "ia yang menyampaikan", { size: 11.5, w: 700, fill: SAD })}
      ${T(340, 228, "Keputusan dibuat berdua, lalu disampaikan oleh anak masing-masing.", { size: 13, w: 700, fill: NDD })}`,
      "Kamu jembatan antara calon istri dan keluargamu"),

    // 4.2 Dual SIM
    dualSim: () => svg(680, 232, `
      ${place("phone2", 340, 104, 150)}
      ${card(14, 30, 250, 130, N, "none", 20)}
      ${T(139, 58, "SIM 1 · Anak ibumu", { size: 15, serif: true })}
      ${TL(139, 84, ["Bakti kepada ibu tidak", "gugur karena akad.", "Itu kewajibanmu, bukan", "beban yang dipindahkan."], { size: 12, w: 500, fill: SOFT, lh: 17 })}
      ${card(416, 30, 250, 130, SA, "none", 20)}
      ${T(541, 58, "SIM 2 · Suami", { size: 15, serif: true })}
      ${TL(541, 84, ["Hak istri: tempat tinggal", "yang layak, privasi, dan", "perlakuan yang baik."], { size: 12, w: 500, fill: SOFT, lh: 17 })}
      ${arrow(266, 96, 302, 96, ND)}${arrow(414, 96, 378, 96, SAD)}
      ${card(90, 182, 500, 40, W, "#dfe6ea", 20)}
      ${T(340, 207, "Keduanya aktif. Kamu yang mengatur, istri tidak dipaksa memilih.", { size: 13, w: 700, fill: NDD })}`,
      "Seperti ponsel dual SIM: bakti kepada ibu dan hak istri berjalan bersamaan"),

    // 4.3 RAB pernikahan
    rabNikah: () => svg(680, 286, `
      ${title("Buat RAB sebelum lamaran resmi", 26)}
      ${card(14, 46, 200, 186, SG, "none", 20)}${place("coins", 114, 96, 64)}
      ${T(114, 156, "Dana yang ada", { size: 15, serif: true })}${TL(114, 178, ["tabungan dan", "penghasilanmu"], { size: 12, w: 500, fill: SOFT, lh: 16 })}
      ${T(238, 146, "−", { size: 30, w: 700, fill: MUTE })}
      ${card(260, 46, 250, 186, W, "#dfe6ea", 20)}
      ${["Mahar", "Seserahan", "Biaya adat", "Biaya KUA", "Nafkah bulan pertama", "Dana darurat"].map((t, k) => `<rect x="276" y="${60 + k * 28}" width="218" height="22" rx="6" fill="${[N, SA, SA, N, SG, YS][k]}"/>${T(288, 76 + k * 28, t, { size: 12.5, w: 600, anchor: "start" })}`).join("")}
      ${T(530, 146, "=", { size: 26, w: 700, fill: MUTE })}
      ${card(550, 92, 116, 92, N, "none", 20)}${TL(608, 128, ["Sisa atau", "kurang?"], { size: 15, serif: true, lh: 20 })}
      ${card(14, 244, 652, 34, RS, "none", 17)}${cross(36, 261, RED, 9)}
      ${T(352, 266, "Jangan berutang, apalagi pinjol atau paylater: bebannya terasa sejak bulan pertama.", { size: 12.5, w: 700, fill: RED })}`,
      "RAB pernikahan: dana yang ada dikurangi mahar, seserahan, biaya adat, biaya KUA, nafkah bulan pertama, dan dana darurat"),

    /* ---------- Bagian 5 ---------- */
    // 5.1 Urusan KUA
    jadwalKUA: () => svg(680, 316, `
      ${title("Data harus sama persis di semua dokumen", 26)}
      ${["KTP", "Kartu Keluarga", "Akta kelahiran", "Ijazah"].map((d, k) => `${card(24 + k * 164, 42, 140, 48, k % 2 ? SA : N, "none", 14)}${T(94 + k * 164, 72, d, { size: 13.5, w: 700 })}${k < 3 ? T(176 + k * 164, 74, "=", { size: 20, w: 800, fill: ND }) : ""}`).join("")}
      ${T(340, 112, "nama · tanggal lahir · nama orang tua, sampai spasi dan huruf dobel", { size: 12, w: 600, fill: SOFT, italic: true })}
      <path d="M40 196 H640" stroke="#d5dde2" stroke-width="6" stroke-linecap="round"/>
      ${[[60, "2–3 bulan sebelum", "Mulai urus berkas", "(saran Ummi)", ND],
        [230, "≥ 10 hari kerja sebelum", "Batas akhir daftar", "ke KUA", RED],
        [410, "Sebelum akad", "Bimbingan perkawinan", "wajib, sertifikat dibawa", SGD],
        [600, "Hari akad", "Ijab kabul", "", SAD]].map(([x, a, b, c, col], k) => `
        <circle cx="${x}" cy="196" r="12" fill="${col}" stroke="#fff" stroke-width="3"/>
        ${T(x, 160, a, { size: 12, w: 800, fill: col })}
        ${T(x, 228, b, { size: 13, w: 700 })}${c ? T(x, 246, c, { size: 11.5, w: 500, fill: SOFT }) : ""}`).join("")}
      ${card(14, 266, 652, 40, BG, "#dfe6ea", 20)}
      ${T(340, 291, "Pemeriksaan nikah di KUA: calon suami, calon istri, dan wali wajib hadir. Ajukan cuti jauh hari.", { size: 12, w: 600 })}`,
      "Berkas KUA calon suami: data sama persis, dan urutan waktunya"),

    // 5.2 Ritme kalimat kabul
    ritmeQabul: () => svg(680, 292, `
      ${card(14, 14, 652, 54, BG, "#dfe6ea", 18)}
      ${[["Wali selesai ijab", 100], ["tarik napas pendek", 340], ["jawab tanpa jeda panjang", 570]].map(([t, x], k) => `${T(x, 47, t, { size: 13, w: 700, fill: [SOFT, ND, NDD][k] })}${k < 2 ? arrow(x + (k ? 88 : 66), 42, x + (k ? 128 : 166), 42, MUTE, 2) : ""}`).join("")}
      ${badge(34, 104, 1)}${T(56, 110, "Bagian pertama", { size: 12, w: 800, fill: ND, anchor: "start" })}
      ${card(14, 122, 652, 52, N, "none", 16)}
      ${T(30, 154, "Saya terima nikah dan kawinnya", { size: 14, w: 600, anchor: "start" })}
      <rect x="262" y="134" width="150" height="28" rx="8" fill="#fff" stroke="${ND}" stroke-width="2" stroke-dasharray="5 4"/>${T(337, 153, "nama lengkapnya", { size: 12.5, w: 800, fill: NDD })}
      ${T(440, 154, "binti", { size: 14, w: 600 })}
      <rect x="470" y="134" width="180" height="28" rx="8" fill="#fff" stroke="${ND}" stroke-width="2" stroke-dasharray="5 4"/>${T(560, 153, "nama lengkap ayahnya", { size: 12.5, w: 800, fill: NDD })}
      ${T(340, 196, "( napas pendek )", { size: 12, w: 700, fill: MUTE, italic: true })}
      ${badge(34, 216, 2, SAD)}${T(56, 222, "Bagian kedua", { size: 12, w: 800, fill: SAD, anchor: "start" })}
      ${card(14, 232, 652, 52, SA, "none", 16)}
      ${T(30, 264, "dengan mas kawin", { size: 14, w: 600, anchor: "start" })}
      <rect x="172" y="244" width="244" height="28" rx="8" fill="#fff" stroke="${SAD}" stroke-width="2" stroke-dasharray="5 4"/>${T(294, 263, "mahar, persis seperti di berkas", { size: 12.5, w: 800, fill: SAD })}
      ${T(420, 264, ", dibayar tunai.", { size: 14, w: 600, anchor: "start" })}`,
      "Ritme kalimat kabul dalam dua bagian, dengan tiga hal yang harus dihafal persis"),

    // 5.3 Tamu kehormatan, bukan panitia
    tamuKehormatan: () => svg(680, 262, `
      ${card(14, 14, 380, 236, N, "none", 20)}
      ${T(34, 44, "Tanggung jawabmu", { size: 16, serif: true, anchor: "start" })}
      ${[["ring", "Mahar, cincin, dan berkas di tangan satu orang yang kamu percaya"], ["family", "Rombongan keluargamu tepat waktu, lewat satu koordinator"], ["moon", "Dirimu: cukup tidur, sarapan, wudhu, baju sudah dicoba"], ["docs", "Kartu Latihan Qabul di saku"]].map(([ic, t], k) =>
        `${place(ic, 56, 78 + k * 46, 34)}${TL(84, 74 + k * 46 - (wrap(t, 42).length - 1) * 7, wrap(t, 42), { size: 12, w: 600, anchor: "start", lh: 15 })}`).join("")}
      ${card(408, 14, 258, 236, SA, "none", 20)}
      ${T(428, 44, "Serahkan ke panitia", { size: 16, serif: true, anchor: "start" })}
      ${TL(428, 76, ["Menelepon katering", "Mengatur parkir", "Mengecek sound system", "Menghitung kursi"], { size: 12.5, w: 500, anchor: "start", lh: 22, fill: SOFT })}
      <rect x="424" y="176" width="226" height="56" rx="14" fill="#fff"/>
      ${place("phone2", 452, 204, 34)}${TL(474, 199, ["Titipkan juga", "ponselmu."], { size: 13, w: 700, anchor: "start", lh: 17 })}`,
      "Di hari akad kamu tamu kehormatan, bukan panitia"),

    // 5.3 Setelah kalimat kabul
    setelahKabul: () => svg(680, 208, `
      ${title("Setelah kalimat kabul", 26)}
      <path d="M60 92 H620" stroke="#d5dde2" stroke-width="4" stroke-linecap="round"/>
      ${[["pray", "Doakan istrimu", "aminkan doa tamu"], ["family", "Temui ibumu", "dan kedua mertua"], ["couple", "5–10 menit", "berdua saja"], ["heart", "Perhatikan istri:", "makan, minum, kaki"], ["moon", "Shalat pertama", "sebagai imamnya"]].map(([ic, a, b], k) => {
        const x = 60 + k * 140;
        return `<circle cx="${x}" cy="92" r="30" fill="${[N, SA, SG, RS, YS][k]}" stroke="#fff" stroke-width="4"/>${place(ic, x, 92, 38)}${T(x, 148, a, { size: 13, w: 700 })}${T(x, 166, b, { size: 12, w: 500, fill: SOFT })}`;
      }).join("")}
      ${T(340, 196, "Minta sendiri waktu berdua kepada koordinator, supaya istrimu tidak perlu memintanya.", { size: 12, w: 600, fill: NDD, italic: true })}`,
      "Lima hal setelah kalimat kabul"),

    /* ---------- Bagian 6 ---------- */
    // 6.2 Pilih cara mengatur uang
    dompet: () => svg(680, 300, `
      ${title("Pilih cara mengatur uang berdua", 26)}
      ${[["Digabung semua", "Terbiasa mencatat dan saling percaya", 0], ["Sebagian digabung", "Kebanyakan pasangan muda", 1], ["Terpisah, dibagi per pos", "Sama-sama mandiri dan tetap terbuka", 2]].map(([t, d, m], k) => {
        const x = 14 + k * 222;
        const jar = (cx, fill, w = 44) => `<rect x="${cx - w / 2}" y="68" width="${w}" height="46" rx="10" fill="${fill}" ${L} stroke-width="2"/>`;
        const art = m === 0 ? jar(x + 104, N, 70) : m === 1 ? `${jar(x + 66, N, 34)}${jar(x + 104, SG, 34)}${jar(x + 142, SA, 34)}<path d="M${x + 66} 62 l38 0 M${x + 142} 62 l-38 0" ${LN} stroke-width="1.6"/>` : `${jar(x + 66, N, 34)}${jar(x + 104, SA, 34)}${jar(x + 142, SG, 34)}`;
        return `${card(x, 44, 208, 150, k === 1 ? SA : W, k === 1 ? "none" : "#dfe6ea", 20)}${art}${T(x + 104, 140, t, { size: 14, serif: true })}${TL(x + 104, 162, wrap(d, 26), { size: 11.5, w: 500, fill: SOFT, lh: 15 })}`;
      }).join("")}
      ${T(340, 222, "Pos anggaran bulan pertama, dibuat berdua:", { size: 13, w: 700 })}
      ${[["Kebutuhan pokok", N, 100], ["Tempat tinggal", N, 90], ["Cicilan", N, 56], ["Tabungan & dana darurat", YS, 128], ["Sedekah & bantuan ortu", SG, 128], ["Uang saku", SA, 66], ["Hiburan", SA, 58]].reduce((acc, [t, bg, w]) => {
        acc.s += `<rect x="${acc.x}" y="236" width="${w}" height="30" rx="8" fill="${bg}" stroke="#fff" stroke-width="2"/>${T(acc.x + w / 2, 255, t, { size: 10.5, w: 700 })}`;
        acc.x += w + 2; return acc;
      }, { x: 21, s: "" }).s}
      ${T(338, 288, "↑ diisi lebih dulu", { size: 11, w: 700, fill: YD })}`,
      "Tiga cara mengatur uang berdua dan urutan anggaran bulan pertama"),

    // 6.5 Konflik pertama: jangan lebih dari tiga hari
    tigaHari: () => svg(680, 200, `
      ${title("Rawat lukanya hari itu juga", 26)}
      <rect x="40" y="70" width="420" height="34" rx="17" fill="${SG}"/>
      <rect x="460" y="70" width="180" height="34" rx="17" fill="${RS}"/>
      <path d="M460 62 V112" stroke="${RED}" stroke-width="3" stroke-dasharray="5 4"/>
      ${["Hari itu", "Hari ke-1", "Hari ke-2", "Hari ke-3"].map((t, k) => `<circle cx="${60 + k * 133}" cy="87" r="7" fill="#fff" stroke="${SGD}" stroke-width="2.4"/>${T(60 + k * 133, 132, t, { size: 12, w: 700 })}`).join("")}
      ${T(550, 92, "Mendiamkan ✕", { size: 13, w: 800, fill: RED })}
      ${T(60, 58, "jeda sesuai janji", { size: 11.5, w: 600, fill: SGD, anchor: "start" })}
      ${TL(340, 164, ["Rasulullah ﷺ melarang mendiamkan saudara lebih dari tiga hari.", "Terhadap istri yang tidur di sebelahmu, mestinya jauh lebih cepat."], { size: 12.5, w: 600, fill: SOFT, lh: 18 })}`,
      "Jangan mendiamkan lebih dari tiga hari"),
  };

  window.INFO = {
    render: (name) => (F[name] ? F[name]() : ""),
    icon: (name) => (ICONS[name] ? ICONS[name]() : ""),
    names: Object.keys(F),
    icons: Object.keys(ICONS),
  };
})();
