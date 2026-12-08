/* Ilustrasi orisinal (SVG) untuk Teman Ummi (Bride Kit, Mom To Be Kit).
 * Setiap motif digambar di kanvas 240×180. `ILLUS.compose(nama, {tone})` menambahkan latar blob & hiasan.
 */
(function () {
  "use strict";
  const INK = "#4e4a42";
  const R = "#e4bfa8", RD = "#c29274", S = "#b7c9bb", SD = "#7a9283", G = "#e6d1a6", GD = "#c4a676", W = "#fdfbf6", B = "#efe8dc", WATER = "#bcd0cf";
  const L = `stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;
  const LN = `${L} fill="none"`;
  const heart = (x, y, s = 1, fill = RD, stroke = true) =>
    `<path d="M${x} ${y + 6 * s} l${-8 * s} ${-8 * s} a${5 * s} ${5 * s} 0 0 1 ${8 * s} ${-7 * s} a${5 * s} ${5 * s} 0 0 1 ${8 * s} ${7 * s}z" fill="${fill}" ${stroke ? L : ""}/>`;
  const spark = (x, y, s = 1, fill = GD) =>
    `<path d="M${x} ${y - 8 * s} q${1.5 * s} ${6.5 * s} ${8 * s} ${8 * s} q${-6.5 * s} ${1.5 * s} ${-8 * s} ${8 * s} q${-1.5 * s} ${-6.5 * s} ${-8 * s} ${-8 * s} q${6.5 * s} ${-1.5 * s} ${8 * s} ${-8 * s}z" fill="${fill}"/>`;
  const leaf = (x, y, rot = 0, fill = S) =>
    `<path transform="rotate(${rot} ${x} ${y})" d="M${x} ${y} q12 -14 26 -2 q-12 14 -26 2z" fill="${fill}" ${L}/>`;
  const txt = (x, y, t, size = 12, fill = INK, extra = "") =>
    `<text x="${x}" y="${y}" font-family="Fraunces, Georgia, serif" font-size="${size}" font-weight="600" fill="${fill}" text-anchor="middle" ${extra}>${t}</text>`;

  const M = {
    teacup: () => `
      <ellipse cx="120" cy="146" rx="60" ry="10" fill="${W}" ${L}/>
      <path d="M78 94 h82 v14 a41 41 0 0 1 -82 0z" fill="${R}" ${L}/>
      <path d="M160 100 q24 -2 20 18 q-4 14 -24 10" ${LN}/>
      <ellipse cx="119" cy="94" rx="41" ry="7" fill="${GD}" ${L}/>
      ${heart(119, 116, 0.8, W, false)}
      <path d="M104 80 q-8 -10 0 -20 q8 -10 0 -20" ${LN}/><path d="M128 78 q-8 -10 0 -20 q8 -10 0 -20" ${LN}/>
      ${leaf(44, 150, -20)}${leaf(176, 150, 200, SD)}`,
    notebook: () => `
      <path d="M58 72 q32 -12 62 4 v74 q-30 -14 -62 -4z" fill="${W}" ${L}/>
      <path d="M182 72 q-32 -12 -62 4 v74 q30 -14 62 -4z" fill="${W}" ${L}/>
      <path d="M70 92 q18 -6 38 2 M70 106 q18 -6 38 2 M70 120 q14 -4 28 1" ${LN} stroke-width="2"/>
      <path d="M132 94 q18 -8 38 -2 M132 108 q14 -6 28 -2" ${LN} stroke-width="2"/>
      ${heart(150, 126, 0.9)}
      <g transform="rotate(32 172 70)"><rect x="166" y="26" width="13" height="62" rx="3" fill="${GD}" ${L}/><path d="M166 88 l6.5 14 l6.5 -14z" fill="${W}" ${L}/></g>`,
    cloud: () => `
      <circle cx="152" cy="70" r="26" fill="${G}" ${L}/>
      <path d="M152 30 v-8 M184 42 l6 -6 M194 72 h8 M120 42 l-6 -6" ${LN}/>
      <path d="M66 132 a22 22 0 0 1 10 -42 a30 30 0 0 1 56 -8 a24 24 0 0 1 30 26 a22 22 0 0 1 -8 24z" fill="${W}" ${L}/>
      <path d="M86 146 q-4 8 0 10 q4 -2 0 -10z M112 150 q-4 8 0 10 q4 -2 0 -10z" fill="${WATER}" ${L}/>`,
    plant: () => `
      <path d="M120 112 V58" ${LN}/>
      <path d="M120 96 q-32 -2 -40 -26 q28 -4 40 26z" fill="${S}" ${L}/>
      <path d="M120 82 q30 -6 36 -32 q-30 0 -36 32z" fill="${SD}" ${L}/>
      <path d="M120 62 q-12 -18 0 -32 q12 14 0 32z" fill="${S}" ${L}/>
      <path d="M92 122 h56 l-8 34 h-40z" fill="${RD}" ${L}/>
      <rect x="86" y="110" width="68" height="14" rx="5" fill="${R}" ${L}/>
      ${spark(176, 116, 0.8)}${spark(64, 80, 0.6, R)}`,
    balloon: () => `
      <path d="M100 104 q-8 22 6 50" ${LN}/><path d="M144 92 q10 28 -6 62" ${LN}/>
      <ellipse cx="100" cy="72" rx="25" ry="31" fill="${R}" ${L}/><path d="M96 103 l4 6 l4 -6z" fill="${R}" ${L}/>
      <ellipse cx="144" cy="60" rx="23" ry="29" fill="${G}" ${L}/><path d="M140 89 l4 6 l4 -6z" fill="${G}" ${L}/>
      <path d="M88 58 q4 -12 14 -14 M134 46 q4 -10 12 -12" stroke="${W}" stroke-width="4" stroke-linecap="round" fill="none"/>
      <rect x="62" y="120" width="8" height="5" rx="1" fill="${SD}" transform="rotate(30 66 122)"/>
      <rect x="172" y="112" width="8" height="5" rx="1" fill="${RD}" transform="rotate(-20 176 114)"/>
      <rect x="178" y="70" width="8" height="5" rx="1" fill="${GD}" transform="rotate(50 182 72)"/>`,
    book: () => `
      <path d="M46 84 q38 -14 74 4 v66 q-36 -16 -74 -4z" fill="${W}" ${L}/>
      <path d="M194 84 q-38 -14 -74 4 v66 q36 -16 74 -4z" fill="${W}" ${L}/>
      <path d="M58 104 q24 -8 50 2 M58 118 q24 -8 50 2 M132 106 q26 -10 50 -2 M132 120 q26 -10 50 -2" ${LN} stroke-width="2"/>
      <path d="M150 80 v30 l7 -6 l7 6 v-32" fill="${RD}" ${L}/>
      <path d="M118 30 a18 18 0 1 0 14 30 a14 14 0 1 1 -14 -30z" fill="${G}" ${L}/>
      ${spark(150, 40, 0.8)}${spark(86, 52, 0.6, R)}`,
    house: () => `
      <circle cx="186" cy="44" r="14" fill="${G}" ${L}/>
      <rect x="76" y="88" width="90" height="64" fill="${W}" ${L}/>
      <path d="M64 94 L121 48 L178 94z" fill="${RD}" ${L}/>
      <path d="M150 64 v-16 h12 v26" fill="${R}" ${L}/>
      <path d="M108 152 v-28 a13 13 0 0 1 26 0 v28" fill="${G}" ${L}/>
      ${heart(92, 110, 0.9)}${heart(150, 110, 0.9, S)}
      <path d="M40 152 h160" ${LN}/>${leaf(52, 150, -30)}`,
    cake: () => `
      <ellipse cx="118" cy="152" rx="62" ry="8" fill="${W}" ${L}/>
      <path d="M72 106 h94 v38 a6 6 0 0 1 -6 6 h-82 a6 6 0 0 1 -6 -6z" fill="${G}" ${L}/>
      <path d="M72 104 a8 8 0 0 1 8 -8 h78 a8 8 0 0 1 8 8 v4 q-9 12 -19 0 q-9 12 -19 0 q-9 12 -19 0 q-9 12 -19 0 q-9 12 -19 0z" fill="${W}" ${L}/>
      <circle cx="119" cy="86" r="8" fill="${RD}" ${L}/><path d="M119 78 q4 -10 12 -12" ${LN}/>
      <ellipse cx="190" cy="140" rx="12" ry="15" fill="${W}" ${L}/>
      ${spark(54, 92, 0.7)}`,
    boat: () => `
      <path d="M40 148 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="${SD}" stroke-width="3" stroke-linecap="round"/>
      <path d="M60 156 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>
      <path d="M78 98 L52 150 M162 98 L188 150" ${LN}/>
      <ellipse cx="50" cy="152" rx="5" ry="10" fill="${GD}" ${L} transform="rotate(25 50 152)"/>
      <ellipse cx="190" cy="152" rx="5" ry="10" fill="${GD}" ${L} transform="rotate(-25 190 152)"/>
      <circle cx="98" cy="94" r="10" fill="${G}" ${L}/><circle cx="142" cy="94" r="10" fill="${G}" ${L}/>
      <path d="M86 122 q12 -24 24 0 M130 122 q12 -24 24 0" fill="${R}" ${L}/>
      <path d="M68 118 h104 l-14 24 h-76z" fill="${RD}" ${L}/>`,
    ring: () => `
      <circle cx="120" cy="114" r="32" fill="none" stroke="${INK}" stroke-width="13"/>
      <circle cx="120" cy="114" r="32" fill="none" stroke="${G}" stroke-width="8"/>
      <path d="M104 78 l16 -18 l16 18 l-16 14z" fill="${W}" ${L}/><path d="M104 78 h32 M120 60 v32" ${LN} stroke-width="1.6"/>
      ${spark(160, 64, 1)}${spark(76, 72, 0.7, R)}${spark(170, 140, 0.6)}`,
    lantern: () => `
      <path d="M120 18 V40" ${LN}/><circle cx="120" cy="44" r="5" fill="${GD}" ${L}/>
      <path d="M100 62 q20 -24 40 0z" fill="${GD}" ${L}/>
      <path d="M98 62 h44 l8 52 h-60z" fill="${G}" ${L}/>
      <path d="M110 72 h20 l4 34 h-28z" fill="${W}"/>
      <path d="M120 98 q-8 -8 0 -20 q8 12 0 20z" fill="${RD}"/>
      <path d="M90 114 h60 l-10 14 h-40z" fill="${GD}" ${L}/>
      <path d="M120 128 v10" ${LN}/>
      ${spark(64, 60, 0.9)}${spark(176, 86, 0.7)}${spark(70, 120, 0.5, R)}
      <path d="M176 44 a10 10 0 1 0 8 16 a8 8 0 1 1 -8 -16z" fill="${G}" ${L}/>`,
    mountain: () => `
      <circle cx="70" cy="52" r="16" fill="${G}" ${L}/>
      <path d="M30 154 L96 62 L162 154z" fill="${S}" ${L}/>
      <path d="M96 62 l-14 20 l8 -2 l6 8 l6 -8 l8 2z" fill="${W}" ${L}/>
      <path d="M96 154 L156 72 L216 154z" fill="${SD}" ${L}/>
      <path d="M156 72 l-12 16 l7 -1 l5 7 l5 -7 l7 1z" fill="${W}" ${L}/>
      <path d="M156 72 V44" ${LN}/><path d="M156 44 l18 6 l-18 6z" fill="${RD}" ${L}/>
      <path d="M118 152 q10 -20 24 -30 q12 -10 10 -30" fill="none" stroke="${W}" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>`,
    map: () => `
      <path d="M50 62 l46 -14 l46 14 l46 -14 v90 l-46 14 l-46 -14 l-46 14z" fill="${W}" ${L}/>
      <path d="M96 48 v90 M142 62 v90" ${LN} stroke-width="1.8"/>
      <path d="M66 128 q18 -30 44 -16 q26 14 38 -12 q8 -16 24 -18" fill="none" stroke="${RD}" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round"/>
      <path d="M62 120 l10 10 M72 120 l-10 10" ${LN}/>
      <path d="M172 100 q-16 -18 -16 -30 a16 16 0 0 1 32 0 q0 12 -16 30z" fill="${RD}" ${L}/><circle cx="172" cy="70" r="6" fill="${W}"/>`,
    envelope: () => `
      <rect x="62" y="74" width="116" height="74" rx="7" fill="${W}" ${L}/>
      <path d="M62 80 l58 40 l58 -40" ${LN}/><path d="M62 146 l42 -32 M178 146 l-42 -32" ${LN} stroke-width="1.8"/>
      ${heart(120, 118, 1.1)}
      ${heart(86, 48, 0.7, R)}${heart(160, 38, 0.9, R)}${heart(130, 26, 0.5, RD, false)}`,
    glass: () => `
      <path d="M92 62 h56 l-6 88 a6 6 0 0 1 -6 6 h-32 a6 6 0 0 1 -6 -6z" fill="${B}" ${L}/>
      <path d="M96 84 h48 l-4.5 64 a4 4 0 0 1 -4 4 h-31 a4 4 0 0 1 -4 -4z" fill="${G}"/>
      <path d="M92 62 h56 l-6 88 a6 6 0 0 1 -6 6 h-32 a6 6 0 0 1 -6 -6z" ${LN}/>
      <path d="M108 52 q-8 -10 0 -20 q8 -10 0 -20 M132 52 q-8 -10 0 -20 q8 -10 0 -20" ${LN}/>
      <path d="M62 118 q-10 6 -4 20 q14 8 30 -4" fill="${R}" ${L}/><path d="M178 118 q10 6 4 20 q-14 8 -30 -4" fill="${R}" ${L}/>`,
    traffic: () => `
      <rect x="114" y="118" width="12" height="40" fill="${GD}" ${L}/>
      <rect x="94" y="22" width="52" height="100" rx="14" fill="#6b665b" ${L}/>
      <circle cx="120" cy="44" r="11" fill="${RD}" ${L}/>
      <circle cx="120" cy="72" r="16" fill="${G}" opacity=".35"/><circle cx="120" cy="72" r="11" fill="${G}" ${L}/>
      <circle cx="120" cy="100" r="11" fill="${SD}" ${L}/>
      <path d="M150 72 h14 M150 60 l10 -6 M150 84 l10 6 M90 72 h-14 M90 60 l-10 -6 M90 84 l-10 6" ${LN}/>
      <path d="M60 158 h120" ${LN}/>`,
    tree: () => `
      <path d="M40 152 h160" ${LN}/>
      <path d="M108 152 q6 12 -8 20 M132 152 q-4 12 10 20 M120 152 v18" ${LN} stroke-width="2"/>
      <path d="M110 152 q4 -34 -2 -60 h26 q-8 28 -2 60z" fill="${GD}" ${L}/>
      <path d="M68 92 a28 28 0 0 1 14 -46 a34 34 0 0 1 60 -10 a30 30 0 0 1 36 36 a26 26 0 0 1 -18 34 h-80 a22 22 0 0 1 -12 -14z" fill="${SD}" ${L}/>
      <path d="M84 70 q10 -14 26 -12 M136 54 q14 2 20 14" stroke="${S}" stroke-width="5" stroke-linecap="round" fill="none"/>
      <ellipse cx="96" cy="96" rx="7" ry="9" fill="${G}" ${L}/><ellipse cx="150" cy="92" rx="7" ry="9" fill="${G}" ${L}/>
      <ellipse cx="126" cy="76" rx="7" ry="9" fill="${R}" ${L}/><ellipse cx="166" cy="70" rx="6" ry="8" fill="${G}" ${L}/>`,
    river: () => `
      <path d="M20 40 q60 6 84 54 q12 26 10 70 h30 q2 -42 -12 -72 q-26 -56 -112 -66z" fill="${WATER}" ${L}/>
      <path d="M220 34 q-64 10 -86 60 q-10 24 -6 70 h-14 q-2 -46 8 -72 q22 -54 98 -72z" fill="${G}" ${L}/>
      <path d="M112 116 q8 -8 16 0 M108 136 q10 -8 20 0" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round"/>
      <path d="M44 150 v-24 M50 150 v-30 M56 150 v-20" ${LN} stroke="${SD}"/>
      <path d="M184 150 v-22 M190 150 v-28" ${LN} stroke="${SD}"/>
      ${spark(178, 64, 0.6)}`,
    fence: () => {
      let bush = "";
      for (let i = 0; i < 5; i++) bush += `<circle cx="${84 + i * 18}" cy="122" r="14" fill="${i % 2 ? S : SD}" ${L}/>`;
      let fl = "";
      [[86, 114], [104, 126], [122, 112], [140, 124], [158, 116]].forEach(([x, y]) => (fl += `<circle cx="${x}" cy="${y}" r="4" fill="${RD}"/>`));
      return `
      <path d="M30 150 h180" ${LN}/>
      <rect x="34" y="96" width="38" height="54" fill="${W}" ${L}/><path d="M28 100 l25 -24 l25 24z" fill="${R}" ${L}/>
      <rect x="170" y="96" width="38" height="54" fill="${W}" ${L}/><path d="M164 100 l25 -24 l25 24z" fill="${G}" ${L}/>
      <rect x="47" y="124" width="12" height="26" fill="${GD}" ${L}/><rect x="183" y="124" width="12" height="26" fill="${GD}" ${L}/>
      <rect x="70" y="128" width="104" height="22" fill="${SD}" ${L}/>${bush}${fl}
      ${heart(120, 62, 0.9, R)}`;
    },
    bridge: () => `
      <path d="M20 150 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="${SD}" stroke-width="3" stroke-linecap="round"/>
      <rect x="10" y="118" width="40" height="40" fill="${S}" ${L}/><rect x="190" y="118" width="40" height="40" fill="${S}" ${L}/>
      <path d="M44 120 q76 -64 152 0" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
      <path d="M44 120 q76 -64 152 0" fill="none" stroke="${GD}" stroke-width="7" stroke-linecap="round"/>
      <path d="M44 120 h152" ${LN}/>
      <path d="M70 104 v16 M95 94 v26 M120 90 v30 M145 94 v26 M170 104 v16" ${LN} stroke-width="2"/>
      ${heart(120, 66, 1)}
      <circle cx="28" cy="104" r="8" fill="${R}" ${L}/><circle cx="212" cy="104" r="8" fill="${G}" ${L}/>`,
    fireworks: () => {
      const burst = (cx, cy, r, c) => {
        let s = "";
        for (let i = 0; i < 12; i++) {
          const a = (i / 12) * Math.PI * 2;
          s += `<path d="M${cx + Math.cos(a) * r * 0.35} ${cy + Math.sin(a) * r * 0.35} L${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
        }
        return s + `<circle cx="${cx}" cy="${cy}" r="4" fill="${c}"/>`;
      };
      return `${burst(82, 56, 34, RD)}${burst(160, 44, 26, GD)}${burst(176, 100, 16, SD)}
      <path d="M96 150 q24 14 48 0 l-6 -12 h-36z" fill="${GD}" ${L}/>
      <path d="M130 140 q10 -4 14 -12" ${LN}/>
      <path d="M118 136 q-10 -10 0 -26 q10 16 0 26z" fill="${G}" ${L}/><path d="M118 132 q-4 -5 0 -12 q4 7 0 12z" fill="${RD}"/>`;
    },
    fridge: () => `
      <rect x="82" y="30" width="76" height="124" rx="9" fill="${W}" ${L}/>
      <path d="M82 76 h76" ${LN}/><path d="M146 46 v18 M146 88 v26" ${LN} stroke-width="4"/>
      <rect x="96" y="90" width="26" height="30" fill="${G}" ${L} transform="rotate(-6 109 105)"/>
      <path d="M101 100 h14 M101 108 h10" ${LN} stroke-width="1.6" transform="rotate(-6 109 105)"/>
      ${heart(110, 52, 0.8)}<circle cx="128" cy="48" r="5" fill="${SD}"/>
      <ellipse cx="54" cy="146" rx="11" ry="13" fill="${W}" ${L}/><rect x="168" y="132" width="34" height="22" rx="3" fill="${G}" ${L}/>`,
    suitcase: () => `
      <path d="M100 58 v-12 a6 6 0 0 1 6 -6 h28 a6 6 0 0 1 6 6 v12" ${LN}/>
      <rect x="70" y="58" width="100" height="88" rx="12" fill="${RD}" ${L}/>
      <path d="M96 58 v88 M144 58 v88" stroke="${R}" stroke-width="6"/>
      <rect x="70" y="58" width="100" height="88" rx="12" ${LN}/>
      <circle cx="88" cy="152" r="6" fill="${W}" ${L}/><circle cx="152" cy="152" r="6" fill="${W}" ${L}/>
      <path d="M170 76 l16 6" ${LN}/><rect x="182" y="74" width="34" height="22" rx="4" fill="${G}" ${L} transform="rotate(14 199 85)"/>
      ${txt(199, 90, "20kg", 11, INK, 'transform="rotate(14 199 85)"')}`,
    envelopes: () => {
      const env = (x, y, rot, fill, label) => `<g transform="rotate(${rot} ${x + 36} ${y + 24})">
        <rect x="${x}" y="${y}" width="72" height="48" rx="4" fill="${fill}" ${L}/>
        <path d="M${x} ${y + 4} l36 22 l36 -22" ${LN} stroke-width="2"/>
        ${txt(x + 36, y + 42, label, 10, INK, 'font-style="italic"')}</g>`;
      return `${env(36, 96, -10, W, "beras")}${env(132, 96, 9, G, "sekolah")}${env(84, 62, -2, R, "jaga-jaga")}${spark(196, 62, 0.8)}`;
    },
    scale: () => `
      <path d="M120 40 V146" ${LN}/><path d="M96 150 h48" ${LN} stroke-width="4"/>
      <circle cx="120" cy="40" r="6" fill="${GD}" ${L}/>
      <path d="M56 58 L184 58" ${LN} stroke-width="4"/>
      <path d="M62 58 L46 102 M62 58 L78 102 M178 58 L162 102 M178 58 L194 102" ${LN} stroke-width="1.8"/>
      <path d="M40 102 h44 a22 12 0 0 1 -44 0z" fill="${R}" ${L}/><path d="M156 102 h44 a22 12 0 0 1 -44 0z" fill="${G}" ${L}/>
      ${heart(62, 98, 0.9)}
      <ellipse cx="172" cy="96" rx="9" ry="4" fill="${GD}" ${L}/><ellipse cx="186" cy="92" rx="9" ry="4" fill="${GD}" ${L}/>`,
    basket: () => `
      <ellipse cx="96" cy="82" rx="18" ry="22" fill="${G}" ${L} transform="rotate(-20 96 82)"/>
      <path d="M128 92 q8 -30 30 -36 q-4 4 -2 8 q-20 8 -22 30z" fill="${RD}" ${L}/>
      <path d="M150 96 q-4 -26 12 -40" ${LN}/>${leaf(104, 62, -60)}${leaf(156, 58, -20, SD)}
      <path d="M58 98 h124 l-14 54 h-96z" fill="${GD}" ${L}/>
      <path d="M66 116 h108 M70 132 h100 M92 98 l-6 54 M120 98 v54 M148 98 l6 54" ${LN} stroke-width="1.8"/>
      <path d="M78 98 q42 -60 84 0" ${LN}/>`,
    tire: () => `
      <circle cx="116" cy="100" r="50" fill="#6b665b" ${L}/>
      <circle cx="116" cy="100" r="28" fill="${W}" ${L}/><circle cx="116" cy="100" r="9" fill="${GD}" ${L}/>
      <path d="M116 72 v19 M116 109 v19 M88 100 h19 M125 100 h19" ${LN} stroke-width="2"/>
      <path d="M74 70 l8 6 M158 70 l-8 6 M74 130 l8 -6 M158 130 l-8 -6" stroke="${W}" stroke-width="3" stroke-linecap="round"/>
      <g transform="rotate(-35 186 140)"><rect x="180" y="104" width="12" height="52" rx="4" fill="${SD}" ${L}/><path d="M176 104 a10 10 0 1 1 20 0 h-6 v-6 h-8 v6z" fill="${SD}" ${L}/></g>
      ${spark(60, 52, 0.7)}`,
    certificate: () => `
      <rect x="62" y="40" width="112" height="112" rx="6" fill="${W}" ${L}/>
      <path d="M78 64 h80 M78 80 h80 M78 96 h56 M78 112 h40" ${LN} stroke-width="2"/>
      <path d="M152 126 l-8 30 l12 -8 l8 12 l4 -32" fill="${RD}" ${L}/>
      <circle cx="156" cy="124" r="15" fill="${G}" ${L}/>${spark(156, 124, 0.7, W)}
      <path d="M40 152 h160" ${LN}/>${leaf(44, 150, -30)}${leaf(196, 150, 210, SD)}`,
    beads: () => {
      let s = "";
      const cols = [RD, G, S, R, GD, SD];
      for (let i = 0; i < 13; i++) {
        const a = Math.PI * (0.08 + (i / 13) * 0.84);
        s += `<circle cx="${120 - Math.cos(a) * 72}" cy="${50 + Math.sin(a) * 82}" r="8" fill="${cols[i % 6]}" ${L}/>`;
      }
      return `<path d="M50 56 q70 140 140 0" ${LN} stroke-width="1.6"/>${s}
        <circle cx="198" cy="58" r="8" fill="${cols[1]}" ${L} opacity=".9"/><path d="M190 40 l18 -14" ${LN}/><circle cx="210" cy="24" r="3" fill="none" ${L}/>`;
    },
    stethoscope: () => `
      <path d="M86 40 v34 a34 34 0 0 0 68 0 v-34" ${LN} stroke-width="4"/>
      <path d="M120 108 v14 a20 20 0 0 0 40 0 v-6" ${LN} stroke-width="4"/>
      <circle cx="160" cy="108" r="13" fill="${G}" ${L}/><circle cx="160" cy="108" r="6" fill="${W}" ${L}/>
      <circle cx="86" cy="38" r="5" fill="${GD}" ${L}/><circle cx="154" cy="38" r="5" fill="${GD}" ${L}/>
      ${heart(70, 128, 1.1, R)}${spark(190, 60, 0.6)}`,
    cap: () => `
      <path d="M86 98 v24 q34 18 68 0 v-24" fill="${RD}" ${L}/>
      <path d="M52 84 l68 -28 l68 28 l-68 28z" fill="#6b665b" ${L}/>
      <path d="M120 84 l40 14 v30" ${LN}/><path d="M154 128 h12 l-2 14 h-8z" fill="${G}" ${L}/>
      ${spark(64, 52, 0.8)}${spark(186, 50, 0.6, R)}
      <rect x="92" y="130" width="56" height="24" rx="4" fill="${W}" ${L} transform="rotate(-6 120 142)"/>`,
    doors: () => `
      <path d="M30 152 h180" ${LN}/>
      <path d="M44 152 v-62 a20 20 0 0 1 40 0 v62z" fill="${S}" ${L}/>
      <path d="M100 152 v-84 a20 20 0 0 1 40 0 v84z" fill="${RD}" ${L}/>
      <path d="M156 152 v-56 a20 20 0 0 1 40 0 v56z" fill="${G}" ${L}/>
      <circle cx="76" cy="122" r="3" fill="${INK}"/><circle cx="132" cy="114" r="3" fill="${INK}"/><circle cx="188" cy="126" r="3" fill="${INK}"/>
      <g transform="rotate(-30 120 40)"><circle cx="112" cy="40" r="8" fill="none" stroke="${GD}" stroke-width="4"/><path d="M120 40 h20 v6 M134 40 v6" stroke="${GD}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`,
    puzzle: () => {
      const pc = (x, y, fill) => `<rect x="${x}" y="${y}" width="46" height="46" rx="6" fill="${fill}" ${L}/>`;
      return `${pc(72, 42, R)}${pc(122, 42, G)}${pc(72, 92, S)}${pc(122, 92, RD)}
        <circle cx="120" cy="65" r="8" fill="${R}" ${L}/><circle cx="95" cy="90" r="8" fill="${S}" ${L}/>
        <circle cx="145" cy="90" r="8" fill="${G}" ${L}/><circle cx="120" cy="115" r="8" fill="${RD}" ${L}/>
        ${heart(95, 64, 0.7, W, false)}${spark(196, 56, 0.8)}${spark(44, 130, 0.6, R)}`;
    },
    ticket: () => `
      <g transform="rotate(-10 120 96)">
      <path d="M50 64 h140 v18 a12 12 0 0 0 0 24 v18 h-140 v-18 a12 12 0 0 0 0 -24z" fill="${G}" ${L}/>
      <path d="M150 66 v58" ${LN} stroke-dasharray="4 6"/>
      ${txt(100, 92, "TIKET", 16)}${txt(100, 110, "festival", 11, RD, 'font-style="italic"')}
      ${spark(172, 95, 0.9, RD)}</g>`,
    bento: () => `
      <rect x="48" y="84" width="112" height="68" rx="10" fill="${W}" ${L}/>
      <path d="M104 84 v68" ${LN} stroke-width="2"/>
      <path d="M60 130 q16 -32 34 0z" fill="${W}" ${L}/><circle cx="72" cy="120" r="1.5" fill="${INK}"/><circle cx="82" cy="116" r="1.5" fill="${INK}"/>
      <path d="M116 120 q4 -18 22 -16 q14 2 12 16 q-2 12 -18 10 l-8 10 l-6 -6z" fill="${GD}" ${L}/>
      ${leaf(62, 104, -10)}
      <path d="M170 88 h34 l-5 64 h-24z" fill="${R}" ${L}/><path d="M190 88 l6 -24 h10" ${LN}/>`,
    contract: () => `
      <rect x="66" y="30" width="100" height="126" rx="6" fill="${W}" ${L}/>
      <path d="M82 52 h68" ${LN} stroke-width="4"/>
      <rect x="82" y="70" width="12" height="12" rx="2" fill="${S}" ${L}/><path d="M85 76 l3 3 l6 -7" ${LN} stroke-width="2"/><path d="M102 76 h46" ${LN} stroke-width="2"/>
      <rect x="82" y="92" width="12" height="12" rx="2" fill="${S}" ${L}/><path d="M85 98 l3 3 l6 -7" ${LN} stroke-width="2"/><path d="M102 98 h38" ${LN} stroke-width="2"/>
      <rect x="82" y="114" width="12" height="12" rx="2" fill="${W}" ${L}/><path d="M102 120 h42" ${LN} stroke-width="2"/>
      <path d="M86 142 q8 -10 14 0 q6 8 12 -4 q4 -6 10 2" ${LN} stroke="${RD}"/>
      <g transform="rotate(30 178 112)"><rect x="172" y="70" width="12" height="60" rx="3" fill="${GD}" ${L}/><path d="M172 130 l6 13 l6 -13z" fill="${W}" ${L}/></g>`,
    tag: () => `
      <path d="M58 70 l46 -30 h56 a8 8 0 0 1 8 8 v56 l-30 46 a8 8 0 0 1 -11 2 l-68 -71 a8 8 0 0 1 -1 -11z" fill="${R}" ${L} transform="rotate(8 112 92)"/>
      <circle cx="148" cy="60" r="7" fill="${W}" ${L}/>
      ${txt(108, 104, "80%", 22, INK, 'transform="rotate(-37 108 98)"')}
      <path d="M150 60 q30 -26 52 -6" ${LN} stroke-width="2"/>
      <circle cx="184" cy="128" r="18" fill="${W}" ${L}/><path d="M197 141 l14 14" ${LN} stroke-width="5"/>
      ${txt(184, 134, "?", 18, RD)}`,
    film: () => `
      <rect x="60" y="78" width="120" height="74" rx="6" fill="#6b665b" ${L}/>
      <g transform="rotate(-14 62 74)"><rect x="60" y="56" width="120" height="20" rx="3" fill="${W}" ${L}/>
      <path d="M78 56 l-10 20 M102 56 l-10 20 M126 56 l-10 20 M150 56 l-10 20 M174 56 l-10 20" stroke="${INK}" stroke-width="5"/></g>
      <rect x="60" y="78" width="120" height="16" fill="${W}" ${L}/>
      <path d="M78 78 l-10 16 M102 78 l-10 16 M126 78 l-10 16 M150 78 l-10 16 M174 78 l-10 16" stroke="${INK}" stroke-width="5"/>
      ${heart(120, 124, 1.3, R)}${spark(198, 50, 0.8)}${spark(40, 120, 0.6, R)}`,
    gift: () => `
      <rect x="70" y="86" width="100" height="66" rx="4" fill="${R}" ${L}/>
      <rect x="62" y="70" width="116" height="22" rx="4" fill="${RD}" ${L}/>
      <path d="M112 70 v82 h16 v-82z" fill="${G}" ${L}/>
      <path d="M120 70 q-34 -30 -38 -10 q-2 14 38 10z" fill="${G}" ${L}/><path d="M120 70 q34 -30 38 -10 q2 14 -38 10z" fill="${G}" ${L}/>
      ${spark(56, 48, 0.8)}${spark(190, 56, 0.9)}${spark(196, 120, 0.5, R)}`,
    palette: () => {
      let g = "";
      const cols = [R, G, S, W, RD, B, SD, G, R];
      for (let i = 0; i < 9; i++) g += `<rect x="${92 + (i % 3) * 20}" y="${54 + Math.floor(i / 3) * 20}" width="17" height="17" rx="3" fill="${cols[i]}" ${L} stroke-width="1.6"/>`;
      return `<rect x="82" y="30" width="78" height="128" rx="12" fill="${W}" ${L}/>
        <circle cx="121" cy="42" r="2.5" fill="${INK}"/>${g}<path d="M94 128 h54 M94 138 h36" ${LN} stroke-width="2"/>
        <g transform="rotate(20 186 120)"><rect x="170" y="80" width="30" height="66" rx="5" fill="${G}" ${L}/><rect x="170" y="80" width="30" height="22" rx="5" fill="${RD}" ${L}/></g>
        ${leaf(50, 140, -40)}`;
    },
    chat: () => `
      <path d="M50 52 h86 a10 10 0 0 1 10 10 v36 a10 10 0 0 1 -10 10 h-58 l-18 14 v-14 h-10 a10 10 0 0 1 -10 -10 v-36 a10 10 0 0 1 10 -10z" fill="${W}" ${L}/>
      <circle cx="74" cy="80" r="4" fill="${INK}"/><circle cx="93" cy="80" r="4" fill="${INK}"/><circle cx="112" cy="80" r="4" fill="${INK}"/>
      <path d="M190 92 h-74 a10 10 0 0 0 -10 10 v30 a10 10 0 0 0 10 10 h48 l16 12 v-12 h10 a10 10 0 0 0 10 -10 v-30 a10 10 0 0 0 -10 -10z" fill="${R}" ${L}/>
      ${heart(153, 116, 1, W, false)}`,
    star: () => `
      <circle cx="104" cy="96" r="44" fill="${SD}" ${L}/>
      <path d="M104 70 l8 17 l19 2 l-14 13 l4 19 l-17 -10 l-17 10 l4 -19 l-14 -13 l19 -2z" fill="${W}" ${L} stroke-width="2"/>
      <rect x="156" y="62" width="50" height="14" rx="7" fill="${W}" ${L}/><rect x="156" y="86" width="40" height="14" rx="7" fill="${W}" ${L}/><rect x="156" y="110" width="46" height="14" rx="7" fill="${W}" ${L}/>
      <circle cx="148" cy="69" r="5" fill="${R}" ${L} stroke-width="1.6"/><circle cx="148" cy="93" r="5" fill="${G}" ${L} stroke-width="1.6"/><circle cx="148" cy="117" r="5" fill="${S}" ${L} stroke-width="1.6"/>`,
    stage: () => `
      <path d="M92 30 L60 150 h120 L148 30z" fill="${G}" opacity=".45"/>
      <path d="M20 26 h200" ${LN} stroke-width="5"/>
      <path d="M22 28 q10 60 -2 124 h40 q-16 -40 -4 -80 q8 -26 12 -44z" fill="${RD}" ${L}/>
      <path d="M218 28 q-10 60 2 124 h-40 q16 -40 4 -80 q-8 -26 -12 -44z" fill="${RD}" ${L}/>
      <path d="M30 150 h180 v10 h-180z" fill="${GD}" ${L}/>
      ${heart(120, 112, 1.6, R)}${spark(98, 80, 0.6, W)}${spark(146, 72, 0.8, W)}`,
    calendar: () => {
      let g = "";
      for (let i = 0; i < 12; i++) g += `<circle cx="${84 + (i % 4) * 24}" cy="${88 + Math.floor(i / 4) * 20}" r="3" fill="${INK}" opacity=".5"/>`;
      return `<rect x="64" y="44" width="112" height="108" rx="10" fill="${W}" ${L}/>
        <path d="M64 54 a10 10 0 0 1 10 -10 h92 a10 10 0 0 1 10 10 v14 h-112z" fill="${RD}" ${L}/>
        <path d="M92 36 v18 M148 36 v18" ${LN} stroke-width="4"/>${g}
        <circle cx="156" cy="128" r="14" fill="none" stroke="${RD}" stroke-width="3"/>${txt(156, 132, "H", 12, RD)}
        ${spark(196, 48, 0.8)}`;
    },
    music: () => `
      <rect x="58" y="40" width="86" height="114" rx="6" fill="${W}" ${L} transform="rotate(-6 101 97)"/>
      <path d="M72 66 h56 M72 84 h48 M72 102 h56 M72 120 h40" ${LN} stroke-width="2" transform="rotate(-6 101 97)"/>
      <path d="M162 116 v-56 l34 -10 v52" ${LN} stroke-width="4"/>
      <ellipse cx="154" cy="118" rx="10" ry="8" fill="${RD}" ${L}/><ellipse cx="188" cy="104" rx="10" ry="8" fill="${RD}" ${L}/>
      ${spark(200, 36, 0.7)}`,
    clipboard: () => `
      <rect x="70" y="40" width="96" height="116" rx="8" fill="${GD}" ${L}/>
      <rect x="80" y="54" width="76" height="94" rx="3" fill="${W}" ${L}/>
      <rect x="98" y="32" width="40" height="16" rx="5" fill="${R}" ${L}/>
      <path d="M90 74 l4 4 l8 -9 M90 96 l4 4 l8 -9" ${LN} stroke="${SD}"/><path d="M110 74 h36 M110 96 h30 M110 118 h34" ${LN} stroke-width="2"/>
      <rect x="89" y="112" width="12" height="12" rx="2" fill="none" ${L} stroke-width="2"/>
      <path d="M180 74 a20 20 0 0 1 36 0 v18" ${LN} stroke-width="4"/><rect x="174" y="80" width="12" height="20" rx="5" fill="${RD}" ${L}/><path d="M212 96 q0 14 -14 16" ${LN} stroke-width="2"/>`,
    pouch: () => `
      <path d="M50 78 q70 -16 140 0 l-6 60 q-64 18 -128 0z" fill="${R}" ${L}/>
      <path d="M52 86 q68 -14 136 0" ${LN} stroke-dasharray="3 5" stroke-width="2"/>
      <circle cx="186" cy="80" r="6" fill="${G}" ${L}/>
      <rect x="78" y="44" width="14" height="36" rx="3" fill="${RD}" ${L} transform="rotate(-14 85 62)"/>
      <rect x="78" y="34" width="14" height="14" rx="3" fill="${G}" ${L} transform="rotate(-14 85 62)"/>
      <path d="M124 70 l20 -34 q4 -6 8 0 l-4 8" ${LN} stroke="${GD}"/>
      <rect x="152" y="52" width="22" height="26" rx="4" fill="${W}" ${L} transform="rotate(12 163 65)"/>
      ${heart(120, 110, 1, W, false)}`,
    phone: () => `
      <rect x="86" y="30" width="72" height="128" rx="12" fill="#6b665b" ${L}/>
      <rect x="93" y="44" width="58" height="96" rx="4" fill="${W}"/>
      ${heart(122, 92, 1.6, R)}<circle cx="138" cy="54" r="4" fill="${RD}"/>
      <path d="M40 110 q-12 -20 4 -34 q18 4 16 22" fill="${G}" ${L}/><path d="M200 70 q16 -6 18 10 q-6 14 -20 8" fill="${S}" ${L}/>
      ${spark(56, 52, 0.7)}`,
    keys: () => `
      <circle cx="96" cy="70" r="24" fill="none" stroke="${INK}" stroke-width="9"/><circle cx="96" cy="70" r="24" fill="none" stroke="${GD}" stroke-width="5"/>
      <g transform="rotate(28 120 92)"><circle cx="120" cy="96" r="12" fill="${G}" ${L}/><path d="M120 108 v44 h10 M120 132 h8 M120 144 h6" ${LN} stroke-width="5" stroke="${INK}"/><path d="M120 108 v44 h10 M120 132 h8 M120 144 h6" fill="none" stroke="${G}" stroke-width="2.5" stroke-linecap="round"/></g>
      <path d="M78 88 l-12 30" ${LN}/>${heart(62, 128, 1.4)}
      <path d="M152 70 l-6 -14 l38 -22 l34 30 l-6 12" fill="${R}" ${L}/><rect x="152" y="66" width="56" height="44" fill="${W}" ${L}/><rect x="172" y="84" width="14" height="26" fill="${GD}" ${L}/>`,
    pillows: () => `
      <rect x="40" y="40" width="160" height="50" rx="12" fill="${GD}" ${L}/>
      <rect x="40" y="96" width="160" height="56" rx="8" fill="${W}" ${L}/>
      <path d="M40 120 h160" ${LN} stroke-width="1.8"/>
      <path d="M52 100 q30 -26 64 -6 q4 16 -10 24 q-30 8 -54 -4 q-10 -6 0 -14z" fill="${R}" ${L}/>
      <path d="M124 94 q32 -20 64 2 q6 14 -8 24 q-30 8 -52 -4 q-12 -8 -4 -22z" fill="${S}" ${L}/>
      ${heart(120, 58, 0.8, W, false)}`,
    wallet: () => `
      <rect x="54" y="62" width="128" height="86" rx="12" fill="${SD}" ${L}/>
      <rect x="70" y="44" width="76" height="40" rx="5" fill="${G}" ${L} transform="rotate(-8 108 64)"/>
      <path d="M54 82 h128" ${LN}/>
      <rect x="140" y="92" width="50" height="34" rx="8" fill="${S}" ${L}/><circle cx="156" cy="109" r="5" fill="${W}" ${L}/>
      <circle cx="200" cy="146" r="11" fill="${G}" ${L}/><circle cx="182" cy="152" r="9" fill="${G}" ${L}/>
      ${txt(200, 150, "Rp", 8)}`,
    waves: () => `
      <path d="M30 128 q15 -10 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 v40 h-180z" fill="${WATER}" ${L}/>
      <path d="M40 150 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="120" cy="104" r="34" fill="${RD}" ${L}/><circle cx="120" cy="104" r="15" fill="${WATER}" ${L}/>
      <path d="M96 80 l8 8 M144 80 l-8 8 M96 128 l8 -8 M144 128 l-8 -8" stroke="${W}" stroke-width="9"/>
      ${spark(186, 54, 0.8)}<circle cx="60" cy="56" r="14" fill="${G}" ${L}/>`,
    bug: () => `
      <circle cx="104" cy="104" r="36" fill="${RD}" ${L}/>
      <path d="M104 68 v72" ${LN}/><path d="M80 82 a24 24 0 0 1 48 0z" fill="#6b665b" ${L}/>
      <circle cx="90" cy="100" r="5" fill="#6b665b"/><circle cx="118" cy="98" r="5" fill="#6b665b"/><circle cx="94" cy="122" r="4" fill="#6b665b"/><circle cx="116" cy="124" r="4" fill="#6b665b"/>
      <path d="M94 66 l-8 -12 M114 66 l8 -12 M70 98 h-14 M138 98 h14 M72 122 l-12 8 M136 122 l12 8" ${LN}/>
      <path d="M180 60 a26 26 0 1 1 -24 -10" ${LN} stroke="${SD}" stroke-width="4"/><path d="M150 42 l8 9 l-11 4" ${LN} stroke="${SD}" stroke-width="4"/>
      ${heart(176, 84, 0.7, S, false)}`,
    tv: () => `
      <path d="M100 40 l20 18 l20 -18" ${LN}/>
      <rect x="56" y="58" width="128" height="86" rx="14" fill="${GD}" ${L}/>
      <rect x="68" y="70" width="84" height="62" rx="8" fill="${W}" ${L}/>
      <circle cx="168" cy="84" r="5" fill="${W}" ${L}/><circle cx="168" cy="104" r="5" fill="${W}" ${L}/>
      <path d="M78 144 l-6 12 M162 144 l6 12" ${LN}/>
      <path d="M86 100 h40 l-8 -8 M126 100 l-8 8" ${LN} stroke="${RD}" stroke-width="3"/>
      ${spark(198, 44, 0.8)}`,
    heartbeat: () => `
      <path d="M120 150 C76 122 46 98 46 68 a32 32 0 0 1 74 -16 a32 32 0 0 1 74 16 c0 30 -30 54 -74 82z" fill="${R}" ${L}/>
      <path d="M40 104 h46 l12 -26 l18 52 l14 -40 l10 14 h60" ${LN} stroke="${W}" stroke-width="7"/>
      <path d="M40 104 h46 l12 -26 l18 52 l14 -40 l10 14 h60" ${LN} stroke="${RD}" stroke-width="3.4"/>
      ${spark(196, 46, 0.8)}${leaf(46, 150, -30)}${leaf(194, 150, 210, SD)}`,
    shield: () => `
      <rect x="128" y="34" width="66" height="116" rx="12" fill="#6b665b" ${L}/>
      <rect x="135" y="48" width="52" height="86" rx="4" fill="${W}"/>
      <path d="M144 62 h34 M144 74 h26" ${LN} stroke-width="2" stroke="${R}"/>
      <path d="M86 52 l40 14 v30 q0 34 -40 52 q-40 -18 -40 -52 v-30z" fill="${S}" ${L}/>
      <path d="M68 98 l12 12 l24 -26" ${LN} stroke="${W}" stroke-width="6"/>
      ${spark(206, 40, 0.7)}`,
    mirror: () => `
      <ellipse cx="104" cy="82" rx="42" ry="52" fill="${W}" ${L}/>
      <ellipse cx="104" cy="82" rx="32" ry="42" fill="${B}" ${L} stroke-width="2"/>
      <path d="M88 60 q8 -12 22 -12" stroke="${W}" stroke-width="5" stroke-linecap="round" fill="none"/>
      <path d="M104 134 v18 M84 156 h40" ${LN} stroke-width="4"/>
      <rect x="150" y="96" width="50" height="64" rx="8" fill="${G}" ${L}/>
      <circle cx="175" cy="120" r="12" fill="${W}" ${L}/><path d="M160 150 q15 -16 30 0" ${LN}/>
      ${spark(196, 66, 0.8)}`,
    coins: () => `
      <ellipse cx="86" cy="98" rx="38" ry="38" fill="${G}" ${L}/><ellipse cx="86" cy="98" rx="28" ry="28" fill="none" ${L} stroke-width="1.8"/>
      ${txt(86, 106, "1", 22, INK)}
      <ellipse cx="160" cy="88" rx="38" ry="38" fill="${R}" ${L}/><ellipse cx="160" cy="88" rx="28" ry="28" fill="none" ${L} stroke-width="1.8"/>
      ${heart(160, 92, 1, W, false)}
      <path d="M60 40 q8 -10 18 -2 M178 30 q10 -8 18 2" ${LN} stroke-width="2"/>
      <path d="M50 150 h140" ${LN}/>${spark(204, 140, 0.7)}`,
    battery: () => `
      <rect x="56" y="62" width="118" height="64" rx="12" fill="${W}" ${L}/>
      <rect x="174" y="80" width="12" height="28" rx="3" fill="${GD}" ${L}/>
      <rect x="66" y="72" width="30" height="44" rx="4" fill="${SD}"/>
      <rect x="100" y="72" width="30" height="44" rx="4" fill="${S}"/>
      <path d="M138 80 l-8 16 h12 l-8 16" ${LN} stroke="${GD}" stroke-width="3"/>
      ${heart(120, 40, 1, R)}${spark(60, 148, 0.7)}${spark(190, 140, 0.6, R)}`,
    report: () => `
      <rect x="62" y="34" width="104" height="124" rx="8" fill="${W}" ${L}/>
      <rect x="62" y="34" width="104" height="26" rx="8" fill="${S}" ${L}/>
      <path d="M78 78 h40 M78 98 h40 M78 118 h40 M78 138 h40" ${LN} stroke-width="2"/>
      ${txt(144, 84, "A", 14, SD)}${txt(144, 104, "B", 14, SD)}${txt(144, 124, "C", 14, RD)}${txt(144, 144, "A", 14, SD)}
      <circle cx="184" cy="132" r="20" fill="${G}" ${L}/>${heart(184, 136, 0.9, W, false)}
      ${spark(190, 52, 0.8)}`,
    pen: () => `
      <rect x="56" y="54" width="120" height="96" rx="6" fill="${W}" ${L} transform="rotate(-4 116 102)"/>
      <path d="M72 80 h86 M72 98 h86 M72 116 h60" ${LN} stroke-width="2" stroke="${R}" transform="rotate(-4 116 102)"/>
      <g transform="rotate(40 170 90)"><rect x="164" y="34" width="13" height="70" rx="3" fill="${RD}" ${L}/><path d="M164 104 l6.5 15 l6.5 -15z" fill="${W}" ${L}/></g>
      ${spark(60, 44, 0.8)}`,

    /* ---- motif Mom To Be Kit ---- */
    testpack: () => `
      <g transform="rotate(-16 120 98)">
        <rect x="58" y="80" width="128" height="34" rx="16" fill="${W}" ${L}/>
        <rect x="150" y="80" width="36" height="34" rx="16" fill="${S}" ${L}/>
        <rect x="92" y="88" width="40" height="18" rx="5" fill="${B}" ${L}/>
        <path d="M104 91 v12 M120 91 v12" stroke="${RD}" stroke-width="3.4" stroke-linecap="round"/>
      </g>
      ${heart(118, 52, 1.1)}${spark(70, 52, 0.8)}${spark(184, 138, 0.7, R)}`,
    bump: () => `
      <circle cx="120" cy="98" r="50" fill="${R}" ${L}/>
      ${heart(120, 102, 1.8, W, false)}
      <path d="M64 136 q22 -14 44 2" ${LN}/><path d="M176 136 q-22 -14 -44 2" ${LN}/>
      ${spark(186, 46, 0.8)}${spark(56, 56, 0.6, GD)}${leaf(40, 150, -20)}`,
    fruit: () => `
      <path d="M40 140 h160" ${LN}/>
      <circle cx="62" cy="134" r="4" fill="${GD}" ${L}/>
      <circle cx="92" cy="127" r="11" fill="${S}" ${L}/>
      <circle cx="148" cy="112" r="26" fill="${RD}" ${L}/>
      <path d="M148 86 q2 -10 8 -14" ${LN}/>${leaf(154, 78, -30)}
      <path d="M136 100 q4 -6 10 -6" stroke="${W}" stroke-width="3.4" stroke-linecap="round" fill="none"/>
      ${spark(196, 56, 0.8)}`,
    ultrasound: () => `
      <rect x="54" y="36" width="132" height="94" rx="12" fill="#4e4a42" ${L}/>
      <path d="M84 112 a36 36 0 0 1 72 0" stroke="#8a8478" stroke-width="2" fill="none"/>
      <path d="M104 98 q-6 -22 14 -26 q18 -2 18 14 q0 18 -20 18 q-10 0 -12 -6z" fill="#e6e0d4"/>
      <circle cx="122" cy="80" r="3" fill="${RD}"/>
      <rect x="110" y="130" width="20" height="14" fill="${GD}" ${L}/><path d="M92 148 h56" ${LN}/>
      ${heart(196, 52, 0.9)}${spark(44, 150, 0.7)}`,
    moon: () => `
      <path d="M140 34 a50 50 0 1 0 36 86 a38 38 0 1 1 -36 -86z" fill="${G}" ${L}/>
      ${spark(70, 60, 1)}${spark(180, 50, 0.7)}${spark(190, 140, 0.6, R)}${spark(60, 140, 0.6, R)}`,
    footprints: () => {
      const foot = (x, y, r, fill) => `<g transform="rotate(${r} ${x} ${y})"><path d="M${x} ${y - 20} q15 2 13 22 q-2 22 -13 22 q-11 0 -12 -20 q-1 -24 12 -24z" fill="${fill}" ${L}/>
        <circle cx="${x - 9}" cy="${y - 30}" r="5" fill="${fill}" ${L}/><circle cx="${x + 1}" cy="${y - 33}" r="4" fill="${fill}" ${L}/><circle cx="${x + 9}" cy="${y - 30}" r="3.5" fill="${fill}" ${L}/></g>`;
      return `${foot(98, 108, -12, R)}${foot(146, 92, 10, S)}${heart(190, 140, 0.8)}${spark(56, 56, 0.8)}`;
    },
    onesie: () => `
      <path d="M92 44 h56 l28 18 l-12 22 l-14 -7 v57 q0 10 -10 10 h-8 v-12 h-20 v12 h-8 q-10 0 -10 -10 v-57 l-14 7 l-12 -22z" fill="${R}" ${L}/>
      <path d="M106 44 q14 14 28 0" ${LN}/>
      ${heart(120, 104, 1, W, false)}
      <path d="M40 40 h160" stroke="${INK}" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/>
      ${spark(196, 140, 0.7)}`,
    sneaker: () => `
      <path d="M52 124 q0 -28 18 -36 l22 -6 q8 16 28 16 l32 18 q28 6 36 18 v8 h-136z" fill="${W}" ${L}/>
      <path d="M52 136 h136 v6 q0 8 -8 8 h-120 q-8 0 -8 -8z" fill="${S}" ${L}/>
      <path d="M98 98 l8 -6 M108 104 l8 -6 M118 108 l8 -6" ${LN} stroke-width="2"/>
      <path d="M34 100 h12 M28 114 h16 M36 128 h10" ${LN} stroke="${SD}"/>
      ${spark(182, 60, 0.8)}${heart(150, 62, 0.8, R)}`,
  };

  /* latar blob & hiasan */
  const BLOBS = [
    "M60 22 C100 2 170 8 205 40 C238 70 228 130 196 156 C160 184 84 182 46 158 C10 134 6 74 24 50 C34 36 44 30 60 22Z",
    "M48 34 C84 4 160 4 198 30 C236 56 236 116 210 146 C180 180 100 184 56 162 C16 142 4 92 16 64 C24 48 34 42 48 34Z",
    "M70 18 C120 6 186 18 214 56 C240 92 220 146 178 164 C132 184 70 176 38 146 C6 116 12 62 36 40 C46 30 56 22 70 18Z",
  ];
  const TONES = {
    rose: ["#f6e8de", "#ecd3c3"],
    sage: ["#e8eee8", "#cfdcd2"],
    gold: ["#f6eedd", "#e8d9b8"],
    cream: ["#f6f2ea", "#e6ddcd"],
  };

  function compose(name, opts = {}) {
    const draw = M[name];
    if (!draw) return "";
    const toneKey = opts.tone || "rose";
    const [bg, dot] = TONES[toneKey] || TONES.rose;
    const blob = BLOBS[(opts.seed || 0) % BLOBS.length];
    return `<svg class="illus" viewBox="0 0 240 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      <path d="${blob}" fill="${bg}"/>
      <circle cx="30" cy="30" r="4" fill="${dot}"/><circle cx="214" cy="150" r="5" fill="${dot}"/><circle cx="222" cy="30" r="3" fill="${dot}"/>
      <path d="M20 160 q8 -6 16 0" stroke="${dot}" stroke-width="3" fill="none" stroke-linecap="round"/>
      ${draw()}
    </svg>`;
  }

  window.ILLUS = { compose, names: Object.keys(M) };
})();
