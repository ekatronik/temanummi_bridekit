/* Infografis & ikon langkah — minibook Ayah Siaga (palet "Zaitun & Kayu").
 * Ditambahkan ke window.INFO lewat INFO.add(), jadi dipasang di content/tata-letak.js
 * persis seperti infografis Mom & Baby Kit (kolom `info` di spots, ikon di `flows`).
 * Semua angka & label diambil dari ../ayahsiaga/naskah/ayah-siaga.md; bila naskah berubah, sesuaikan di sini.
 */
(function () {
  "use strict";
  if (!window.INFO || !window.INFO.add) return;
  const { T, TL, svg, arrow, check, cross, card, babyHead } = window.INFO.helpers;
  // palet Zaitun & Kayu
  const INK = "#2f3a30", MUTE = "#848a80", SUB = "#5a6157";
  const OL = "#5a7a62", OLD = "#36503f", OLS = "#dfe8da", OLL = "#eef3ea";
  const KY = "#b07a4a", KYS = "#f3e4d3", LIN = "#f7f2e9", LINE = "#e3e0d6";
  const BL = "#6f93a8", BLS = "#e3edf2";
  const RED = "#b5523b", REDS = "#f7e3dc", YEL = "#d9a441", YELS = "#f8ecd0";
  const SK = "#f2d6bf";
  const L = `stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"`;
  const LN = `${L} fill="none"`;
  const t = (x, y, s, o = {}) => T(x, y, s, { fill: INK, ...o });

  // ---------- gambar kecil ----------
  const bagIcon = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-14 -16 q0 -12 14 -12 q14 0 14 12" ${LN}/>
    <rect x="-26" y="-16" width="52" height="40" rx="9" fill="${c}" ${L}/>
    <path d="M-26 -2 h52" ${LN} stroke-width="1.8"/><rect x="-6" y="-6" width="12" height="8" rx="2" fill="#fff" ${L} stroke-width="1.6"/></g>`;
  const house = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-28 0 l28 -24 l28 24" fill="none" ${L}/>
    <rect x="-22" y="-2" width="44" height="32" rx="3" fill="${KYS}" ${L}/><rect x="-6" y="10" width="12" height="20" rx="2" fill="${KY}" ${L} stroke-width="1.8"/></g>`;
  const hospital = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-30" y="-30" width="60" height="62" rx="5" fill="#fff" ${L}/>
    <rect x="-9" y="-22" width="18" height="18" rx="3" fill="${REDS}"/><path d="M0 -19 v12 M-6 -13 h12" stroke="${RED}" stroke-width="3.4" stroke-linecap="round"/>
    <rect x="-20" y="4" width="12" height="9" rx="2" fill="${BLS}" ${L} stroke-width="1.4"/><rect x="8" y="4" width="12" height="9" rx="2" fill="${BLS}" ${L} stroke-width="1.4"/>
    <rect x="-8" y="16" width="16" height="16" rx="2" fill="${OL}" ${L} stroke-width="1.6"/></g>`;
  const lamp = (x, y, c, on = true) => `<circle cx="${x}" cy="${y}" r="16" fill="${on ? c : "#e6e3dc"}" stroke="${INK}" stroke-width="2"/>${on ? `<circle cx="${x - 5}" cy="${y - 5}" r="4" fill="#fff" opacity=".55"/>` : ""}`;
  const dad = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-22 40 q2 -26 22 -28 q20 2 22 28z" fill="${OL}" ${L}/><circle cx="0" cy="-2" r="15" fill="${SK}" ${L}/>
    <path d="M-15 -6 q2 -14 15 -14 q13 0 15 14 q-6 -6 -15 -6 q-9 0 -15 6z" fill="${INK}"/>
    <path d="M-6 0 h0.1 M6 0 h0.1" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M-5 6 q5 4 10 0" ${LN} stroke-width="1.8"/></g>`;
  const wrapLines = (s, max) => {
    const out = [];
    let cur = "";
    for (const w of String(s).split(" ")) {
      if ((cur + " " + w).trim().length > max && cur) { out.push(cur); cur = w; } else cur = (cur + " " + w).trim();
    }
    if (cur) out.push(cur);
    return out;
  };

  const F = {
    /* ---------- Pembuka ---------- */
    // Jadwal membaca: tahap → bagian yang dibaca
    petaBacaAyah: () => {
      const st = [["Hamil 8–9 bulan", ["Pembuka", "1", "2", "3"]], ["0–6 minggu", ["2", "3", "4"]], ["1–3 bulan", ["4", "5", "7"]], ["3–12 bulan", ["6", "7", "Penutup"]]];
      return svg(680, 230, `
        <path d="M60 92 H620" stroke="${OLS}" stroke-width="10" stroke-linecap="round"/>
        ${st.map(([when, b], k) => {
          const x = [112, 272, 424, 570][k];
          const chips = b.map((n, j) => {
            const w = n.length > 2 ? 64 : 30, y = 124 + j * 0;
            return { n, w };
          });
          const total = chips.reduce((a, c) => a + c.w, 0) + (chips.length - 1) * 6;
          let cx = x - total / 2;
          const chipSvg = chips.map(({ n, w }) => {
            const g = `<rect x="${cx}" y="116" width="${w}" height="26" rx="13" fill="${n.length > 2 ? KYS : "#fff"}" stroke="${n.length > 2 ? KY : OL}" stroke-width="1.6"/>${t(cx + w / 2, 134, n, { size: 12.5, fill: n.length > 2 ? KY : OLD })}`;
            cx += w + 6;
            return g;
          }).join("");
          return `<circle cx="${x}" cy="92" r="14" fill="${k ? OL : KY}" stroke="#fff" stroke-width="4"/>
            ${t(x, 62, when, { size: 14.5, serif: true, fill: OLD })}${chipSvg}`;
        }).join("")}
        ${t(36, 34, "Jadwal membaca", { size: 17, serif: true, anchor: "start" })}${t(644, 34, "angka = nomor bagian", { size: 12, w: 500, fill: MUTE, anchor: "end" })}
        ${card(120, 170, 440, 44, LIN, LINE, 22)}${t(340, 197, "Kapan saja: Bagian 4, bila istri atau Ayah sedang tidak baik-baik saja", { size: 12.5, w: 600, fill: SUB })}`,
      "Jadwal membaca Ayah Siaga");
    },

    /* ---------- Bagian 1 ---------- */
    // 1.1 tiga tas
    tigaTas: () => {
      const cols = [
        ["Tas istri", OLS, OL, ["Baju berkancing depan", "Bra menyusui", "Pembalut nifas", "Kain sarung atau jarik", "Perlengkapan mandi, sandal", "Jilbab instan, kaus kaki"]],
        ["Tas si kecil", BLS, BL, ["Baju bayi 3–4 stel", "Popok bayi baru lahir", "Bedong atau selimut tipis", "Topi dan sarung tangan", "Kaus kaki bayi", "Baju untuk pulang"]],
        ["Tas Ayah", KYS, KY, ["Pengisi daya, power bank", "Uang tunai, dompet digital", "Baju ganti, alat mandi", "Air minum dan camilan", "Sajadah, buku doa kecil", "Daftar nomor (dicetak)"]],
      ];
      return svg(680, 330, cols.map(([title, bg, c, items], k) => {
        const x = 16 + k * 220;
        return `${card(x, 14, 208, 302, bg, "none", 22)}${bagIcon(x + 104, 62, "#fff")}
          ${t(x + 104, 112, title, { size: 17, serif: true, fill: c === KY ? "#8a5a30" : OLD })}
          ${items.map((it, j) => `<circle cx="${x + 22}" cy="${140 + j * 28}" r="4" fill="${c}"/>${t(x + 34, 145 + j * 28, it, { size: 12.5, w: 500, anchor: "start", fill: INK })}`).join("")}`;
      }).join(""), "Tiga tas hari H: tas istri, tas si kecil, tas Ayah");
    },
    // 1.1 satu map dokumen
    mapDokumen: () => {
      const docs = [["🪪", "KTP Ayah & istri"], ["👪", "KK & buku nikah"], ["📘", "Buku KIA"], ["💳", "BPJS / asuransi"], ["📝", "Surat rujukan"], ["🩻", "Hasil USG & lab"]];
      return svg(680, 250, `
        <path d="M30 60 h150 l20 -22 h450 a14 14 0 0 1 14 14 v170 a14 14 0 0 1 -14 14 H44 a14 14 0 0 1 -14 -14z" fill="${KYS}" ${L}/>
        ${t(48, 30, "Satu map untuk semua dokumen", { size: 17, serif: true, anchor: "start" })}
        ${t(650, 30, "asli + fotokopi", { size: 12, w: 500, fill: MUTE, anchor: "end" })}
        ${docs.map(([e, l], k) => {
          const x = 52 + (k % 3) * 204, y = 74 + Math.floor(k / 3) * 78;
          return `${card(x, y, 188, 64, "#fff", LINE, 12)}${t(x + 30, y + 42, e, { size: 24, w: 400 })}${t(x + 56, y + 38, l, { size: 13, anchor: "start" })}`;
        }).join("")}`, "Satu map berisi KTP, KK, buku nikah, Buku KIA, kartu BPJS, surat rujukan, dan hasil pemeriksaan");
    },
    // 1.2 rencana A, B, C
    rencanaABC: () => {
      const lanes = [["A", "Ayah mengantar", "bensin · rute · pintu tujuan", OL], ["B", "Taksi daring atau kerabat", "aplikasi di HP istri · nomor kerabat", KY], ["C", "Ambulans", "nomor ambulans RS/puskesmas · 119", RED]];
      return svg(680, 270, `
        ${house(66, 140)}${t(66, 196, "Rumah", { size: 13, fill: SUB })}
        ${hospital(614, 136)}${t(614, 196, "Rumah sakit", { size: 13, fill: SUB })}
        ${lanes.map(([k, title, d, c], i) => {
          const y = 62 + i * 76;
          return `<path d="M110 140 C 160 140, 150 ${y}, 200 ${y} H500 C 540 ${y}, 540 140, 570 138" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="${i ? "7 6" : "0"}" stroke-linecap="round"/>
            ${card(200, y - 26, 300, 52, "#fff", LINE, 14)}<circle cx="226" cy="${y}" r="15" fill="${c}"/>${t(226, y + 6, k, { size: 16, fill: "#fff", serif: true })}
            ${t(252, y - 3, title, { size: 14, anchor: "start" })}${t(252, y + 15, d, { size: 11.5, w: 500, fill: MUTE, anchor: "start" })}`;
        }).join("")}
        ${t(340, 262, "Ayah sering dinas? Tentukan satu orang pengganti dan beri ia rute serta letak tas.", { size: 12, w: 500, fill: SUB })}`,
      "Rencana A, B, dan C dari rumah ke rumah sakit");
    },
    // 1.3 lampu hijau, kuning, merah
    kapanBerangkat: () => {
      const rows = [
        [OL, OLL, "Hijau · siapkan diri", "Mulas sesekali, belum teratur, hilang saat berbaring atau berjalan.", "Tetap tenang. Catat jam setiap mulas datang. Tas dan kendaraan siap."],
        [YEL, YELS, "Kuning · berangkat sekarang", "Mulas teratur dan makin sering, lendir bercampur darah, atau air ketuban keluar walau belum mulas.", "Berangkat ke fasilitas kesehatan, atau sesuai arahan bidan. Kabari dalam perjalanan."],
        [RED, REDS, "Merah · langsung ke IGD", "Perdarahan banyak, ketuban hijau atau berbau, kejang, sakit kepala hebat atau pandangan kabur, demam, gerak janin jauh berkurang.", "Langsung ke IGD. Tidak bisa berangkat sendiri? Hubungi ambulans atau 119."],
      ];
      return svg(680, 372, `
        <rect x="22" y="22" width="56" height="330" rx="28" fill="${INK}"/>
        ${rows.map(([c], i) => lamp(50, 74 + i * 110, c)).join("")}
        ${rows.map(([c, bg, title, sign, act], i) => {
          const y = 22 + i * 110;
          const s1 = wrapLines(sign, 46), a1 = wrapLines(act, 34);
          return `${card(96, y, 562, 100, bg, "none", 18)}
            ${t(114, y + 26, title, { size: 15, serif: true, anchor: "start", fill: i === 2 ? RED : i === 1 ? "#8a6418" : OLD })}
            ${TL(114, y + 48, s1, { size: 12, w: 500, anchor: "start", fill: INK, lh: 16 })}
            <path d="M424 ${y + 16} v70" stroke="#fff" stroke-width="2"/>
            ${t(438, y + 26, "Yang Ayah lakukan", { size: 11, w: 700, anchor: "start", fill: MUTE })}
            ${TL(438, y + 46, a1, { size: 12, w: 600, anchor: "start", fill: INK, lh: 16 })}`;
        }).join("")}`, "Kapan berangkat: lampu hijau, kuning, merah");
    },
    // 1.4 yang membantu vs yang dihindari
    peranRuangBersalin: () => {
      const yes = ["Pijat punggung bawah saat mulas", "Napas panjang dan pelan, bersama", "Beri minum, lap keringat (bila boleh)", "Bisikkan doa dan penyemangat", "Jadi juru bicara ke petugas"];
      const no = ["Ikut panik, wajah takut", "Sibuk dengan HP dan grup keluarga", "Berdebat dengan petugas", "Bilang “sabar” atau “jangan teriak”", "Memutuskan tanpa bertanya istri"];
      const col = (x, title, items, ok) => `${card(x, 16, 316, 250, ok ? OLL : REDS, "none", 20)}
        ${t(x + 158, 46, title, { size: 16, serif: true, fill: ok ? OLD : RED })}
        ${items.map((s, j) => `${ok ? check(x + 28, 78 + j * 38, OL) : cross(x + 28, 78 + j * 38, RED)}${t(x + 48, 83 + j * 38, s, { size: 12.5, w: 500, anchor: "start" })}`).join("")}`;
      return svg(680, 282, col(16, "Yang membantu", yes, true) + col(348, "Yang sebaiknya dihindari", no, false), "Peran Ayah di ruang bersalin");
    },
    // 1.6 urutan dokumen dengan batas waktu
    alurDokumenLahir: () => {
      const st = [["1", "Surat keterangan lahir", "RS, klinik, atau bidan", "sebelum pulang"], ["2", "Akta kelahiran", "Dinas Dukcapil", "≤ 60 hari · gratis"], ["3", "KK baru", "Dinas Dukcapil", "bersama akta"], ["4", "BPJS si kecil", "Mobile JKN / kantor BPJS", "≤ 28 hari"]];
      const days = (d) => 70 + (d / 60) * 540;
      return svg(680, 270, `
        ${st.map(([n, title, where, when], k) => {
          const x = 14 + k * 166;
          return `${card(x, 14, 152, 128, k === 3 ? BLS : k === 0 ? LIN : OLL, "none", 18)}<circle cx="${x + 26}" cy="40" r="14" fill="${k === 3 ? BL : OL}"/>${t(x + 26, 45, n, { size: 14, fill: "#fff" })}
            ${TL(x + 76, 74, wrapLines(title, 16), { size: 13.5, serif: true, fill: OLD, lh: 17 })}
            ${t(x + 76, 112, where, { size: 10.5, w: 500, fill: MUTE })}${t(x + 76, 130, when, { size: 12, w: 700, fill: k === 3 ? "#3f6b84" : k === 0 ? KY : OLD })}
            ${k < 3 ? arrow(x + 152, 78, x + 164, 78, MUTE) : ""}`;
        }).join("")}
        ${t(70, 186, "Batas waktu sejak si kecil lahir", { size: 12.5, w: 700, fill: SUB, anchor: "start" })}
        <path d="M70 216 H610" stroke="${LINE}" stroke-width="10" stroke-linecap="round"/>
        <path d="M70 216 H${days(28)}" stroke="${BL}" stroke-width="10" stroke-linecap="round"/>
        <path d="M${days(28)} 216 H${days(60)}" stroke="${OL}" stroke-width="10" stroke-linecap="round" opacity=".55"/>
        ${[[0, "lahir"], [28, "hari ke-28: BPJS"], [60, "hari ke-60: akta"]].map(([d, l]) => `<circle cx="${days(d)}" cy="216" r="8" fill="#fff" stroke="${INK}" stroke-width="2"/>${t(days(d), 246, l, { size: 12, w: 600, fill: INK, anchor: d === 0 ? "start" : d === 60 ? "end" : "middle" })}`).join("")}`,
      "Urutan dokumen setelah si kecil lahir dan batas waktunya");
    },

    /* ---------- Bagian 2 ---------- */
    // 2.1 hanya istri vs Ayah bisa
    bebanNifas: () => {
      const ayah = ["Menyendawakan, popok, gendong, tenangkan", "Memandikan atau menyeka", "Menyiapkan makan dan minum istri", "Mengatur tamu, menjawab telepon keluarga", "Belanja, cucian, beres-beres rumah", "Mengantar kontrol ke bidan/puskesmas"];
      return svg(680, 290, `
        ${card(16, 16, 196, 258, KYS, "none", 22)}
        <circle cx="114" cy="96" r="54" fill="#fff" opacity=".8"/>
        <path d="M78 146 q4 -38 36 -42 q32 4 36 42z" fill="${KY}" ${L}/><circle cx="114" cy="80" r="17" fill="${SK}" ${L}/>
        <path d="M97 78 q0 -20 17 -20 q17 0 17 20 q-4 -10 -17 -10 q-13 0 -17 10z" fill="${OLD}"/>
        <ellipse cx="124" cy="126" rx="20" ry="12" fill="#fff" ${L}/>${babyHead(112, 122, 9)}
        ${t(114, 172, "Hanya istri", { size: 17, serif: true, fill: "#8a5a30" })}
        ${t(114, 198, "Menyusui", { size: 14, w: 700 })}${t(114, 220, "8–12 kali sehari,", { size: 12, w: 500, fill: SUB })}${t(114, 238, "sambil pulih dari", { size: 12, w: 500, fill: SUB })}${t(114, 256, "persalinan", { size: 12, w: 500, fill: SUB })}
        ${card(226, 16, 438, 258, OLL, "none", 22)}
        ${t(250, 50, "Selebihnya, Ayah bisa", { size: 18, serif: true, fill: OLD, anchor: "start" })}
        ${ayah.map((s, j) => `${check(262, 84 + j * 33, OL)}${t(282, 89 + j * 33, s, { size: 13, w: 500, anchor: "start" })}`).join("")}`,
      "Di 40 hari pertama, hanya menyusui yang harus istri. Selebihnya Ayah bisa.");
    },
    // 2.2 lima keterampilan dasar
    limaKeterampilan: () => {
      const sk = [["🤲", "Menggendong", ["topang kepala", "dan leher"]], ["🫧", "Menyendawakan", ["tegak di bahu,", "usap punggung"]], ["🧷", "Mengganti popok", ["bersihkan dari", "depan ke belakang"]], ["🛁", "Menyeka", ["seka selama tali", "pusat belum lepas"]], ["🤫", "Menenangkan", ["cek, dekap,", "“sshh”, redupkan"]]];
      return svg(680, 210, sk.map(([e, title, d], k) => {
        const x = 10 + k * 134;
        return `${card(x, 14, 124, 182, k % 2 ? LIN : OLL, "none", 20)}<circle cx="${x + 62}" cy="${34}" r="13" fill="${OL}"/>${t(x + 62, 39, String(k + 1), { size: 13, fill: "#fff" })}
          ${t(x + 62, 94, e, { size: 34, w: 400 })}${t(x + 62, 134, title, { size: 13.5, serif: true, fill: OLD })}
          ${TL(x + 62, 158, d, { size: 11, w: 500, fill: SUB, lh: 15 })}`;
      }).join(""), "Lima keterampilan dasar Ayah");
    },
    // 2.3 jaga malam bergiliran (dari tabel naskah)
    shiftMalam: () => {
      const hx = (h) => 120 + ((h < 12 ? h + 24 : h) - 21) / 10 * 530; // 21.00 → 07.00
      const rows = [["Istri", [[21, 1, "Tidur", false], [1, 5, "Berjaga & menyusui", true], [5, 7, "Tidur lagi", false]]],
        ["Ayah", [[21, 1, "Berjaga · sendawa, popok, tidurkan", true], [1, 5, "Tidur", false], [5, 7, "Ambil alih", true]]]];
      return svg(680, 220, `
        ${t(20, 30, "Contoh jaga malam bergiliran", { size: 17, serif: true, anchor: "start" })}${t(660, 30, "bayi disusui langsung", { size: 12, w: 500, fill: MUTE, anchor: "end" })}
        ${[21, 23, 1, 3, 5, 7].map((h) => `${t(hx(h), 60, String(h).padStart(2, "0") + ".00", { size: 11.5, w: 600, fill: MUTE })}<path d="M${hx(h)} 66 v110" stroke="${LINE}" stroke-dasharray="3 4"/>`).join("")}
        ${rows.map(([who, segs], r) => {
          const y = 78 + r * 52;
          return `${t(100, y + 25, who, { size: 15, serif: true, anchor: "end", fill: r ? OLD : "#6e4f8a" })}
            ${segs.map(([a, b, l, on]) => {
              const x1 = hx(a), x2 = hx(b), w = x2 - x1 - 4;
              return `<rect x="${x1 + 2}" y="${y}" width="${w}" height="38" rx="10" fill="${on ? (r ? OL : "#8e6c9f") : "#fff"}" stroke="${on ? "none" : LINE}" stroke-width="1.5"/>
                ${t(x1 + 2 + w / 2, y + 24, on ? l : "😴 " + l, { size: w < 120 ? 11 : 12, w: 600, fill: on ? "#fff" : SUB })}`;
            }).join("")}`;
        }).join("")}
        ${t(340, 204, "Disepakati di siang hari · masing-masing dapat tidur panjang 4–5 jam", { size: 12.5, w: 600, fill: SUB })}`,
      "Contoh pembagian jaga malam antara istri dan Ayah");
    },
    // 2.4 penjaga pintu
    gerbangTamu: () => {
      const rules = [["🕙", "Jam berkunjung", "disepakati berdua, Ayah yang menyampaikan"], ["🧼", "Cuci tangan", "sebelum menggendong si kecil"], ["🤒", "Sedang batuk, pilek, demam?", "tunda kunjungan dulu"], ["🛏️", "Istri lelah atau menyusui", "antar ke kamar, Ayah menemani tamu"]];
      return svg(680, 250, `
        <rect x="40" y="40" width="120" height="180" rx="8" fill="${KYS}" ${L}/><rect x="56" y="56" width="88" height="164" rx="4" fill="${KY}" ${L}/>
        <circle cx="132" cy="140" r="5" fill="${INK}"/>${dad(100, 150, 1.25)}
        ${t(100, 244, "Ayah, penjaga pintu", { size: 13, serif: true, fill: OLD })}
        ${rules.map(([e, title, d], k) => {
          const y = 22 + k * 56;
          return `${card(190, y, 472, 48, k % 2 ? LIN : OLL, "none", 14)}${t(214, y + 32, e, { size: 20, w: 400 })}
            ${t(238, y + 21, title, { size: 13.5, anchor: "start", fill: OLD })}${t(238, y + 38, d, { size: 11.5, w: 500, anchor: "start", fill: SUB })}`;
        }).join("")}`, "Ayah sebagai penjaga pintu: empat aturan tamu");
    },

    /* ---------- Bagian 3 ---------- */
    // 3.1 lingkaran tenang: tenang → ASI mengalir → kenyang → percaya diri
    lingkaranTenang: () => {
      const cx = 220, cy = 160, R = 104;
      const nodes = [["😌", "Istri tenang", "dan didukung"], ["💧", "ASI mengalir", "lebih lancar"], ["🍼", "Si kecil", "kenyang, puas"], ["💪", "Istri makin", "percaya diri"]];
      const pos = nodes.map((_, k) => { const a = -Math.PI / 2 + k * Math.PI / 2; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
      const arcs = pos.map(([x1, y1], k) => {
        const a1 = -Math.PI / 2 + k * Math.PI / 2 + .42, a2 = -Math.PI / 2 + (k + 1) * Math.PI / 2 - .42;
        const p = (a) => [cx + R * Math.cos(a), cy + R * Math.sin(a)];
        const [sx, sy] = p(a1), [ex, ey] = p(a2);
        const tx = -Math.sin(a2), ty = Math.cos(a2), h = 9;
        return `<path d="M${sx} ${sy} A${R} ${R} 0 0 1 ${ex} ${ey}" fill="none" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>
          <path d="M${ex} ${ey} l${-h * tx + h * .5 * ty} ${-h * ty - h * .5 * tx} M${ex} ${ey} l${-h * tx - h * .5 * ty} ${-h * ty + h * .5 * tx}" stroke="${OL}" stroke-width="3" stroke-linecap="round"/>`;
      }).join("");
      return svg(680, 320, `
        ${arcs}
        <circle cx="${cx}" cy="${cy}" r="46" fill="${OLL}"/>${t(cx, cy - 4, "Ayah menjaga", { size: 12, w: 700, fill: OLD })}${t(cx, cy + 13, "keran tetap", { size: 12, w: 700, fill: OLD })}${t(cx, cy + 28, "terbuka", { size: 12, w: 700, fill: OLD })}
        ${nodes.map(([e, a, b], k) => { const [x, y] = pos[k];
          return `<rect x="${x - 58}" y="${y - 30}" width="116" height="60" rx="16" fill="#fff" stroke="${OL}" stroke-width="1.8"/>${t(x - 36, y + 8, e, { size: 20, w: 400 })}
            ${t(x + 12, y - 2, a, { size: 12, w: 700, fill: OLD })}${t(x + 12, y + 14, b, { size: 11, w: 500, fill: SUB })}`; }).join("")}
        ${card(392, 26, 270, 124, REDS, "none", 18)}${cross(418, 54, RED)}${t(438, 59, "Memutus lingkaran", { size: 14, serif: true, anchor: "start", fill: RED })}
        ${TL(412, 88, ["“ASI-mu kurang, ya?”", "“Kasih formula saja.”", "“Bayinya lapar terus.”"], { size: 12.5, w: 500, anchor: "start", lh: 18, italic: true })}
        ${card(392, 166, 270, 124, OLL, "none", 18)}${check(418, 194, OL)}${t(438, 199, "Menyambung kembali", { size: 14, serif: true, anchor: "start", fill: OLD })}
        ${TL(412, 228, ["“Kamu hebat, dia kenyang.”", "Segelas air, bantal, sendawa", "diambil alih Ayah."], { size: 12.5, w: 500, anchor: "start", lh: 18 })}`,
      "Lingkaran tenang: istri tenang, ASI mengalir, si kecil kenyang, istri percaya diri");
    },
    // 3.3 Ayah sebagai tameng komentar
    tamengKomentar: () => {
      const com = ["“ASI-nya encer.”", "“Lapar terus, kurang tuh.”", "“Kasih formula saja.”", "“Payudaranya lembek.”"];
      return svg(680, 280, `
        ${com.map((s, k) => { const y = 30 + k * 58;
          return `<rect x="14" y="${y}" width="190" height="40" rx="14" fill="${REDS}"/><path d="M40 ${y + 40} l-6 10 l16 -10" fill="${REDS}"/>${t(109, y + 25, s, { size: 12.5, w: 600, fill: "#8a3a28", italic: true })}
            ${arrow(208, y + 20, 262, 140 + (k - 1.5) * 22, "#c9a89d")}`; }).join("")}
        <path d="M300 56 q40 -14 80 0 v82 q0 56 -40 80 q-40 -24 -40 -80z" fill="${OL}" ${L}/>
        <path d="M318 70 q22 -8 44 0 v60 q0 36 -22 54 q-22 -18 -22 -54z" fill="${OLS}" opacity=".6"/>
        ${t(340, 118, "Ayah", { size: 16, serif: true, fill: "#fff" })}${t(340, 138, "tameng", { size: 12, w: 700, fill: "#fff" })}
        ${t(340, 252, "sopan, tenang, tidak perlu menang debat", { size: 11.5, w: 600, fill: MUTE })}
        ${arrow(388, 140, 430, 140, OL)}
        ${card(440, 22, 224, 206, OLL, "none", 20)}${t(552, 50, "Yang sampai ke istri", { size: 14, serif: true, fill: OLD })}
        ${[["❤️", "dukungan Ayah"], ["💧", "≥ 6 popok basah/hari", "sejak hari ke-5"], ["⚖️", "berat lahir kembali", "di usia 10–14 hari"], ["🩺", "saran bidan", "atau konselor laktasi"]].map(([e, a, b], j) => {
          const y = 82 + j * 38;
          return `${t(464, y + 6, e, { size: 16, w: 400 })}${t(482, b ? y : y + 5, a, { size: 12.5, w: 700, anchor: "start" })}${b ? t(482, y + 15, b, { size: 11, w: 500, anchor: "start", fill: SUB }) : ""}`; }).join("")}`,
      "Ayah sebagai tameng: komentar ditahan, yang sampai ke istri adalah dukungan dan fakta");
    },
    // 3.4 batas waktu penyimpanan ASIP (sumbu waktu)
    batasASIP: () => {
      const rows = [["🏠", "Suhu ruang ≤ 25°C", "4 jam", 1, LIN], ["🧊", "Cooler bag + es batu", "24 jam", 2, LIN], ["🥶", "Kulkas (bukan pintu)", "4 hari", 3, BLS], ["❄️", "Freezer kulkas 1 pintu", "2 minggu", 4, BLS], ["❄️", "Freezer kulkas 2 pintu", "3–6 bulan", 5.4, BLS]];
      return svg(680, 300, `
        ${t(20, 30, "Rantai dingin ASIP: berapa lama aman?", { size: 17, serif: true, anchor: "start" })}
        ${rows.map(([e, where, dur, len, bg], k) => { const y = 48 + k * 40;
          return `${t(32, y + 22, e, { size: 17, w: 400 })}${t(54, y + 22, where, { size: 12.5, w: 600, anchor: "start" })}
            <rect x="236" y="${y + 6}" width="${len * 60}" height="24" rx="12" fill="${k < 2 ? KY : BL}" opacity="${.45 + k * .11}"/>${t(244 + len * 60, y + 23, dur, { size: 13, w: 700, anchor: "start", fill: k < 2 ? "#8a5a30" : "#3f6b84" })}`; }).join("")}
        ${card(20, 254, 314, 36, OLL, "none", 12)}${t(177, 277, "Cair di kulkas: pakai ≤ 24 jam, jangan dibekukan lagi", { size: 11, w: 600, fill: OLD })}
        ${card(346, 254, 314, 36, REDS, "none", 12)}${t(503, 277, "Sisa yang sudah diminum: ≤ 1–2 jam, lalu buang", { size: 11, w: 600, fill: RED })}`,
      "Batas waktu penyimpanan ASI perah");
    },
    // 3.5 lampu laktasi
    lampuLaktasi: () => {
      const rows = [
        [OL, OLL, "Hijau · normal, terus dukung", "Sering menyusu (8–12×/hari), payudara terasa lebih lunak setelah minggu-minggu awal, si kecil rewel di sore hari.", "Pos menyusui, air minum, sendawa."],
        [YEL, YELS, "Kuning · cari konselor laktasi", "Puting lecet atau berdarah, payudara bengkak dan keras, benjolan nyeri, istri ragu ASI-nya cukup.", "Cari jadwal konselor, bidan, atau klinik laktasi, lalu antar."],
        [RED, REDS, "Merah · segera ke bidan atau dokter", "Popok basah < 6/hari setelah hari ke-5, sangat mengantuk atau menolak menyusu, makin kuning. Istri: payudara merah, panas, demam, nanah.", "Berangkat hari itu juga."],
      ];
      return svg(680, 372, `
        <rect x="22" y="22" width="56" height="330" rx="28" fill="${INK}"/>
        ${rows.map(([c], i) => lamp(50, 74 + i * 110, c)).join("")}
        ${rows.map(([c, bg, title, sign, act], i) => {
          const y = 22 + i * 110;
          return `${card(96, y, 562, 100, bg, "none", 18)}
            ${t(114, y + 26, title, { size: 15, serif: true, anchor: "start", fill: i === 2 ? RED : i === 1 ? "#8a6418" : OLD })}
            ${TL(114, y + 48, wrapLines(sign, 46), { size: 12, w: 500, anchor: "start", lh: 16 })}
            <path d="M424 ${y + 16} v70" stroke="#fff" stroke-width="2"/>
            ${t(438, y + 26, "Yang Ayah lakukan", { size: 11, w: 700, anchor: "start", fill: MUTE })}
            ${TL(438, y + 46, wrapLines(act, 32), { size: 12, w: 600, anchor: "start", lh: 16 })}`;
        }).join("")}`, "Kapan mencari bantuan menyusui: hijau, kuning, merah");
    },

    /* ---------- Bagian 4 ---------- */
    // 4.1 baby blues (hujan sore) vs depresi (musim hujan)
    bluesVsDepresi: () => {
      const wx = (w) => 120 + w * 44; // minggu → x (0–12)
      const cloud = (x, y, c) => `<path d="M${x - 30} ${y + 10} a14 14 0 0 1 4 -27 a20 20 0 0 1 38 -4 a14 14 0 0 1 18 31z" fill="${c}" ${L} stroke-width="2"/>`;
      const rain = (x, y, n) => Array.from({ length: n }, (_, i) => `<path d="M${x - 22 + i * 11} ${y + 18} l-4 9" stroke="${BL}" stroke-width="2.4" stroke-linecap="round"/>`).join("");
      return svg(680, 300, `
        ${card(14, 14, 318, 132, OLL, "none", 20)}<circle cx="84" cy="66" r="15" fill="${YEL}"/>${cloud(62, 78, "#fff")}${rain(62, 78, 3)}
        ${t(136, 50, "Baby blues · hujan sore", { size: 14.5, serif: true, anchor: "start", fill: OLD })}
        ${TL(136, 72, ["Mulai hari ke-2–5, reda", "dalam 2 minggu. Masih bisa", "menikmati si kecil."], { size: 12, w: 500, anchor: "start", lh: 16 })}
        ${t(136, 130, "→ istirahat, dukungan, ditemani", { size: 11.5, w: 700, anchor: "start", fill: OLD })}
        ${card(346, 14, 318, 132, BLS, "none", 20)}${cloud(410, 68, "#c9d6dd")}${cloud(392, 84, "#dbe4e9")}${rain(400, 84, 4)}
        ${t(468, 50, "Depresi · musim hujan", { size: 14.5, serif: true, anchor: "start", fill: "#3f6b84" })}
        ${TL(468, 72, ["Lebih dari 2 minggu, sedih", "atau hampa hampir setiap", "hari, kehilangan minat."], { size: 12, w: 500, anchor: "start", lh: 16 })}
        ${t(468, 130, "→ periksa ke tenaga kesehatan", { size: 11.5, w: 700, anchor: "start", fill: "#3f6b84" })}
        ${t(20, 180, "Baby blues", { size: 12.5, w: 700, anchor: "start", fill: OLD })}${t(20, 222, "Depresi", { size: 12.5, w: 700, anchor: "start", fill: "#3f6b84" })}
        <path d="M120 176 H648 M120 218 H648" stroke="${LINE}" stroke-width="10" stroke-linecap="round"/>
        <path d="M${wx(2 / 7)} 176 H${wx(2)}" stroke="${OL}" stroke-width="10" stroke-linecap="round"/>
        <path d="M${wx(3)} 218 H${wx(12)}" stroke="${BL}" stroke-width="10" stroke-linecap="round" stroke-dasharray="1 0"/>
        <path d="M${wx(1)} 218 H${wx(3)}" stroke="${BL}" stroke-width="10" stroke-linecap="round" opacity=".45"/>
        ${t(wx(2) + 6, 163, "reda ≤ 2 minggu", { size: 11.5, w: 600, anchor: "start", fill: OLD })}
        ${[0, 2, 4, 8, 12].map((w) => `<path d="M${wx(w)} 236 v6" stroke="${MUTE}" stroke-width="2"/>${t(wx(w), 258, w === 0 ? "lahir" : w === 12 ? "3 bulan" : w + " mgg", { size: 11, w: 600, fill: MUTE })}`).join("")}
        ${t(340, 286, "Depresi bisa mulai kapan saja di tahun pertama, paling sering di 3 bulan pertama", { size: 12, w: 600, fill: SUB })}`,
      "Baby blues seperti hujan sore, depresi seperti musim hujan");
    },
    // 4.3 lampu tanda bahaya kesehatan jiwa
    lampuJiwa: () => {
      const rows = [
        [RED, REDS, "Merah · hari ini juga", "Bicara ingin mati atau menyakiti diri atau si kecil, melihat/mendengar yang tidak ada, bingung, tidak tidur berhari-hari.", "Temani terus. Ke IGD atau 119. Healing119: 119 ekst. 8"],
        [YEL, YELS, "Kuning · buat janji minggu ini", "Sedih, hampa, atau cemas lebih dari 2 minggu, kehilangan minat, sangat kewalahan, keluarga khawatir.", "Cari jadwal puskesmas, dokter, atau psikolog, lalu antar."],
        [OL, OLL, "Hijau · perhatikan dan dukung", "Mudah menangis, perasaan naik-turun di 2 minggu pertama, perlahan membaik.", "Dengarkan, ambil alih tugas, beri waktu tidur."],
      ];
      return svg(680, 372, `
        <rect x="22" y="22" width="56" height="330" rx="28" fill="${INK}"/>
        ${rows.map(([c], i) => lamp(50, 74 + i * 110, c)).join("")}
        ${rows.map(([c, bg, title, sign, act], i) => {
          const y = 22 + i * 110;
          return `${card(96, y, 562, 100, bg, "none", 18)}
            ${t(114, y + 26, title, { size: 15, serif: true, anchor: "start", fill: i === 0 ? RED : i === 1 ? "#8a6418" : OLD })}
            ${TL(114, y + 48, wrapLines(sign, 46), { size: 12, w: 500, anchor: "start", lh: 16 })}
            <path d="M424 ${y + 16} v70" stroke="#fff" stroke-width="2"/>
            ${t(438, y + 26, "Yang Ayah lakukan", { size: 11, w: 700, anchor: "start", fill: MUTE })}
            ${TL(438, y + 46, wrapLines(act, 32), { size: 12, w: 600, anchor: "start", lh: 16 })}`;
        }).join("")}`, "Tanda bahaya kesehatan jiwa: merah, kuning, hijau");
    },
    // 4.4 gunung es Ayah
    gunungEsAyah: () => {
      const top = ["Mudah marah, membentak", "Lembur, malas pulang", "Lama di HP dan game", "Rokok dan kopi bertambah"];
      const under = ["Lelah yang tidak hilang", "Cemas soal uang dan masa depan", "Merasa tidak berguna", "Merasa kehilangan istri dan diri sendiri", "Sedih atau hampa yang tak terucap"];
      return svg(680, 360, `
        <rect x="0" y="0" width="680" height="118" fill="${LIN}"/><rect x="0" y="118" width="680" height="242" fill="${BLS}"/>
        <path d="M0 118 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="${BL}" stroke-width="2"/>
        <path d="M110 118 L160 40 L188 62 L214 26 L270 118z" fill="#fff" ${L}/>
        <path d="M60 118 L320 118 L350 250 L250 340 L120 330 L40 230z" fill="#cfe0e8" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round" opacity=".9"/>
        ${t(190, 104, "yang terlihat", { size: 12, w: 700, fill: SUB })}${t(196, 226, "yang tersembunyi", { size: 12, w: 700, fill: "#3f6b84" })}
        ${top.map((s, k) => `<circle cx="374" cy="${26 + k * 24}" r="4" fill="${KY}"/>${t(386, 30 + k * 24, s, { size: 12.5, w: 600, anchor: "start" })}`).join("")}
        ${under.map((s, k) => `<circle cx="374" cy="${150 + k * 26}" r="4" fill="${BL}"/>${t(386, 154 + k * 26, s, { size: 12.5, w: 600, anchor: "start", fill: "#2c4a5a" })}`).join("")}
        ${card(366, 290, 296, 52, "#fff", BL, 14)}${t(514, 312, "Lebih dari 2 minggu? Itu bukan kelemahan.", { size: 11.5, w: 700, fill: "#3f6b84" })}${t(514, 330, "Cerita ke istri, sahabat, atau tenaga kesehatan.", { size: 11, w: 500, fill: SUB })}`,
      "Gunung es: tanda depresi pada Ayah yang terlihat dan yang tersembunyi");
    },
    // 4.5 peta bantuan
    petaBantuan: () => {
      const doors = [["🏥", "Bidan / puskesmas", "skrining & rujukan"], ["🩺", "Dokter umum / kandungan", "cek penyebab fisik"], ["🗣️", "Psikolog klinis", "konseling, terapi bicara"], ["💊", "Psikiater", "obat aman untuk menyusui"]];
      return svg(680, 300, `
        ${t(20, 30, "Pintu-pintu bantuan", { size: 17, serif: true, anchor: "start" })}${t(660, 30, "mulai dari yang terdekat", { size: 12, w: 500, fill: MUTE, anchor: "end" })}
        ${doors.map(([e, a, b], k) => { const x = 14 + k * 166;
          return `${card(x, 48, 152, 132, k % 2 ? LIN : OLL, "none", 18)}<rect x="${x + 56}" y="62" width="40" height="52" rx="6" fill="${KYS}" ${L} stroke-width="2"/><circle cx="${x + 88}" cy="90" r="3" fill="${INK}"/>${t(x + 76, 100, e, { size: 18, w: 400 })}
            ${TL(x + 76, 136, wrapLines(a, 16), { size: 12.5, w: 700, fill: OLD, lh: 15 })}${t(x + 76, 170, b, { size: 10.5, w: 500, fill: SUB })}
            ${k < 3 ? arrow(x + 152, 112, x + 164, 112, MUTE) : ""}`; }).join("")}
        ${card(14, 196, 318, 88, BLS, "none", 18)}${t(34, 224, "📞 Healing119 · 119 ekst. 8", { size: 14, w: 700, anchor: "start", fill: "#3f6b84" })}
        ${TL(34, 248, ["Dukungan kesehatan jiwa, gratis, 24 jam.", "Kementerian Kesehatan · healing119.id"], { size: 11.5, w: 500, anchor: "start", lh: 16 })}
        ${card(346, 196, 318, 88, REDS, "none", 18)}${t(366, 224, "🚑 Darurat: IGD atau 119", { size: 14, w: 700, anchor: "start", fill: RED })}
        ${TL(366, 248, ["Ingin menyakiti diri atau si kecil, halusinasi,", "atau tidak tidur berhari-hari."], { size: 11.5, w: 500, anchor: "start", lh: 16 })}`,
      "Peta bantuan kesehatan jiwa: bidan, dokter, psikolog, psikiater, Healing119, IGD");
    },

    /* ---------- Bagian 5 ---------- */
    // 5.1 ember bocor: yang direncanakan vs yang sering terlupa
    biayaTersembunyi: () => {
      const plan = ["Biaya persalinan", "Perlengkapan bayi", "Baju dan alat tidur", "Imunisasi rutin"];
      const lupa = [["🧷", "Popok dan tisu, tiap minggu"], ["👕", "Baju kekecilan tiap 2–3 bulan"], ["🩺", "Kontrol di luar jadwal"], ["💉", "Imunisasi tambahan"], ["🐐", "Aqiqah"], ["🍼", "Perlengkapan ASIP"], ["🥣", "MPASI mulai 6 bulan"], ["👩‍🍼", "Pengasuh atau daycare"], ["💊", "Obat saat si kecil sakit"]];
      return svg(680, 300, `
        ${card(14, 14, 200, 272, LIN, "none", 20)}
        <path d="M66 70 h96 l-12 84 h-72z" fill="${BLS}" ${L}/><path d="M62 70 q52 -26 104 0" fill="none" ${L}/>
        <path d="M74 92 h80" stroke="${BL}" stroke-width="2" opacity=".6"/>
        ${[[86, 160], [114, 160], [140, 160]].map(([x, y], k) => `<path d="M${x} ${y + k * 4} q4 8 0 12 q-4 -4 0 -12z" fill="${BL}"/>`).join("")}
        ${t(114, 200, "Direncanakan", { size: 14, serif: true, fill: OLD })}
        ${plan.map((s, j) => `${check(40, 222 + j * 17 - 4, OL).replace(/r="11"/, 'r="6"').replace(/stroke-width="2.6"/, 'stroke-width="1.6"')}${t(52, 222 + j * 17, s, { size: 11, w: 500, anchor: "start" })}`).join("")}
        ${card(228, 14, 438, 272, YELS, "none", 20)}
        ${t(250, 44, "Sering terlupa · titik bocornya", { size: 15, serif: true, anchor: "start", fill: "#8a6418" })}
        ${lupa.map(([e, s], k) => { const col = k % 2, row = Math.floor(k / 2), x = 246 + col * 206, y = 62 + row * 44;
          return `<rect x="${x}" y="${y}" width="196" height="36" rx="12" fill="#fff"/>${t(x + 18, y + 24, e, { size: 15, w: 400 })}${t(x + 36, y + 23, s, { size: 11.5, w: 600, anchor: "start" })}`; }).join("")}`,
      "Biaya tahun pertama: yang direncanakan dan yang sering terlupa");
    },
    // 5.2 dompet dibagi pos (persen contoh)
    posDompet: () => {
      const pos = [["🏠", "Kebutuhan pokok", "50–60%", OL, OLL], ["🛟", "Tabungan & dana darurat", "10–20%", BL, BLS], ["🤲", "Zakat, infak, sedekah", "sesuai kemampuan", KY, KYS], ["🧾", "Cicilan utang", "≤ 30%", RED, REDS], ["🎈", "Pribadi & keluarga", "sisanya", "#8a6418", YELS]];
      return svg(680, 250, `
        ${t(20, 30, "Hari gajian: beri setiap rupiah tugasnya", { size: 17, serif: true, anchor: "start" })}${t(660, 30, "angka hanya contoh", { size: 12, w: 500, fill: MUTE, anchor: "end" })}
        ${pos.map(([e, a, p, c, bg], k) => { const x = 14 + k * 132;
          return `<path d="M${x} 58 h124 v128 a10 10 0 0 1 -10 10 h-104 a10 10 0 0 1 -10 -10z" fill="${bg}"/><path d="M${x} 58 l62 34 l62 -34" fill="none" stroke="${c}" stroke-width="2" opacity=".5"/>
            ${t(x + 62, 122, e, { size: 24, w: 400 })}${TL(x + 62, 150, wrapLines(a, 15), { size: 12, w: 700, fill: INK, lh: 15 })}
            ${t(x + 62, 220, p, { size: p.length > 8 ? 12 : 17, w: 700, fill: c })}`; }).join("")}
        ${t(340, 244, "Tabungan dan sedekah disisihkan di awal, bukan dari sisa", { size: 12, w: 600, fill: SUB })}`,
      "Contoh pembagian penghasilan ke lima pos");
    },
    // 5.3 tiga lapis perlindungan
    tigaLapis: () => {
      const lay = [["Dana darurat", "target 6 bulan pengeluaran, mulai dari 1 bulan", KY, KYS], ["BPJS Kesehatan", "semua anggota, si kecil ≤ 28 hari, iuran lancar", OL, OLS], ["Asuransi tambahan", "bila perlu, misalnya asuransi jiwa pencari nafkah", BL, BLS]];
      const arc = (r, c, f) => `<path d="M${190 - r} 236 a${r} ${r * .78} 0 0 1 ${r * 2} 0" fill="${f}" stroke="${c}" stroke-width="3"/>`;
      return svg(680, 290, `
        ${arc(170, KY, KYS)}${arc(128, OL, OLS)}${arc(86, BL, BLS)}
        <path d="M190 236 v30" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
        ${house(190, 210)}
        ${t(190, 276, "keluarga Ayah", { size: 12, w: 700, fill: SUB })}
        ${lay.map(([a, b, c, bg], k) => { const y = 34 + k * 80;
          return `${card(384, y, 280, 68, bg, "none", 16)}<circle cx="408" cy="${y + 34}" r="13" fill="${c}"/>${t(408, y + 39, String(k + 1), { size: 13, fill: "#fff" })}
            ${t(430, y + 28, a, { size: 14, serif: true, anchor: "start", fill: INK })}${TL(430, y + 46, wrapLines(b, 34), { size: 11, w: 500, anchor: "start", fill: SUB, lh: 14 })}`; }).join("")}
        ${t(20, 34, "Payung bertingkat", { size: 17, serif: true, anchor: "start" })}
        ${t(384, 280, "Semua dokumen di satu map · istri tahu letaknya", { size: 11.5, w: 700, anchor: "start", fill: OLD })}`,
      "Tiga lapis perlindungan keluarga: dana darurat, BPJS, asuransi");
    },
    // 5.4 rapat keuangan 30 menit
    rapat30Menit: () => {
      const ag = [["Syukuri dulu", 5, OL], ["Pemasukan", 5, BL], ["Pengeluaran vs anggaran", 10, KY], ["Rencana bulan depan", 5, YEL], ["Satu langkah + doa", 5, OLD]];
      const cx = 150, cy = 140, R = 96, r0 = 56;
      let a0 = -Math.PI / 2;
      const segs = ag.map(([l, m, c], k) => {
        const a1 = a0 + (m / 30) * Math.PI * 2, p = (a, r) => `${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`, big = a1 - a0 > Math.PI ? 1 : 0;
        const d = `M${p(a0, R)} A${R} ${R} 0 ${big} 1 ${p(a1, R)} L${p(a1, r0)} A${r0} ${r0} 0 ${big} 0 ${p(a0, r0)}z`;
        const am = (a0 + a1) / 2; a0 = a1;
        return `<path d="${d}" fill="${c}" stroke="#fff" stroke-width="3"/>${t(cx + (R + r0) / 2 * Math.cos(am), cy + (R + r0) / 2 * Math.sin(am) + 5, m + "′", { size: 13, w: 700, fill: "#fff" })}`;
      }).join("");
      return svg(680, 290, `
        ${segs}${t(cx, cy - 2, "30", { size: 26, serif: true, fill: OLD })}${t(cx, cy + 18, "menit", { size: 12, w: 600, fill: SUB })}
        ${t(cx, 266, "sebulan sekali, saat tenang", { size: 12, w: 600, fill: SUB })}
        ${ag.map(([l, m, c], k) => { const y = 30 + k * 40;
          return `<circle cx="300" cy="${y + 12}" r="11" fill="${c}"/>${t(300, y + 17, String(k + 1), { size: 12, fill: "#fff" })}${t(320, y + 17, l, { size: 13.5, w: 600, anchor: "start" })}${t(660, y + 17, m + " menit", { size: 12, w: 600, anchor: "end", fill: MUTE })}`; }).join("")}
        ${card(284, 228, 380, 46, REDS, "none", 14)}${t(474, 256, "Tidak ada rahasia · tidak ada yang disalahkan", { size: 13, w: 700, fill: RED })}`,
      "Agenda rapat keuangan 30 menit");
    },

    /* ---------- Bagian 6 ---------- */
    // 6.1 atap dengan tiga tiang
    tigaPeranQawwam: () => {
      const tiang = [["🛡️", "Melindungi", ["keselamatan, kesehatan,", "dan perasaan keluarga"]], ["🤝", "Menanggung", ["nafkah dan tanggung", "jawab keputusan"]], ["🧹", "Melayani & membimbing", ["turun tangan di rumah,", "mengajak kepada Allah"]]];
      return svg(680, 300, `
        <path d="M40 92 L340 18 L640 92z" fill="${KY}" ${L}/>${t(340, 74, "qawwam", { size: 20, serif: true, fill: "#fff", italic: true })}
        <rect x="56" y="92" width="568" height="14" rx="4" fill="${KYS}" ${L} stroke-width="2"/>
        ${tiang.map(([e, a, b], k) => { const x = 130 + k * 210;
          return `<rect x="${x - 22}" y="106" width="44" height="120" fill="${OLS}" ${L} stroke-width="2"/>${t(x, 150, e, { size: 22, w: 400 })}
            ${t(x, 246, a, { size: 14, serif: true, fill: OLD })}${TL(x, 266, b, { size: 11.5, w: 500, fill: SUB, lh: 15 })}`; }).join("")}
        <rect x="40" y="226" width="600" height="6" rx="3" fill="${INK}"/>`,
      "Qawwam: atap keluarga yang ditopang tiga tiang");
    },
    // 6.3 bermain sesuai usia
    mainSesuaiUsia: () => {
      const st = [["0–3 bulan", "mengenal wajah & suara", ["Tatap mata 20–30 cm", "Kulit ke kulit di dada", "Tummy time di dada Ayah"], OL, OLL], ["3–6 bulan", "meraih & mengoceh", ["Balas ocehannya", "Mainan sedikit di luar jangkauan", "Bernyanyi sambil bergerak"], BL, BLS], ["6–12 bulan", "duduk, merangkak, menunjuk", ["Ciluk-ba dengan kain", "Terowongan bantal", "Buku bergambar sebelum tidur"], KY, KYS]];
      return svg(680, 270, `
        <path d="M60 46 H620" stroke="${LINE}" stroke-width="8" stroke-linecap="round"/>
        ${st.map(([age, learn, ideas, c, bg], k) => { const x = 14 + k * 222;
          return `<circle cx="${x + 104}" cy="46" r="12" fill="${c}" stroke="#fff" stroke-width="4"/>
            ${card(x, 70, 208, 186, bg, "none", 18)}${t(x + 104, 100, age, { size: 16, serif: true, fill: INK })}${t(x + 104, 120, learn, { size: 11.5, w: 600, fill: SUB })}
            ${ideas.map((s, j) => `<circle cx="${x + 20}" cy="${150 + j * 34}" r="4" fill="${c}"/>${TL(x + 32, 154 + j * 34, wrapLines(s, 24), { size: 12, w: 600, anchor: "start", lh: 14 })}`).join("")}`; }).join("")}
        ${t(340, 24, "10–15 menit penuh perhatian, beberapa kali sehari", { size: 12.5, w: 700, fill: OLD })}`,
      "Cara Ayah bermain sesuai usia si kecil");
    },
    // 6.3 bermain fisik yang aman
    mainAman: () => {
      const yes = ["Mengayun pelan dalam dekapan", "Mengangkat sambil menopang kepala", "Pesawat-pesawatan pelan, leher kuat", "Tummy time di dada Ayah", "Gelitik sebentar, berhenti bila ia berpaling"];
      const no = ["Mengguncang, walau bercanda", "Melempar ke udara lalu menangkap", "Mengayun dengan memegang tangannya", "Bermain kasar saat lelah atau ber-HP", "Terus menggelitik saat ia tak nyaman"];
      const col = (x, title, items, ok) => `${card(x, 16, 316, 250, ok ? OLL : REDS, "none", 20)}
        ${t(x + 158, 46, title, { size: 16, serif: true, fill: ok ? OLD : RED })}
        ${items.map((s, j) => `${ok ? check(x + 28, 78 + j * 38, OL) : cross(x + 28, 78 + j * 38, RED)}${t(x + 48, 83 + j * 38, s, { size: 12, w: 500, anchor: "start" })}`).join("")}`;
      return svg(680, 282, col(16, "Boleh, dengan pengawasan", yes, true) + col(348, "Jangan", no, false), "Bermain fisik yang aman dan yang tidak boleh");
    },
    // 6.4 ritual 15 menit
    ritual15Menit: () => {
      const st = [["🤗", "Salam & peluk", "HP disimpan, cuci tangan, peluk", OL, OLL], ["🧸", "Main & ngobrol", "ikuti yang ia sukai malam itu", KY, KYS], ["📖", "Buku & doa", "satu buku pendek, doa tidur", BL, BLS]];
      const cx = 120, cy = 132, R = 92;
      const seg = (k, c) => { const a0 = -Math.PI / 2 + k * 2 * Math.PI / 3, a1 = a0 + 2 * Math.PI / 3, p = (a) => `${cx + R * Math.cos(a)} ${cy + R * Math.sin(a)}`;
        return `<path d="M${cx} ${cy} L${p(a0)} A${R} ${R} 0 0 1 ${p(a1)}z" fill="${c}" stroke="#fff" stroke-width="3"/>${t(cx + R * .6 * Math.cos((a0 + a1) / 2), cy + R * .6 * Math.sin((a0 + a1) / 2) + 6, "5′", { size: 15, w: 700, fill: "#fff" })}`; };
      return svg(680, 270, `
        ${st.map(([, , , c], k) => seg(k, c)).join("")}<circle cx="${cx}" cy="${cy}" r="30" fill="#fff" ${L}/>${t(cx, cy + 6, "15′", { size: 16, serif: true, fill: OLD })}
        ${t(cx, 250, "setiap hari kerja · tanpa HP", { size: 12, w: 700, fill: SUB })}
        ${st.map(([e, a, b, c, bg], k) => { const y = 28 + k * 76;
          return `${card(250, y, 414, 64, bg, "none", 16)}${t(278, y + 40, e, { size: 24, w: 400 })}${t(306, y + 28, (k + 1) + ". " + a + " · 5 menit", { size: 14, serif: true, anchor: "start", fill: c })}${t(306, y + 48, b, { size: 12, w: 500, anchor: "start", fill: SUB })}`; }).join("")}`,
      "Ritual 15 menit Ayah setiap hari kerja");
    },

    /* ---------- Bagian 7 ---------- */
    // 7.1 aplikasi di latar belakang
    bebanTakTerlihat: () => {
      const bg = ["Stok popok & ukuran berikutnya", "Jadwal imunisasi & kontrol", "Menu dan bahan MPASI", "Baju yang mulai kekecilan", "Acara & hadiah keluarga", "Stok dan tanggal ASIP"];
      return svg(680, 320, `
        <rect x="40" y="14" width="200" height="292" rx="26" fill="${INK}"/><rect x="52" y="40" width="176" height="240" rx="10" fill="#fff"/>
        <rect x="118" y="24" width="44" height="6" rx="3" fill="#555"/>
        <rect x="186" y="48" width="30" height="14" rx="3" fill="none" stroke="${RED}" stroke-width="2"/><rect x="189" y="51" width="6" height="8" fill="${RED}"/><path d="M218 52 v6" stroke="${RED}" stroke-width="2"/>${t(182, 60, "12%", { size: 10, w: 700, fill: RED, anchor: "end" })}
        ${t(140, 100, "yang terlihat", { size: 11, w: 700, fill: MUTE })}
        ${card(66, 112, 148, 70, OLL, "none", 14)}${t(140, 142, "🧷", { size: 22, w: 400 })}${t(140, 168, "Mengganti popok", { size: 12.5, w: 700, fill: OLD })}
        ${t(140, 216, "baterai terkuras oleh", { size: 11, w: 600, fill: SUB })}${t(140, 232, "yang berjalan di", { size: 11, w: 600, fill: SUB })}${t(140, 248, "latar belakang", { size: 11, w: 600, fill: SUB })}
        ${t(270, 34, "Berjalan di latar belakang · yang dipikirkan", { size: 15, serif: true, anchor: "start", fill: OLD })}
        ${bg.map((s, k) => { const y = 50 + k * 36;
          return `<rect x="270" y="${y}" width="394" height="28" rx="10" fill="${k % 2 ? LIN : BLS}"/><circle cx="290" cy="${y + 14}" r="6" fill="${k % 2 ? KY : BL}"/>${t(306, y + 19, s, { size: 12.5, w: 600, anchor: "start" })}`; }).join("")}
        ${card(270, 296 - 26, 394, 38, OLL, OL, 12)}${t(467, 294, "Ambil satu urusan utuh: dari memikirkan sampai mengerjakan", { size: 11.5, w: 700, fill: OLD })}`,
      "Beban mental: yang terlihat dan yang berjalan di latar belakang");
    },
    // 7.2 empat rambu bicara
    empatAturanBicara: () => {
      const r = [["🌙", "Jangan debat jam 2 pagi", "“Kita bahas besok siang.”"], ["1", "Satu topik saja", "tanpa mengungkit yang lalu"], ["aku", "“Aku”, bukan “kamu selalu”", "“Aku capek, butuh tidur.”"], ["⏸", "Jeda 20 menit", "bukan kabur, lalu kembali"]];
      return svg(680, 250, r.map(([sym, a, b], k) => { const x = 14 + k * 166, cx = x + 76;
        return `${card(x, 14, 152, 222, k % 2 ? LIN : OLL, "none", 18)}
          <path d="M${cx} 34 l40 40 l-40 40 l-40 -40z" fill="${YEL}" ${L}/><path d="M${cx} 114 v20" stroke="${INK}" stroke-width="4"/>
          ${t(cx, sym.length > 2 ? 80 : 84, sym, { size: sym === "aku" ? 18 : sym === "1" ? 26 : 22, w: sym === "1" || sym === "aku" ? 800 : 400, fill: INK, serif: sym === "1" })}
          ${TL(cx, 162, wrapLines(a, 17), { size: 13, w: 700, fill: OLD, lh: 16 })}${TL(cx, 204, wrapLines(b, 20), { size: 11, w: 500, fill: SUB, lh: 14 })}`; }).join(""),
      "Empat rambu bicara saat sama-sama lelah");
    },
    // 7.4 Ayah sebagai jembatan
    jembatanKeluarga: () => {
      const planks = ["Putuskan berdua dengan istri", "Bicara ke orang tua sendiri", "Bicara secara pribadi", "Sebut sumber: bidan, dokter", "Tetap hormat dan berbakti"];
      return svg(680, 300, `
        <path d="M0 210 h150 v90 h-150z M530 210 h150 v90 h-150z" fill="${OLS}"/><path d="M150 300 q190 -30 380 0" fill="${BLS}"/>
        <path d="M150 196 q190 -70 380 0" fill="none" stroke="${KY}" stroke-width="5" stroke-linecap="round"/>
        <path d="M150 210 h380" stroke="${KY}" stroke-width="10" stroke-linecap="round"/>
        ${[190, 250, 310, 370, 430, 490].map((x) => `<path d="M${x} 210 V${196 - 70 * (1 - Math.pow((x - 340) / 190, 2)) * .75}" stroke="${KY}" stroke-width="2"/>`).join("")}
        ${dad(340, 132, 1)}
        ${t(75, 196, "👩‍🍼", { size: 34, w: 400 })}${t(75, 240, "Istri & si kecil", { size: 13, serif: true, fill: OLD })}
        ${t(605, 196, "👵👴", { size: 30, w: 400 })}${t(605, 240, "Orang tua Ayah", { size: 13, serif: true, fill: OLD })}
        ${t(340, 236, "Ayah, sang jembatan", { size: 13, serif: true, fill: "#8a5a30" })}
        ${planks.map((s, k) => { const x = k < 3 ? 14 + k * 222 : 125 + (k - 3) * 222, y = k < 3 ? 14 : 54;
          return `<rect x="${x}" y="${y}" width="208" height="32" rx="10" fill="#fff" stroke="${KY}" stroke-width="1.4"/>${t(x + 104, y + 21, s, { size: 11.5, w: 600 })}`; }).join("")}`,
      "Ayah sebagai jembatan antara istri dan orang tua sendiri");
    },
    // 7.5 hadir dari jauh: tiga tali
    hadirDariJauh: () => {
      const ropes = [["📱", "Tali komunikasi", "video call tetap, foto harian, tanya kabar istri", BL], ["🧾", "Tali urusan", "tagihan, iuran BPJS, belanja daring, janji imunisasi", KY], ["🤝", "Tali bantuan", "keluarga, tetangga, sahabat di dekat rumah", OL]];
      return svg(680, 290, `
        ${house(70, 150)}${t(70, 206, "Rumah", { size: 13, serif: true, fill: OLD })}
        <g transform="translate(610 120)"><rect x="-34" y="0" width="22" height="60" fill="${BLS}" ${L} stroke-width="2"/><rect x="-10" y="-24" width="26" height="84" fill="${LIN}" ${L} stroke-width="2"/><rect x="18" y="14" width="18" height="46" fill="${OLS}" ${L} stroke-width="2"/></g>
        ${t(610, 206, "Kota tugas", { size: 13, serif: true, fill: OLD })}
        ${ropes.map(([e, a, b, c], k) => { const y = 120 + (k - 1) * 30;
          return `<path d="M104 ${y + 30} C220 ${y - 40 + k * 20}, 460 ${y + 70 - k * 20}, 572 ${y + 30}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${k === 1 ? "10 6" : k === 2 ? "2 6" : "0"}"/>`; }).join("")}
        ${ropes.map(([e, a, b, c], k) => { const x = 14 + k * 222;
          return `${card(x, 222, 208, 62, "#fff", c, 14)}${t(x + 22, 248, e, { size: 17, w: 400 })}${t(x + 40, 246, a, { size: 13, w: 700, anchor: "start", fill: c })}${TL(x + 14, 266, wrapLines(b, 32), { size: 10.5, w: 500, anchor: "start", fill: SUB, lh: 12 })}`; }).join("")}
        ${t(340, 30, "Jauh di mata, tetap hadir lewat tiga tali", { size: 16, serif: true, fill: INK })}`,
      "Ayah yang bekerja jauh: tiga tali penghubung");
    },

    /* ---------- Penutup ---------- */
    // garis waktu satu tahun: satu peran Ayah per titik
    tahunPertamaAyah: () => {
      const st = [["Hari H", "🎒", "Siaga di ruang bersalin", "Bagian 1"], ["Minggu 1–6", "🌙", "Popok, sendawa, jaga malam", "Bagian 2"], ["Bulan 1–3", "🛡️", "Tameng ASI, jaga perasaan", "Bagian 3–4"], ["Bulan 3–6", "🧊", "ASIP dan rapat keuangan", "Bagian 3, 5"], ["Bulan 6–9", "🥣", "MPASI, ciluk-ba, imunisasi", "Bagian 6"], ["Bulan 9–12", "🏠", "Rumah aman, ritual 15 menit", "Bagian 6–7"], ["1 tahun", "🎂", "Syukur dan surat untuknya", "Penutup"]];
      const cols = [OL, BL, KY, OL, BL, KY, OLD];
      return svg(680, 330, `
        <path d="M40 165 H640" stroke="${OLS}" stroke-width="10" stroke-linecap="round"/>
        ${st.map(([when, e, role, where], k) => {
          const x = 52 + k * 96, up = k % 2 === 0, y = up ? 18 : 186, c = cols[k];
          return `<path d="M${x} ${up ? 144 : 186} v${up ? 8 : -8}" stroke="${c}" stroke-width="2"/><circle cx="${x}" cy="165" r="${k === 6 ? 14 : 10}" fill="${c}" stroke="#fff" stroke-width="3"/>
            ${card(x - 46, y, 92, 126, k === 6 ? KYS : k % 2 ? LIN : OLL, "none", 14)}
            ${t(x, y + 20, when, { size: 12, w: 700, fill: c === OLD ? OLD : INK })}${t(x, y + 50, e, { size: 22, w: 400 })}
            ${TL(x, y + 74, wrapLines(role, 13), { size: 10.5, w: 600, fill: INK, lh: 13 })}
            ${t(x, y + 118, where, { size: 9.5, w: 700, fill: MUTE })}`;
        }).join("")}`,
      "Satu tahun pertama: satu peran Ayah di setiap tahap");
    },
  };

  /* ---------- ikon langkah (64×64) ---------- */
  const ic = (b) => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${b}</svg>`;
  const ICONS = {
    car: () => ic(`<path d="M10 36 l6 -14 q2 -4 6 -4 h20 q4 0 6 4 l6 14 v12 h-44z" fill="${OL}" ${L}/><rect x="20" y="22" width="24" height="10" rx="2" fill="${BLS}" ${L} stroke-width="1.6"/><circle cx="20" cy="48" r="6" fill="#fff" ${L}/><circle cx="44" cy="48" r="6" fill="#fff" ${L}/>`),
    bag: () => ic(bagIcon(32, 36, KYS, .9)),
    parking: () => ic(`<rect x="12" y="10" width="40" height="44" rx="8" fill="${BL}" ${L}/><path d="M26 44 v-24 h8 a7 7 0 0 1 0 14 h-8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`),
    hosp: () => ic(`<rect x="12" y="12" width="40" height="42" rx="5" fill="#fff" ${L}/><path d="M32 20 v14 M25 27 h14" stroke="${RED}" stroke-width="4" stroke-linecap="round"/><rect x="26" y="40" width="12" height="14" rx="2" fill="${OL}" ${L} stroke-width="1.6"/>`),
    pray: () => ic(`<rect x="16" y="8" width="32" height="48" rx="4" fill="${OLS}" ${L}/><path d="M22 54 v-26 q10 -14 20 0 v26" fill="#fff" ${L} stroke-width="1.8"/><path d="M20 14 h24" stroke="${KY}" stroke-width="2" stroke-dasharray="3 3"/>`),
    azan: () => ic(`<circle cx="22" cy="34" r="12" fill="${SK}" ${L}/><path d="M38 26 q6 8 0 16 M44 20 q12 14 0 28" fill="none" stroke="${OL}" stroke-width="2.6" stroke-linecap="round"/>`),
    date: () => ic(`<ellipse cx="32" cy="34" rx="12" ry="18" fill="${KY}" ${L}/><path d="M28 22 q4 -2 8 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".6"/><path d="M32 16 q2 -6 6 -8" ${LN} stroke-width="2"/>`),
    name: () => ic(`<rect x="10" y="16" width="44" height="32" rx="6" fill="#fff" ${L}/><path d="M18 28 h28 M18 38 h18" ${LN} stroke-width="2"/>${`<path d="M48 10 l-10 10" stroke="${KY}" stroke-width="3" stroke-linecap="round"/>`}`),
    goat: () => ic(`<ellipse cx="32" cy="38" rx="16" ry="10" fill="#fff" ${L}/><circle cx="48" cy="28" r="7" fill="#fff" ${L}/><path d="M46 21 q-2 -6 -6 -6 M50 21 q2 -6 6 -6" ${LN} stroke-width="2"/><path d="M22 46 v8 M30 47 v7 M36 47 v7 M42 46 v8" ${LN} stroke-width="2"/>`),
    periksa: () => ic(`<path d="M8 32 q24 -24 48 0 q-24 24 -48 0z" fill="#fff" ${L}/><circle cx="32" cy="32" r="8" fill="${OL}" ${L}/>`),
    call: () => ic(`<rect x="20" y="8" width="24" height="48" rx="6" fill="${OLS}" ${L}/><path d="M30 48 h4" ${LN}/><path d="M48 18 q6 6 0 12 M52 14 q10 10 0 20" fill="none" stroke="${KY}" stroke-width="2.4" stroke-linecap="round"/>`),
    bantal: () => ic(`<rect x="8" y="20" width="48" height="26" rx="12" fill="${KYS}" ${L}/><path d="M18 33 q14 -6 28 0" fill="none" stroke="${KY}" stroke-width="2" stroke-linecap="round"/>`),
    sendawa: () => ic(`<path d="M10 54 q2 -18 18 -20 h4 q14 2 16 20z" fill="${OL}" ${L}/><circle cx="30" cy="20" r="10" fill="${SK}" ${L}/><path d="M44 18 q6 -2 6 -8 M50 26 q8 -2 8 -10" fill="none" stroke="${BL}" stroke-width="2.4" stroke-linecap="round"/><circle cx="52" cy="38" r="3" fill="${BLS}" stroke="${BL}" stroke-width="1.6"/>`),
    popok: () => ic(`<path d="M8 18 h48 v10 q-6 22 -24 26 q-18 -4 -24 -26z" fill="#fff" ${L}/><path d="M8 26 h48" ${LN} stroke-width="1.8"/><rect x="12" y="20" width="8" height="5" rx="1.5" fill="${BL}"/><rect x="44" y="20" width="8" height="5" rx="1.5" fill="${BL}"/>`),
    pompa: () => ic(`<path d="M14 18 q18 -10 36 0 l-8 14 h-20z" fill="${OLS}" ${L}/><rect x="24" y="32" width="16" height="24" rx="4" fill="#fff" ${L}/><rect x="26" y="44" width="12" height="10" rx="2" fill="${LIN}"/><path d="M26 44 h12" stroke="${KY}" stroke-width="1.6"/>`),
    label: () => ic(`<path d="M14 10 h24 l12 12 v32 h-36z" fill="#fff" ${L}/><path d="M20 32 h22 M20 40 h16" ${LN} stroke-width="2"/><rect x="18" y="16" width="14" height="8" rx="2" fill="${KYS}" stroke="${KY}" stroke-width="1.4"/>`),
    kulkas: () => ic(`<rect x="16" y="6" width="32" height="52" rx="5" fill="${BLS}" ${L}/><path d="M16 24 h32" ${LN}/><path d="M22 14 v4 M22 30 v8" ${LN} stroke-width="2.6"/><path d="M38 38 l4 4 m0 -4 l-4 4 M40 36 v8 M36 40 h8" stroke="${BL}" stroke-width="1.6" stroke-linecap="round"/>`),
    hangat: () => ic(`<path d="M10 30 h44 v14 q0 10 -10 10 h-24 q-10 0 -10 -10z" fill="${BLS}" ${L}/><rect x="24" y="18" width="16" height="26" rx="4" fill="#fff" ${L}/><path d="M20 12 q-3 -4 0 -8 M32 10 q-3 -4 0 -8 M44 12 q-3 -4 0 -8" fill="none" stroke="${KY}" stroke-width="2" stroke-linecap="round"/>`),
    hpmati: () => ic(`<rect x="20" y="8" width="24" height="48" rx="6" fill="#fff" ${L}/><path d="M30 48 h4" ${LN}/><path d="M14 52 L50 12" stroke="${RED}" stroke-width="3.4" stroke-linecap="round"/>`),
    dengar: () => ic(`<path d="M24 50 q-12 -2 -12 -20 q0 -18 20 -18 q20 0 20 18 q0 10 -8 14 q-6 3 -6 10 q0 6 -8 6" fill="${SK}" ${L}/><path d="M26 30 q0 -8 8 -8 q8 0 8 8" fill="none" ${L} stroke-width="2"/>`),
    bayi: () => ic(`<path d="M14 40 q0 -14 18 -14 h12 q8 0 8 8 v4 q0 10 -12 12 h-14 q-12 0 -12 -10z" fill="${OLS}" ${L}/>${babyHead(22, 30, 11)}<path d="M30 46 q10 -2 18 -8" fill="none" stroke="${OL}" stroke-width="2" stroke-linecap="round"/>`),
    akui: () => ic(`<path d="M8 14 h48 v28 h-26 l-10 10 v-10 h-12z" fill="${OLS}" ${L}/><path d="M32 36 l-8 -8 a5 5 0 0 1 8 -6 a5 5 0 0 1 8 6z" fill="${KY}"/>`),
    sendok: () => ic(`<ellipse cx="22" cy="20" rx="10" ry="13" fill="#fff" ${L}/><path d="M28 30 L52 56" ${LN} stroke-width="4"/><ellipse cx="22" cy="20" rx="5" ry="7" fill="${LIN}"/>`),
    bantu: () => ic(`<path d="M6 40 q8 -8 16 -4 l8 4 h12 q4 0 4 4 t-4 4 h-12" fill="${SK}" ${L} stroke-width="2"/><path d="M6 52 l12 -2 l16 4 q6 2 12 -2 l12 -10 q2 -4 -2 -6 l-12 6" fill="none" ${L} stroke-width="2"/><path d="M40 22 l-6 -6 a4 4 0 0 1 6 -6 a4 4 0 0 1 6 6z" fill="${KY}"/>`),
    syukur: () => ic(`<path d="M14 50 q-4 -16 4 -28 q4 -4 6 2 l2 14 M50 50 q4 -16 -4 -28 q-4 -4 -6 2 l-2 14" fill="${SK}" ${L} stroke-width="2"/><path d="M26 38 q6 10 12 0" fill="none" ${L} stroke-width="2"/><circle cx="32" cy="16" r="5" fill="${YEL}"/>`),
    koin: () => ic(`<ellipse cx="32" cy="44" rx="18" ry="7" fill="${KY}" ${L}/><ellipse cx="32" cy="36" rx="18" ry="7" fill="${KYS}" ${L}/><ellipse cx="32" cy="28" rx="18" ry="7" fill="${YEL}" ${L}/><path d="M32 8 v12 M26 14 l6 6 l6 -6" ${LN} stroke-width="2"/>`),
    struk: () => ic(`<path d="M16 8 h32 v48 l-5 -4 l-5 4 l-6 -4 l-6 4 l-5 -4 l-5 4z" fill="#fff" ${L}/><path d="M22 20 h20 M22 28 h20 M22 36 h12" ${LN} stroke-width="2"/><path d="M38 40 l4 4 l8 -10" fill="none" stroke="${OL}" stroke-width="2.6" stroke-linecap="round"/>`),
    rencana: () => ic(`<rect x="10" y="14" width="44" height="40" rx="6" fill="#fff" ${L}/><path d="M10 26 h44" ${LN}/><path d="M22 8 v10 M42 8 v10" ${LN}/><rect x="34" y="34" width="12" height="10" rx="2" fill="${KY}"/>`),
    sepakat: () => ic(`<path d="M6 30 l12 -8 l10 4 l8 -4 l10 2 l12 8 l-10 14 l-14 4 l-16 -6z" fill="${SK}" ${L} stroke-width="2"/><path d="M28 26 l10 10 M34 24 l8 8" ${LN} stroke-width="1.8"/>`),
    peluk: () => ic(`<circle cx="24" cy="18" r="8" fill="${SK}" ${L}/><path d="M10 54 q2 -24 14 -26 q10 2 12 12" fill="${OL}" ${L}/><circle cx="40" cy="34" r="6" fill="${SK}" ${L}/><path d="M32 54 q0 -12 8 -14 q8 2 8 14z" fill="${BLS}" ${L} stroke-width="2"/><path d="M14 40 q16 10 32 2" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`),
    mainbola: () => ic(`<circle cx="32" cy="32" r="20" fill="${YELS}" ${L}/><path d="M12 32 h40 M32 12 q-12 20 0 40 M32 12 q12 20 0 40" fill="none" stroke="${KY}" stroke-width="2"/>`),
    bukudoa: () => ic(`<path d="M8 16 q12 -4 24 4 q12 -8 24 -4 v34 q-12 -4 -24 4 q-12 -8 -24 -4z" fill="${OLS}" ${L}/><path d="M32 20 v34" ${LN} stroke-width="2"/><path d="M44 26 a5 5 0 1 0 2 8 a4 4 0 1 1 -2 -8z" fill="${KY}"/>`),
    sadari: () => ic(`<circle cx="32" cy="34" r="20" fill="${REDS}" ${L}/><path d="M24 30 l6 2 M40 30 l-6 2 M24 44 q8 -6 16 0" ${LN} stroke-width="2.2"/><path d="M14 12 l4 6 M32 6 v8 M50 12 l-4 6" stroke="${RED}" stroke-width="2.6" stroke-linecap="round"/>`),
    sampaikan: () => ic(`<path d="M8 12 h40 v26 h-24 l-10 10 v-10 h-6z" fill="#fff" ${L}/><text x="28" y="31" font-family="sans-serif" font-size="12" font-weight="800" fill="${OLD}" text-anchor="middle">20′</text><path d="M50 30 q8 4 6 14" fill="none" stroke="${KY}" stroke-width="2.4" stroke-linecap="round"/>`),
    tenang: () => ic(`<path d="M20 20 h24 l-4 34 h-16z" fill="${BLS}" ${L}/><path d="M22 32 h20" stroke="${BL}" stroke-width="2"/><path d="M48 12 q6 6 0 12 q-6 -6 0 -12z" fill="${BL}"/>`),
    kembali: () => ic(`<path d="M46 22 a16 16 0 1 0 4 16" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round"/><path d="M48 10 v14 h-14" fill="none" stroke="${OL}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 36 l-4 -4 a3 3 0 0 1 4 -4 a3 3 0 0 1 4 4z" fill="${KY}"/>`),
  };

  window.INFO.add(F, ICONS);
})();
