/* Ilustrasi orisinal bertema ibu & bayi — Mom & Baby Kit · Teman Ummi.
 * Menambah motif ke ILLUS.M (kanvas 240×180, gaya garis yang sama dengan illustrations.js).
 * Palet "Senja Lavender": mauve (R/RD), biru kabut (S/SD), sampanye (G/GD), aprikot (P/PD).
 */
(function () {
  "use strict";
  const I = window.ILLUS;
  if (!I) return;
  const { INK, R, RD, S, SD, G, GD, P, PD, W, B, WATER, L, LN, heart, spark, leaf, txt } = I.h;
  const SK = "#f9d0c6", SKD = "#ecafa0", HAIR = "#536a68", CHEEK = "#f6b3a2";

  /* ---------- potongan kecil ---------- */
  // kepala bayi tidur: mata terpejam, pipi merona, sejumput rambut
  const babyHead = (x, y, r = 18, awake = false) => `
    <circle cx="${x}" cy="${y}" r="${r}" fill="${SK}" ${L}/>
    <path d="M${x - 3} ${y - r + 1} q4 -7 9 -2" ${LN} stroke-width="2.2"/>
    ${awake
      ? `<circle cx="${x - r * 0.35}" cy="${y - 1}" r="2.2" fill="${INK}"/><circle cx="${x + r * 0.35}" cy="${y - 1}" r="2.2" fill="${INK}"/>`
      : `<path d="M${x - r * 0.5} ${y - 1} q${r * 0.17} ${r * 0.17} ${r * 0.34} 0 M${x + r * 0.16} ${y - 1} q${r * 0.17} ${r * 0.17} ${r * 0.34} 0" ${LN} stroke-width="2"/>`}
    <circle cx="${x - r * 0.55}" cy="${y + r * 0.3}" r="${r * 0.16}" fill="${CHEEK}"/><circle cx="${x + r * 0.55}" cy="${y + r * 0.3}" r="${r * 0.16}" fill="${CHEEK}"/>
    <path d="M${x - 3} ${y + r * 0.45} q3 3 6 0" ${LN} stroke-width="2"/>`;
  // bayi dibedong (kepala + badan oval)
  const swaddle = (x, y, s = 1, fill = R) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-26 6 q-6 40 26 46 q32 -6 26 -46 q-8 -20 -26 -20 q-18 0 -26 20z" fill="${fill}" ${L}/>
      <path d="M-24 14 q24 14 48 0" ${LN} stroke-width="2"/>
      ${babyHead(0, -6, 18)}
    </g>`;
  // ibu (kepala berkerudung + bahu)
  const mom = (x, y, s = 1, veil = RD) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-44 74 q4 -46 44 -50 q40 4 44 50z" fill="${veil}" ${L}/>
      <path d="M-24 -6 a24 26 0 0 1 48 0 v18 q-6 20 -24 22 q-18 -2 -24 -22z" fill="${veil}" ${L}/>
      <ellipse cx="0" cy="2" rx="15" ry="17" fill="${SK}" ${L}/>
      <path d="M-8 0 q3 3 6 0 M3 0 q3 3 6 0" ${LN} stroke-width="2"/>
      <path d="M-4 10 q4 4 8 0" ${LN} stroke-width="2"/>
      <circle cx="-9" cy="7" r="2.6" fill="${CHEEK}"/><circle cx="9" cy="7" r="2.6" fill="${CHEEK}"/>
    </g>`;
  // ayah (rambut pendek + kemeja)
  const dad = (x, y, s = 1, shirt = S) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-44 74 q4 -46 44 -50 q40 4 44 50z" fill="${shirt}" ${L}/>
      <path d="M-10 26 l10 12 l10 -12" ${LN}/>
      <ellipse cx="0" cy="0" rx="17" ry="19" fill="${SK}" ${L}/>
      <path d="M-17 -4 q2 -18 17 -18 q15 0 17 18 q-6 -8 -17 -8 q-11 0 -17 8z" fill="${HAIR}" ${L}/>
      <path d="M-8 2 q3 3 6 0 M3 2 q3 3 6 0" ${LN} stroke-width="2"/>
      <path d="M-5 11 q5 4 10 0" ${LN} stroke-width="2"/>
    </g>`;
  const star = (x, y, s = 1, fill = G) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -9 l2.6 6 l6.4 .6 l-4.8 4.3 l1.4 6.3 l-5.6 -3.3 l-5.6 3.3 l1.4 -6.3 l-4.8 -4.3 l6.4 -.6z" fill="${fill}" ${L} stroke-width="2"/>`;
  const moon = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M6 -18 a18 18 0 1 0 12 30 a14 14 0 1 1 -12 -30z" fill="${G}" ${L}/>`;
  const drop = (x, y, s = 1, fill = WATER) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -14 q12 14 8 22 a9 9 0 0 1 -16 0 q-4 -8 8 -22z" fill="${fill}" ${L}/>`;

  Object.assign(I.M, {
    /* ---------- tokoh & suasana ---------- */
    mombaby: () => `
      ${mom(120, 74, 1)}
      <path d="M78 150 q42 -34 84 0" fill="${W}" ${L}/>
      ${swaddle(120, 116, 0.75, S)}
      ${heart(186, 52, 1)}${spark(54, 58, 0.8)}${spark(196, 118, 0.6, R)}`,
    baby: () => `
      ${swaddle(120, 92, 1.15, R)}
      ${heart(174, 54, 0.9, P)}${spark(64, 60, 0.8)}${spark(184, 140, 0.6, S)}
      ${leaf(52, 140, -20)}`,
    homebaby: () => `
      <circle cx="194" cy="40" r="13" fill="${G}" ${L}/>
      <rect x="66" y="82" width="108" height="72" fill="${W}" ${L}/>
      <path d="M54 90 L120 40 L186 90z" fill="${RD}" ${L}/>
      <path d="M106 154 v-30 a14 14 0 0 1 28 0 v30" fill="${S}" ${L}/>
      ${heart(120, 74, 1, W, false)}
      <rect x="80" y="100" width="22" height="20" rx="3" fill="${G}" ${L}/><rect x="138" y="100" width="22" height="20" rx="3" fill="${G}" ${L}/>
      <g transform="translate(150 118) scale(.48)"><path d="M-26 6 q-6 40 26 46 q32 -6 26 -46 q-8 -20 -26 -20 q-18 0 -26 20z" fill="${P}" ${L}/>${babyHead(0, -6, 18)}</g>
      <path d="M36 154 h168" ${LN}/>${leaf(44, 152, -30)}${leaf(186, 152, 200, SD)}`,
    hug: () => `
      ${mom(104, 70, 1, RD)}
      <g transform="translate(150 104)"><path d="M-22 50 q0 -34 22 -38 q22 4 22 38z" fill="${G}" ${L}/>${babyHead(0, 0, 17, true)}</g>
      <path d="M126 118 q14 -8 30 2" ${LN}/>
      ${heart(176, 50, 1.1)}${heart(196, 74, 0.6, P)}${spark(52, 52, 0.8)}`,
    dad: () => `
      ${dad(112, 72, 1, S)}
      <g transform="translate(150 112) rotate(-12)"><path d="M-24 6 q-6 34 24 40 q30 -6 24 -40 q-8 -18 -24 -18 q-16 0 -24 18z" fill="${R}" ${L}/>${babyHead(0, -4, 16)}</g>
      <path d="M90 126 q30 18 72 6" ${LN}/>
      ${heart(190, 52, 0.9)}${star(56, 52, 1)}`,
    family: () => `
      ${dad(78, 80, 0.8, S)}${mom(162, 80, 0.8, RD)}
      <g transform="translate(120 130)"><path d="M-20 34 q0 -28 20 -32 q20 4 20 32z" fill="${G}" ${L}/>${babyHead(0, -8, 15, true)}</g>
      ${heart(120, 52, 1.1)}${spark(40, 60, 0.7)}${spark(204, 60, 0.7, R)}`,
    grandparents: () => `
      ${mom(80, 82, 0.8, "#b7d2d0")}${dad(162, 82, 0.8, "#ced6e0")}
      <path d="M142 64 q20 -10 40 0" ${LN} stroke="${W}" stroke-width="5"/>
      <circle cx="152" cy="84" r="6" fill="none" ${L} stroke-width="1.8"/><circle cx="172" cy="84" r="6" fill="none" ${L} stroke-width="1.8"/>
      ${heart(120, 46, 1)}${leaf(110, 150, -20)}${leaf(130, 150, 200, SD)}`,
    ummi: () => `
      ${mom(120, 78, 1.05, RD)}
      <path d="M150 140 l20 -36" ${LN}/><rect x="160" y="62" width="40" height="46" rx="6" fill="${W}" ${L} transform="rotate(14 180 85)"/>
      <path d="M170 76 h20 M168 86 h20 M166 96 h14" ${LN} stroke-width="2" transform="rotate(14 180 85)"/>
      ${heart(60, 60, 1, P)}${spark(196, 40, 0.8)}`,
    letter: () => `
      <rect x="54" y="62" width="132" height="86" rx="8" fill="${W}" ${L}/>
      <path d="M54 70 l66 46 l66 -46" ${LN}/>
      <path d="M58 146 l46 -36 M182 146 l-46 -36" ${LN} stroke-width="2"/>
      ${heart(120, 104, 1.2, RD)}
      <path d="M92 38 q8 -10 16 0 M134 32 q8 -10 16 0" ${LN} stroke-width="2"/>${spark(196, 52, 0.8)}${leaf(40, 150, -20)}`,
    heartmail: () => `
      <rect x="62" y="70" width="116" height="78" rx="8" fill="${P}" ${L}/>
      <path d="M62 78 l58 40 l58 -40" ${LN}/>
      ${heart(120, 64, 1.6, RD)}${spark(190, 56, 0.8)}${spark(50, 120, 0.6, R)}`,

    /* ---------- perawatan harian ---------- */
    bath: () => `
      <circle cx="96" cy="66" r="10" fill="${W}" ${L}/><circle cx="116" cy="50" r="7" fill="${W}" ${L}/><circle cx="138" cy="60" r="12" fill="${W}" ${L}/>
      ${babyHead(120, 96, 20)}
      <path d="M48 104 h144 v10 q-6 40 -50 40 h-44 q-44 0 -50 -40z" fill="${S}" ${L}/>
      <path d="M60 116 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="${W}" stroke-width="3" stroke-linecap="round"/>
      <path d="M78 154 l-6 12 M162 154 l6 12" ${LN}/>
      <g transform="translate(180 84)"><path d="M-12 8 q0 -14 14 -14 q8 0 10 8 l8 -2 l-4 8 q2 10 -10 12 h-12z" fill="${G}" ${L}/><circle cx="4" cy="-1" r="1.8" fill="${INK}"/></g>`,
    cord: () => `
      <circle cx="120" cy="96" r="56" fill="${SK}" ${L}/>
      <path d="M120 96 q-2 -22 14 -30" ${LN} stroke-width="5" stroke="${SKD}"/>
      <circle cx="120" cy="98" r="7" fill="${SKD}" ${L}/>
      <path d="M58 70 q-14 -2 -18 -14 M182 70 q14 -2 18 -14" ${LN}/>
      ${txt(64, 162, "bersih", 13, RD)}${txt(120, 170, "kering", 13, SD)}${txt(176, 162, "terbuka", 13, GD)}
      ${spark(190, 40, 0.8)}`,
    diaper: () => `
      <path d="M60 64 h120 q4 30 -16 52 q-18 20 -44 22 q-26 -2 -44 -22 q-20 -22 -16 -52z" fill="${W}" ${L}/>
      <path d="M60 64 h120 v14 h-120z" fill="${R}" ${L}/>
      <rect x="54" y="66" width="18" height="12" rx="3" fill="${G}" ${L}/><rect x="168" y="66" width="18" height="12" rx="3" fill="${G}" ${L}/>
      ${heart(120, 106, 1, P)}
      <path d="M96 140 q24 12 48 0" ${LN} stroke-width="2"/>${spark(196, 120, 0.7)}${spark(46, 120, 0.6, S)}`,
    lotion: () => `
      <rect x="84" y="62" width="44" height="88" rx="12" fill="${R}" ${L}/>
      <rect x="96" y="44" width="20" height="20" rx="4" fill="${W}" ${L}/><path d="M106 44 v-10 h14" ${LN}/>
      ${heart(106, 104, 1, W, false)}
      <ellipse cx="160" cy="128" rx="28" ry="20" fill="${W}" ${L}/><ellipse cx="160" cy="122" rx="28" ry="10" fill="${S}" ${L}/>
      ${spark(64, 60, 0.7)}${spark(186, 70, 0.8, R)}`,
    nails: () => `
      <path d="M70 124 q-10 -34 14 -40 l46 -10 q20 -2 20 16 q0 14 -18 16 l-36 6 q8 14 -4 22z" fill="${SK}" ${L}/>
      <path d="M128 76 q10 -2 12 6" ${LN} stroke-width="2"/>
      <g transform="rotate(-24 168 112)"><circle cx="150" cy="120" r="10" fill="none" ${L}/><circle cx="176" cy="120" r="10" fill="none" ${L}/><path d="M158 112 l30 -30 M168 112 l-22 -28" ${LN}/></g>
      ${spark(56, 56, 0.7)}`,
    sunbaby: () => `
      <circle cx="74" cy="60" r="22" fill="${G}" ${L}/>
      <path d="M74 26 v-8 M108 60 h8 M98 36 l6 -6 M40 60 h-8 M50 36 l-6 -6" ${LN}/>
      ${swaddle(150, 98, 0.95, "#ffde9c")}
      <path d="M180 150 h-80" ${LN}/>${spark(200, 48, 0.7, R)}`,
    onesie: () => `
      <path d="M86 46 l-34 20 l12 26 l16 -8 v58 q20 10 40 10 q20 0 40 -10 v-58 l16 8 l12 -26 l-34 -20 q-14 14 -34 14 q-20 0 -34 -14z" fill="${S}" ${L}/>
      <path d="M100 150 q20 -10 40 0" ${LN} stroke-width="2"/>${heart(120, 98, 1.1, W, false)}
      <path d="M40 40 h160" ${LN} stroke-width="2"/>${spark(196, 140, 0.7)}`,
    bag: () => `
      <rect x="64" y="70" width="112" height="84" rx="16" fill="${R}" ${L}/>
      <path d="M92 70 v-14 a28 20 0 0 1 56 0 v14" ${LN} stroke-width="4"/>
      <rect x="86" y="98" width="68" height="34" rx="8" fill="${W}" ${L}/>
      ${heart(120, 114, 0.9)}${spark(196, 66, 0.7)}${leaf(42, 150, -20)}`,

    /* ---------- menyusui ---------- */
    nursing: () => `
      ${mom(110, 66, 1, RD)}
      <path d="M68 140 q40 -30 90 -10" fill="none" ${L}/>
      <g transform="translate(132 120) rotate(-70)"><path d="M-22 6 q-6 34 22 40 q28 -6 22 -40 q-8 -18 -22 -18 q-14 0 -22 18z" fill="${S}" ${L}/>${babyHead(0, -4, 15)}</g>
      ${heart(186, 46, 1)}${spark(52, 48, 0.7)}`,
    bottle: () => `
      <path d="M100 60 h40 v8 q12 6 12 20 v54 a10 10 0 0 1 -10 10 h-44 a10 10 0 0 1 -10 -10 v-54 q0 -14 12 -20z" fill="${W}" ${L}/>
      <path d="M90 104 h60 v38 a10 10 0 0 1 -10 10 h-40 a10 10 0 0 1 -10 -10z" fill="#fff5e2" ${L} stroke-width="0"/>
      <path d="M88 104 h64" ${LN} stroke-width="2"/>
      <path d="M108 60 q0 -18 12 -24 q12 6 12 24z" fill="${G}" ${L}/>
      <path d="M98 118 h12 M98 132 h12" ${LN} stroke-width="2"/>
      <rect x="160" y="96" width="36" height="22" rx="4" fill="${R}" ${L} transform="rotate(10 178 107)"/>${txt(178, 112, "ASIP", 10, W, 'transform="rotate(10 178 107)"')}
      ${spark(64, 70, 0.8)}`,
    milkbag: () => `
      <path d="M80 50 h60 v96 a10 10 0 0 1 -10 10 h-40 a10 10 0 0 1 -10 -10z" fill="${W}" ${L}/>
      <path d="M80 62 h60" ${LN} stroke-width="2"/><path d="M84 96 h52 v50 a6 6 0 0 1 -6 6 h-40 a6 6 0 0 1 -6 -6z" fill="#fff5e2"/>
      <rect x="88" y="72" width="44" height="16" rx="3" fill="${G}" ${L} stroke-width="2"/>
      <path d="M150 96 l20 -12 l24 4 l0 60 l-44 0z" fill="${S}" ${L}/><path d="M156 112 h32 M156 126 h32" ${LN} stroke-width="2"/>
      <path d="M168 76 l4 -10 l4 10 M160 80 l-6 -6 M184 80 l6 -6" ${LN} stroke-width="2" stroke="${SD}"/>
      ${spark(56, 70, 0.7)}`,
    pump: () => `
      <rect x="70" y="88" width="56" height="64" rx="12" fill="${R}" ${L}/>
      <circle cx="98" cy="118" r="12" fill="${W}" ${L}/><path d="M98 112 v6 l4 3" ${LN} stroke-width="2"/>
      <path d="M126 104 q24 -2 30 -24" ${LN}/>
      <path d="M144 60 a18 18 0 0 1 32 12 l-10 6 v34 a8 8 0 0 1 -8 8 h-4 a8 8 0 0 1 -8 -8 v-34z" fill="${W}" ${L}/>
      ${heart(186, 128, 0.8)}${spark(54, 64, 0.7)}`,

    /* ---------- tidur ---------- */
    crib: () => `
      ${moon(186, 46, 1)}${star(150, 34, 0.8)}${star(206, 84, 0.6, R)}
      <rect x="52" y="86" width="136" height="54" rx="6" fill="${W}" ${L}/>
      <path d="M52 70 v90 M188 70 v90" ${LN} stroke-width="4"/>
      <path d="M72 88 v50 M92 88 v50 M112 88 v50 M132 88 v50 M152 88 v50 M172 88 v50" ${LN} stroke-width="2"/>
      <path d="M52 86 h136" ${LN} stroke-width="4"/>
      <path d="M58 132 h124" ${LN}/>
      <g transform="translate(100 118) rotate(90) scale(.42)"><path d="M-26 6 q-6 40 26 46 q32 -6 26 -46 q-8 -20 -26 -20 q-18 0 -26 20z" fill="${R}" ${L}/>${babyHead(0, -6, 18)}</g>
      <path d="M64 50 l14 -6 M70 40 h10" ${LN} stroke-width="2"/>`,
    moonbaby: () => `
      <path d="M150 40 a52 52 0 1 0 36 92 a42 42 0 1 1 -36 -92z" fill="${G}" ${L}/>
      ${swaddle(130, 100, 0.8, S)}
      ${star(64, 50, 1)}${star(46, 110, 0.7, R)}${star(196, 44, 0.7)}
      <path d="M190 120 q6 -6 12 0 M196 140 q6 -6 12 0" ${LN} stroke-width="2"/>`,
    mobile: () => `
      <path d="M120 24 v20 M70 44 h100" ${LN}/>
      <path d="M78 44 v30 M120 44 v44 M162 44 v24" ${LN} stroke-width="2"/>
      ${moon(84, 88, 0.8)}${star(120, 100, 1.4)}<circle cx="162" cy="80" r="12" fill="${S}" ${L}/>
      <path d="M48 150 h144" ${LN}/><rect x="60" y="128" width="120" height="22" rx="6" fill="${W}" ${L}/>
      ${spark(200, 110, 0.6, R)}`,
    clock: () => `
      <circle cx="120" cy="94" r="52" fill="${W}" ${L}/><circle cx="120" cy="94" r="42" fill="none" ${L} stroke-width="1.6"/>
      <path d="M120 62 v32 l22 14" ${LN} stroke-width="3.4"/>
      <path d="M84 46 l-14 -12 M156 46 l14 -12" ${LN} stroke-width="4"/>
      ${txt(120, 66, "12", 11)}${txt(152, 98, "3", 11)}${txt(120, 132, "6", 11)}${txt(88, 98, "9", 11)}
      ${moon(196, 54, 0.6)}${spark(46, 140, 0.7)}`,
    sleepbag: () => `
      <path d="M90 60 q30 -14 60 0 l10 80 q-40 22 -80 0z" fill="${S}" ${L}/>
      ${babyHead(120, 56, 18)}
      <path d="M120 74 v60" ${LN} stroke-width="2"/><circle cx="120" cy="84" r="3" fill="${INK}"/>
      ${star(64, 60, 0.9)}${moon(184, 62, 0.7)}<path d="M50 156 h140" ${LN}/>`,

    /* ---------- tangisan ---------- */
    cry: () => `
      <circle cx="120" cy="96" r="40" fill="${SK}" ${L}/>
      <path d="M100 86 q6 -5 12 0 M128 86 q6 -5 12 0" ${LN}/>
      <ellipse cx="120" cy="112" rx="10" ry="8" fill="${RD}" ${L}/>
      <path d="M102 96 q-4 10 -2 16" fill="none" stroke="${WATER}" stroke-width="4" stroke-linecap="round"/>
      <path d="M118 58 q4 -8 10 -4" ${LN} stroke-width="2"/>
      <path d="M58 76 q-10 20 0 40 M44 66 q-16 30 0 60 M182 76 q10 20 0 40 M196 66 q16 30 0 60" ${LN} stroke-width="2.4" stroke="${RD}"/>`,
    shh: () => `
      ${mom(96, 70, 0.9, RD)}
      <path d="M118 66 q4 -4 2 6" ${LN}/>
      <path d="M138 70 q14 0 22 -8 M140 82 q20 2 32 -8 M140 94 q24 6 42 -6" ${LN} stroke-width="2.4" stroke="${SD}"/>
      ${txt(178, 54, "sshh", 15, SD)}${heart(190, 128, 0.8)}`,
    burp: () => `
      ${mom(100, 72, 1, RD)}
      <g transform="translate(138 92)"><path d="M-20 44 q0 -30 20 -34 q20 4 20 34z" fill="${S}" ${L}/>${babyHead(0, -4, 15)}</g>
      <path d="M150 116 l10 -6 M152 128 l10 -6" ${LN} stroke-width="2" stroke="${PD}"/>
      <circle cx="176" cy="60" r="8" fill="${W}" ${L}/><circle cx="192" cy="46" r="5" fill="${W}" ${L}/>`,

    /* ---------- kesehatan ---------- */
    vaccine: () => `
      <path d="M120 40 l42 16 v30 q0 36 -42 54 q-42 -18 -42 -54 v-30z" fill="${S}" ${L}/>
      <path d="M104 92 l12 12 l22 -26" ${LN} stroke="${W}" stroke-width="6"/>
      <g transform="rotate(-40 180 130)"><rect x="160" y="124" width="46" height="14" rx="4" fill="${W}" ${L}/><path d="M206 131 h14 M150 131 h10 M154 124 v14" ${LN}/><path d="M168 124 v14 M178 124 v14 M188 124 v14" ${LN} stroke-width="1.6"/></g>
      ${spark(56, 56, 0.8)}${heart(60, 132, 0.8, P)}`,
    thermo: () => `
      <rect x="104" y="30" width="30" height="96" rx="15" fill="${W}" ${L}/>
      <rect x="113" y="62" width="12" height="70" rx="6" fill="${PD}"/>
      <circle cx="119" cy="140" r="20" fill="${PD}" ${L}/>
      <path d="M134 52 h10 M134 72 h10 M134 92 h10" ${LN} stroke-width="2"/>
      ${txt(166, 76, "38°", 18, RD)}
      ${drop(70, 74, 1)}${spark(190, 130, 0.7)}`,
    tissue: () => `
      <rect x="62" y="96" width="96" height="56" rx="8" fill="${S}" ${L}/>
      <path d="M92 96 q8 -34 28 -40 q-2 24 20 40" fill="${W}" ${L}/>
      ${heart(110, 126, 0.9, W, false)}
      <circle cx="178" cy="70" r="20" fill="${SK}" ${L}/><path d="M170 66 q3 3 6 0 M182 66 q3 3 6 0" ${LN} stroke-width="2"/><circle cx="178" cy="78" r="3" fill="${CHEEK}"/>
      <path d="M200 54 l10 -6 M204 66 l12 0" ${LN} stroke-width="2"/>`,
    oralit: () => `
      <path d="M86 64 h52 l-6 86 h-40z" fill="${W}" ${L}/>
      <path d="M90 96 h44 l-3 52 h-38z" fill="${WATER}"/><path d="M86 64 h52 l-6 86 h-40z" fill="none" ${L}/>
      <g transform="rotate(12 172 92)"><rect x="152" y="56" width="40" height="64" rx="4" fill="${R}" ${L}/>${txt(172, 92, "oralit", 10, W)}</g>
      ${drop(62, 76, 1)}${spark(196, 140, 0.7)}`,
    firstaid: () => `
      <rect x="56" y="70" width="128" height="84" rx="12" fill="${W}" ${L}/>
      <path d="M100 70 v-12 h40 v12" ${LN} stroke-width="4"/>
      <rect x="56" y="70" width="128" height="18" rx="8" fill="${R}" ${L}/>
      <path d="M112 102 h16 v14 h14 v16 h-14 v14 h-16 v-14 h-14 v-16 h14z" fill="${PD}" ${L}/>
      ${spark(200, 56, 0.8)}${leaf(36, 150, -20)}`,
    seizure: () => `
      <rect x="44" y="116" width="152" height="26" rx="8" fill="${W}" ${L}/>
      <g transform="translate(118 110)"><path d="M-40 6 q20 -16 60 -10 q14 2 18 12z" fill="${S}" ${L}/>${babyHead(-46, -2, 14)}</g>
      <circle cx="176" cy="60" r="18" fill="${W}" ${L}/><path d="M176 50 v10 l7 5" ${LN} stroke-width="2"/>
      ${txt(176, 98, "5 menit", 11, RD)}`,

    /* ---------- tumbuh kembang ---------- */
    ruler: () => `
      <rect x="150" y="26" width="32" height="132" rx="4" fill="${G}" ${L}/>
      <path d="M150 40 h12 M150 56 h8 M150 72 h12 M150 88 h8 M150 104 h12 M150 120 h8 M150 136 h12" ${LN} stroke-width="2"/>
      <g transform="translate(104 98)"><path d="M-20 56 v-34 q0 -12 20 -12 q20 0 20 12 v34" fill="${R}" ${L}/>${babyHead(0, -14, 16, true)}<path d="M-12 56 v4 M12 56 v4" ${LN}/></g>
      <path d="M126 70 h22" ${LN} stroke-dasharray="4 4"/>${spark(56, 50, 0.8)}`,
    babyscale: () => `
      <path d="M52 128 h136 l-10 26 h-116z" fill="${S}" ${L}/>
      <path d="M58 128 q62 -50 124 0" fill="${W}" ${L}/>
      <g transform="translate(120 104) scale(.66)"><path d="M-26 6 q-6 40 26 46 q32 -6 26 -46 q-8 -20 -26 -20 q-18 0 -26 20z" fill="${R}" ${L}/>${babyHead(0, -6, 18)}</g>
      <rect x="104" y="138" width="32" height="12" rx="3" fill="${W}" ${L} stroke-width="2"/>${txt(120, 148, "kg", 9)}
      ${spark(196, 66, 0.8)}${heart(52, 72, 0.8, P)}`,
    chart: () => `
      <rect x="44" y="34" width="152" height="120" rx="10" fill="${W}" ${L}/>
      <path d="M60 140 q60 -20 120 -88" fill="none" stroke="${S}" stroke-width="12" stroke-linecap="round" opacity=".7"/>
      <path d="M60 140 h124 M60 140 v-96" ${LN} stroke-width="2"/>
      <path d="M66 134 L90 124 L114 110 L138 96 L162 76" ${LN} stroke="${RD}" stroke-width="3"/>
      <circle cx="90" cy="124" r="4" fill="${RD}"/><circle cx="114" cy="110" r="4" fill="${RD}"/><circle cx="138" cy="96" r="4" fill="${RD}"/><circle cx="162" cy="76" r="4" fill="${RD}"/>
      ${spark(186, 46, 0.8)}`,
    steps: () => `
      <path d="M40 150 h40 v-24 h40 v-24 h40 v-24 h40" fill="none" ${L}/>
      <circle cx="60" cy="140" r="8" fill="${G}" ${L}/><circle cx="100" cy="116" r="8" fill="${S}" ${L}/><circle cx="140" cy="92" r="8" fill="${R}" ${L}/>
      ${star(180, 62, 1.4)}
      <path d="M52 100 q10 -8 20 0 M64 70 q10 -8 20 0" ${LN} stroke-width="2"/>${heart(196, 120, 0.7, P)}`,
    footprints: () => `
      <g fill="${R}" ${L}><ellipse cx="80" cy="120" rx="14" ry="22"/><ellipse cx="140" cy="82" rx="14" ry="22"/></g>
      <g fill="${R}" stroke="${INK}" stroke-width="2"><circle cx="70" cy="92" r="4"/><circle cx="78" cy="89" r="4"/><circle cx="86" cy="90" r="4"/><circle cx="92" cy="94" r="3.4"/>
      <circle cx="130" cy="54" r="4"/><circle cx="138" cy="51" r="4"/><circle cx="146" cy="52" r="4"/><circle cx="152" cy="56" r="3.4"/></g>
      ${heart(186, 130, 1, P)}${spark(56, 52, 0.7)}`,

    /* ---------- rumah aman ---------- */
    safehome: () => `
      <path d="M60 90 L120 46 L180 90 v62 h-120z" fill="${W}" ${L}/>
      <path d="M50 96 L120 40 L190 96" ${LN} stroke-width="4"/>
      <path d="M120 82 l26 10 v20 q0 22 -26 34 q-26 -12 -26 -34 v-20z" fill="${S}" ${L}/>
      <path d="M108 112 l9 9 l17 -20" ${LN} stroke="${W}" stroke-width="5"/>${spark(200, 50, 0.8)}`,
    plug: () => `
      <rect x="72" y="52" width="96" height="96" rx="16" fill="${W}" ${L}/>
      <circle cx="120" cy="100" r="30" fill="${B}" ${L}/>
      <circle cx="108" cy="100" r="5" fill="${INK}"/><circle cx="132" cy="100" r="5" fill="${INK}"/>
      <rect x="96" y="86" width="48" height="28" rx="8" fill="${G}" ${L} opacity=".95"/>
      ${spark(190, 50, 0.7)}<path d="M40 150 q8 -8 16 0" ${LN} stroke-width="2"/>`,
    gate: () => `
      <path d="M50 150 v-90 M190 150 v-90" ${LN} stroke-width="5"/>
      <rect x="56" y="74" width="128" height="72" rx="6" fill="none" ${L}/>
      <path d="M76 74 v72 M96 74 v72 M116 74 v72 M136 74 v72 M156 74 v72 M176 74 v72" ${LN} stroke-width="2"/>
      <path d="M40 150 h160" ${LN}/>${heart(120, 52, 1, P)}${spark(206, 46, 0.6)}`,
    carseat: () => `
      <path d="M80 50 q-10 0 -10 14 v60 q0 26 30 26 h56 q14 0 14 -14 v-20 h-40 v-56 q0 -10 -12 -10z" fill="${R}" ${L}/>
      ${babyHead(108, 70, 16)}
      <path d="M92 88 l24 44 M132 88 l-24 44" ${LN} stroke-width="3" stroke="${G}"/>
      <path d="M60 150 h130" ${LN}/><circle cx="96" cy="158" r="8" fill="${W}" ${L}/><circle cx="160" cy="158" r="8" fill="${W}" ${L}/>
      ${spark(192, 60, 0.7)}`,
    choke: () => `
      <circle cx="96" cy="96" r="44" fill="${W}" ${L}/>
      <path d="M96 60 v72 M60 96 h72" ${LN} stroke-width="2" stroke-dasharray="3 5"/>
      <circle cx="96" cy="96" r="14" fill="${PD}" ${L}/>
      ${txt(96, 160, "pegang tegak", 11, RD)}
      <path d="M156 70 h44 M156 96 h44 M156 122 h44" ${LN} stroke-width="3"/>
      <circle cx="148" cy="70" r="4" fill="${RD}"/><circle cx="148" cy="96" r="4" fill="${RD}"/><circle cx="148" cy="122" r="4" fill="${RD}"/>`,
    stairs: () => `
      <path d="M40 150 h36 v-26 h36 v-26 h36 v-26 h36 v-26 h20" fill="${W}" ${L}/>
      <path d="M50 150 v-10 M86 124 v-10 M122 98 v-10 M158 72 v-10" ${LN} stroke-width="2"/>
      <rect x="44" y="96" width="46" height="54" rx="4" fill="none" ${L} stroke="${RD}"/>
      <path d="M56 96 v54 M68 96 v54 M80 96 v54" ${LN} stroke="${RD}" stroke-width="2"/>${spark(196, 120, 0.7)}`,

    /* ---------- makan ---------- */
    bowl: () => `
      <path d="M56 96 h128 q-4 54 -64 56 q-60 -2 -64 -56z" fill="${S}" ${L}/>
      <ellipse cx="120" cy="96" rx="64" ry="12" fill="#ffeecb" ${L}/>
      <circle cx="104" cy="92" r="6" fill="${PD}" ${L} stroke-width="2"/><circle cx="130" cy="94" r="5" fill="#9fc29a" ${L} stroke-width="2"/><circle cx="146" cy="90" r="4" fill="${G}" ${L} stroke-width="2"/>
      ${heart(120, 128, 0.9, W, false)}
      <g transform="rotate(-30 178 58)"><ellipse cx="178" cy="40" rx="9" ry="14" fill="${W}" ${L}/><path d="M178 54 v40" ${LN} stroke-width="4"/></g>
      ${spark(56, 52, 0.8)}`,
    plate: () => `
      <circle cx="120" cy="96" r="60" fill="${W}" ${L}/><circle cx="120" cy="96" r="46" fill="none" ${L} stroke-width="1.6"/>
      <path d="M120 50 v92 M74 96 h92" ${LN} stroke-width="2"/>
      <circle cx="98" cy="76" r="12" fill="#ffeecb" ${L} stroke-width="2"/><ellipse cx="142" cy="76" rx="13" ry="9" fill="${PD}" ${L} stroke-width="2"/>
      <rect x="86" y="106" width="22" height="16" rx="4" fill="${G}" ${L} stroke-width="2"/><circle cx="142" cy="114" r="9" fill="#ffca5f" ${L} stroke-width="2"/>
      <path d="M196 54 v84 M188 54 v20 q8 6 16 0 v-20" ${LN}/><path d="M44 54 q-8 20 0 34 v50" ${LN}/>`,
    spoon: () => `
      <g transform="rotate(-24 120 96)"><ellipse cx="120" cy="52" rx="20" ry="28" fill="${W}" ${L}/><path d="M120 80 v80" ${LN} stroke-width="6"/>
      <ellipse cx="120" cy="54" rx="13" ry="18" fill="#ffeecb"/></g>
      ${babyHead(186, 110, 22, true)}<ellipse cx="186" cy="122" rx="6" ry="5" fill="${RD}"/>
      ${spark(56, 120, 0.8)}${heart(60, 60, 0.8, P)}`,
    protein: () => `
      <ellipse cx="82" cy="104" rx="26" ry="34" fill="${W}" ${L}/><ellipse cx="82" cy="112" rx="12" ry="12" fill="#ffc041" ${L} stroke-width="2"/>
      <path d="M126 112 q20 -26 52 -16 l14 -12 v34 l-14 -10 q-30 12 -52 4z" fill="${S}" ${L}/><circle cx="142" cy="106" r="3" fill="${INK}"/>
      <path d="M152 96 q4 10 0 20" ${LN} stroke-width="2"/>${spark(200, 52, 0.8)}${leaf(46, 152, -20)}`,
    fruit: () => `
      <path d="M78 74 q-34 4 -30 44 q4 34 36 34 q10 0 14 -4 q4 4 14 4 q32 0 36 -34 q4 -40 -30 -44 q-14 0 -20 6 q-6 -6 -20 -6z" fill="${PD}" ${L}/>
      <path d="M98 78 q0 -20 14 -28" ${LN}/>${leaf(110, 52, -30)}
      <ellipse cx="170" cy="118" rx="22" ry="30" fill="#b9d38a" ${L} transform="rotate(20 170 118)"/><ellipse cx="174" cy="124" rx="9" ry="10" fill="#95783f" ${L} stroke-width="2"/>
      ${spark(56, 50, 0.7)}`,
    highchair: () => `
      <path d="M86 50 h68 v60 h-68z" fill="${R}" ${L}/>${babyHead(120, 74, 16, true)}
      <rect x="70" y="106" width="100" height="14" rx="5" fill="${W}" ${L}/>
      <path d="M90 120 l-16 40 M150 120 l16 40 M80 146 h80" ${LN} stroke-width="4"/>
      <circle cx="146" cy="104" r="6" fill="${PD}" ${L} stroke-width="2"/>${spark(196, 60, 0.7)}`,
    weaning: () => `
      ${mom(92, 70, 0.9, RD)}
      <g transform="translate(160 106)"><path d="M-22 48 q0 -32 22 -36 q22 4 22 36z" fill="${G}" ${L}/>${babyHead(0, -2, 16, true)}</g>
      <path d="M118 120 q20 10 34 0" ${LN}/>
      <rect x="182" y="58" width="18" height="30" rx="6" fill="${W}" ${L}/><path d="M184 66 h14" ${LN} stroke-width="2"/>
      ${heart(130, 48, 1)}`,

    /* ---------- bermain & belajar ---------- */
    blocks: () => `
      <rect x="62" y="104" width="44" height="44" rx="6" fill="${R}" ${L}/>${txt(84, 134, "A", 22, W)}
      <rect x="110" y="104" width="44" height="44" rx="6" fill="${S}" ${L}/>${txt(132, 134, "B", 22, W)}
      <rect x="86" y="58" width="44" height="44" rx="6" fill="${G}" ${L}/>${txt(108, 88, "C", 22, INK)}
      <circle cx="180" cy="126" r="22" fill="${P}" ${L}/><path d="M160 120 q20 8 40 0 M180 104 q-6 22 0 44" ${LN} stroke-width="2"/>
      ${star(184, 60, 1)}${spark(50, 70, 0.7)}`,
    rattle: () => `
      <circle cx="98" cy="76" r="32" fill="${R}" ${L}/><circle cx="98" cy="76" r="18" fill="${W}" ${L} stroke-width="2"/>
      ${heart(98, 80, 0.8)}
      <path d="M118 100 l44 44" ${LN} stroke-width="9"/><path d="M118 100 l44 44" stroke="${G}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="166" cy="148" r="9" fill="${S}" ${L}/>
      <path d="M140 52 q10 -4 14 -14 M150 66 q12 0 18 -8" ${LN} stroke-width="2" stroke="${SD}"/>`,
    reading: () => `
      ${mom(84, 74, 0.85, RD)}
      <g transform="translate(150 112)"><path d="M-20 44 q0 -30 20 -34 q20 4 20 34z" fill="${S}" ${L}/>${babyHead(0, -4, 15, true)}</g>
      <path d="M96 118 q18 -10 36 0 v26 q-18 -10 -36 0z M132 118 q18 -10 36 0 v26 q-18 -10 -36 0z" fill="${W}" ${L} transform="translate(-8 -6)"/>
      ${star(188, 50, 1)}${spark(46, 48, 0.7)}`,
    music: () => `
      <path d="M96 128 v-72 l60 -12 v72" ${LN} stroke-width="4"/>
      <ellipse cx="86" cy="130" rx="14" ry="10" fill="${R}" ${L}/><ellipse cx="146" cy="118" rx="14" ry="10" fill="${S}" ${L}/>
      <path d="M96 66 l60 -12" ${LN} stroke-width="8"/>${heart(60, 70, 0.9, P)}${star(190, 70, 0.9)}${spark(186, 140, 0.7)}`,
    ball: () => `
      <circle cx="120" cy="96" r="50" fill="${W}" ${L}/>
      <path d="M120 46 q-30 50 0 100" fill="${R}" ${L}/><path d="M120 46 q30 50 0 100" fill="${S}" ${L}/>
      <path d="M72 82 q48 18 96 0" ${LN} stroke-width="2"/><ellipse cx="120" cy="156" rx="40" ry="5" fill="${B}"/>${spark(186, 48, 0.8)}`,
    crayon: () => `
      <path d="M50 140 q30 -60 70 -30 t70 -40" fill="none" stroke="${RD}" stroke-width="6" stroke-linecap="round"/>
      <path d="M60 156 q34 -20 60 -6 t70 -12" fill="none" stroke="${SD}" stroke-width="5" stroke-linecap="round"/>
      <g transform="rotate(40 176 70)"><rect x="166" y="34" width="20" height="62" rx="3" fill="${G}" ${L}/><path d="M166 96 l10 18 l10 -18z" fill="${PD}" ${L}/></g>
      ${star(70, 56, 1)}`,
    screen: () => `
      <rect x="84" y="36" width="72" height="124" rx="12" fill="${INK}" ${L}/>
      <rect x="92" y="50" width="56" height="92" rx="4" fill="${S}"/>
      <path d="M112 84 l18 12 l-18 12z" fill="${W}"/>
      <circle cx="176" cy="74" r="22" fill="${W}" ${L}/><path d="M176 62 v12 l8 6" ${LN} stroke-width="2"/>
      <path d="M44 60 l40 40 M84 60 l-40 40" stroke="${RD}" stroke-width="5" stroke-linecap="round" opacity=".0"/>
      ${heart(56, 120, 1, P)}${spark(196, 136, 0.7)}`,
    nophone: () => `
      <rect x="92" y="44" width="56" height="100" rx="10" fill="${W}" ${L}/><rect x="98" y="54" width="44" height="74" rx="3" fill="${B}"/>
      <circle cx="120" cy="94" r="56" fill="none" stroke="${PD}" stroke-width="6"/><path d="M80 54 l80 80" stroke="${PD}" stroke-width="6" stroke-linecap="round"/>
      ${spark(200, 50, 0.7)}`,
    potty: () => `
      <path d="M70 92 h100 q-2 46 -50 50 q-48 -4 -50 -50z" fill="${R}" ${L}/>
      <ellipse cx="120" cy="92" rx="50" ry="12" fill="${W}" ${L}/><ellipse cx="120" cy="92" rx="30" ry="6" fill="${B}" ${L} stroke-width="2"/>
      <path d="M162 70 q14 -2 16 16 l-8 6" fill="${R}" ${L}/>
      <path d="M86 142 l-6 16 M154 142 l6 16" ${LN} stroke-width="4"/>
      ${star(64, 54, 1)}${star(186, 46, 0.8, R)}${heart(196, 120, 0.7, P)}`,
    tantrum: () => `
      <circle cx="120" cy="92" r="36" fill="${SK}" ${L}/>
      <path d="M100 80 l12 6 M140 80 l-12 6" ${LN}/><path d="M108 108 q12 -8 24 0" ${LN}/>
      <path d="M70 60 l-10 -10 M64 82 h-14 M170 60 l10 -10 M176 82 h14" ${LN} stroke="${PD}" stroke-width="3"/>
      <path d="M86 150 q34 -22 68 0" fill="${S}" ${L}/>${heart(196, 130, 0.8)}`,
    calmhug: () => `
      <circle cx="120" cy="96" r="58" fill="${B}" ${L} stroke-width="0"/>
      ${mom(100, 74, 0.85, RD)}
      <g transform="translate(142 108)"><path d="M-20 42 q0 -28 20 -32 q20 4 20 32z" fill="${G}" ${L}/>${babyHead(0, -4, 15)}</g>
      <path d="M118 118 q16 10 34 0" ${LN}/>${heart(186, 56, 1)}`,

    /* ---------- nilai Islami ---------- */
    rehal: () => `
      <path d="M60 140 l60 -40 l60 40" ${LN} stroke-width="4"/><path d="M60 100 l60 40 l60 -40" ${LN} stroke-width="4"/>
      <path d="M68 96 q26 -12 52 4 v-40 q-26 -14 -52 -2z" fill="${S}" ${L}/><path d="M172 96 q-26 -12 -52 4 v-40 q26 -14 52 -2z" fill="${S}" ${L}/>
      <path d="M78 70 q18 -6 34 2 M78 82 q18 -6 34 2 M130 72 q18 -8 34 -2 M130 84 q18 -8 34 -2" ${LN} stroke-width="1.6"/>
      ${star(120, 30, 1)}${spark(196, 44, 0.7)}`,
    prayer: () => `
      <path d="M70 154 l14 -110 h72 l14 110z" fill="${R}" ${L}/>
      <path d="M92 68 q28 -26 56 0 v20 h-56z" fill="${W}" ${L}/>
      <path d="M88 108 h64 M86 124 h68 M84 140 h72" ${LN} stroke-width="2"/>
      ${moon(196, 52, 0.7)}${star(52, 50, 0.8)}`,
    mosque: () => `
      <path d="M78 150 v-50 q42 -56 84 0 v50z" fill="${W}" ${L}/>
      <path d="M120 44 v-12" ${LN}/><path d="M114 30 a8 8 0 1 0 10 0" fill="${G}" ${L} stroke-width="2"/>
      <path d="M108 150 v-28 a12 12 0 0 1 24 0 v28" fill="${S}" ${L}/>
      <path d="M56 150 v-70 h16 v70 M168 150 v-70 h16 v70" fill="${R}" ${L}/>
      <path d="M40 150 h160" ${LN}/>${star(204, 48, 0.8)}`,
    duaHands: () => `
      <path d="M86 150 q-12 -30 -6 -74 q4 -20 18 -16 q8 2 8 14 v44" fill="${SK}" ${L}/>
      <path d="M154 150 q12 -30 6 -74 q-4 -20 -18 -16 q-8 2 -8 14 v44" fill="${SK}" ${L}/>
      <path d="M100 150 q20 -10 40 0" ${LN}/>${star(120, 40, 1.2)}${spark(70, 40, 0.7)}${spark(172, 50, 0.7, R)}`,
    kindness: () => `
      <circle cx="90" cy="84" r="22" fill="${SK}" ${L}/><circle cx="150" cy="84" r="22" fill="${SK}" ${L}/>
      <path d="M82 82 q3 3 6 0 M94 82 q3 3 6 0 M142 82 q3 3 6 0 M154 82 q3 3 6 0" ${LN} stroke-width="2"/>
      <path d="M84 94 q6 5 12 0 M144 94 q6 5 12 0" ${LN} stroke-width="2"/>
      <path d="M64 150 q4 -38 26 -40 q12 0 30 16 q18 -16 30 -16 q22 2 26 40z" fill="${S}" ${L}/>
      ${heart(120, 56, 1.1)}`,

    /* ---------- Bunda ---------- */
    selfcare: () => `
      <ellipse cx="104" cy="148" rx="52" ry="8" fill="${W}" ${L}/>
      <path d="M66 98 h76 v14 a38 38 0 0 1 -76 0z" fill="${R}" ${L}/>
      <path d="M142 104 q20 -2 18 16 q-4 12 -22 8" ${LN}/><ellipse cx="104" cy="98" rx="38" ry="6" fill="${G}" ${L}/>
      <path d="M92 84 q-8 -10 0 -20 q8 -10 0 -20 M116 82 q-8 -10 0 -20" ${LN}/>
      <path d="M176 150 v-50" ${LN}/><circle cx="176" cy="88" r="12" fill="${P}" ${L}/><circle cx="176" cy="88" r="4" fill="${G}"/>
      ${leaf(176, 124, -40)}${spark(200, 52, 0.7)}`,
    flower: () => `
      <path d="M120 150 v-60" ${LN}/>${leaf(120, 126, -40)}${leaf(120, 112, 200, SD)}
      <g fill="${R}" ${L}><circle cx="120" cy="58" r="14"/><circle cx="140" cy="74" r="14"/><circle cx="132" cy="96" r="14"/><circle cx="108" cy="96" r="14"/><circle cx="100" cy="74" r="14"/></g>
      <circle cx="120" cy="80" r="11" fill="${G}" ${L}/>${spark(186, 60, 0.8)}${spark(56, 110, 0.6, S)}`,
    talk: () => `
      <path d="M50 60 h84 a12 12 0 0 1 12 12 v34 a12 12 0 0 1 -12 12 h-54 l-18 16 v-16 h-12 a12 12 0 0 1 -12 -12 v-34 a12 12 0 0 1 12 -12z" fill="${R}" ${L}/>
      <path d="M190 84 h-56 a12 12 0 0 0 -12 12 v28 a12 12 0 0 0 12 12 h34 l16 14 v-14 h6 a12 12 0 0 0 12 -12 v-28 a12 12 0 0 0 -12 -12z" fill="${S}" ${L}/>
      ${heart(92, 90, 0.9, W, false)}<path d="M140 108 h40 M140 120 h28" ${LN} stroke="${W}" stroke-width="3"/>`,
    phonecall: () => `
      <rect x="86" y="40" width="68" height="120" rx="12" fill="${W}" ${L}/><rect x="94" y="54" width="52" height="88" rx="4" fill="${B}"/>
      <path d="M108 84 q2 -8 8 -6 l4 8 q-4 6 2 12 q6 6 12 2 l8 4 q2 6 -6 8 q-16 2 -26 -10 q-6 -10 -2 -18z" fill="${RD}" ${L} stroke-width="2"/>
      <path d="M170 60 q12 10 0 26 M182 50 q22 20 0 46" ${LN} stroke-width="2.4" stroke="${SD}"/>${heart(60, 70, 0.9, P)}`,
    balance: () => `
      <path d="M120 40 v104 M84 150 h72" ${LN} stroke-width="4"/>
      <path d="M60 64 h120" ${LN} stroke-width="4"/>
      <path d="M60 64 l-18 44 h36z M180 64 l-18 44 h36z" fill="${B}" ${L} stroke-width="2"/>
      <ellipse cx="60" cy="108" rx="22" ry="6" fill="${R}" ${L}/><ellipse cx="180" cy="108" rx="22" ry="6" fill="${S}" ${L}/>
      ${heart(60, 96, 0.8, W, false)}${heart(180, 96, 0.8, W, false)}<circle cx="120" cy="40" r="7" fill="${G}" ${L}/>`,
    circle: () => `
      <circle cx="120" cy="94" r="56" fill="none" ${L} stroke-dasharray="4 8"/>
      <circle cx="120" cy="38" r="14" fill="${R}" ${L}/><circle cx="174" cy="76" r="14" fill="${S}" ${L}/><circle cx="154" cy="140" r="14" fill="${G}" ${L}/>
      <circle cx="86" cy="140" r="14" fill="${P}" ${L}/><circle cx="66" cy="76" r="14" fill="${B}" ${L}/>
      ${heart(120, 98, 1.4, RD)}`,
    daycare: () => `
      <path d="M56 92 L120 48 L184 92 v58 h-128z" fill="${W}" ${L}/>
      <path d="M46 98 L120 42 L194 98" ${LN} stroke-width="4"/>
      <rect x="74" y="104" width="22" height="22" rx="3" fill="${R}" ${L}/>${txt(85, 121, "A", 13, W)}
      <rect x="144" y="104" width="22" height="22" rx="3" fill="${S}" ${L}/>${txt(155, 121, "1", 13, W)}
      <path d="M108 150 v-30 h24 v30" fill="${G}" ${L}/>${spark(200, 48, 0.7)}`,
    cake3: () => `
      <ellipse cx="120" cy="152" rx="66" ry="8" fill="${W}" ${L}/>
      <path d="M68 104 h104 v40 a6 6 0 0 1 -6 6 h-92 a6 6 0 0 1 -6 -6z" fill="${R}" ${L}/>
      <path d="M68 104 a8 8 0 0 1 8 -8 h88 a8 8 0 0 1 8 8 v4 q-10 12 -21 0 q-10 12 -21 0 q-10 12 -21 0 q-10 12 -21 0 q-10 12 -21 0z" fill="${W}" ${L}/>
      ${txt(120, 140, "3", 24, W)}
      <path d="M100 96 v-18 M120 96 v-18 M140 96 v-18" ${LN} stroke-width="5" stroke="${G}"/>
      <path d="M100 70 q-4 -6 0 -12 q4 6 0 12z M120 70 q-4 -6 0 -12 q4 6 0 12z M140 70 q-4 -6 0 -12 q4 6 0 12z" fill="${PD}" ${L} stroke-width="1.6"/>
      ${star(56, 60, 1)}${star(190, 56, 0.8, S)}`,
    school: () => `
      <rect x="70" y="70" width="100" height="80" rx="10" fill="${S}" ${L}/>
      <path d="M90 70 v-12 a30 22 0 0 1 60 0 v12" ${LN} stroke-width="4"/>
      <rect x="88" y="94" width="64" height="30" rx="6" fill="${W}" ${L}/>${txt(120, 115, "ABC", 13, RD)}
      ${star(186, 52, 1)}${heart(52, 64, 0.8, P)}`,

    /* ---------- kotak khusus ---------- */
    myth: () => `
      <circle cx="84" cy="94" r="44" fill="${W}" ${L}/>${txt(84, 112, "?", 52, RD)}
      <circle cx="166" cy="94" r="34" fill="${S}" ${L}/><path d="M150 94 l11 11 l21 -24" ${LN} stroke="${W}" stroke-width="6"/>
      ${spark(200, 46, 0.7)}`,
    toolkit: () => `
      <rect x="64" y="40" width="104" height="124" rx="10" fill="${W}" ${L}/>
      <rect x="92" y="32" width="48" height="18" rx="6" fill="${R}" ${L}/>
      <rect x="80" y="70" width="14" height="14" rx="3" fill="${S}" ${L} stroke-width="2"/><path d="M83 77 l4 4 l7 -9" ${LN} stroke-width="2"/>
      <rect x="80" y="98" width="14" height="14" rx="3" fill="${S}" ${L} stroke-width="2"/><path d="M83 105 l4 4 l7 -9" ${LN} stroke-width="2"/>
      <rect x="80" y="126" width="14" height="14" rx="3" fill="${W}" ${L} stroke-width="2"/>
      <path d="M104 77 h48 M104 105 h40 M104 133 h44" ${LN} stroke-width="2"/>${heart(190, 120, 0.9, P)}`,
    bookshelf: () => `
      <path d="M44 150 h152" ${LN} stroke-width="4"/>
      <rect x="56" y="70" width="22" height="80" rx="3" fill="${R}" ${L}/><rect x="80" y="58" width="22" height="92" rx="3" fill="${S}" ${L}/>
      <rect x="104" y="76" width="22" height="74" rx="3" fill="${G}" ${L}/><rect x="132" y="66" width="22" height="84" rx="3" fill="${P}" ${L} transform="rotate(12 143 108)"/>
      <path d="M62 86 h10 M86 74 h10 M110 92 h10" ${LN} stroke-width="2"/>${spark(186, 56, 0.9)}`,
  });
})();
