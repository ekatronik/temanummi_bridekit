/* Infografis & ikon langkah — Smart Kids Kit · Teman Ummi.
 * INFO.render(nama) → SVG lebar (dipasang lewat `spots` di content/tata-letak.js, kolom `info`).
 * INFO.icon(nama)   → ikon 64×64 untuk alur langkah (kolom `flows` di tata-letak.js).
 * Semua angka & label diambil dari naskah; bila naskah berubah, sesuaikan di sini.
 */
(function () {
  "use strict";
  const H = (window.ILLUS && window.ILLUS.h) || {};
  const INK = "#33433f", MUTE = "#8c9794";
  const R = "#cfe7e2", RD = "#5fa39b", S = "#c9dcf1", SD = "#6d9acb", G = "#fbe2a6", GD = "#e2ac40";
  const P = "#f8c0ad", PD = "#ea8c6f", W = "#fffcf5", B = "#eef7f3", RED = "#b5533c", OK = "#3e8a84";
  const SK = "#f9d0c6", CHEEK = "#f6b3a2";
  const L = `stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"`;
  const LN = `${L} fill="none"`;
  const SANS = `font-family="Plus Jakarta Sans, system-ui, sans-serif"`;
  const SERIF = `font-family="Fraunces, Georgia, serif"`;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  // teks; opsi: size, w (weight), fill, anchor, serif
  const T = (x, y, s, o = {}) =>
    `<text x="${x}" y="${y}" ${o.serif ? SERIF : SANS} font-size="${o.size || 13}" font-weight="${o.w || 600}" fill="${o.fill || INK}" text-anchor="${o.anchor || "middle"}"${o.italic ? ' font-style="italic"' : ""}>${esc(s)}</text>`;
  // teks beberapa baris
  const TL = (x, y, lines, o = {}) => lines.map((l, i) => T(x, y + i * (o.lh || (o.size || 13) * 1.3), l, o)).join("");
  const svg = (w, h, body, label) =>
    `<svg class="ig" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label || "")}">${body}</svg>`;
  const heart = (x, y, s = 1, fill = RD) =>
    `<path d="M${x} ${y + 6 * s} l${-8 * s} ${-8 * s} a${5 * s} ${5 * s} 0 0 1 ${8 * s} ${-7 * s} a${5 * s} ${5 * s} 0 0 1 ${8 * s} ${7 * s}z" fill="${fill}"/>`;
  const babyHead = (x, y, r = 14, awake) => `
    <circle cx="${x}" cy="${y}" r="${r}" fill="${SK}" ${L}/>
    ${awake ? `<circle cx="${x - r * .35}" cy="${y - 1}" r="1.8" fill="${INK}"/><circle cx="${x + r * .35}" cy="${y - 1}" r="1.8" fill="${INK}"/>`
      : `<path d="M${x - r * .5} ${y - 1} q${r * .17} ${r * .17} ${r * .34} 0 M${x + r * .16} ${y - 1} q${r * .17} ${r * .17} ${r * .34} 0" ${LN} stroke-width="1.8"/>`}
    <circle cx="${x - r * .55}" cy="${y + r * .3}" r="${r * .16}" fill="${CHEEK}"/><circle cx="${x + r * .55}" cy="${y + r * .3}" r="${r * .16}" fill="${CHEEK}"/>`;
  const arrow = (x1, y1, x2, y2, c = MUTE) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 8;
    return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M${x2} ${y2} l${-h * Math.cos(a - .5)} ${-h * Math.sin(a - .5)} M${x2} ${y2} l${-h * Math.cos(a + .5)} ${-h * Math.sin(a + .5)}" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`;
  };
  const check = (x, y, c = OK) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}"/><path d="M${x - 5} ${y} l3.5 3.5 l6.5 -7" stroke="#ffffff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cross = (x, y, c = RED) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}"/><path d="M${x - 4.5} ${y - 4.5} l9 9 M${x + 4.5} ${y - 4.5} l-9 9" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>`;
  const card = (x, y, w, h, fill = "#ffffff", stroke = "#e5eceb", r = 16) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;

  /* =====================================================================
     INFOGRAFIS
     ===================================================================== */
  const F = {
    // Bab 1 · napas balon (Tips Ummi 1.4)
    napasBalon: () => svg(680, 210, `
      ${[["1", "Tarik napas lewat hidung", "perut mengembang seperti balon", 40], ["2", "Buang perlahan lewat mulut", "balonnya mengempis pelan-pelan", 360]].map(([n, t, d, x], k) => `
        ${card(x, 14, 280, 182, k ? S : R, "none", 24)}
        <circle cx="${x + 70}" cy="96" r="${k ? 26 : 40}" fill="${k ? W : P}" ${L}/><path d="M${x + 70} ${96 + (k ? 26 : 40)} q-4 14 4 30" ${LN} stroke-width="2"/>
        ${k ? arrow(x + 120, 100, x + 104, 100, SD) + arrow(x + 120, 84, x + 108, 90, SD) : arrow(x + 130, 96, x + 116, 96, RD)}
        <circle cx="${x + 168}" cy="52" r="16" fill="#ffffff" ${L}/>${T(x + 168, 58, n, { size: 16, serif: true })}
        ${TL(x + 196, 98, wrapTxt(t, 15), { size: 15, serif: true, anchor: "middle", lh: 19 })}
        ${TL(x + 196, 150, wrapTxt(d, 20), { size: 12, w: 500, fill: "#55625f", lh: 16 })}`).join("")}`,
      "Napas balon: tarik lewat hidung, buang perlahan lewat mulut"),

    // Bab 3 · empat jenis sentuhan (tabel 3.5)
    sentuhan: () => svg(680, 228, `
      ${[["Aman", "pelukan saat ia mau, tos dengan teman", "nyaman dan aman", R, "ok"],
        ["Untuk kesehatan", "diperiksa dokter dengan Bunda di sampingnya", "boleh, ada Bunda", S, "ok"],
        ["Tidak aman", "menyentuh bagian pribadi tanpa alasan kesehatan", "“Jangan!”, pergi, cerita", P, "no"],
        ["Membingungkan", "membuat ragu, atau diminta dirahasiakan", "selalu cerita ke Bunda", G, "q"]].map(([t, d, a, bg, k], i) => {
        const x = 14 + i * 166;
        return `${card(x, 14, 154, 200, bg, "none", 20)}
          ${k === "ok" ? check(x + 77, 48) : k === "no" ? cross(x + 77, 48) : `<circle cx="${x + 77}" cy="48" r="11" fill="${GD}"/>${T(x + 77, 53, "?", { size: 14, fill: "#fff", w: 700 })}`}
          ${T(x + 77, 86, t, { size: 15, serif: true })}
          ${TL(x + 77, 110, wrapTxt(d, 22), { size: 11.5, w: 500, fill: "#55625f", lh: 15 })}
          <path d="M${x + 18} 164 h118" stroke="#ffffff" stroke-width="2"/>
          ${TL(x + 77, 186, wrapTxt(a, 22), { size: 12, w: 700, lh: 15 })}`;
      }).join("")}`, "Empat jenis sentuhan dan yang diajarkan kepada ananda"),

    // Bab 3 · rahasia baik vs buruk + tiga orang dewasa terpercaya (3.6)
    rahasia: () => svg(680, 236, `
      ${card(14, 14, 312, 120, R, "none", 20)}${card(354, 14, 312, 120, P, "none", 20)}
      ${T(170, 46, "Rahasia baik", { size: 17, serif: true })}${TL(170, 72, ["membuat orang senang dan", "nantinya akan diketahui,", "mis. kado kejutan untuk Ayah"], { size: 12, w: 500, fill: "#55625f", lh: 17 })}
      ${T(510, 46, "Rahasia buruk", { size: 17, serif: true })}${TL(510, 72, ["membuat takut, bingung, atau sedih;", "diminta tidak pernah diceritakan."], { size: 12, w: 500, fill: "#55625f", lh: 17 })}
      ${T(510, 118, "Selalu boleh diceritakan ke Bunda", { size: 12.5, w: 700, fill: RED })}
      ${T(340, 168, "Tiga orang dewasa terpercaya", { size: 15, serif: true })}
      ${[0, 1, 2].map((k) => `<circle cx="${250 + k * 90}" cy="204" r="18" fill="${[SK, SK, SK][k]}" ${L}/>${heart(250 + k * 90, 200, .7, [RD, SD, PD][k], false)}`).join("")}
      ${T(132, 210, "mis. Bunda, Ayah,", { size: 12, w: 500, fill: "#55625f" })}${T(548, 210, "nenek atau guru kelas", { size: 12, w: 500, fill: "#55625f" })}`,
      "Rahasia baik, rahasia buruk, dan tiga orang dewasa terpercaya"),

    // Bab 4 · panduan layar prasekolah (tabel 4.1)
    layarPrasekolah: () => svg(680, 226, `
      ${[["WHO", "anak 3–4 tahun", R], ["IDAI", "anak 2–6 tahun", S], ["AAP", "anak 2–5 tahun", G]].map(([o, a, bg], k) => {
        const x = 20 + k * 218;
        return `${card(x, 14, 204, 126, bg, "none", 20)}${T(x + 102, 46, o, { size: 18, serif: true })}${T(x + 102, 68, a, { size: 12.5, w: 500, fill: "#55625f" })}
          ${T(x + 102, 112, "≤ 1 jam/hari", { size: 22, serif: true, fill: INK })}`;
      }).join("")}
      ${card(20, 156, 640, 56, "#ffffff", "#e4ebe6", 18)}
      ${T(340, 180, "Patokan mudah: paling lama 1 jam sehari, didampingi, kontennya dipilih", { size: 14, w: 700 })}
      ${T(340, 200, "dihitung dari semua layar: HP, tablet, dan televisi", { size: 12, w: 500, fill: "#55625f" })}`,
      "Anjuran waktu layar usia prasekolah menurut WHO, IDAI, dan AAP"),

    // Bab 5 · usia masuk SD per 1 Juli (tabel 5.2)
    usiaSD: () => svg(680, 250, `
      ${T(340, 30, "Usia ananda pada 1 Juli tahun masuk SD", { size: 15, serif: true })}
      <path d="M40 92 h600" stroke="#e4ebe6" stroke-width="16" stroke-linecap="round"/>
      <path d="M100 92 h170" stroke="${G}" stroke-width="16" stroke-linecap="round"/><path d="M270 92 h190" stroke="${S}" stroke-width="16"/><path d="M460 92 h180" stroke="${RD}" stroke-width="16" stroke-linecap="round"/>
      ${[[100, "5 th 6 bln"], [270, "6 tahun"], [460, "7 tahun"]].map(([x, t]) => `<path d="M${x} 70 v44" ${LN} stroke-width="2"/>${T(x, 62, t, { size: 13, w: 700 })}`).join("")}
      ${TL(185, 136, ["Boleh mendaftar hanya dengan", "rekomendasi tertulis psikolog", "(atau dewan guru SD)"], { size: 12, w: 500, fill: "#55625f", lh: 16 })}
      ${TL(365, 136, ["Boleh mendaftar"], { size: 13, w: 700 })}
      ${TL(550, 136, ["Diprioritaskan diterima"], { size: 13, w: 700, fill: RD })}
      ${card(40, 192, 290, 44, R, "none", 14)}${check(64, 214)}${T(196, 219, "Tanpa tes calistung", { size: 13, w: 700 })}
      ${card(350, 192, 290, 44, R, "none", 14)}${check(374, 214)}${T(506, 219, "Ijazah TK tidak wajib", { size: 13, w: 700 })}`,
      "Ketentuan usia masuk SD menurut SPMB"),

    // Bab 6 · Isi Piringku (6.1)
    isiPiringku: () => {
      const cx = 180, cy = 120, r = 92;
      const pt = (deg, rr = r) => [cx + rr * Math.cos((deg - 90) * Math.PI / 180), cy + rr * Math.sin((deg - 90) * Math.PI / 180)];
      const wedge = (a1, a2, fill) => { const [x1, y1] = pt(a1), [x2, y2] = pt(a2); return `<path d="M${cx} ${cy} L${x1} ${y1} A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${x2} ${y2}z" fill="${fill}" ${L}/>`; };
      const lab = (deg, t) => { const [x, y] = pt(deg, r * .58); return T(x, y + 5, t, { size: 13, w: 700 }); };
      return svg(680, 244, `
        <circle cx="${cx}" cy="${cy}" r="${r + 14}" fill="#ffffff" ${L}/>
        ${wedge(0, 120, "#b9ddb4")}${wedge(120, 180, "#f9b7a5")}${wedge(180, 300, G)}${wedge(300, 360, P)}
        ${lab(60, "Sayur")}${lab(150, "Buah")}${lab(240, "Pokok")}${lab(330, "Lauk")}
        <path d="M${cx} ${cy - r - 14} v${2 * r + 28}" stroke="${INK}" stroke-width="3"/>
        ${card(330, 28, 330, 84, R, "none", 18)}${T(495, 56, "Separuh: sayur dan buah", { size: 15, serif: true })}${T(495, 82, "sayur ± 2/3, buah ± 1/3", { size: 13, w: 500, fill: "#55625f" })}
        ${card(330, 124, 330, 84, G, "none", 18)}${T(495, 152, "Separuh: makanan pokok dan lauk", { size: 15, serif: true })}${T(495, 178, "pokok ± 2/3, lauk protein ± 1/3", { size: 13, w: 500, fill: "#55625f" })}
        ${T(495, 232, "Porsi anak lebih kecil, perbandingannya sama. Minum: air putih.", { size: 12, w: 500, fill: MUTE })}`, "Isi Piringku: separuh sayur dan buah, separuh makanan pokok dan lauk");
    },

    // Bab 6 · kebutuhan tidur (tabel 6.4)
    tidurAnak: () => svg(680, 200, `
      ${T(26, 30, "Jam tidur per hari, termasuk tidur siang", { size: 14, serif: true, anchor: "start" })}
      ${[["3–4 tahun", 10, 13], ["5 tahun", 10, 13], ["6 tahun", 9, 12]].map(([a, lo, hi], k) => {
        const y = 60 + k * 44, X = (h) => 150 + (h - 6) * 60;
        return `${T(130, y + 16, a, { size: 13, w: 700, anchor: "end" })}<rect x="${X(6)}" y="${y}" width="${X(14) - X(6)}" height="24" rx="12" fill="#eef4f1"/>
          <rect x="${X(lo)}" y="${y}" width="${X(hi) - X(lo)}" height="24" rx="12" fill="${[S, R, G][k]}" ${L} stroke-width="2"/>${T((X(lo) + X(hi)) / 2, y + 17, `${lo}–${hi} jam`, { size: 13, w: 700 })}`;
      }).join("")}
      ${[6, 8, 10, 12, 14].map((h) => T(150 + (h - 6) * 60, 194, `${h}`, { size: 11, w: 500, fill: MUTE })).join("")}`,
      "Kebutuhan tidur anak 3 sampai 6 tahun"),

    // Bab 6 · bergerak setiap hari (6.5)
    gerak: () => {
      const ring = (cx, cy, r, frac, c) => { const a = frac * 2 * Math.PI - Math.PI / 2; return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eef4f1" stroke-width="16"/><path d="M${cx} ${cy - r} A${r} ${r} 0 ${frac > .5 ? 1 : 0} 1 ${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}" fill="none" stroke="${c}" stroke-width="16" stroke-linecap="round"/>`; };
      return svg(680, 214, `
        ${ring(110, 104, 70, .999, RD)}${T(110, 104, "180", { size: 30, serif: true })}${T(110, 124, "menit/hari", { size: 12, w: 600, fill: "#55625f" })}
        ${ring(330, 104, 70, 1 / 3, PD)}${T(330, 104, "60", { size: 30, serif: true })}${T(330, 124, "menit di antaranya", { size: 12, w: 600, fill: "#55625f" })}
        ${TL(110, 196, ["bergerak aktif, tersebar"], { size: 12, w: 500, fill: "#55625f" })}${TL(330, 196, ["cukup berat, sampai terengah"], { size: 12, w: 500, fill: "#55625f" })}
        ${card(450, 30, 214, 150, G, "none", 20)}${T(557, 68, "Duduk diam", { size: 16, serif: true })}${T(557, 96, "tidak lebih dari", { size: 12.5, w: 500, fill: "#55625f" })}
        ${T(557, 128, "1 jam", { size: 24, serif: true })}${T(557, 152, "dalam satu waktu", { size: 12.5, w: 500, fill: "#55625f" })}`,
        "Anjuran WHO untuk anak 3–4 tahun: 180 menit bergerak, 60 menit di antaranya cukup berat");
    },

    // Bab 8 · konflik biasa vs perundungan (8.3)
    konflikBully: () => svg(680, 220, `
      ${card(14, 14, 316, 192, S, "none", 22)}${card(350, 14, 316, 192, P, "none", 22)}
      ${T(172, 48, "Konflik biasa", { size: 18, serif: true })}${T(508, 48, "Perundungan", { size: 18, serif: true })}
      ${[["sesekali", "berulang"], ["kedua pihak sama kuat", "pihak lebih kuat atau lebih banyak"], ["biasanya cepat berbaikan", "dilakukan dengan sengaja"]].map(([a, b], k) => `
        ${check(46, 86 + k * 40, SD)}${T(66, 91 + k * 40, a, { size: 13, w: 600, anchor: "start" })}
        ${cross(382, 86 + k * 40)}${T(402, 91 + k * 40, b, { size: 13, w: 600, anchor: "start" })}`).join("")}`,
      "Beda konflik biasa dan perundungan"),

    // Bab 9 & Gawai Bab 1 · PP Tunas
    ppTunas: () => svg(680, 226, `
      ${T(340, 28, "PP Tunas: akses platform menurut usia", { size: 15, serif: true })}
      ${[["di bawah 13 tahun", ["hanya platform berisiko rendah,", "dengan persetujuan orang tua"], R, 1],
        ["13 – di bawah 16 tahun", ["platform berisiko rendah", "dan sedang"], G, 2],
        ["16 tahun ke atas", ["termasuk media sosial umum", "yang berisiko tinggi"], P, 3]].map(([a, d, bg, h], k) => {
        const x = 20 + k * 220, top = 204 - h * 30;
        return `<rect x="${x}" y="${top}" width="200" height="${h * 30 + 10}" rx="14" fill="${bg}" ${L} stroke-width="2"/>
          ${T(x + 100, top - 46, a, { size: 13.5, w: 700 })}${TL(x + 100, top - 27, d, { size: 11.5, w: 500, fill: "#55625f", lh: 15 })}`;
      }).join("")}
      ${T(120, 200, "← ananda 4–10 tahun", { size: 12, w: 700, fill: RD })}`,
      "PP Tunas: batas usia akses platform digital"),

    // Bab 10 · empat bentuk perundungan (10.1)
    empatBentuk: () => svg(680, 170, `
      ${[["Fisik", "memukul, mendorong, merusak barang", P], ["Verbal", "mengejek, julukan, mengancam", G], ["Sosial", "mengucilkan, menyebar gosip", S], ["Siber", "lewat internet dan pesan", R]].map(([t, d, bg], k) => {
        const x = 14 + k * 166;
        return `${card(x, 14, 154, 142, bg, "none", 20)}<circle cx="${x + 77}" cy="52" r="22" fill="#ffffff" ${L}/>${T(x + 77, 59, String(k + 1), { size: 20, serif: true })}
          ${T(x + 77, 102, t, { size: 16, serif: true })}${TL(x + 77, 124, wrapTxt(d, 20), { size: 11.5, w: 500, fill: "#55625f", lh: 15 })}`;
      }).join("")}`, "Empat bentuk perundungan"),

    // Bab 10 · ke mana melapor (tabel 10.8)
    melapor: () => svg(680, 252, `
      ${[["Di sekolah", "wali kelas & kepala sekolah → dinas pendidikan", S, "⌂"],
        ["Kekerasan, di mana pun", "SAPA 129 · WA 08111-129-129 · UPTD PPA", R, "129"],
        ["Darurat, bahaya saat itu", "Polisi 110", P, "110"],
        ["Luka atau dugaan kekerasan seksual", "puskesmas / rumah sakit, sekaligus melapor", G, "+"]].map(([s, t, bg, b], k) => {
        const y = 12 + k * 60;
        return `${card(14, y, 652, 52, bg, "none", 16)}<circle cx="48" cy="${y + 26}" r="18" fill="#ffffff" ${L}/>${T(48, y + 31, b, { size: b.length > 2 ? 11 : 15, w: 800 })}
          ${T(80, y + 31, s, { size: 13.5, w: 700, anchor: "start" })}${T(650, y + 31, t, { size: 12, w: 500, fill: "#3b4a47", anchor: "end" })}`;
      }).join("")}`, "Ke mana melapor"),

    // Bab 12 · usia mulai pubertas (12.1)
    pubertas: () => {
      const X = (a) => 70 + (a - 6) * 60;
      return svg(680, 190, `
        <rect x="${X(6)}" y="24" width="${X(10) - X(6)}" height="128" fill="${G}" opacity=".35"/>${T((X(6) + X(10)) / 2, 18, "usia buku ini", { size: 11, w: 700, fill: GD })}
        ${[["Anak perempuan", 8, 13, P], ["Anak laki-laki", 9, 14, S]].map(([t, a, b, c], k) => {
          const y = 40 + k * 56;
          return `${T(X(a) - 10, y + 17, t, { size: 13, w: 700, anchor: "end" })}<rect x="${X(a)}" y="${y}" width="${X(b) - X(a)}" height="26" rx="13" fill="${c}" ${L} stroke-width="2"/>${T((X(a) + X(b)) / 2, y + 18, `${a}–${b} tahun`, { size: 13, w: 700 })}`;
        }).join("")}
        <path d="M${X(6)} 150 h${X(16) - X(6)}" ${LN} stroke-width="2"/>
        ${[6, 8, 10, 12, 14, 16].map((a) => `<path d="M${X(a)} 146 v8" ${LN} stroke-width="2"/>${T(X(a), 172, `${a}`, { size: 11.5, w: 600, fill: MUTE })}`).join("")}
        `,
        "Usia umum mulai pubertas");
    },

    // Gawai Bab 1 · batas layar hiburan per usia (tabel 1.1)
    layarUsia: () => svg(680, 200, `
      ${[["di bawah 2 tahun", "tanpa layar", "kecuali panggilan video keluarga", B, 0],
        ["2–6 tahun", "≤ 1 jam/hari", "didampingi, konten berkualitas", R, 1],
        ["6–12 tahun", "± 1,5 jam/hari", "di luar keperluan sekolah", S, 1.5]].map(([a, t, d, bg, h], k) => {
        const x = 20 + k * 218;
        return `${card(x, 14, 204, 172, bg, "none", 20)}${T(x + 102, 44, a, { size: 13.5, w: 700 })}
          ${hourglassI(x + 102, 92, h)}${T(x + 102, 146, t, { size: 18, serif: true })}${T(x + 102, 168, d, { size: 11, w: 500, fill: "#55625f" })}`;
      }).join("")}`, "Batas waktu layar hiburan per hari menurut usia"),

    // Gawai Bab 3 · empat jenis risiko (tabel 3.1)
    empatRisiko: () => svg(680, 178, `
      ${[["Konten", "tontonan tidak sesuai usia", R], ["Kontak", "orang yang berniat buruk", P], ["Perilaku", "ikut berbuat tidak baik atau jadi korban", G], ["Komersial", "sasaran bisnis: pembelian, gacha, iklan", S]].map(([t, d, bg], k) => {
        const x = 14 + k * 166;
        return `${card(x, 14, 154, 150, bg, "none", 20)}${T(x + 77, 54, t, { size: 17, serif: true })}<path d="M${x + 40} 70 h74" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
          ${TL(x + 77, 96, wrapTxt(d, 19), { size: 12, w: 500, fill: "#3b4a47", lh: 16 })}${k === 1 ? T(x + 77, 152, "paling berbahaya", { size: 11, w: 700, fill: RED }) : ""}`;
      }).join("")}`, "Empat jenis risiko digital"),

    // Gawai Bab 4 · pagar digital berlapis (tabel 4.1)
    pagarDigital: () => svg(680, 260, `
      ${[["Rumah", "#e7f0ec"], ["Jaringan", S], ["Aplikasi", G], ["Akun", P], ["Perangkat", R]].map(([t, c], k) => {
        const r = 118 - k * 22;
        return `<circle cx="160" cy="130" r="${r}" fill="${c}" ${L} stroke-width="2"/>${T(160, k === 4 ? 135 : 130 - r + 16, t, { size: 12, w: 700 })}`;
      }).join("")}
      ${[["1. Perangkat", "batas waktu harian, jam henti"], ["2. Akun", "akun anak terhubung ke orang tua"], ["3. Aplikasi", "mode anak, chat dimatikan"], ["4. Jaringan", "penyaring situs di router"], ["5. Rumah (paling penting)", "ruang bersama, Kesepakatan Gawai"]].map(([t, d], k) =>
        `${T(310, 44 + k * 44, t, { size: 13.5, w: 700, anchor: "start" })}${T(310, 62 + k * 44, d, { size: 12, w: 500, fill: "#55625f", anchor: "start" })}`).join("")}`,
      "Pagar digital lima lapis"),

    // Gawai Bab 5 · ciri gangguan bermain game (5.1)
    gameCiri: () => svg(680, 196, `
      ${card(14, 14, 420, 168, S, "none", 22)}${T(224, 44, "Tiga ciri gangguan bermain game (WHO)", { size: 14.5, serif: true })}
      ${["sulit mengendalikan mulai, lama, dan berhenti", "game lebih diutamakan dari kebutuhan lain", "terus bermain meski ada dampak buruk"].map((t, k) => `<circle cx="44" cy="${76 + k * 34}" r="12" fill="#ffffff" ${L} stroke-width="2"/>${T(44, 81 + k * 34, String(k + 1), { size: 12, w: 800 })}${T(66, 81 + k * 34, t, { size: 12.5, w: 600, anchor: "start" })}`).join("")}
      ${card(452, 14, 214, 80, G, "none", 20)}${T(559, 46, "≥ 12 bulan", { size: 20, serif: true })}${T(559, 72, "biasanya berlangsung", { size: 12, w: 500, fill: "#55625f" })}
      ${card(452, 102, 214, 80, R, "none", 20)}${TL(559, 134, ["Diagnosis hanya oleh", "dokter atau psikolog"], { size: 12.5, w: 700, lh: 18 })}`,
      "Ciri gangguan bermain game"),

    // Ayah Bab 1 · angka fatherless (1.2)
    fatherless: () => {
      const donut = (cx, v, c) => { const a = v / 100 * 2 * Math.PI - Math.PI / 2; return `<circle cx="${cx}" cy="96" r="58" fill="none" stroke="#eef4f1" stroke-width="20"/><path d="M${cx} 38 A58 58 0 0 1 ${cx + 58 * Math.cos(a)} ${96 + 58 * Math.sin(a)}" fill="none" stroke="${c}" stroke-width="20"/>`; };
      return svg(680, 216, `
        ${donut(130, 20.9, SD)}${T(130, 104, "20,9%", { size: 24, serif: true })}${TL(130, 182, ["UNICEF 2021", "(dikutip Kemendukbangga/BKKBN)"], { size: 12, w: 600, fill: "#55625f", lh: 16 })}
        ${donut(350, 25.8, PD)}${T(350, 104, "25,8%", { size: 24, serif: true })}${TL(350, 182, ["Pendataan Keluarga 2025", "Kemendukbangga/BKKBN"], { size: 12, w: 600, fill: "#55625f", lh: 16 })}
        ${card(458, 30, 206, 140, R, "none", 20)}${TL(561, 70, ["anak tumbuh tanpa", "peran ayah yang", "aktif (fatherless)"], { size: 14, serif: true, lh: 20 })}${T(561, 152, "bisa terjadi walau serumah", { size: 11.5, w: 600, fill: "#55625f" })}`,
        "Angka fatherless di Indonesia");
    },

    // Ayah Bab 5 · saat tiba di rumah (Tips Ummi 5.1)
    tibaDiRumah: () => svg(680, 150, `
      <rect x="40" y="56" width="${600 * 5 / 15}" height="40" rx="12" fill="${S}" ${L} stroke-width="2"/>
      <rect x="${40 + 600 * 5 / 15}" y="56" width="${600 * 10 / 15}" height="40" rx="12" fill="${P}" ${L} stroke-width="2"/>
      ${T(40 + 100, 81, "5 menit", { size: 15, w: 700 })}${T(40 + 200 + 200, 81, "10 menit pertama", { size: 15, w: 700 })}
      ${T(140, 120, "ganti baju, tarik napas", { size: 12.5, w: 500, fill: "#55625f" })}${T(440, 120, "sepenuhnya untuk anak, sebelum membuka HP", { size: 12.5, w: 500, fill: "#55625f" })}
      ${T(40, 36, "Tiba di rumah", { size: 14, serif: true, anchor: "start" })}${heart(630, 34, 1.1, PD)}`,
      "Saat Ayah tiba di rumah: 5 menit untuk diri, 10 menit pertama untuk anak"),

    // Bullying Bab 2 · seberapa sering (2.1)
    seberapaSering: () => svg(680, 214, `
      ${card(14, 14, 300, 186, R, "none", 22)}
      ${[0, 1, 2, 3].map((k) => `<g transform="translate(${70 + k * 62} 66)"><circle cx="0" cy="0" r="14" fill="${k === 0 ? PD : "#ffffff"}" ${L} stroke-width="2"/><path d="M-18 44 q0 -24 18 -26 q18 2 18 26z" fill="${k === 0 ? PD : "#ffffff"}" ${L} stroke-width="2"/></g>`).join("")}
      ${T(164, 150, "24,4% ≈ 1 dari 4 anak", { size: 17, serif: true })}${TL(164, 172, ["berpotensi dirundung", "(Asesmen Nasional 2021)"], { size: 11.5, w: 600, fill: "#55625f", lh: 15 })}
      ${card(330, 14, 336, 88, G, "none", 20)}${T(392, 68, "41%", { size: 26, serif: true })}${TL(530, 52, ["pelajar usia 15 tahun pernah", "dirundung beberapa kali", "dalam sebulan (UNICEF)"], { size: 11.5, w: 600, fill: "#3b4a47", lh: 15 })}
      ${card(330, 112, 336, 88, S, "none", 20)}${T(404, 166, "2.031", { size: 26, serif: true })}${TL(546, 150, ["kasus pelanggaran hak", "anak diterima KPAI", "sepanjang 2025"], { size: 11.5, w: 600, fill: "#3b4a47", lh: 15 })}`,
      "Seberapa sering bullying terjadi"),

    // Bullying Bab 2 · tiga peran (tabel 2.3)
    tigaPeran: () => svg(680, 200, `
      ${[["Korban", "didengar, dilindungi, dipulihkan rasa amannya", S], ["Pelaku", "dihentikan, memahami dampak, dicari akar masalahnya", P], ["Penonton", "keberanian dan cara aman untuk menolong atau melapor", G]].map(([t, d, bg], k) => {
        const x = 14 + k * 222;
        return `${card(x, 14, 208, 172, bg, "none", 22)}<circle cx="${x + 104}" cy="56" r="24" fill="${SK}" ${L}/>${faceI(x + 104, 56, 16, true)}
          ${T(x + 104, 106, t, { size: 17, serif: true })}${T(x + 104, 128, "yang ia butuhkan:", { size: 11, w: 600, fill: MUTE })}
          ${TL(x + 104, 148, wrapTxt(d, 28), { size: 12, w: 600, lh: 16 })}`;
      }).join("")}`, "Tiga peran dalam bullying dan yang mereka butuhkan"),
  };
  // pecah kalimat per ±n huruf
  function wrapTxt(s, n) {
    const out = [""];
    s.split(" ").forEach((w) => { if ((out[out.length - 1] + " " + w).trim().length > n && out[out.length - 1]) out.push(w); else out[out.length - 1] = (out[out.length - 1] + " " + w).trim(); });
    return out;
  }
  function faceI(x, y, r, awake) { return babyHead(x, y, r, awake); }
  function hourglassI(x, y, h) {
    if (!h) return `<circle cx="${x}" cy="${y}" r="24" fill="#ffffff" ${L}/><path d="M${x - 16} ${y - 16} l32 32" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>`;
    return `<path d="M${x - 14} ${y - 24} h28 M${x - 14} ${y + 24} h28" ${LN} stroke-width="3"/><path d="M${x - 11} ${y - 24} q0 16 11 24 q-11 8 -11 24 h22 q0 -16 -11 -24 q11 -8 11 -24z" fill="#ffffff" ${L}/><path d="M${x - 8} ${y + 22} q8 -${8 + h * 6} 16 0z" fill="${G}"/>`;
  }

  /* =====================================================================
     IKON LANGKAH (64×64)
     ===================================================================== */
  const ic = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
  const face = (x, y, r = 11, awake) => babyHead(x, y, r, awake);
  const hand = (x, y, rot = 0, fill = SK) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-8 10 v-14 q0 -4 3 -4 q3 0 3 4 v-6 q0 -4 3 -4 q3 0 3 4 v6 q0 -3 3 -3 q3 0 3 3 v10 q0 10 -9 10 q-9 0 -11 -6z" fill="${fill}" ${L} stroke-width="2"/></g>`;
  const ICONS = {
    wash: () => ic(`${hand(26, 34, -10)}${hand(40, 34, 10)}<circle cx="18" cy="14" r="5" fill="#ffffff" ${L} stroke-width="1.8"/><circle cx="30" cy="9" r="3.5" fill="#ffffff" ${L} stroke-width="1.6"/><circle cx="46" cy="14" r="4" fill="#ffffff" ${L} stroke-width="1.6"/><path d="M14 56 q18 -6 36 0" stroke="${S}" stroke-width="4" stroke-linecap="round" fill="none"/>`),
    eye: () => ic(`${face(30, 32, 18)}<ellipse cx="50" cy="20" rx="8" ry="6" fill="#ffffff" ${L} stroke-width="1.8"/>${arrow(46, 26, 36, 30, SD)}`),
    face: () => ic(`${face(32, 32, 20, true)}<path d="M12 50 q8 -6 14 0" stroke="${S}" stroke-width="4" stroke-linecap="round" fill="none"/>`),
    cordcare: () => ic(`<circle cx="32" cy="34" r="22" fill="${SK}" ${L}/><path d="M32 34 q-1 -10 8 -14" stroke="#db9685" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="32" cy="35" r="4" fill="#db9685" ${L} stroke-width="1.8"/>`),
    soap: () => ic(`<rect x="14" y="28" width="36" height="22" rx="8" fill="${R}" ${L}/><circle cx="22" cy="20" r="5" fill="#ffffff" ${L} stroke-width="1.6"/><circle cx="34" cy="14" r="6" fill="#ffffff" ${L} stroke-width="1.6"/><circle cx="46" cy="21" r="4" fill="#ffffff" ${L} stroke-width="1.6"/>`),
    towel: () => ic(`<path d="M12 18 h40 v30 q-20 8 -40 0z" fill="${S}" ${L}/>${face(32, 30, 10)}<path d="M12 42 q20 8 40 0" ${LN}/>`),
    dress: () => ic(`<path d="M22 12 l-12 8 l5 10 l6 -3 v24 h22 v-24 l6 3 l5 -10 l-12 -8 q-5 6 -10 6 q-5 0 -10 -6z" fill="${R}" ${L}/>${heart(32, 34, .8, "#ffffff")}`),
    sit: () => ic(`<path d="M18 54 v-22 q0 -6 6 -6 h18" ${LN}/><path d="M14 54 h36" ${LN}/><circle cx="32" cy="14" r="7" fill="${SK}" ${L}/><path d="M24 50 v-18 q0 -6 8 -6 q8 0 8 6 v10 h10 v8" fill="${RD}" ${L}/>`),
    belly: () => ic(`<path d="M10 54 q2 -26 20 -28 q6 0 6 6 v22z" fill="${RD}" ${L}/><circle cx="24" cy="16" r="8" fill="${SK}" ${L}/><rect x="34" y="30" width="22" height="14" rx="7" fill="${S}" ${L}/><circle cx="38" cy="26" r="6" fill="${SK}" ${L} stroke-width="1.8"/>${heart(46, 52, .7)}`),
    nose: () => ic(`${face(28, 32, 18, true)}<path d="M44 30 h12" stroke="${RD}" stroke-width="2.4" stroke-dasharray="2 4" stroke-linecap="round"/><circle cx="56" cy="30" r="3" fill="${PD}"/>`),
    mouth: () => ic(`${face(32, 28, 20, true)}<ellipse cx="32" cy="38" rx="8" ry="7" fill="${RD}" ${L} stroke-width="1.8"/>`),
    bring: () => ic(`<rect x="8" y="26" width="24" height="14" rx="7" fill="${S}" ${L}/>${face(10, 33, 7)}${arrow(34, 33, 48, 33, RD)}<path d="M54 18 a10 14 0 0 1 0 30" fill="${R}" ${L}/>`),
    back: () => ic(`<rect x="8" y="40" width="48" height="8" rx="3" fill="${B}" ${L} stroke-width="1.8"/><rect x="18" y="28" width="30" height="12" rx="6" fill="${S}" ${L}/>${face(16, 31, 8)}<path d="M42 14 l-4 8 M48 16 l-6 6" stroke="${SD}" stroke-width="2" stroke-linecap="round"/>`),
    mattress: () => ic(`<rect x="8" y="30" width="48" height="14" rx="4" fill="#ffffff" ${L}/><path d="M8 37 h48" stroke="${S}" stroke-width="2"/><path d="M12 22 h40" stroke="${SD}" stroke-width="2" stroke-dasharray="3 3"/>${T(32, 58, "datar", { size: 10, fill: SD })}`),
    empty: () => ic(`<rect x="8" y="22" width="48" height="26" rx="4" fill="#ffffff" ${L}/><rect x="14" y="30" width="18" height="10" rx="5" fill="${G}" ${L} stroke-width="1.6"/><path d="M10 52 l44 -34" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>`),
    room: () => ic(`<rect x="6" y="34" width="28" height="14" rx="3" fill="${R}" ${L}/><rect x="40" y="30" width="18" height="18" rx="2" fill="#ffffff" ${L}/><path d="M40 30 v-6 M58 30 v-6 M44 30 v18 M48 30 v18 M52 30 v18" ${LN} stroke-width="1.4"/>${heart(32, 18, .8)}`),
    cool: () => ic(`<rect x="26" y="8" width="12" height="36" rx="6" fill="#ffffff" ${L}/><circle cx="32" cy="48" r="9" fill="${S}" ${L}/><rect x="30" y="26" width="4" height="18" fill="${S}"/><path d="M46 18 h10 M46 26 h8" stroke="${SD}" stroke-width="2" stroke-linecap="round"/>`),
    unswaddle: () => ic(`<path d="M14 26 q-4 24 18 28 q22 -4 18 -28 q-6 -12 -18 -12 q-12 0 -18 12z" fill="${R}" ${L}/>${face(32, 24, 9)}<path d="M8 40 l10 -4 M56 40 l-10 -4" stroke="${PD}" stroke-width="2.4" stroke-linecap="round"/>`),
    nosmoke: () => ic(`<rect x="12" y="30" width="36" height="8" rx="2" fill="#ffffff" ${L}/><rect x="40" y="30" width="8" height="8" fill="${PD}"/><path d="M52 28 q4 -6 0 -12" ${LN} stroke-width="1.8"/><circle cx="32" cy="34" r="24" fill="none" stroke="${RED}" stroke-width="3"/><path d="M15 17 l34 34" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>`),
    move: () => ic(`<path d="M8 22 q10 16 20 0" fill="${G}" ${L}/>${face(18, 16, 6)}${arrow(30, 30, 40, 40, RD)}<rect x="34" y="44" width="24" height="8" rx="3" fill="#ffffff" ${L}/>`),
    crib: () => ic(`<rect x="8" y="24" width="48" height="24" rx="3" fill="#ffffff" ${L}/><path d="M16 24 v24 M24 24 v24 M32 24 v24 M40 24 v24 M48 24 v24" ${LN} stroke-width="1.4"/><path d="M8 18 v36 M56 18 v36" ${LN} stroke-width="3"/>`),
    door: () => ic(`<rect x="14" y="8" width="26" height="48" rx="2" fill="${S}" ${L}/><circle cx="34" cy="34" r="2" fill="${INK}"/>${arrow(42, 32, 58, 32, RD)}${T(48, 58, "10–15'", { size: 9, fill: MUTE })}`),
    breathe: () => ic(`<circle cx="32" cy="30" r="14" fill="${SK}" ${L}/><path d="M26 28 q2 2 4 0 M34 28 q2 2 4 0" ${LN} stroke-width="1.6"/><path d="M8 50 q12 -8 24 0 t24 0" stroke="${S}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M10 18 q-4 -6 2 -10 M54 18 q4 -6 -2 -10" ${LN} stroke-width="1.8"/>`),
    phone: () => ic(`<rect x="20" y="8" width="24" height="46" rx="5" fill="#ffffff" ${L}/><rect x="24" y="14" width="16" height="30" rx="2" fill="${B}"/><path d="M48 18 q6 6 0 14 M53 14 q10 10 0 22" ${LN} stroke-width="1.8" stroke="${SD}"/>`),
    hugheart: () => ic(`${heart(32, 30, 2.6, RD)}${heart(32, 28, 1.2, "#ffffff")}`),
    clock: () => ic(`<circle cx="32" cy="34" r="22" fill="#ffffff" ${L}/><path d="M32 20 v14 l9 6" ${LN}/><path d="M22 10 l-6 -4 M42 10 l6 -4" ${LN} stroke-width="2.6"/>`),
    side: () => ic(`<rect x="6" y="44" width="52" height="8" rx="3" fill="${B}" ${L} stroke-width="1.8"/><path d="M22 44 q-2 -14 12 -16 q14 0 18 16z" fill="${S}" ${L}/>${face(16, 34, 8)}`),
    nomouth: () => ic(`${face(28, 30, 16)}<rect x="40" y="36" width="18" height="5" rx="2" fill="#ffffff" ${L} stroke-width="1.6"/>${cross(50, 18)}`),
    nodrink: () => ic(`<path d="M18 16 h22 l-3 36 h-16z" fill="#ffffff" ${L}/><path d="M20 30 h18 l-2 20 h-14z" fill="${S}"/>${cross(48, 16)}`),
    hospital: () => ic(`<rect x="10" y="16" width="44" height="38" rx="4" fill="#ffffff" ${L}/><path d="M28 26 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 v-8 h8z" fill="${RED}"/>${T(32, 12, "IGD", { size: 10, w: 800, fill: RED })}`),
    oralit: () => ic(`<path d="M16 16 h24 l-3 38 h-18z" fill="#ffffff" ${L}/><path d="M18 30 h20 l-2 22 h-16z" fill="#b8cfea"/><path d="M44 44 q4 -10 10 -14" ${LN}/><ellipse cx="50" cy="26" rx="4" ry="6" fill="${G}" ${L} stroke-width="1.6"/>`),
    zinc: () => ic(`<rect x="10" y="18" width="34" height="34" rx="6" fill="#ffffff" ${L}/>${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<circle cx="${18 + c * 9}" cy="${26 + r * 9}" r="3" fill="${r * 3 + c < 7 ? S : "#ffffff"}" stroke="${INK}" stroke-width="1"/>`).join("")).join("")}${T(52, 30, "10", { size: 13, fill: RD, serif: true })}${T(52, 44, "hari", { size: 9, fill: MUTE })}`),
    breastfeed: () => ic(`<path d="M14 54 q2 -24 18 -26 q6 0 6 6 v20z" fill="${RD}" ${L}/><circle cx="24" cy="16" r="8" fill="${SK}" ${L}/><rect x="30" y="34" width="24" height="12" rx="6" fill="${S}" ${L}/>${face(34, 32, 6)}${heart(50, 18, .8, PD)}`),
    rx: () => ic(`<rect x="14" y="8" width="36" height="48" rx="4" fill="#ffffff" ${L}/>${T(26, 28, "Rx", { size: 14, fill: RD, serif: true })}<path d="M22 36 h20 M22 44 h14" ${LN} stroke-width="1.8"/>`),
    nurse: () => ic(`<circle cx="32" cy="20" r="10" fill="${SK}" ${L}/><path d="M22 14 h20 v-6 h-20z" fill="#ffffff" ${L} stroke-width="1.6"/><path d="M14 56 q2 -22 18 -24 q16 2 18 24z" fill="${S}" ${L}/><path d="M28 44 h8 M32 40 v8" stroke="${RED}" stroke-width="2.4" stroke-linecap="round"/>`),
    breastmilk: () => ic(`<path d="M32 10 q14 16 10 28 a11 11 0 0 1 -20 0 q-4 -12 10 -28z" fill="#fff6e3" ${L}/>${T(32, 58, "6 bln", { size: 10, fill: RD })}`),
    egg: () => ic(`<ellipse cx="26" cy="34" rx="14" ry="18" fill="#ffffff" ${L}/><circle cx="26" cy="38" r="6" fill="#ffc041" ${L} stroke-width="1.4"/><path d="M38 44 q8 -10 18 -6 l4 -4 v12 l-4 -4 q-10 4 -18 2z" fill="${S}" ${L} stroke-width="1.8"/>`),
    scale: () => ic(`<path d="M10 44 h44 l-4 10 h-36z" fill="${S}" ${L}/><path d="M12 44 q20 -22 40 0" fill="#ffffff" ${L}/>${face(32, 34, 7)}<path d="M32 16 v8" ${LN}/>`),
    shield: () => ic(`<path d="M32 8 l18 7 v14 q0 16 -18 26 q-18 -10 -18 -26 v-14z" fill="${S}" ${L}/><path d="M24 32 l6 6 l11 -12" stroke="#ffffff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
    vitamin: () => ic(`<g transform="rotate(-35 32 32)"><rect x="14" y="24" width="36" height="16" rx="8" fill="${G}" ${L}/><path d="M32 24 v16" ${LN}/><rect x="32" y="24" width="18" height="16" rx="8" fill="#ffbc36"/><rect x="14" y="24" width="36" height="16" rx="8" fill="none" ${L}/></g>`),
    forearm: () => ic(`<path d="M6 44 q26 8 52 -4" stroke="${SK}" stroke-width="10" stroke-linecap="round" fill="none"/><rect x="18" y="28" width="26" height="12" rx="6" fill="${S}" ${L}/>${face(14, 38, 7)}`),
    backblow: () => ic(`<rect x="10" y="34" width="34" height="14" rx="7" fill="${S}" ${L}/>${face(8, 44, 7)}${hand(36, 16, 160)}${arrow(36, 6, 30, 26, RED)}${T(54, 58, "5×", { size: 12, fill: RED })}`),
    flip: () => ic(`<path d="M16 28 a16 16 0 0 1 30 -6" ${LN} stroke="${SD}"/>${arrow(44, 14, 46, 22, SD)}<path d="M48 36 a16 16 0 0 1 -30 6" ${LN} stroke="${RD}"/>${arrow(20, 50, 18, 42, RD)}`),
    chest: () => ic(`<rect x="12" y="32" width="36" height="14" rx="7" fill="${R}" ${L}/>${face(10, 40, 7, true)}<path d="M30 14 v16 M36 14 v16" stroke="${SK}" stroke-width="5" stroke-linecap="round"/>${T(54, 58, "5×", { size: 12, fill: RED })}`),
    repeat: () => ic(`<path d="M16 32 a16 16 0 0 1 28 -10" ${LN} stroke="${RD}"/>${arrow(40, 16, 44, 22, RD)}<path d="M48 32 a16 16 0 0 1 -28 10" ${LN} stroke="${SD}"/>${arrow(24, 48, 20, 42, SD)}${T(32, 37, "5+5", { size: 10, fill: INK })}`),
    abdo: () => ic(`<path d="M22 12 q-4 24 2 44 h14 q4 -20 0 -44z" fill="${G}" ${L}/><circle cx="30" cy="8" r="6" fill="${SK}" ${L} stroke-width="1.8"/><circle cx="32" cy="36" r="6" fill="${SK}" ${L} stroke-width="1.8"/>${arrow(52, 46, 38, 36, RED)}${T(54, 58, "5×", { size: 12, fill: RED })}`),
    cook: () => ic(`<path d="M12 30 h40 v14 q0 10 -10 10 h-20 q-10 0 -10 -10z" fill="${S}" ${L}/><path d="M8 30 h48" ${LN}/><path d="M24 22 q-4 -6 0 -12 M34 22 q-4 -6 0 -12" ${LN} stroke-width="1.8" stroke="${PD}"/>`),
    board: () => ic(`<rect x="6" y="22" width="24" height="30" rx="4" fill="${P}" ${L}/><rect x="34" y="22" width="24" height="30" rx="4" fill="${S}" ${L}/>${T(18, 18, "mentah", { size: 8, fill: MUTE })}${T(46, 18, "matang", { size: 8, fill: MUTE })}`),
    serve: () => ic(`<path d="M12 36 h40 q-2 16 -20 16 q-18 0 -20 -16z" fill="${R}" ${L}/><path d="M24 28 q-4 -6 0 -12 M36 28 q-4 -6 0 -12" ${LN} stroke-width="1.8"/>${T(50, 18, "1–2 j", { size: 9, fill: RD })}`),
    water: () => ic(`<path d="M32 8 q16 18 12 30 a12 12 0 0 1 -24 0 q-4 -12 12 -30z" fill="#b8cfea" ${L}/><path d="M26 38 q2 6 8 6" ${LN} stroke-width="1.6" stroke="#ffffff"/>`),
    one: () => ic(`<circle cx="32" cy="32" r="20" fill="${PD}" ${L}/>${T(32, 39, "1", { size: 20, fill: "#ffffff", serif: true })}`),
    sun: () => ic(`<circle cx="32" cy="32" r="12" fill="${G}" ${L}/><path d="M32 8 v6 M32 50 v6 M8 32 h6 M50 32 h6 M15 15 l4 4 M45 45 l4 4 M49 15 l-4 4 M19 45 l-4 4" ${LN} stroke-width="2"/>`),
    spoon: () => ic(`<g transform="rotate(-35 32 32)"><ellipse cx="32" cy="16" rx="8" ry="10" fill="#ffffff" ${L}/><path d="M32 26 v30" ${LN} stroke-width="4"/></g>${T(50, 56, "1–2", { size: 10, fill: RD })}`),
    wait: () => ic(`<rect x="8" y="14" width="48" height="40" rx="5" fill="#ffffff" ${L}/><path d="M8 24 h48" ${LN}/>${T(32, 46, "2–3", { size: 15, fill: RD, serif: true })}`),
    note: () => ic(`<rect x="14" y="8" width="34" height="48" rx="4" fill="#ffffff" ${L}/><path d="M20 20 h22 M20 30 h22 M20 40 h14" ${LN} stroke-width="1.8"/><g transform="rotate(30 48 40)"><rect x="44" y="22" width="7" height="28" rx="2" fill="${RD}" ${L} stroke-width="1.6"/></g>`),
    calendar: () => ic(`<rect x="8" y="12" width="48" height="42" rx="5" fill="#ffffff" ${L}/><path d="M8 24 h48" ${LN}/><path d="M18 8 v8 M46 8 v8" ${LN}/>${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<circle cx="${17 + c * 10}" cy="${32 + r * 8}" r="2.2" fill="${r === 1 && c === 2 ? RD : "#cfdbda"}"/>`).join("")).join("")}`),
    table: () => ic(`<path d="M8 32 h48" ${LN} stroke-width="3"/><path d="M14 32 v20 M50 32 v20" ${LN}/>${face(22, 20, 7, true)}${face(42, 20, 7, true)}`),
    small: () => ic(`<ellipse cx="32" cy="40" rx="22" ry="8" fill="#ffffff" ${L}/><circle cx="32" cy="36" r="6" fill="${PD}" ${L} stroke-width="1.6"/>`),
    rice: () => ic(`<path d="M12 30 h40 q-2 20 -20 22 q-18 -2 -20 -22z" fill="${S}" ${L}/><path d="M14 30 q18 -14 36 0" fill="#ffe8bb" ${L} stroke-width="1.6"/>`),
    neutral: () => ic(`<circle cx="32" cy="32" r="20" fill="${SK}" ${L}/><path d="M24 28 h4 M36 28 h4 M26 40 h12" ${LN} stroke-width="2"/>`),
    nogift: () => ic(`<rect x="14" y="26" width="30" height="24" rx="3" fill="${G}" ${L}/><path d="M29 26 v24 M14 34 h30" ${LN} stroke-width="1.8"/>${cross(48, 18)}`),
    praise: () => ic(`${heart(32, 30, 2.2, PD)}<path d="M12 14 l3 -6 M52 14 l-3 -6 M32 8 v-4" ${LN} stroke-width="2"/>`),
    play: () => ic(`<rect x="8" y="30" width="20" height="20" rx="3" fill="${R}" ${L}/><rect x="30" y="30" width="20" height="20" rx="3" fill="${S}" ${L}/><rect x="19" y="10" width="20" height="20" rx="3" fill="${G}" ${L}/>`),
    routine: () => ic(`<circle cx="32" cy="32" r="22" fill="#ffffff" ${L}/><path d="M32 18 v14 h10" ${LN}/>${heart(48, 50, .7)}`),
    smile: () => ic(`<circle cx="32" cy="32" r="20" fill="${G}" ${L}/><circle cx="25" cy="28" r="2" fill="${INK}"/><circle cx="39" cy="28" r="2" fill="${INK}"/><path d="M24 38 q8 8 16 0" ${LN}/>`),
    look: () => ic(`<ellipse cx="32" cy="32" rx="22" ry="13" fill="#ffffff" ${L}/><circle cx="32" cy="32" r="7" fill="${RD}"/><circle cx="34" cy="30" r="2" fill="#ffffff"/>`),
    stairs: () => ic(`<path d="M8 54 h12 v-10 h12 v-10 h12 v-10 h12" fill="none" ${L}/>${arrow(14, 36, 46, 12, RD)}`),
    noscreen: () => ic(`<rect x="20" y="10" width="24" height="44" rx="5" fill="#ffffff" ${L}/><circle cx="32" cy="32" r="22" fill="none" stroke="${RED}" stroke-width="3"/><path d="M16 16 l32 32" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>`),
    family: () => ic(`<circle cx="20" cy="22" r="7" fill="${SK}" ${L}/><circle cx="44" cy="22" r="7" fill="${SK}" ${L}/><circle cx="32" cy="36" r="5" fill="${SK}" ${L}/><path d="M8 54 q2 -18 12 -20 q10 2 12 20 M32 54 q2 -18 12 -20 q10 2 12 20" fill="${R}" ${L} stroke-width="2"/>`),
    down: () => ic(`<rect x="10" y="12" width="12" height="40" rx="3" fill="${R}" ${L}/><rect x="26" y="24" width="12" height="28" rx="3" fill="${R}" ${L}/><rect x="42" y="38" width="12" height="14" rx="3" fill="${R}" ${L}/>`),
    zone: () => ic(`<rect x="8" y="14" width="48" height="38" rx="5" fill="#ffffff" ${L}/>${T(32, 38, "0", { size: 18, fill: RD, serif: true })}<rect x="40" y="6" width="14" height="10" rx="2" fill="${S}" ${L} stroke-width="1.6"/>`),
    hide: () => ic(`<rect x="8" y="28" width="48" height="26" rx="3" fill="${G}" ${L}/><path d="M8 36 h48" ${LN}/><rect x="26" y="12" width="12" height="20" rx="3" fill="#ffffff" ${L} stroke-width="1.8"/>${arrow(32, 8, 32, 24, RD)}`),
    calm: () => ic(`<circle cx="32" cy="30" r="18" fill="${SK}" ${L}/><path d="M24 28 q3 3 6 0 M34 28 q3 3 6 0" ${LN} stroke-width="1.8"/><path d="M26 38 q6 4 12 0" ${LN} stroke-width="1.8"/><path d="M8 54 h48" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`),
    safe: () => ic(`<path d="M32 8 l18 7 v14 q0 16 -18 26 q-18 -10 -18 -26 v-14z" fill="${R}" ${L}/>${heart(32, 30, 1.1, "#ffffff")}`),
    talk: () => ic(`<path d="M8 14 h36 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-20 l-8 8 v-8 h-8 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6z" fill="${S}" ${L}/>${T(26, 31, "“…”", { size: 12, fill: INK })}`),
    near: () => ic(`${face(20, 36, 10)}<circle cx="44" cy="26" r="9" fill="${SK}" ${L}/><path d="M34 56 q2 -16 10 -18 q8 2 10 18z" fill="${RD}" ${L}/>${heart(32, 16, .8, PD)}`),
    hold: () => ic(`<path d="M10 30 h22" stroke="${RD}" stroke-width="5" stroke-linecap="round"/><path d="M42 18 v26" stroke="${RD}" stroke-width="5" stroke-linecap="round"/><path d="M34 30 h16" stroke="${RD}" stroke-width="5" stroke-linecap="round"/>${T(32, 58, "tetap", { size: 10, fill: RD })}`),
    distract: () => ic(`<circle cx="20" cy="38" r="10" fill="${G}" ${L}/>${arrow(32, 30, 48, 18, SD)}<circle cx="52" cy="14" r="6" fill="${S}" ${L} stroke-width="1.8"/>`),
    words: () => ic(`<path d="M8 14 h40 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-22 l-8 8 v-8 h-10 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6z" fill="${G}" ${L}/>${T(30, 32, "pipis", { size: 11, fill: INK })}`),
    potty: () => ic(`<path d="M14 30 h36 q-2 18 -18 20 q-16 -2 -18 -20z" fill="${R}" ${L}/><ellipse cx="32" cy="30" rx="18" ry="5" fill="#ffffff" ${L}/><path d="M46 22 q6 0 6 8" ${LN}/>`),
    pants: () => ic(`<path d="M12 18 h40 v10 l-6 22 h-10 l-4 -14 l-4 14 h-10 l-6 -22z" fill="${S}" ${L}/>${heart(32, 26, .7, "#ffffff")}`),
    quick: () => ic(`<circle cx="32" cy="32" r="20" fill="#ffffff" ${L}/><path d="M34 14 l-10 20 h10 l-4 16 l12 -22 h-10z" fill="${G}" ${L} stroke-width="1.8"/>`),
    clean: () => ic(`<path d="M14 30 h36 v18 q0 6 -6 6 h-24 q-6 0 -6 -6z" fill="${S}" ${L}/><path d="M24 22 q8 -14 16 0" ${LN}/>${drop1(46, 14)}`),
    moon: () => ic(`<path d="M36 10 a22 22 0 1 0 16 36 a18 18 0 1 1 -16 -36z" fill="${G}" ${L}/>`),
    list: () => ic(`<rect x="14" y="8" width="36" height="48" rx="4" fill="#ffffff" ${L}/>${[0, 1, 2, 3].map((r) => `<circle cx="22" cy="${20 + r * 10}" r="2.5" fill="${RD}"/><path d="M28 ${20 + r * 10} h16" ${LN} stroke-width="1.6"/>`).join("")}`),
    split: () => ic(`<circle cx="32" cy="32" r="20" fill="${R}" ${L}/><path d="M32 12 v40" ${LN}/><path d="M32 12 a20 20 0 0 1 0 40z" fill="${S}" ${L}/>`),
    whole: () => ic(`<rect x="10" y="20" width="44" height="28" rx="5" fill="${G}" ${L}/>${check(32, 34)}`),
    respect: () => ic(`${heart(22, 30, 1.4, RD)}${heart(42, 30, 1.4, SD)}`),
    review: () => ic(`<rect x="8" y="12" width="48" height="42" rx="5" fill="#ffffff" ${L}/><path d="M8 24 h48" ${LN}/><path d="M38 40 a8 8 0 1 1 -2 -6" ${LN} stroke="${RD}"/>${arrow(36, 30, 38, 34, RD)}`),
    age: () => ic(`<rect x="8" y="12" width="48" height="42" rx="5" fill="#ffffff" ${L}/><path d="M8 24 h48" ${LN}/>${face(32, 40, 9, true)}`),
    book: () => ic(`<path d="M8 16 q12 -4 24 2 v36 q-12 -6 -24 -2z" fill="${R}" ${L}/><path d="M56 16 q-12 -4 -24 2 v36 q12 -6 24 -2z" fill="${S}" ${L}/>`),
    tools: () => ic(`<rect x="12" y="10" width="40" height="46" rx="5" fill="#ffffff" ${L}/><rect x="24" y="6" width="16" height="8" rx="3" fill="${R}" ${L} stroke-width="1.6"/>${check(24, 28)}<path d="M38 28 h8 M20 44 h24" ${LN} stroke-width="1.8"/>`),
    stop: () => ic(`<path d="M22 54 v-22 q0 -4 4 -4 v-14 q0 -4 4 -4 q4 0 4 4 v-3 q0 -4 4 -4 q4 0 4 4 v3 q0 -3 4 -3 q4 0 4 4 v18 q0 18 -14 21z" fill="${SK}" ${L} stroke-width="2"/>`),
    school: () => ic(`<rect x="12" y="26" width="40" height="28" fill="#ffffff" ${L}/><path d="M8 28 l24 -16 l24 16z" fill="${RD}" ${L}/><rect x="27" y="38" width="10" height="16" fill="${S}" ${L} stroke-width="1.8"/>`),
    teacher: () => ic(`<rect x="30" y="10" width="28" height="20" rx="2" fill="${R}" ${L} stroke-width="2"/><circle cx="20" cy="26" r="8" fill="${SK}" ${L}/><path d="M6 56 q2 -20 14 -22 q12 2 14 22z" fill="${S}" ${L}/><path d="M30 38 l10 -10" ${LN} stroke-width="2"/>`),
    lock: () => ic(`<rect x="14" y="28" width="36" height="28" rx="5" fill="${G}" ${L}/><path d="M22 28 v-8 a10 10 0 0 1 20 0 v8" ${LN}/><circle cx="32" cy="42" r="3.5" fill="${INK}"/>`),
    game: () => ic(`<path d="M10 26 q8 -6 22 -6 q14 0 22 6 q6 14 0 24 q-6 4 -12 -4 l-4 -4 h-12 l-4 4 q-6 8 -12 4 q-6 -10 0 -24z" fill="${R}" ${L}/><path d="M20 30 v10 M15 35 h10" ${LN} stroke-width="2"/><circle cx="42" cy="32" r="3" fill="${P}"/><circle cx="47" cy="38" r="3" fill="${G}"/>`),
    star: () => ic(`<path d="M32 8 l7 15 l16 2 l-12 11 l3 16 l-14 -8 l-14 8 l3 -16 l-12 -11 l16 -2z" fill="${G}" ${L}/>`),
    home: () => ic(`<rect x="14" y="28" width="36" height="26" fill="#ffffff" ${L}/><path d="M8 30 l24 -18 l24 18z" fill="${RD}" ${L}/>${heart(32, 40, .8, PD)}`),
    chat: () => ic(`<path d="M8 12 h34 a6 6 0 0 1 6 6 v12 a6 6 0 0 1 -6 6 h-18 l-8 8 v-8 h-8 a6 6 0 0 1 -6 -6 v-12 a6 6 0 0 1 6 -6z" fill="${R}" ${L}/><path d="M30 34 h20 a6 6 0 0 1 6 6 v8 a6 6 0 0 1 -6 6 h-2 v6 l-6 -6 h-12 a6 6 0 0 1 -6 -6z" fill="${P}" ${L} stroke-width="2"/>`),
    friends: () => ic(`<circle cx="20" cy="24" r="8" fill="${SK}" ${L}/><circle cx="44" cy="24" r="8" fill="${SK}" ${L}/><path d="M6 56 q2 -20 14 -22 q12 2 14 22z" fill="${S}" ${L} stroke-width="2"/><path d="M30 56 q2 -20 14 -22 q12 2 14 22z" fill="${G}" ${L} stroke-width="2"/>`),
    bag: () => ic(`<path d="M24 16 q8 -10 16 0" ${LN}/><rect x="14" y="16" width="36" height="40" rx="9" fill="${P}" ${L}/><rect x="22" y="34" width="20" height="12" rx="3" fill="#ffffff" ${L} stroke-width="1.8"/>`),
    timer: () => ic(`<path d="M20 8 h24 M20 56 h24" ${LN} stroke-width="3"/><path d="M22 8 q0 14 10 24 q-10 10 -10 24 h20 q0 -14 -10 -24 q10 -10 10 -24z" fill="#ffffff" ${L}/><path d="M24 54 q8 -10 16 0z" fill="${G}"/>`),
    pray: () => ic(`<path d="M30 54 l-2 -26 q0 -8 4 -14 q4 6 4 14 l-2 26" fill="${SK}" ${L} stroke-width="2"/><path d="M12 56 h40" stroke="${R}" stroke-width="6" stroke-linecap="round"/>`),
    report: () => ic(`<rect x="18" y="8" width="28" height="48" rx="6" fill="#ffffff" ${L}/>${T(32, 36, "129", { size: 11, fill: RD, w: 800 })}`),
    proof: () => ic(`<rect x="16" y="8" width="32" height="48" rx="6" fill="#ffffff" ${L}/><rect x="21" y="14" width="22" height="30" fill="${S}"/><path d="M24 30 l6 -6 l6 6 l4 -4" ${LN} stroke-width="1.8"/><circle cx="32" cy="50" r="2" fill="${INK}"/>`),
    target: () => ic(`<circle cx="32" cy="32" r="22" fill="#ffffff" ${L}/><circle cx="32" cy="32" r="13" fill="${P}" ${L} stroke-width="2"/><circle cx="32" cy="32" r="4" fill="${RED}"/>`),
    heart: () => ic(`${heart(32, 34, 2.2, PD)}`),
    check: () => ic(`<rect x="12" y="12" width="40" height="40" rx="8" fill="#ffffff" ${L}/>${check(32, 32)}`),
    again: () => ic(`${face(22, 30, 10, true)}${arrow(36, 30, 50, 30, RD)}<circle cx="52" cy="30" r="4" fill="${RD}"/>${T(32, 56, "+1 tahap", { size: 9, fill: MUTE })}`),
  };
  function drop1(x, y) { return `<path d="M${x} ${y - 6} q6 8 3 12 a4 4 0 0 1 -6 0 q-3 -4 3 -12z" fill="#b8cfea" stroke="${INK}" stroke-width="1.4"/>`; }

  window.INFO = {
    render: (name) => (F[name] ? F[name]() : ""),
    icon: (name) => (ICONS[name] ? ICONS[name]() : ""),
    names: Object.keys(F),
    icons: Object.keys(ICONS),
  };
})();
