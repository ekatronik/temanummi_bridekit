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
  };

  window.INFO.add(F, ICONS);
})();
