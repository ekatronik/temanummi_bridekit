/* Infografis & ikon langkah — Mom & Baby Kit · Teman Ummi.
 * INFO.render(nama) → SVG lebar (dipasang lewat `spots` di content/tata-letak.js, kolom `info`).
 * INFO.icon(nama)   → ikon 64×64 untuk alur langkah (kolom `flows` di tata-letak.js).
 * Semua angka & label diambil dari naskah; bila naskah berubah, sesuaikan di sini.
 */
(function () {
  "use strict";
  const H = (window.ILLUS && window.ILLUS.h) || {};
  const INK = "#4a3f52", MUTE = "#8c8394";
  const R = "#d9c6e3", RD = "#9b78ad", S = "#bcd3e0", SD = "#7c9db2", G = "#f2dcb8", GD = "#c9a06c";
  const P = "#f4c3ab", PD = "#df9a7c", W = "#fffaf6", B = "#f3ecf6", RED = "#c9705e", OK = "#6f93a8";
  const SK = "#f7dcc8", CHEEK = "#f3b3a5";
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
  const check = (x, y, c = OK) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}"/><path d="M${x - 5} ${y} l3.5 3.5 l6.5 -7" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cross = (x, y, c = RED) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}"/><path d="M${x - 4.5} ${y - 4.5} l9 9 M${x + 4.5} ${y - 4.5} l-9 9" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`;
  const card = (x, y, w, h, fill = "#fff", stroke = "#ece5ea", r = 16) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;

  /* =====================================================================
     INFOGRAFIS
     ===================================================================== */
  const F = {
    // Bab 1 · tiga ukuran 40 hari pertama
    tigaCukup: () => svg(680, 200, `
      ${[["Cukup menyusu", "8–12 kali sehari", R, RD, "bottle"], ["Cukup tidur, aman", "telentang di kasur sendiri", S, SD, "moon"], ["Bunda cukup pulih", "makan, minum, istirahat", P, PD, "heart"]]
        .map(([t, d, bg, fg, ic], k) => {
          const x = 30 + k * 215;
          const icon = ic === "bottle"
            ? `<path d="M${x + 90} 44 h22 v6 q8 4 8 14 v34 a6 6 0 0 1 -6 6 h-26 a6 6 0 0 1 -6 -6 v-34 q0 -10 8 -14z" fill="${W}" ${L}/><path d="M${x + 95} 44 q0 -12 6 -14 q6 2 6 14z" fill="${G}" ${L}/>`
            : ic === "moon"
              ? `<path d="M${x + 106} 36 a30 30 0 1 0 22 52 a24 24 0 1 1 -22 -52z" fill="${G}" ${L}/>`
              : `<path d="M${x + 101} 98 l-24 -24 a14 14 0 0 1 24 -18 a14 14 0 0 1 24 18z" fill="${PD}" ${L}/>`;
          return `${card(x, 16, 196, 168, bg, "none", 26)}<circle cx="${x + 101}" cy="70" r="44" fill="#fff" opacity=".7"/>${icon}
            ${T(x + 98, 142, t, { size: 17, serif: true, fill: INK })}${T(x + 98, 164, d, { size: 12.5, w: 500, fill: "#5b5263" })}`;
        }).join("")}`, "Tiga hal yang cukup di 40 hari pertama"),

    // Bab 1 · ritme 24 jam bayi baru lahir
    ritme24: () => {
      const items = [["😴", "Tidur", "14–17 jam", "terpotong 1–3 jam"], ["🍼", "Menyusu", "8–12×", "dalam 24 jam"], ["💧", "Popok basah", "≥ 6", "mulai hari ke-5/6"], ["⚖️", "Berat badan", "10–14 hari", "kembali ke berat lahir"]];
      return svg(680, 190, items.map(([e, t, big, d], k) => {
        const x = 18 + k * 164;
        return `${card(x, 14, 150, 162, k % 2 ? "#f4f8fa" : "#f8f4fa")}${T(x + 75, 58, e, { size: 30, w: 400 })}${T(x + 75, 88, t, { size: 13, fill: MUTE })}
          ${T(x + 75, 122, big, { size: 25, serif: true, fill: k % 2 ? SD : RD })}${T(x + 75, 150, d, { size: 11.5, w: 500, fill: "#5b5263" })}`;
      }).join(""), "Ritme bayi baru lahir");
    },

    // Bab 2 · bersih, kering, terbuka
    taliPusat: () => svg(680, 170, [["Bersih", "cuci tangan sebelum menyentuh", RD, "🧼"], ["Kering", "lipat popok di bawah tali pusat", SD, "🌬️"], ["Terbuka", "tanpa kasa, bedak, atau ramuan", GD, "🌿"]]
      .map(([t, d, c, e], k) => {
        const x = 40 + k * 210;
        return `<circle cx="${x + 80}" cy="62" r="46" fill="${c}" opacity=".18"/><circle cx="${x + 80}" cy="62" r="34" fill="#fff" stroke="${c}" stroke-width="2.5"/>${T(x + 80, 74, e, { size: 30, w: 400 })}
          ${T(x + 80, 132, t, { size: 19, serif: true, fill: c })}${T(x + 80, 154, d, { size: 12, w: 500, fill: "#5b5263" })}
          ${k < 2 ? T(x + 185, 70, "+", { size: 28, fill: MUTE }) : ""}`;
      }).join(""), "Rawat tali pusat: bersih, kering, terbuka"),

    // Bab 2 · kartu warna tinja
    warnaTinja: () => {
      const rows = [["#2f3a2b", "Hitam kehijauan, lengket", "1–3 hari pertama (mekonium)", "Normal", 0],
        ["#6e6a2e", "Hijau kecokelatan", "hari ke-3 sampai ke-5", "Normal", 0],
        ["#e7b93a", "Kuning keemasan, ada butiran", "bayi minum ASI", "Normal", 0],
        ["#b98a3e", "Kuning kecokelatan, lebih padat", "bayi minum susu formula", "Normal", 0],
        ["#efeadb", "Putih, abu-abu, pucat seperti dempul", "kapan saja", "Segera ke dokter", 1],
        ["#9b2f2a", "Merah (ada darah) atau hitam", "setelah masa mekonium", "Segera ke dokter", 1]];
      return svg(680, 74 + rows.length * 58, `
        ${T(24, 34, "Kartu warna tinja", { size: 18, serif: true, anchor: "start" })}${T(656, 34, "cocokkan juga dengan Buku KIA", { size: 12, w: 500, fill: MUTE, anchor: "end" })}
        ${rows.map(([c, t, when, v, bad], k) => {
          const y = 56 + k * 58;
          return `${card(16, y, 648, 50, bad ? "#fdf3ef" : "#fff", bad ? "#f1d6cb" : "#ece5ea", 14)}
            <path d="M44 ${y + 14} q12 -8 22 0 q10 8 0 18 q-10 10 -22 0 q-10 -10 0 -18z" fill="${c}" stroke="${INK}" stroke-width="1.6"/>
            ${T(86, y + 22, t, { size: 14, anchor: "start" })}${T(86, y + 40, when, { size: 12, w: 500, fill: MUTE, anchor: "start" })}
            ${bad ? cross(520, y + 25) : check(520, y + 25)}${T(538, y + 30, v, { size: 13, w: 700, fill: bad ? RED : OK, anchor: "start" })}`;
        }).join("")}`, "Kartu warna tinja bayi");
    },

    // Bab 2 · cek kuning: dari wajah turun ke badan
    bayiKuning: () => {
      const zones = [["#f7e7a6", "Wajah", "biasanya mulai hari ke-2/3"], ["#f3d877", "Dada & badan", "perhatikan, susui lebih sering"], ["#eec24f", "Perut, lengan, kaki", "segera periksakan"], ["#e2a92c", "Telapak tangan & kaki", "segera periksakan"]];
      return svg(680, 300, `
        <g transform="translate(150 22)">
          <circle cx="0" cy="34" r="30" fill="${zones[0][0]}" ${L}/>
          <path d="M-10 32 q4 4 8 0 M4 32 q4 4 8 0" ${LN} stroke-width="1.8"/>
          <rect x="-34" y="66" width="68" height="64" rx="22" fill="${zones[1][0]}" ${L}/>
          <rect x="-30" y="118" width="60" height="44" rx="18" fill="${zones[2][0]}" ${L}/>
          <path d="M-34 78 q-34 18 -40 54" stroke="${zones[2][0]}" stroke-width="16" stroke-linecap="round" fill="none"/><path d="M34 78 q34 18 40 54" stroke="${zones[2][0]}" stroke-width="16" stroke-linecap="round" fill="none"/>
          <path d="M-16 160 q-6 50 -10 84 M16 160 q6 50 10 84" stroke="${zones[2][0]}" stroke-width="18" stroke-linecap="round" fill="none"/>
          <circle cx="-76" cy="140" r="10" fill="${zones[3][0]}" ${L}/><circle cx="76" cy="140" r="10" fill="${zones[3][0]}" ${L}/>
          <ellipse cx="-28" cy="252" rx="13" ry="8" fill="${zones[3][0]}" ${L}/><ellipse cx="28" cy="252" rx="13" ry="8" fill="${zones[3][0]}" ${L}/>
        </g>
        ${arrow(250, 50, 250, 250, MUTE)}${T(262, 152, "menyebar ke bawah", { size: 11.5, w: 500, fill: MUTE, anchor: "start" })}
        ${zones.map(([c, t, d], k) => {
          const y = 34 + k * 62, bad = k >= 2;
          return `${card(380, y, 284, 50, bad ? "#fdf3ef" : "#fff", bad ? "#f1d6cb" : "#ece5ea", 14)}<rect x="394" y="${y + 12}" width="26" height="26" rx="8" fill="${c}" stroke="${INK}" stroke-width="1.4"/>
            ${T(432, y + 22, t, { size: 14, anchor: "start" })}${T(432, y + 40, d, { size: 12, w: 600, fill: bad ? RED : MUTE, anchor: "start" })}`;
        }).join("")}
        ${T(522, 290, "Muncul dalam 24 jam pertama? Segera periksakan.", { size: 11.5, w: 700, fill: RED })}`, "Bayi kuning: perhatikan sampai mana kuning menyebar");
    },

    // Bab 3 · lambung hari pertama sebesar kelereng
    lambung: () => svg(680, 190, `
      ${card(16, 14, 648, 162, "#f8f4fa", "none", 26)}
      <circle cx="140" cy="94" r="22" fill="${R}" stroke="${INK}" stroke-width="2.2"/><circle cx="132" cy="86" r="6" fill="#fff" opacity=".8"/>
      ${T(140, 148, "≈ kelereng", { size: 15, serif: true, fill: RD })}
      ${T(260, 70, "Lambung si kecil di hari pertama", { size: 18, serif: true, anchor: "start" })}
      ${TL(260, 98, ["Beberapa tetes kolostrum sudah cukup.", "Kolostrum kaya zat kekebalan, sering disebut", "“imunisasi pertama” bagi bayi."], { size: 13.5, w: 500, anchor: "start", fill: "#5b5263", lh: 22 })}
      <path d="M200 70 q10 -16 0 -32 q-10 16 0 32z" fill="#f5d77a" stroke="${INK}" stroke-width="1.8"/><path d="M220 120 q8 -12 0 -24 q-8 12 0 24z" fill="#f5d77a" stroke="${INK}" stroke-width="1.8"/>`, "Lambung bayi hari pertama sebesar kelereng"),

    // Bab 3 · tanda lapar: awal → terlambat
    tandaLapar: () => {
      const st = [["Membuka mulut", "awal"], ["Menoleh mencari", "awal"], ["Menjulurkan lidah", "awal"], ["Mengisap tangan", "awal"], ["Menangis", "terlambat"]];
      return svg(680, 190, `
        <defs><linearGradient id="lpg" x1="0" x2="1"><stop offset="0" stop-color="${S}"/><stop offset=".7" stop-color="${G}"/><stop offset="1" stop-color="${P}"/></linearGradient></defs>
        <rect x="40" y="96" width="600" height="10" rx="5" fill="url(#lpg)"/>
        ${st.map(([t, w], k) => {
          const x = 70 + k * 135, late = w === "terlambat";
          return `<circle cx="${x}" cy="101" r="${late ? 30 : 24}" fill="#fff" stroke="${late ? PD : SD}" stroke-width="2.5"/>
            ${babyHead(x, 101, late ? 18 : 15, !late)}${late ? `<ellipse cx="${x}" cy="108" rx="5" ry="4" fill="${RD}"/>` : k === 0 ? `<ellipse cx="${x}" cy="107" rx="4" ry="3.5" fill="${RD}"/>` : k === 2 ? `<path d="M${x - 3} 106 q3 6 6 0" fill="${P}" stroke="${INK}" stroke-width="1.4"/>` : ""}
            ${T(x, 158, t, { size: 12.5, fill: late ? RED : INK })}`;
        }).join("")}
        ${T(70, 52, "Tanda lapar awal: susui sekarang", { size: 13, w: 700, fill: SD, anchor: "start" })}
        ${T(640, 52, "Tanda terlambat: tenangkan dulu", { size: 13, w: 700, fill: PD, anchor: "end" })}`, "Tanda lapar bayi dari awal sampai terlambat");
    },

    // Bab 3 · posisi menyusui
    posisiMenyusui: () => {
      const fig = (k) => {
        // figur ibu sederhana + bayi, empat variasi
        const momB = (x, y, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-34 60 q2 -40 34 -44 q32 4 34 44z" fill="${R}" ${L}/><path d="M-18 -6 a18 20 0 0 1 36 0 v12 q-6 16 -18 18 q-12 -2 -18 -18z" fill="${RD}" ${L}/><ellipse cx="0" cy="0" rx="11" ry="13" fill="${SK}" ${L}/></g>`;
        const bb = (x, y, rot) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-26" y="-9" width="40" height="18" rx="9" fill="${S}" ${L}/>${babyHead(22, 0, 10)}</g>`;
        if (k === 0) return momB(80, 60) + bb(78, 112, 180) + `<path d="M48 106 q30 20 64 0" ${LN}/>`;
        if (k === 1) return momB(80, 60) + bb(82, 112, 180) + `<path d="M116 100 q-20 22 -56 18" ${LN}/><circle cx="58" cy="114" r="6" fill="${SK}" ${L}/>`;
        if (k === 2) return momB(70, 60) + `<g transform="translate(118 116) rotate(200)"><rect x="-26" y="-9" width="40" height="18" rx="9" fill="${S}" ${L}/></g>` + babyHead(98, 108, 10) + `<path d="M104 96 q22 10 26 30" ${LN}/>`;
        return `<rect x="16" y="126" width="140" height="10" rx="5" fill="${G}" ${L}/><g transform="translate(46 108) rotate(-90)"><path d="M-14 0 q2 -30 14 -30 q12 0 14 30z" fill="${R}" ${L}/></g>` +
          `<ellipse cx="34" cy="96" rx="11" ry="12" fill="${SK}" ${L}/><path d="M24 92 a12 12 0 0 1 22 -6" fill="${RD}" ${L}/>` +
          `<rect x="54" y="104" width="76" height="20" rx="10" fill="${R}" ${L}/>` + `<g transform="translate(120 108)"><rect x="-26" y="-8" width="34" height="16" rx="8" fill="${S}" ${L}/></g>` + babyHead(88, 108, 9);
      };
      const names = [["Menggendong biasa", "cradle"], ["Menggendong silang", "cross-cradle"], ["Mengapit", "football hold"], ["Berbaring miring", "side-lying"]];
      return svg(680, 210, names.map(([n, e], k) => {
        const x = 8 + k * 168;
        return `${card(x, 8, 160, 194, k % 2 ? "#f4f8fa" : "#f8f4fa", "none", 20)}<g transform="translate(${x - 6} 6)">${fig(k)}</g>
          ${T(x + 80, 170, n, { size: 13.5 })}${T(x + 80, 189, e, { size: 11.5, w: 500, fill: MUTE, italic: true })}`;
      }).join(""), "Empat posisi menyusui");
    },

    // Bab 3 · tanda ASI cukup (popok basah)
    asiCukup: () => svg(680, 170, `
      ${card(16, 12, 648, 146, "#f4f8fa", "none", 24)}
      ${Array.from({ length: 6 }, (_, k) => {
        const x = 52 + k * 58;
        return `<path d="M${x - 20} 60 h40 q2 18 -8 32 q-8 10 -12 10 q-4 0 -12 -10 q-10 -14 -8 -32z" fill="#fff" ${L}/><path d="M${x - 20} 60 h40 v8 h-40z" fill="${S}" ${L} stroke-width="1.6"/><path d="M${x} 78 q5 6 0 12 q-5 -6 0 -12z" fill="#bcdbe6"/>`;
      }).join("")}
      ${T(200, 134, "6 popok basah atau lebih / hari (mulai hari ke-5)", { size: 13, fill: SD })}
      ${T(420, 62, "Tanda lain ASI cukup:", { size: 14, w: 700, anchor: "start" })}
      ${TL(420, 86, ["• BAB sering, kuning", "• Terdengar menelan", "• Berat badan naik sesuai grafik", "• Puas & aktif saat bangun"], { size: 12.5, w: 500, anchor: "start", fill: "#5b5263", lh: 19 })}`, "Tanda ASI cukup"),

    // Bab 3 · batas simpan ASIP (skala waktu)
    simpanASIP: () => {
      const rows = [["Suhu ruang (≤ 25°C)", "4 jam", 0.12], ["Cooler bag + ice pack", "24 jam", 0.22], ["Kulkas bagian dalam (≤ 4°C)", "4 hari", 0.36], ["Freezer kulkas 1 pintu", "2 minggu", 0.5], ["Freezer kulkas 2 pintu (≈ −18°C)", "3–6 bulan", 0.75], ["Deep freezer (≤ −20°C)", "6–12 bulan", 1]];
      const cols = ["#f4c3ab", "#f2dcb8", "#d7e6ee", "#bcd3e0", "#9fbccd", "#7c9db2"];
      return svg(680, 60 + rows.length * 46, `
        ${T(24, 32, "Berapa lama ASIP aman disimpan?", { size: 18, serif: true, anchor: "start" })}${T(656, 32, "makin dingin, makin lama", { size: 12, w: 500, fill: MUTE, anchor: "end" })}
        ${rows.map(([t, v, f], k) => {
          const y = 52 + k * 46, w = 120 + f * 300;
          return `${T(24, y + 23, t, { size: 13, anchor: "start", w: 500 })}<rect x="250" y="${y + 6}" width="${w}" height="26" rx="13" fill="${cols[k]}"/>
            ${T(250 + w - 12, y + 24, v, { size: 13.5, w: 700, anchor: "end", fill: k > 3 ? "#fff" : INK })}`;
        }).join("")}`, "Batas waktu menyimpan ASI perah");
    },

    // Bab 4 · kebutuhan tidur per usia
    jamTidur: () => {
      const rows = [["0–3 bulan", 14, 17], ["4–12 bulan", 12, 16], ["1–2 tahun", 11, 14], ["3 tahun", 10, 13]];
      const x0 = 150, sc = 48; // 1 jam = 48px mulai dari 8 jam
      const X = (h) => x0 + (h - 8) * sc;
      return svg(680, 80 + rows.length * 48, `
        ${T(24, 30, "Total tidur dalam 24 jam (termasuk tidur siang)", { size: 15, serif: true, anchor: "start" })}
        ${[8, 10, 12, 14, 16, 18].map((h) => `<path d="M${X(h)} 46 V${52 + rows.length * 48}" stroke="#ece5ea" stroke-width="1.5"/>${T(X(h), 70 + rows.length * 48, h + " jam", { size: 11, w: 500, fill: MUTE })}`).join("")}
        ${rows.map(([t, a, b], k) => {
          const y = 52 + k * 48;
          return `${T(24, y + 26, t, { size: 13.5, anchor: "start" })}<rect x="${X(a)}" y="${y + 8}" width="${(b - a) * sc}" height="28" rx="14" fill="${k % 2 ? S : R}"/>
            ${T(X(a) + ((b - a) * sc) / 2, y + 27, `${a}–${b} jam`, { size: 13, w: 700, fill: INK })}`;
        }).join("")}`, "Kebutuhan tidur per usia");
    },

    // Bab 4 · tidur aman: lakukan & hindari
    tidurAman: () => svg(680, 280, `
      ${card(16, 12, 330, 256, "#f4f8fa", "none", 24)}${card(358, 12, 306, 256, "#fdf3ef", "none", 24)}
      ${T(181, 44, "✓ Tempat tidur yang aman", { size: 15, w: 700, fill: SD })}${T(511, 44, "✕ Jauhkan dari kasur bayi", { size: 15, w: 700, fill: RED })}
      <rect x="56" y="70" width="250" height="120" rx="10" fill="#fff" ${L}/>
      <rect x="66" y="80" width="230" height="100" rx="6" fill="${B}" stroke="#d8cbe0" stroke-width="1.5"/>
      <g transform="translate(181 130)"><rect x="-44" y="-16" width="80" height="32" rx="16" fill="${S}" ${L}/>${babyHead(44, 0, 15)}</g>
      ${TL(181, 214, ["telentang · kasur datar & padat · sprei pas", "kasur kosong · sekamar, beda kasur"], { size: 12.5, w: 500, fill: "#5b5263", lh: 20 })}
      ${[["bantal & guling", `<rect x="-24" y="-12" width="48" height="24" rx="12" fill="${G}" ${L}/>`], ["boneka", `<circle cx="0" cy="-4" r="12" fill="${P}" ${L}/><circle cx="-9" cy="-14" r="5" fill="${P}" ${L}/><circle cx="9" cy="-14" r="5" fill="${P}" ${L}/>`],
        ["selimut tebal", `<path d="M-24 -12 h48 v24 h-48z" fill="${R}" ${L}/><path d="M-24 0 h48" ${LN}/>`], ["bumper kasur", `<rect x="-26" y="-10" width="52" height="20" rx="4" fill="${S}" ${L}/><path d="M-12 -10 v20 M0 -10 v20 M12 -10 v20" ${LN} stroke-width="1.6"/>`],
        ["tengkurap", `<path d="M-20 4 q20 -16 40 0" fill="${SK}" ${L}/>`], ["asap rokok", `<rect x="-22" y="-4" width="40" height="8" rx="2" fill="#fff" ${L}/><path d="M22 -6 q6 -8 0 -16" ${LN}/>`]]
        .map(([t, ic], k) => {
          const x = 420 + (k % 2) * 140, y = 92 + Math.floor(k / 2) * 62;
          return `<g transform="translate(${x} ${y})">${ic}</g><path d="M${x - 26} ${y - 18} l52 36" stroke="${RED}" stroke-width="3" stroke-linecap="round" opacity=".85"/>${T(x, y + 32, t, { size: 12 })}`;
        }).join("")}`, "Tidur aman untuk bayi"),

    // Bab 4 · rutinitas sebelum tidur
    rutinTidur: () => {
      const st = [["18.30", "Mandi / diseka air hangat", "🛁"], ["18.45", "Popok & baju tidur", "👕"], ["18.50", "Menyusu, lampu redup", "🍼"], ["19.10", "Doa, selawat, atau buku", "📖"], ["19.20", "Ke kasur saat mengantuk", "🌙"]];
      return svg(680, 190, `<path d="M60 70 H620" stroke="${R}" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>
        ${st.map(([j, t, e], k) => {
          const x = 70 + k * 135;
          return `<circle cx="${x}" cy="70" r="32" fill="#fff" stroke="${k % 2 ? SD : RD}" stroke-width="2.5"/>${T(x, 82, e, { size: 26, w: 400 })}
            ${T(x, 128, j, { size: 15, serif: true, fill: k % 2 ? SD : RD })}${TL(x, 150, t.length > 18 ? [t.slice(0, t.lastIndexOf(" ", 18)), t.slice(t.lastIndexOf(" ", 18) + 1)] : [t], { size: 12, w: 500, fill: "#5b5263", lh: 16 })}`;
        }).join("")}`, "Contoh rutinitas sebelum tidur");
    },

    // Bab 5 · bayi menangis, cek apa dulu?
    cekTangis: () => {
      const items = [["Lapar?", "🍼"], ["Popok?", "🧷"], ["Mengantuk?", "😴"], ["Kembung?", "🫧"], ["Kepanasan / kedinginan?", "🌡️"], ["Terlalu ramai?", "🔊"], ["Ingin dipeluk?", "🤱"], ["Ada yang mengganjal?", "🧦"], ["Sakit?", "🩺"]];
      const cx = 340, cy = 175, r = 128;
      return svg(680, 350, `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e3d7ea" stroke-width="2" stroke-dasharray="3 7"/>
        <circle cx="${cx}" cy="${cy}" r="62" fill="${B}" stroke="${RD}" stroke-width="2"/>
        ${babyHead(cx, cy - 16, 21)}<ellipse cx="${cx}" cy="${cy - 6}" rx="6" ry="5" fill="${RD}"/>
        ${T(cx, cy + 24, "Si kecil menangis?", { size: 11, w: 700, fill: RD })}${T(cx, cy + 39, "cek satu per satu", { size: 11, w: 500, fill: RD })}
        ${items.map(([t, e], k) => {
          const a = -Math.PI / 2 + (k * 2 * Math.PI) / items.length;
          const x = cx + Math.cos(a) * r * 1.0, y = cy + Math.sin(a) * r * 1.0;
          const last = k === items.length - 1;
          return `<circle cx="${x}" cy="${y}" r="27" fill="#fff" stroke="${last ? RED : k % 2 ? SD : RD}" stroke-width="2.2"/>${T(x, y + 9, e, { size: 22, w: 400 })}
            ${T(x + (Math.cos(a) > 0.3 ? 34 : Math.cos(a) < -0.3 ? -34 : 0), y + (Math.abs(Math.cos(a)) <= 0.3 ? (Math.sin(a) < 0 ? -34 : 44) : 5), t, { size: 12.5, w: 700, fill: last ? RED : INK, anchor: Math.cos(a) > 0.3 ? "start" : Math.cos(a) < -0.3 ? "end" : "middle" })}`;
        }).join("")}`, "Bayi menangis, cek apa dulu");
    },

    // Bab 5 · 3 posisi sendawa
    sendawa: () => {
      const pose = (k) => {
        const mom = `<path d="M-30 70 q2 -46 30 -50 q28 4 30 50z" fill="${R}" ${L}/><path d="M-16 0 a16 18 0 0 1 32 0 v10 q-6 14 -16 16 q-10 -2 -16 -16z" fill="${RD}" ${L}/><ellipse cx="0" cy="4" rx="10" ry="12" fill="${SK}" ${L}/>`;
        if (k === 0) return `<g transform="translate(70 34)">${mom}<g transform="translate(26 30)"><rect x="-10" y="0" width="22" height="36" rx="10" fill="${S}" ${L}/>${babyHead(2, -6, 10)}</g><path d="M40 52 l10 -4 M42 62 l10 -4" stroke="${PD}" stroke-width="2" stroke-linecap="round"/></g>`;
        if (k === 1) return `<g transform="translate(56 34)">${mom}</g><g transform="translate(110 76)"><rect x="-12" y="0" width="24" height="34" rx="10" fill="${S}" ${L}/>${babyHead(0, -8, 11, true)}<path d="M18 10 l10 -4 M18 20 l10 -4" stroke="${PD}" stroke-width="2" stroke-linecap="round"/></g>`;
        return `<g transform="translate(56 34)">${mom}</g><g transform="translate(102 98)"><rect x="-24" y="-8" width="40" height="18" rx="9" fill="${S}" ${L}/>${babyHead(24, -4, 10)}<path d="M-14 -18 l4 6 M-2 -18 l4 6" stroke="${PD}" stroke-width="2" stroke-linecap="round"/></g>`;
      };
      const n = [["Tegak di bahu", "tepuk/usap punggung"], ["Duduk di pangkuan", "topang dada & dagu"], ["Tengkurap melintang", "kepala sedikit lebih tinggi"]];
      return svg(680, 210, n.map(([t, d], k) => {
        const x = 12 + k * 222;
        return `${card(x, 8, 210, 194, k === 1 ? "#f4f8fa" : "#f8f4fa", "none", 20)}<g transform="translate(${x + 16} 0)">${pose(k)}</g>
          <circle cx="${x + 28}" cy="32" r="14" fill="#fff" stroke="${RD}" stroke-width="2"/>${T(x + 28, 37, String(k + 1), { size: 13, w: 700, fill: RD })}
          ${T(x + 105, 170, t, { size: 14 })}${T(x + 105, 189, d, { size: 11.5, w: 500, fill: MUTE })}`;
      }).join(""), "Tiga posisi menyendawakan bayi");
    },

    // Bab 7 · termometer: kapan waspada
    demam: () => {
      const marks = [[37.5, "37,5°C", "Buku KIA: waspada pada bayi < 3 bulan", GD], [38, "38°C", "Demam. Bayi < 3 bulan: segera ke dokter", PD], [39, "± 39°C", "Usia 3 bln–3 thn: periksakan", RED], [40, "40°C", "Semua usia: segera ke dokter", "#a8483a"]];
      const Y = (t) => 272 - (t - 36) * 48;
      return svg(680, 330, `
        <rect x="96" y="${Y(41.2)}" width="44" height="${Y(36) - Y(41.2)}" rx="22" fill="#fff" ${L}/>
        <defs><linearGradient id="thg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${S}"/><stop offset=".45" stop-color="${G}"/><stop offset=".75" stop-color="${PD}"/><stop offset="1" stop-color="#b5493a"/></linearGradient></defs>
        <rect x="108" y="${Y(40.6)}" width="20" height="${Y(36) - Y(40.6) + 10}" rx="10" fill="url(#thg)"/>
        <circle cx="118" cy="284" r="24" fill="${S}" ${L}/>
        ${[36, 37, 38, 39, 40].map((t) => `<path d="M86 ${Y(t)} h10" ${LN}/>${T(80, Y(t) + 4, t + "°", { size: 11, w: 500, fill: MUTE, anchor: "end" })}`).join("")}
        ${marks.map(([t, lab, d, c], k) => {
          const y = Y(t);
          const ty = [258, 198, 138, 78][k];
          return `<path d="M144 ${y} H210 L240 ${ty} H262" stroke="${c}" stroke-width="2" fill="none"/><circle cx="144" cy="${y}" r="4" fill="${c}"/>
            ${card(262, ty - 22, 400, 44, "#fff", c, 12)}${T(278, ty + 5, lab, { size: 15, serif: true, fill: c, anchor: "start" })}${T(352, ty + 5, d, { size: 12.5, w: 600, anchor: "start" })}`;
        }).join("")}
        ${T(118, 324, "ukur di ketiak", { size: 11.5, w: 500, fill: MUTE })}`, "Kapan demam perlu diperiksakan");
    },

    // Bab 7 · tanda dehidrasi ringan vs berat
    dehidrasi: () => {
      const rows = [["Perilaku", "rewel, gelisah", "sangat lemas, sulit dibangunkan"], ["Minum", "sangat haus", "tidak mau / tidak bisa minum"], ["Mata & ubun-ubun", "agak cekung", "sangat cekung"], ["Mulut & air mata", "kering, air mata berkurang", "sangat kering, tanpa air mata"], ["Pipis", "jarang, pekat", "tidak pipis > 6–8 jam"]];
      return svg(680, 74 + rows.length * 44, `
        ${card(190, 10, 228, 40, G, "none", 12)}${T(304, 36, "Ringan–sedang", { size: 14, w: 700 })}
        ${card(432, 10, 232, 40, "#f6cdbf", "none", 12)}${T(548, 36, "Berat → segera ke IGD", { size: 14, w: 700, fill: "#8a3b2e" })}
        ${rows.map(([k, a, b], i) => {
          const y = 60 + i * 44;
          return `<path d="M16 ${y + 40} H664" stroke="#ece5ea"/>${T(24, y + 26, k, { size: 13, anchor: "start" })}
            ${T(304, y + 26, a, { size: 12.5, w: 500 })}${T(548, y + 26, b, { size: 12.5, w: 700, fill: "#8a3b2e" })}`;
        }).join("")}`, "Tanda dehidrasi");
    },

    // Bab 8 · arah garis pertumbuhan
    garisTumbuh: () => {
      const cases = [["Naik ikut lengkung", "Tumbuh baik, pertahankan", "M10 92 C40 76 70 56 120 34", OK, "✓"], ["Mendatar", "Waspada, cek makan", "M10 80 C40 66 60 58 70 58 L120 58", GD, "!"],
        ["Turun", "Segera periksakan", "M10 80 C40 66 60 54 72 52 L120 74", RED, "!"], ["Naik terlalu tajam", "Diskusikan pola makan", "M10 92 C40 80 60 62 70 54 L120 10", PD, "!"]];
      return svg(680, 230, cases.map(([t, d, path, c, sym], k) => {
        const x = 8 + k * 168;
        return `${card(x, 8, 160, 214, "#fff", "#ece5ea", 18)}
          <g transform="translate(${x + 20} 28)"><path d="M0 100 C40 80 70 50 120 20 L120 50 C70 76 40 100 0 118z" fill="${S}" opacity=".35"/>
          <path d="M0 0 V118 H124" stroke="#d6cfdb" stroke-width="1.5" fill="none"/><path d="${path}" stroke="${c}" stroke-width="3.4" fill="none" stroke-linecap="round"/>
          ${[0.15, 0.4, 0.65, 0.9].map((f) => "").join("")}</g>
          <circle cx="${x + 142}" cy="28" r="10" fill="${c}"/>${T(x + 142, 33, sym, { size: 12, w: 800, fill: "#fff" })}
          ${T(x + 80, 176, t, { size: 13, fill: c })}${T(x + 80, 196, d, { size: 11, w: 600, fill: "#5b5263" })}`;
      }).join(""), "Arah garis pertumbuhan di Buku KIA");
    },

    // Bab 8 · jalan menuju stunting
    jalanStunting: () => {
      const st = ["Berat badan tidak naik", "Kurang berat badan", "Gizi kurang", "Stunting"];
      const c = [G, "#f3cdb0", P, "#e9a08a"];
      return svg(680, 160, `${st.map((t, k) => {
        const x = 16 + k * 166;
        return `<path d="M${x} 36 h128 l22 34 l-22 34 h-128 ${k ? "l22 -34z" : "z"}" fill="${c[k]}" stroke="${INK}" stroke-width="1.6"/>${TL(x + 76, t.length > 14 ? 66 : 75, t.length > 14 ? [t.slice(0, t.lastIndexOf(" ", 14)), t.slice(t.lastIndexOf(" ", 14) + 1)] : [t], { size: 13.5, w: 700, lh: 17 })}`;
      }).join("")}${T(340, 140, "Tindak lanjuti sejak tanda pertama: berat badan yang tidak naik.", { size: 13, w: 600, fill: RD })}`, "Stunting biasanya dimulai dari berat badan yang tidak naik");
    },

    // Bab 9 · tersedak: bayi < 1 tahun
    tersedakBayi: () => {
      const arm = (x, y) => `<path d="M${x - 60} ${y + 14} q60 18 120 -4" stroke="${SK}" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M${x - 60} ${y + 14} q60 18 120 -4" stroke="${INK}" stroke-width="1.6" fill="none" opacity=".4"/>`;
      return svg(680, 250, `
        ${card(8, 8, 326, 234, "#f8f4fa", "none", 22)}${card(346, 8, 326, 234, "#f4f8fa", "none", 22)}
        ${T(171, 38, "① 5 tepukan punggung", { size: 15, w: 700, fill: RD })}${T(509, 38, "② 5 hentakan dada", { size: 15, w: 700, fill: SD })}
        ${arm(171, 136)}
        <g transform="translate(171 120) rotate(8)"><rect x="-44" y="-14" width="70" height="28" rx="14" fill="${S}" ${L}/>${babyHead(-52, 6, 14)}</g>
        <path d="M150 74 q16 -10 30 0 v16 h-30z" fill="${SK}" ${L}/>${arrow(166, 62, 166, 96, RED)}
        ${TL(171, 196, ["telungkup di lengan, kepala lebih rendah,", "tepuk di antara tulang belikat"], { size: 12, w: 500, fill: "#5b5263", lh: 17 })}
        ${arm(509, 136)}
        <g transform="translate(509 120) rotate(8)"><rect x="-44" y="-14" width="70" height="28" rx="14" fill="${R}" ${L}/>${babyHead(-52, 4, 14, true)}</g>
        <path d="M500 82 v24 M510 82 v24" stroke="${SK}" stroke-width="8" stroke-linecap="round"/><path d="M500 82 v24 M510 82 v24" stroke="${INK}" stroke-width="1.4" opacity=".5"/>${arrow(530, 74, 516, 100, RED)}
        ${TL(509, 196, ["telentang, kepala tetap lebih rendah,", "2 jari di tengah dada, di bawah garis puting"], { size: 12, w: 500, fill: "#5b5263", lh: 17 })}
        <path d="M318 120 q14 -14 28 0" stroke="${MUTE}" stroke-width="2" fill="none"/>${T(340, 108, "ulangi", { size: 10.5, w: 600, fill: MUTE })}`, "Menolong bayi tersedak");
    },

    // Bab 9 · tersedak: anak > 1 tahun
    tersedakAnak: () => svg(680, 230, `
      ${card(8, 8, 326, 214, "#f8f4fa", "none", 22)}${card(346, 8, 326, 214, "#f4f8fa", "none", 22)}
      ${T(171, 38, "① 5 tepukan punggung", { size: 15, w: 700, fill: RD })}${T(509, 38, "② 5 hentakan perut", { size: 15, w: 700, fill: SD })}
      <g transform="translate(150 70)"><path d="M-18 0 q4 40 20 70 h20 q-6 -40 -2 -70z" fill="${G}" ${L} transform="rotate(18)"/>${babyHead(-6, -12, 15, true)}</g>
      <path d="M200 76 q12 -4 16 8 l-10 14" fill="${SK}" ${L}/>${arrow(222, 70, 196, 96, RED)}
      ${T(171, 196, "condongkan badannya ke depan", { size: 12, w: 500, fill: "#5b5263" })}
      <g transform="translate(500 70)"><path d="M-16 0 q-2 40 4 74 h24 q4 -34 2 -74z" fill="${G}" ${L}/>${babyHead(0, -14, 15, true)}</g>
      <path d="M470 108 q30 16 60 0" stroke="${SK}" stroke-width="12" stroke-linecap="round" fill="none"/><circle cx="500" cy="112" r="9" fill="${SK}" ${L}/>${arrow(540, 130, 512, 106, RED)}
      ${TL(509, 186, ["dari belakang, kepalan sedikit di atas pusar,", "hentak ke dalam & ke atas"], { size: 12, w: 500, fill: "#5b5263", lh: 17 })}`, "Menolong anak di atas 1 tahun tersedak"),

    // Bab 10 · tekstur naik bertahap
    teksturMPASI: () => {
      const st = [["6 bulan", "Puree kental", "2–3 sdm", "smooth"], ["6–8 bulan", "Lumat kasar", "→ ½ mangkuk", "mash"], ["9–11 bulan", "Cincang & finger food", "½–¾ mangkuk", "chop"], ["12–23 bulan", "Makanan keluarga", "¾–1 mangkuk", "family"]];
      return svg(680, 220, `${st.map(([u, t, p, k], i) => {
        const x = 20 + i * 166, cx = x + 70;
        let food = `<ellipse cx="${cx}" cy="86" rx="46" ry="10" fill="#f6e5c4"/>`;
        if (k === "mash") food += [-20, -6, 10, 22].map((d) => `<circle cx="${cx + d}" cy="${84 + (d % 3)}" r="4" fill="#ead29e"/>`).join("");
        if (k === "chop") food += [-24, -10, 6, 20, -2].map((d, j) => `<rect x="${cx + d}" y="${80 + (j % 2) * 4}" width="8" height="7" rx="2" fill="${j % 2 ? PD : "#9fc29a"}"/>`).join("");
        if (k === "family") food += `<rect x="${cx - 30}" y="76" width="16" height="12" rx="3" fill="${PD}"/><circle cx="${cx + 4}" cy="82" r="7" fill="#f3d36b"/><rect x="${cx + 16}" y="76" width="14" height="10" rx="3" fill="#9fc29a"/>`;
        return `<path d="M${cx - 50} 86 h100 q-4 44 -50 46 q-46 -2 -50 -46z" fill="${i % 2 ? S : R}" ${L}/>${food}<ellipse cx="${cx}" cy="86" rx="50" ry="11" fill="none" ${L}/>
          ${i < 3 ? arrow(x + 130, 104, x + 158, 104, MUTE) : ""}
          ${T(cx, 30, u, { size: 14, w: 700, fill: i % 2 ? SD : RD })}${T(cx, 162, t, { size: 13 })}${T(cx, 182, p, { size: 12, w: 500, fill: MUTE })}`;
      }).join("")}${T(340, 210, "Jendela belajar mengunyah: usia 6–9 bulan. Naikkan tekstur bertahap.", { size: 12, w: 600, fill: RD })}`, "Tekstur MPASI naik bertahap");
    },

    // Bab 10 · isi piring MPASI
    piringMPASI: () => {
      const parts = [["Makanan pokok", "beras, kentang, ubi", "#f6e5c4", -Math.PI / 2, 0.24], ["Protein hewani", "telur, ikan, ayam, hati", PD, -Math.PI / 2 + 0.24 * 2 * Math.PI, 0.36], ["Protein nabati", "tahu, tempe, kacang", "#e9d39a", -Math.PI / 2 + 0.6 * 2 * Math.PI, 0.2], ["Lemak tambahan", "santan, minyak, keju", G, -Math.PI / 2 + 0.8 * 2 * Math.PI, 0.2]];
      const cx = 200, cy = 140, r = 96;
      const arc = (a0, f) => {
        const a1 = a0 + f * 2 * Math.PI;
        const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        return `M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 ${f > 0.5 ? 1 : 0} 1 ${x1} ${y1}z`;
      };
      return svg(680, 290, `
        <circle cx="${cx}" cy="${cy}" r="${r + 22}" fill="#fff" ${L}/><circle cx="${cx}" cy="${cy}" r="${r + 10}" fill="none" stroke="#e8e0ec" stroke-width="2"/>
        ${parts.map(([t, d, c, a0, f]) => `<path d="${arc(a0, f)}" fill="${c}" stroke="#fff" stroke-width="3"/>`).join("")}
        <circle cx="${cx}" cy="${cy}" r="30" fill="#fff" ${L}/>${heart(cx, cy - 4, 1.4, RD)}
        ${parts.map(([t, d, c], k) => {
          const y = 40 + k * 56;
          return `${card(360, y, 300, 46, "#fff", "#ece5ea", 14)}<rect x="374" y="${y + 12}" width="22" height="22" rx="6" fill="${c}" stroke="${INK}" stroke-width="1.2"/>
            ${T(408, y + 21, t + (k === 1 ? " ★ wajib" : ""), { size: 14, anchor: "start", fill: k === 1 ? "#a8483a" : INK })}${T(408, y + 38, d, { size: 12, w: 500, fill: MUTE, anchor: "start" })}`;
        }).join("")}
        ${T(510, 274, "+ sayur & buah sebagai pelengkap", { size: 12.5, w: 600, fill: SD })}`, "Isi piring MPASI lengkap");
    },

    // Bab 10 · kenalkan makanan baru: aturan 2–3 hari
    makananBaru: () => {
      const days = ["Hari 1", "Hari 2", "Hari 3", "Hari 4"];
      return svg(680, 170, `${days.map((d, k) => {
        const x = 30 + k * 160, isNew = k === 0 || k === 3;
        return `${card(x, 30, 140, 96, isNew ? "#fdf3ef" : "#f4f8fa", "none", 18)}${T(x + 70, 56, d, { size: 13, w: 700, fill: MUTE })}
          ${isNew ? `<circle cx="${x + 70}" cy="88" r="18" fill="${k ? "#9fc29a" : PD}" ${L}/>${T(x + 70, 140, k ? "bahan baru berikutnya" : "1 bahan baru, pagi/siang", { size: 11.5, w: 600, fill: RD })}`
            : `<path d="M${x + 56} 88 l9 9 l18 -20" stroke="${SD}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${T(x + 70, 140, "amati reaksinya", { size: 11.5, w: 600, fill: SD })}`}`;
      }).join("")}${T(340, 20, "Satu bahan baru → tunggu 2–3 hari → catat → bahan berikutnya", { size: 13, w: 700 })}`, "Mengenalkan makanan baru");
    },

    // Bab 12 · 4 tahap menyapih
    tahapSapih: () => {
      const st = [["Siapkan si kecil", "2–4 minggu sebelum"], ["Jangan menawarkan", "tapi jangan menolak"], ["Kurangi 1 sesi", "setiap kali"], ["Sesi tidur & malam", "paling akhir"]];
      return svg(680, 180, `${st.map(([a, b], k) => {
        const x = 14 + k * 166;
        const c = [R, "#cdb6d9", "#b49ac3", RD][k];
        return `<path d="M${x} 40 h134 l20 40 l-20 40 h-134 ${k ? "l20 -40z" : "z"}" fill="${c}" stroke="${INK}" stroke-width="1.4"/>
          ${T(x + 78, 66, "Tahap " + (k + 1), { size: 11.5, w: 700, fill: k > 1 ? "#fff" : RD })}${T(x + 76, 86, a, { size: 12.5, w: 700, fill: k > 1 ? "#fff" : INK })}${T(x + 76, 104, b, { size: 11, w: 500, fill: k > 1 ? "#fff" : "#5b5263" })}`;
      }).join("")}${T(340, 154, "Pelan-pelan, mengikuti kesiapan Bunda dan si kecil.", { size: 13, w: 600, fill: RD })}`, "Empat tahap menyapih");
    },

    // Bab 14 · screen time per usia
    layarUsia: () => {
      const rows = [["< 1 tahun", "Tidak dianjurkan sama sekali", 0, RED], ["1–2 tahun", "Sebaiknya tidak ada*", 0, PD], ["2–3 tahun", "Paling lama 1 jam/hari, didampingi", 1, GD]];
      return svg(680, 200, `
        ${T(24, 30, "Anjuran waktu layar", { size: 17, serif: true, anchor: "start" })}${T(656, 30, "TV yang menyala juga dihitung", { size: 12, w: 500, fill: MUTE, anchor: "end" })}
        ${rows.map(([u, d, f, c], k) => {
          const y = 52 + k * 46;
          return `${T(24, y + 22, u, { size: 14, anchor: "start" })}<rect x="130" y="${y + 6}" width="300" height="24" rx="12" fill="#f3eef5"/>
            ${f ? `<rect x="130" y="${y + 6}" width="${Math.max(24, 300 * f)}" height="24" rx="12" fill="${c}"/>` : `<path d="M140 ${y + 18} h280" stroke="${c}" stroke-width="2" stroke-dasharray="4 6"/>`}
            ${T(442, y + 22, d.length > 34 ? d.slice(0, 34) + "…" : d, { size: 12, w: 600, anchor: "start", fill: k < 2 ? c : INK })}`;
        }).join("")}
        ${T(130, 196, "0", { size: 11, fill: MUTE })}${T(430, 196, "1 jam", { size: 11, fill: MUTE })}${T(656, 196, "*kecuali video call keluarga, didampingi", { size: 11, w: 500, fill: MUTE, anchor: "end" })}`, "Anjuran screen time per usia");
    },

    // Bab 17 · baby blues vs depresi
    babyBlues: () => svg(680, 250, `
      ${T(24, 30, "Garis waktu setelah melahirkan", { size: 15, serif: true, anchor: "start" })}
      <path d="M40 96 H640" stroke="#e3d7ea" stroke-width="3"/>
      ${[["lahir", 40], ["hari 2–5", 90], ["2 minggu", 230], ["3 bulan", 420], ["1 tahun", 640]].map(([t, x]) => `<circle cx="${x}" cy="96" r="5" fill="${INK}"/>${T(x, 122, t, { size: 11.5, w: 600, fill: MUTE })}`).join("")}
      <rect x="90" y="56" width="140" height="26" rx="13" fill="${S}"/>${T(160, 74, "Baby blues", { size: 13, w: 700 })}
      <rect x="230" y="56" width="410" height="26" rx="13" fill="#f6cdbf"/>${T(435, 74, "Lebih dari 2 minggu? Bisa depresi pascamelahirkan", { size: 12.5, w: 700, fill: "#8a3b2e" })}
      ${card(16, 140, 316, 100, "#f4f8fa", "none", 18)}${card(348, 140, 316, 100, "#fdf3ef", "none", 18)}
      ${T(174, 166, "Baby blues", { size: 15, w: 700, fill: SD })}${TL(174, 188, ["mudah menangis, sensitif, cemas,", "masih ada saat bahagia · membaik sendiri", "→ istirahat & dukungan keluarga"], { size: 12, w: 500, fill: "#5b5263", lh: 17 })}
      ${T(506, 166, "Depresi pascamelahirkan", { size: 15, w: 700, fill: RED })}${TL(506, 188, ["sedih dalam hampir setiap hari, kosong,", "mengganggu kegiatan sehari-hari", "→ bantuan tenaga kesehatan"], { size: 12, w: 500, fill: "#5b5263", lh: 17 })}`, "Baby blues atau depresi pascamelahirkan"),

    // Bab 18 · lingkaran dukungan
    lingkaranDukungan: () => {
      const rings = [["Tenaga kesehatan", "#eef3f6"], ["Komunitas", "#e3edf2"], ["Teman", "#f3ecf6"], ["Keluarga", "#e6d9ee"], ["Ayah", "#d9c6e3"]];
      const cx = 220, cy = 160;
      return svg(680, 320, `
        ${rings.map(([t, c], k) => `<circle cx="${cx}" cy="${cy}" r="${150 - k * 27}" fill="${c}" stroke="#fff" stroke-width="2"/>`).join("")}
        <circle cx="${cx}" cy="${cy}" r="21" fill="${RD}"/>${T(cx, cy + 4, "Bunda", { size: 10.5, w: 700, fill: "#fff" })}
        ${rings.map(([t], k) => T(cx, cy - (150 - k * 27) + 15, t, { size: 11.5, w: 700, fill: k > 2 ? "#5d4470" : "#5b6f7c" })).join("")}
        ${[["Ayah", "teman berbagi tugas, perasaan, keputusan"], ["Keluarga", "bantuan saat butuh istirahat atau mendadak"], ["Teman", "tempat bercerita tanpa dihakimi"], ["Komunitas", "informasi & “aku tidak sendirian”"], ["Tenaga kesehatan", "jawaban tepat soal kesehatan"]]
          .map(([t, d], k) => `${T(410, 62 + k * 52, t, { size: 14, w: 700, anchor: "start", fill: RD })}${T(410, 80 + k * 52, d, { size: 12, w: 500, anchor: "start", fill: "#5b5263" })}`).join("")}`, "Lingkaran dukungan Bunda");
    },
  };

  /* =====================================================================
     IKON LANGKAH (64×64)
     ===================================================================== */
  const ic = (body) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
  const face = (x, y, r = 11, awake) => babyHead(x, y, r, awake);
  const hand = (x, y, rot = 0, fill = SK) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-8 10 v-14 q0 -4 3 -4 q3 0 3 4 v-6 q0 -4 3 -4 q3 0 3 4 v6 q0 -3 3 -3 q3 0 3 3 v10 q0 10 -9 10 q-9 0 -11 -6z" fill="${fill}" ${L} stroke-width="2"/></g>`;
  const ICONS = {
    wash: () => ic(`${hand(26, 34, -10)}${hand(40, 34, 10)}<circle cx="18" cy="14" r="5" fill="#fff" ${L} stroke-width="1.8"/><circle cx="30" cy="9" r="3.5" fill="#fff" ${L} stroke-width="1.6"/><circle cx="46" cy="14" r="4" fill="#fff" ${L} stroke-width="1.6"/><path d="M14 56 q18 -6 36 0" stroke="${S}" stroke-width="4" stroke-linecap="round" fill="none"/>`),
    eye: () => ic(`${face(30, 32, 18)}<ellipse cx="50" cy="20" rx="8" ry="6" fill="#fff" ${L} stroke-width="1.8"/>${arrow(46, 26, 36, 30, SD)}`),
    face: () => ic(`${face(32, 32, 20, true)}<path d="M12 50 q8 -6 14 0" stroke="${S}" stroke-width="4" stroke-linecap="round" fill="none"/>`),
    cordcare: () => ic(`<circle cx="32" cy="34" r="22" fill="${SK}" ${L}/><path d="M32 34 q-1 -10 8 -14" stroke="#d8a888" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="32" cy="35" r="4" fill="#d8a888" ${L} stroke-width="1.8"/>`),
    soap: () => ic(`<rect x="14" y="28" width="36" height="22" rx="8" fill="${R}" ${L}/><circle cx="22" cy="20" r="5" fill="#fff" ${L} stroke-width="1.6"/><circle cx="34" cy="14" r="6" fill="#fff" ${L} stroke-width="1.6"/><circle cx="46" cy="21" r="4" fill="#fff" ${L} stroke-width="1.6"/>`),
    towel: () => ic(`<path d="M12 18 h40 v30 q-20 8 -40 0z" fill="${S}" ${L}/>${face(32, 30, 10)}<path d="M12 42 q20 8 40 0" ${LN}/>`),
    dress: () => ic(`<path d="M22 12 l-12 8 l5 10 l6 -3 v24 h22 v-24 l6 3 l5 -10 l-12 -8 q-5 6 -10 6 q-5 0 -10 -6z" fill="${R}" ${L}/>${heart(32, 34, .8, "#fff")}`),
    sit: () => ic(`<path d="M18 54 v-22 q0 -6 6 -6 h18" ${LN}/><path d="M14 54 h36" ${LN}/><circle cx="32" cy="14" r="7" fill="${SK}" ${L}/><path d="M24 50 v-18 q0 -6 8 -6 q8 0 8 6 v10 h10 v8" fill="${RD}" ${L}/>`),
    belly: () => ic(`<path d="M10 54 q2 -26 20 -28 q6 0 6 6 v22z" fill="${RD}" ${L}/><circle cx="24" cy="16" r="8" fill="${SK}" ${L}/><rect x="34" y="30" width="22" height="14" rx="7" fill="${S}" ${L}/><circle cx="38" cy="26" r="6" fill="${SK}" ${L} stroke-width="1.8"/>${heart(46, 52, .7)}`),
    nose: () => ic(`${face(28, 32, 18, true)}<path d="M44 30 h12" stroke="${RD}" stroke-width="2.4" stroke-dasharray="2 4" stroke-linecap="round"/><circle cx="56" cy="30" r="3" fill="${PD}"/>`),
    mouth: () => ic(`${face(32, 28, 20, true)}<ellipse cx="32" cy="38" rx="8" ry="7" fill="${RD}" ${L} stroke-width="1.8"/>`),
    bring: () => ic(`<rect x="8" y="26" width="24" height="14" rx="7" fill="${S}" ${L}/>${face(10, 33, 7)}${arrow(34, 33, 48, 33, RD)}<path d="M54 18 a10 14 0 0 1 0 30" fill="${R}" ${L}/>`),
    back: () => ic(`<rect x="8" y="40" width="48" height="8" rx="3" fill="${B}" ${L} stroke-width="1.8"/><rect x="18" y="28" width="30" height="12" rx="6" fill="${S}" ${L}/>${face(16, 31, 8)}<path d="M42 14 l-4 8 M48 16 l-6 6" stroke="${SD}" stroke-width="2" stroke-linecap="round"/>`),
    mattress: () => ic(`<rect x="8" y="30" width="48" height="14" rx="4" fill="#fff" ${L}/><path d="M8 37 h48" stroke="${S}" stroke-width="2"/><path d="M12 22 h40" stroke="${SD}" stroke-width="2" stroke-dasharray="3 3"/>${T(32, 58, "datar", { size: 10, fill: SD })}`),
    empty: () => ic(`<rect x="8" y="22" width="48" height="26" rx="4" fill="#fff" ${L}/><rect x="14" y="30" width="18" height="10" rx="5" fill="${G}" ${L} stroke-width="1.6"/><path d="M10 52 l44 -34" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>`),
    room: () => ic(`<rect x="6" y="34" width="28" height="14" rx="3" fill="${R}" ${L}/><rect x="40" y="30" width="18" height="18" rx="2" fill="#fff" ${L}/><path d="M40 30 v-6 M58 30 v-6 M44 30 v18 M48 30 v18 M52 30 v18" ${LN} stroke-width="1.4"/>${heart(32, 18, .8)}`),
    cool: () => ic(`<rect x="26" y="8" width="12" height="36" rx="6" fill="#fff" ${L}/><circle cx="32" cy="48" r="9" fill="${S}" ${L}/><rect x="30" y="26" width="4" height="18" fill="${S}"/><path d="M46 18 h10 M46 26 h8" stroke="${SD}" stroke-width="2" stroke-linecap="round"/>`),
    unswaddle: () => ic(`<path d="M14 26 q-4 24 18 28 q22 -4 18 -28 q-6 -12 -18 -12 q-12 0 -18 12z" fill="${R}" ${L}/>${face(32, 24, 9)}<path d="M8 40 l10 -4 M56 40 l-10 -4" stroke="${PD}" stroke-width="2.4" stroke-linecap="round"/>`),
    nosmoke: () => ic(`<rect x="12" y="30" width="36" height="8" rx="2" fill="#fff" ${L}/><rect x="40" y="30" width="8" height="8" fill="${PD}"/><path d="M52 28 q4 -6 0 -12" ${LN} stroke-width="1.8"/><circle cx="32" cy="34" r="24" fill="none" stroke="${RED}" stroke-width="3"/><path d="M15 17 l34 34" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>`),
    move: () => ic(`<path d="M8 22 q10 16 20 0" fill="${G}" ${L}/>${face(18, 16, 6)}${arrow(30, 30, 40, 40, RD)}<rect x="34" y="44" width="24" height="8" rx="3" fill="#fff" ${L}/>`),
    crib: () => ic(`<rect x="8" y="24" width="48" height="24" rx="3" fill="#fff" ${L}/><path d="M16 24 v24 M24 24 v24 M32 24 v24 M40 24 v24 M48 24 v24" ${LN} stroke-width="1.4"/><path d="M8 18 v36 M56 18 v36" ${LN} stroke-width="3"/>`),
    door: () => ic(`<rect x="14" y="8" width="26" height="48" rx="2" fill="${S}" ${L}/><circle cx="34" cy="34" r="2" fill="${INK}"/>${arrow(42, 32, 58, 32, RD)}${T(48, 58, "10–15'", { size: 9, fill: MUTE })}`),
    breathe: () => ic(`<circle cx="32" cy="30" r="14" fill="${SK}" ${L}/><path d="M26 28 q2 2 4 0 M34 28 q2 2 4 0" ${LN} stroke-width="1.6"/><path d="M8 50 q12 -8 24 0 t24 0" stroke="${S}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M10 18 q-4 -6 2 -10 M54 18 q4 -6 -2 -10" ${LN} stroke-width="1.8"/>`),
    phone: () => ic(`<rect x="20" y="8" width="24" height="46" rx="5" fill="#fff" ${L}/><rect x="24" y="14" width="16" height="30" rx="2" fill="${B}"/><path d="M48 18 q6 6 0 14 M53 14 q10 10 0 22" ${LN} stroke-width="1.8" stroke="${SD}"/>`),
    hugheart: () => ic(`${heart(32, 30, 2.6, RD)}${heart(32, 28, 1.2, "#fff")}`),
    clock: () => ic(`<circle cx="32" cy="34" r="22" fill="#fff" ${L}/><path d="M32 20 v14 l9 6" ${LN}/><path d="M22 10 l-6 -4 M42 10 l6 -4" ${LN} stroke-width="2.6"/>`),
    side: () => ic(`<rect x="6" y="44" width="52" height="8" rx="3" fill="${B}" ${L} stroke-width="1.8"/><path d="M22 44 q-2 -14 12 -16 q14 0 18 16z" fill="${S}" ${L}/>${face(16, 34, 8)}`),
    nomouth: () => ic(`${face(28, 30, 16)}<rect x="40" y="36" width="18" height="5" rx="2" fill="#fff" ${L} stroke-width="1.6"/>${cross(50, 18)}`),
    nodrink: () => ic(`<path d="M18 16 h22 l-3 36 h-16z" fill="#fff" ${L}/><path d="M20 30 h18 l-2 20 h-14z" fill="${S}"/>${cross(48, 16)}`),
    hospital: () => ic(`<rect x="10" y="16" width="44" height="38" rx="4" fill="#fff" ${L}/><path d="M28 26 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 v-8 h8z" fill="${RED}"/>${T(32, 12, "IGD", { size: 10, w: 800, fill: RED })}`),
    oralit: () => ic(`<path d="M16 16 h24 l-3 38 h-18z" fill="#fff" ${L}/><path d="M18 30 h20 l-2 22 h-16z" fill="#bcdbe6"/><path d="M44 44 q4 -10 10 -14" ${LN}/><ellipse cx="50" cy="26" rx="4" ry="6" fill="${G}" ${L} stroke-width="1.6"/>`),
    zinc: () => ic(`<rect x="10" y="18" width="34" height="34" rx="6" fill="#fff" ${L}/>${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<circle cx="${18 + c * 9}" cy="${26 + r * 9}" r="3" fill="${r * 3 + c < 7 ? S : "#fff"}" stroke="${INK}" stroke-width="1"/>`).join("")).join("")}${T(52, 30, "10", { size: 13, fill: RD, serif: true })}${T(52, 44, "hari", { size: 9, fill: MUTE })}`),
    breastfeed: () => ic(`<path d="M14 54 q2 -24 18 -26 q6 0 6 6 v20z" fill="${RD}" ${L}/><circle cx="24" cy="16" r="8" fill="${SK}" ${L}/><rect x="30" y="34" width="24" height="12" rx="6" fill="${S}" ${L}/>${face(34, 32, 6)}${heart(50, 18, .8, PD)}`),
    rx: () => ic(`<rect x="14" y="8" width="36" height="48" rx="4" fill="#fff" ${L}/>${T(26, 28, "Rx", { size: 14, fill: RD, serif: true })}<path d="M22 36 h20 M22 44 h14" ${LN} stroke-width="1.8"/>`),
    nurse: () => ic(`<circle cx="32" cy="20" r="10" fill="${SK}" ${L}/><path d="M22 14 h20 v-6 h-20z" fill="#fff" ${L} stroke-width="1.6"/><path d="M14 56 q2 -22 18 -24 q16 2 18 24z" fill="${S}" ${L}/><path d="M28 44 h8 M32 40 v8" stroke="${RED}" stroke-width="2.4" stroke-linecap="round"/>`),
    breastmilk: () => ic(`<path d="M32 10 q14 16 10 28 a11 11 0 0 1 -20 0 q-4 -12 10 -28z" fill="#fff6e3" ${L}/>${T(32, 58, "6 bln", { size: 10, fill: RD })}`),
    egg: () => ic(`<ellipse cx="26" cy="34" rx="14" ry="18" fill="#fff" ${L}/><circle cx="26" cy="38" r="6" fill="#f3c74d" ${L} stroke-width="1.4"/><path d="M38 44 q8 -10 18 -6 l4 -4 v12 l-4 -4 q-10 4 -18 2z" fill="${S}" ${L} stroke-width="1.8"/>`),
    scale: () => ic(`<path d="M10 44 h44 l-4 10 h-36z" fill="${S}" ${L}/><path d="M12 44 q20 -22 40 0" fill="#fff" ${L}/>${face(32, 34, 7)}<path d="M32 16 v8" ${LN}/>`),
    shield: () => ic(`<path d="M32 8 l18 7 v14 q0 16 -18 26 q-18 -10 -18 -26 v-14z" fill="${S}" ${L}/><path d="M24 32 l6 6 l11 -12" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
    vitamin: () => ic(`<g transform="rotate(-35 32 32)"><rect x="14" y="24" width="36" height="16" rx="8" fill="${G}" ${L}/><path d="M32 24 v16" ${LN}/><rect x="32" y="24" width="18" height="16" rx="8" fill="#e9b44c"/><rect x="14" y="24" width="36" height="16" rx="8" fill="none" ${L}/></g>`),
    forearm: () => ic(`<path d="M6 44 q26 8 52 -4" stroke="${SK}" stroke-width="10" stroke-linecap="round" fill="none"/><rect x="18" y="28" width="26" height="12" rx="6" fill="${S}" ${L}/>${face(14, 38, 7)}`),
    backblow: () => ic(`<rect x="10" y="34" width="34" height="14" rx="7" fill="${S}" ${L}/>${face(8, 44, 7)}${hand(36, 16, 160)}${arrow(36, 6, 30, 26, RED)}${T(54, 58, "5×", { size: 12, fill: RED })}`),
    flip: () => ic(`<path d="M16 28 a16 16 0 0 1 30 -6" ${LN} stroke="${SD}"/>${arrow(44, 14, 46, 22, SD)}<path d="M48 36 a16 16 0 0 1 -30 6" ${LN} stroke="${RD}"/>${arrow(20, 50, 18, 42, RD)}`),
    chest: () => ic(`<rect x="12" y="32" width="36" height="14" rx="7" fill="${R}" ${L}/>${face(10, 40, 7, true)}<path d="M30 14 v16 M36 14 v16" stroke="${SK}" stroke-width="5" stroke-linecap="round"/>${T(54, 58, "5×", { size: 12, fill: RED })}`),
    repeat: () => ic(`<path d="M16 32 a16 16 0 0 1 28 -10" ${LN} stroke="${RD}"/>${arrow(40, 16, 44, 22, RD)}<path d="M48 32 a16 16 0 0 1 -28 10" ${LN} stroke="${SD}"/>${arrow(24, 48, 20, 42, SD)}${T(32, 37, "5+5", { size: 10, fill: INK })}`),
    abdo: () => ic(`<path d="M22 12 q-4 24 2 44 h14 q4 -20 0 -44z" fill="${G}" ${L}/><circle cx="30" cy="8" r="6" fill="${SK}" ${L} stroke-width="1.8"/><circle cx="32" cy="36" r="6" fill="${SK}" ${L} stroke-width="1.8"/>${arrow(52, 46, 38, 36, RED)}${T(54, 58, "5×", { size: 12, fill: RED })}`),
    cook: () => ic(`<path d="M12 30 h40 v14 q0 10 -10 10 h-20 q-10 0 -10 -10z" fill="${S}" ${L}/><path d="M8 30 h48" ${LN}/><path d="M24 22 q-4 -6 0 -12 M34 22 q-4 -6 0 -12" ${LN} stroke-width="1.8" stroke="${PD}"/>`),
    board: () => ic(`<rect x="6" y="22" width="24" height="30" rx="4" fill="${P}" ${L}/><rect x="34" y="22" width="24" height="30" rx="4" fill="${S}" ${L}/>${T(18, 18, "mentah", { size: 8, fill: MUTE })}${T(46, 18, "matang", { size: 8, fill: MUTE })}`),
    serve: () => ic(`<path d="M12 36 h40 q-2 16 -20 16 q-18 0 -20 -16z" fill="${R}" ${L}/><path d="M24 28 q-4 -6 0 -12 M36 28 q-4 -6 0 -12" ${LN} stroke-width="1.8"/>${T(50, 18, "1–2 j", { size: 9, fill: RD })}`),
    water: () => ic(`<path d="M32 8 q16 18 12 30 a12 12 0 0 1 -24 0 q-4 -12 12 -30z" fill="#bcdbe6" ${L}/><path d="M26 38 q2 6 8 6" ${LN} stroke-width="1.6" stroke="#fff"/>`),
    one: () => ic(`<circle cx="32" cy="32" r="20" fill="${PD}" ${L}/>${T(32, 39, "1", { size: 20, fill: "#fff", serif: true })}`),
    sun: () => ic(`<circle cx="32" cy="32" r="12" fill="${G}" ${L}/><path d="M32 8 v6 M32 50 v6 M8 32 h6 M50 32 h6 M15 15 l4 4 M45 45 l4 4 M49 15 l-4 4 M19 45 l-4 4" ${LN} stroke-width="2"/>`),
    spoon: () => ic(`<g transform="rotate(-35 32 32)"><ellipse cx="32" cy="16" rx="8" ry="10" fill="#fff" ${L}/><path d="M32 26 v30" ${LN} stroke-width="4"/></g>${T(50, 56, "1–2", { size: 10, fill: RD })}`),
    wait: () => ic(`<rect x="8" y="14" width="48" height="40" rx="5" fill="#fff" ${L}/><path d="M8 24 h48" ${LN}/>${T(32, 46, "2–3", { size: 15, fill: RD, serif: true })}`),
    note: () => ic(`<rect x="14" y="8" width="34" height="48" rx="4" fill="#fff" ${L}/><path d="M20 20 h22 M20 30 h22 M20 40 h14" ${LN} stroke-width="1.8"/><g transform="rotate(30 48 40)"><rect x="44" y="22" width="7" height="28" rx="2" fill="${RD}" ${L} stroke-width="1.6"/></g>`),
    calendar: () => ic(`<rect x="8" y="12" width="48" height="42" rx="5" fill="#fff" ${L}/><path d="M8 24 h48" ${LN}/><path d="M18 8 v8 M46 8 v8" ${LN}/>${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<circle cx="${17 + c * 10}" cy="${32 + r * 8}" r="2.2" fill="${r === 1 && c === 2 ? RD : "#d6cfdb"}"/>`).join("")).join("")}`),
    table: () => ic(`<path d="M8 32 h48" ${LN} stroke-width="3"/><path d="M14 32 v20 M50 32 v20" ${LN}/>${face(22, 20, 7, true)}${face(42, 20, 7, true)}`),
    small: () => ic(`<ellipse cx="32" cy="40" rx="22" ry="8" fill="#fff" ${L}/><circle cx="32" cy="36" r="6" fill="${PD}" ${L} stroke-width="1.6"/>`),
    rice: () => ic(`<path d="M12 30 h40 q-2 20 -20 22 q-18 -2 -20 -22z" fill="${S}" ${L}/><path d="M14 30 q18 -14 36 0" fill="#f6e5c4" ${L} stroke-width="1.6"/>`),
    neutral: () => ic(`<circle cx="32" cy="32" r="20" fill="${SK}" ${L}/><path d="M24 28 h4 M36 28 h4 M26 40 h12" ${LN} stroke-width="2"/>`),
    nogift: () => ic(`<rect x="14" y="26" width="30" height="24" rx="3" fill="${G}" ${L}/><path d="M29 26 v24 M14 34 h30" ${LN} stroke-width="1.8"/>${cross(48, 18)}`),
    praise: () => ic(`${heart(32, 30, 2.2, PD)}<path d="M12 14 l3 -6 M52 14 l-3 -6 M32 8 v-4" ${LN} stroke-width="2"/>`),
    play: () => ic(`<rect x="8" y="30" width="20" height="20" rx="3" fill="${R}" ${L}/><rect x="30" y="30" width="20" height="20" rx="3" fill="${S}" ${L}/><rect x="19" y="10" width="20" height="20" rx="3" fill="${G}" ${L}/>`),
    routine: () => ic(`<circle cx="32" cy="32" r="22" fill="#fff" ${L}/><path d="M32 18 v14 h10" ${LN}/>${heart(48, 50, .7)}`),
    smile: () => ic(`<circle cx="32" cy="32" r="20" fill="${G}" ${L}/><circle cx="25" cy="28" r="2" fill="${INK}"/><circle cx="39" cy="28" r="2" fill="${INK}"/><path d="M24 38 q8 8 16 0" ${LN}/>`),
    look: () => ic(`<ellipse cx="32" cy="32" rx="22" ry="13" fill="#fff" ${L}/><circle cx="32" cy="32" r="7" fill="${RD}"/><circle cx="34" cy="30" r="2" fill="#fff"/>`),
    stairs: () => ic(`<path d="M8 54 h12 v-10 h12 v-10 h12 v-10 h12" fill="none" ${L}/>${arrow(14, 36, 46, 12, RD)}`),
    noscreen: () => ic(`<rect x="20" y="10" width="24" height="44" rx="5" fill="#fff" ${L}/><circle cx="32" cy="32" r="22" fill="none" stroke="${RED}" stroke-width="3"/><path d="M16 16 l32 32" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>`),
    family: () => ic(`<circle cx="20" cy="22" r="7" fill="${SK}" ${L}/><circle cx="44" cy="22" r="7" fill="${SK}" ${L}/><circle cx="32" cy="36" r="5" fill="${SK}" ${L}/><path d="M8 54 q2 -18 12 -20 q10 2 12 20 M32 54 q2 -18 12 -20 q10 2 12 20" fill="${R}" ${L} stroke-width="2"/>`),
    down: () => ic(`<rect x="10" y="12" width="12" height="40" rx="3" fill="${R}" ${L}/><rect x="26" y="24" width="12" height="28" rx="3" fill="${R}" ${L}/><rect x="42" y="38" width="12" height="14" rx="3" fill="${R}" ${L}/>`),
    zone: () => ic(`<rect x="8" y="14" width="48" height="38" rx="5" fill="#fff" ${L}/>${T(32, 38, "0", { size: 18, fill: RD, serif: true })}<rect x="40" y="6" width="14" height="10" rx="2" fill="${S}" ${L} stroke-width="1.6"/>`),
    hide: () => ic(`<rect x="8" y="28" width="48" height="26" rx="3" fill="${G}" ${L}/><path d="M8 36 h48" ${LN}/><rect x="26" y="12" width="12" height="20" rx="3" fill="#fff" ${L} stroke-width="1.8"/>${arrow(32, 8, 32, 24, RD)}`),
    calm: () => ic(`<circle cx="32" cy="30" r="18" fill="${SK}" ${L}/><path d="M24 28 q3 3 6 0 M34 28 q3 3 6 0" ${LN} stroke-width="1.8"/><path d="M26 38 q6 4 12 0" ${LN} stroke-width="1.8"/><path d="M8 54 h48" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`),
    safe: () => ic(`<path d="M32 8 l18 7 v14 q0 16 -18 26 q-18 -10 -18 -26 v-14z" fill="${R}" ${L}/>${heart(32, 30, 1.1, "#fff")}`),
    talk: () => ic(`<path d="M8 14 h36 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-20 l-8 8 v-8 h-8 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6z" fill="${S}" ${L}/>${T(26, 31, "“…”", { size: 12, fill: INK })}`),
    near: () => ic(`${face(20, 36, 10)}<circle cx="44" cy="26" r="9" fill="${SK}" ${L}/><path d="M34 56 q2 -16 10 -18 q8 2 10 18z" fill="${RD}" ${L}/>${heart(32, 16, .8, PD)}`),
    hold: () => ic(`<path d="M10 30 h22" stroke="${RD}" stroke-width="5" stroke-linecap="round"/><path d="M42 18 v26" stroke="${RD}" stroke-width="5" stroke-linecap="round"/><path d="M34 30 h16" stroke="${RD}" stroke-width="5" stroke-linecap="round"/>${T(32, 58, "tetap", { size: 10, fill: RD })}`),
    distract: () => ic(`<circle cx="20" cy="38" r="10" fill="${G}" ${L}/>${arrow(32, 30, 48, 18, SD)}<circle cx="52" cy="14" r="6" fill="${S}" ${L} stroke-width="1.8"/>`),
    words: () => ic(`<path d="M8 14 h40 a6 6 0 0 1 6 6 v14 a6 6 0 0 1 -6 6 h-22 l-8 8 v-8 h-10 a6 6 0 0 1 -6 -6 v-14 a6 6 0 0 1 6 -6z" fill="${G}" ${L}/>${T(30, 32, "pipis", { size: 11, fill: INK })}`),
    potty: () => ic(`<path d="M14 30 h36 q-2 18 -18 20 q-16 -2 -18 -20z" fill="${R}" ${L}/><ellipse cx="32" cy="30" rx="18" ry="5" fill="#fff" ${L}/><path d="M46 22 q6 0 6 8" ${LN}/>`),
    pants: () => ic(`<path d="M12 18 h40 v10 l-6 22 h-10 l-4 -14 l-4 14 h-10 l-6 -22z" fill="${S}" ${L}/>${heart(32, 26, .7, "#fff")}`),
    quick: () => ic(`<circle cx="32" cy="32" r="20" fill="#fff" ${L}/><path d="M34 14 l-10 20 h10 l-4 16 l12 -22 h-10z" fill="${G}" ${L} stroke-width="1.8"/>`),
    clean: () => ic(`<path d="M14 30 h36 v18 q0 6 -6 6 h-24 q-6 0 -6 -6z" fill="${S}" ${L}/><path d="M24 22 q8 -14 16 0" ${LN}/>${drop1(46, 14)}`),
    moon: () => ic(`<path d="M36 10 a22 22 0 1 0 16 36 a18 18 0 1 1 -16 -36z" fill="${G}" ${L}/>`),
    list: () => ic(`<rect x="14" y="8" width="36" height="48" rx="4" fill="#fff" ${L}/>${[0, 1, 2, 3].map((r) => `<circle cx="22" cy="${20 + r * 10}" r="2.5" fill="${RD}"/><path d="M28 ${20 + r * 10} h16" ${LN} stroke-width="1.6"/>`).join("")}`),
    split: () => ic(`<circle cx="32" cy="32" r="20" fill="${R}" ${L}/><path d="M32 12 v40" ${LN}/><path d="M32 12 a20 20 0 0 1 0 40z" fill="${S}" ${L}/>`),
    whole: () => ic(`<rect x="10" y="20" width="44" height="28" rx="5" fill="${G}" ${L}/>${check(32, 34)}`),
    respect: () => ic(`${heart(22, 30, 1.4, RD)}${heart(42, 30, 1.4, SD)}`),
    review: () => ic(`<rect x="8" y="12" width="48" height="42" rx="5" fill="#fff" ${L}/><path d="M8 24 h48" ${LN}/><path d="M38 40 a8 8 0 1 1 -2 -6" ${LN} stroke="${RD}"/>${arrow(36, 30, 38, 34, RD)}`),
    age: () => ic(`<rect x="8" y="12" width="48" height="42" rx="5" fill="#fff" ${L}/><path d="M8 24 h48" ${LN}/>${face(32, 40, 9, true)}`),
    book: () => ic(`<path d="M8 16 q12 -4 24 2 v36 q-12 -6 -24 -2z" fill="${R}" ${L}/><path d="M56 16 q-12 -4 -24 2 v36 q12 -6 24 -2z" fill="${S}" ${L}/>`),
    tools: () => ic(`<rect x="12" y="10" width="40" height="46" rx="5" fill="#fff" ${L}/><rect x="24" y="6" width="16" height="8" rx="3" fill="${R}" ${L} stroke-width="1.6"/>${check(24, 28)}<path d="M38 28 h8 M20 44 h24" ${LN} stroke-width="1.8"/>`),
    again: () => ic(`${face(22, 30, 10, true)}${arrow(36, 30, 50, 30, RD)}<circle cx="52" cy="30" r="4" fill="${RD}"/>${T(32, 56, "+1 tahap", { size: 9, fill: MUTE })}`),
  };
  function drop1(x, y) { return `<path d="M${x} ${y - 6} q6 8 3 12 a4 4 0 0 1 -6 0 q-3 -4 3 -12z" fill="#bcdbe6" stroke="${INK}" stroke-width="1.4"/>`; }

  const names = Object.keys(F), icons = Object.keys(ICONS);
  window.INFO = {
    render: (name) => (F[name] ? F[name]() : ""),
    icon: (name) => (ICONS[name] ? ICONS[name]() : ""),
    names,
    icons,
    // dipakai file infografis tambahan (mis. infographics-ayah.js untuk minibook)
    add: (f = {}, i = {}) => { Object.assign(F, f); Object.assign(ICONS, i); names.push(...Object.keys(f)); icons.push(...Object.keys(i)); },
    helpers: { T, TL, svg, heart, arrow, check, cross, card, babyHead, esc, SANS, SERIF },
  };
})();
