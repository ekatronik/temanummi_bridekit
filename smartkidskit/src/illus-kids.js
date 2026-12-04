/* Ilustrasi orisinal bertema anak 4–10 tahun — Smart Kids Kit · Teman Ummi.
 * Menambah motif ke ILLUS.M (kanvas 240×180, gaya garis yang sama dengan illustrations.js).
 * Palet "Kebun Pagi": hijau toska (R/RD), biru krayon (S/SD), kuning pensil (G/GD), koral (P/PD).
 */
(function () {
  "use strict";
  const I = window.ILLUS;
  if (!I) return;
  const { INK, R, RD, S, SD, G, GD, P, PD, W, B, WATER, L, LN, heart, spark, leaf, txt } = I.h;
  const SK = "#f9d0c6", HAIR = "#4f5f5c", CHEEK = "#f6b3a2", RED = "#c4614a";

  /* ---------- tokoh ---------- */
  // wajah: smile | sad | cry | mad | sleep | wow | calm
  function face(mood, dy = 0) {
    const eyes = mood === "sleep" || mood === "calm"
      ? `<path d="M-9 ${dy - 1} q3 3 6 0 M3 ${dy - 1} q3 3 6 0" ${LN} stroke-width="2"/>`
      : `<circle cx="-6" cy="${dy - 1}" r="2.1" fill="${INK}"/><circle cx="6" cy="${dy - 1}" r="2.1" fill="${INK}"/>`;
    const brows = mood === "mad" ? `<path d="M-10 ${dy - 8} l7 3 M10 ${dy - 8} l-7 3" ${LN} stroke-width="2"/>`
      : mood === "sad" || mood === "cry" ? `<path d="M-10 ${dy - 6} l7 -2 M10 ${dy - 6} l-7 -2" ${LN} stroke-width="1.8"/>` : "";
    const mouth = mood === "sad" || mood === "cry" ? `<path d="M-4 ${dy + 9} q4 -4 8 0" ${LN} stroke-width="2"/>`
      : mood === "mad" ? `<path d="M-5 ${dy + 8} h10" ${LN} stroke-width="2.2"/>`
      : mood === "wow" ? `<ellipse cx="0" cy="${dy + 8}" rx="3" ry="4" fill="${INK}"/>`
      : `<path d="M-5 ${dy + 6} q5 5 10 0" ${LN} stroke-width="2"/>`;
    const tears = mood === "cry" ? `<path d="M-8 ${dy + 3} q-2 5 0 8 q2 -3 0 -8z M8 ${dy + 3} q-2 5 0 8 q2 -3 0 -8z" fill="${WATER}" stroke="${INK}" stroke-width="1.2"/>` : "";
    return `${brows}${eyes}<circle cx="-10" cy="${dy + 5}" r="2.6" fill="${CHEEK}"/><circle cx="10" cy="${dy + 5}" r="2.6" fill="${CHEEK}"/>${mouth}${tears}`;
  }
  // anak: hair = boy | girl | hijab ; kepala di (0,0) r16, badan sampai y≈64
  const kid = (x, y, s = 1, o = {}) => {
    const { shirt = S, hair = "boy", mood = "smile", hijab = RD, flip = 1 } = o;
    let head;
    if (hair === "hijab") {
      head = `<path d="M-21 6 a21 22 0 0 1 42 0 v8 q-4 16 -21 18 q-17 -2 -21 -18z" fill="${hijab}" ${L}/>
        <ellipse cx="0" cy="3" rx="13.5" ry="14.5" fill="${SK}" ${L}/>${face(mood, 3)}`;
    } else if (hair === "girl") {
      head = `<circle cx="-17" cy="-2" r="7" fill="${HAIR}" ${L}/><circle cx="17" cy="-2" r="7" fill="${HAIR}" ${L}/>
        <circle cx="0" cy="0" r="16" fill="${SK}" ${L}/>
        <path d="M-16 -1 q0 -17 16 -17 q16 0 16 17 q-6 -10 -16 -10 q-10 0 -16 10z" fill="${HAIR}" ${L}/>${face(mood, 2)}`;
    } else {
      head = `<circle cx="0" cy="0" r="16" fill="${SK}" ${L}/>
        <path d="M-16 -2 q0 -16 16 -16 q16 0 16 16 q-5 -8 -12 -8 q-2 4 -8 4 q-8 0 -12 4z" fill="${HAIR}" ${L}/>${face(mood, 2)}`;
    }
    return `<g transform="translate(${x} ${y}) scale(${s * flip} ${s})">
      <path d="M-22 64 q0 -40 22 -44 q22 4 22 44z" fill="${shirt}" ${L}/>${head}</g>`;
  };
  // ibu berkerudung & ayah (sama dengan illus-baby.js)
  const mom = (x, y, s = 1, veil = RD, mood = "calm") => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-44 74 q4 -46 44 -50 q40 4 44 50z" fill="${veil}" ${L}/>
      <path d="M-24 -6 a24 26 0 0 1 48 0 v18 q-6 20 -24 22 q-18 -2 -24 -22z" fill="${veil}" ${L}/>
      <ellipse cx="0" cy="2" rx="15" ry="17" fill="${SK}" ${L}/>${face(mood, 2)}
    </g>`;
  const dad = (x, y, s = 1, shirt = S, mood = "calm") => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-44 74 q4 -46 44 -50 q40 4 44 50z" fill="${shirt}" ${L}/>
      <path d="M-10 26 l10 12 l10 -12" ${LN}/>
      <ellipse cx="0" cy="0" rx="17" ry="19" fill="${SK}" ${L}/>
      <path d="M-17 -4 q2 -18 17 -18 q15 0 17 18 q-6 -8 -17 -8 q-11 0 -17 8z" fill="${HAIR}" ${L}/>${face(mood, 3)}
    </g>`;
  const star = (x, y, s = 1, fill = G) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -9 l2.6 6 l6.4 .6 l-4.8 4.3 l1.4 6.3 l-5.6 -3.3 l-5.6 3.3 l1.4 -6.3 l-4.8 -4.3 l6.4 -.6z" fill="${fill}" ${L} stroke-width="2"/>`;
  const bubble = (x, y, w, h, fill = W, tail = "left") => `
    <path d="M${x} ${y} h${w} a8 8 0 0 1 8 8 v${h - 16} a8 8 0 0 1 -8 8 h${tail === "left" ? -(w - 18) : -10} l${tail === "left" ? -10 : -8} 10 v-10 h${tail === "left" ? -8 : -(w - 18)} a8 8 0 0 1 -8 -8 v${-(h - 16)} a8 8 0 0 1 8 -8z" fill="${fill}" ${L}/>`;
  const backpack = (x, y, s = 1, fill = P) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-10 -22 q10 -12 20 0" ${LN}/><rect x="-18" y="-22" width="36" height="44" rx="10" fill="${fill}" ${L}/>
    <rect x="-11" y="2" width="22" height="14" rx="4" fill="${W}" ${L} stroke-width="2"/></g>`;
  const ground = (y = 156) => `<path d="M34 ${y} h172" ${LN}/>`;
  const phone = (x, y, s = 1, fill = W, screen = S) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-14" y="-24" width="28" height="48" rx="6" fill="${fill}" ${L}/><rect x="-9" y="-17" width="18" height="30" rx="2" fill="${screen}"/><circle cx="0" cy="18" r="2" fill="${INK}"/></g>`;
  const hourglass = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M-14 -24 h28 M-14 24 h28" ${LN} stroke-width="3"/>
    <path d="M-11 -24 q0 16 11 24 q-11 8 -11 24 h22 q0 -16 -11 -24 q11 -8 11 -24z" fill="${W}" ${L}/>
    <path d="M-6 -12 h12 q-2 6 -6 10 q-4 -4 -6 -10z M-8 22 q8 -12 16 0z" fill="${G}"/></g>`;

  Object.assign(I.M, {
    /* ---------- tokoh & suasana ---------- */
    kids: () => `
      ${kid(84, 80, 1, { shirt: S, hair: "boy" })}${kid(156, 80, 1, { shirt: P, hair: "hijab", hijab: RD })}
      <path d="M104 118 q16 10 32 0" ${LN}/>
      ${star(120, 50, 1.1)}${spark(46, 60, .8)}${spark(196, 56, .7, R)}${ground(146)}`,
    momkid: () => `
      ${mom(98, 70, 1, RD)}${kid(160, 100, .9, { shirt: G, hair: "girl" })}
      <path d="M126 120 q14 -6 22 2" ${LN}/>${heart(186, 52, 1)}${spark(50, 52, .8)}`,
    familykids: () => `
      ${dad(68, 78, .78, S)}${mom(172, 78, .78, RD)}
      ${kid(104, 112, .62, { shirt: G, hair: "boy" })}${kid(138, 112, .62, { shirt: P, hair: "hijab", hijab: R })}
      ${heart(120, 52, 1.1)}${spark(34, 60, .7)}${spark(210, 60, .7, R)}`,
    backpackkid: () => `
      ${backpack(150, 116, 1.1, P)}${kid(110, 74, 1.1, { shirt: S, hair: "boy" })}
      <path d="M128 102 l12 -4" ${LN}/>${ground(150)}${star(186, 50, .9)}${leaf(52, 140, -20, R)}`,

    /* ---------- perasaan ---------- */
    feelings: () => [["smile", G], ["sad", S], ["mad", P], ["wow", R]].map(([m, c], k) => {
      const x = 66 + (k % 2) * 108, y = 56 + Math.floor(k / 2) * 66;
      return `<circle cx="${x}" cy="${y}" r="27" fill="${c}" ${L}/><g transform="translate(${x} ${y}) scale(1.3)">${face(m, 2)}</g>`;
    }).join(""),
    angry: () => `
      ${kid(112, 70, 1.15, { shirt: P, hair: "boy", mood: "mad" })}
      <path d="M150 54 l10 -8 M156 66 l14 -2 M60 54 l-10 -8 M62 68 l-14 0" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>
      ${ground(150)}`,
    breathe: () => `
      ${kid(96, 82, 1, { shirt: S, hair: "hijab", hijab: R, mood: "calm" })}
      <ellipse cx="168" cy="66" rx="26" ry="30" fill="${P}" ${L}/><path d="M168 96 q-4 20 4 40" ${LN} stroke-width="2"/>
      <path d="M118 82 q12 -4 22 -10" ${LN} stroke-dasharray="3 6"/>
      ${spark(200, 40, .7)}${leaf(50, 146, -20, R)}`,
    scared: () => `
      <rect x="40" y="30" width="160" height="120" rx="16" fill="#3c4f6e" opacity=".14"/>
      <path d="M184 38 a14 14 0 1 0 10 24 a11 11 0 1 1 -10 -24z" fill="${G}" ${L}/>
      ${kid(98, 74, 1, { shirt: S, hair: "girl", mood: "wow" })}
      <path d="M150 118 l40 -16 v32z" fill="${G}" opacity=".7"/><rect x="134" y="112" width="20" height="12" rx="3" fill="${W}" ${L} transform="rotate(-20 144 118)"/>
      ${star(60, 46, .7)}${star(150, 50, .6)}`,
    calmcorner: () => `
      <path d="M44 150 q0 -60 40 -78 h72 q40 18 40 78z" fill="${R}" ${L}/>
      ${kid(120, 82, .9, { shirt: G, hair: "boy", mood: "calm" })}
      <ellipse cx="70" cy="138" rx="18" ry="12" fill="${S}" ${L}/><ellipse cx="170" cy="138" rx="18" ry="12" fill="${P}" ${L}/>
      ${heart(186, 52, .9)}${spark(56, 52, .7)}`,
    tiredmom: () => `
      ${mom(110, 70, 1, RD, "sleep")}
      <path d="M150 54 h10 l-10 10 h10 M168 36 h8 l-8 8 h8" ${LN} stroke-width="2"/>
      <path d="M154 112 h30 v18 a15 15 0 0 1 -30 0z" fill="${W}" ${L}/><path d="M184 116 q8 0 8 8 q0 8 -8 8" ${LN}/>
      <path d="M162 104 q-4 -8 2 -14 M174 104 q-4 -8 2 -14" ${LN} stroke-width="1.8"/>${leaf(48, 146, -20, R)}`,

    /* ---------- kemandirian & rumah ---------- */
    routine: () => `
      <rect x="62" y="30" width="116" height="124" rx="10" fill="${W}" ${L}/>
      <rect x="96" y="22" width="48" height="16" rx="6" fill="${R}" ${L}/>
      ${[0, 1, 2, 3].map((k) => `<rect x="76" y="${52 + k * 24}" width="16" height="16" rx="4" fill="${k < 2 ? RD : W}" ${L} stroke-width="2"/>${k < 2 ? `<path d="M80 ${60 + k * 24} l3 3 l6 -6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>` : ""}<path d="M100 ${60 + k * 24} h${50 - k * 6}" ${LN} stroke-width="2"/>`).join("")}
      <circle cx="186" cy="132" r="18" fill="${G}" ${L}/><path d="M186 122 v10 h8" ${LN}/>`,
    dressing: () => `
      ${kid(96, 78, 1, { shirt: G, hair: "girl" })}
      <path d="M142 134 h26 l4 -10 h-14 l-4 -8 h-12z M174 134 h26 l4 -10 h-14 l-4 -8 h-12z" fill="${P}" ${L} stroke-width="2"/>
      <path d="M150 60 h40 l8 14 l-10 4 v22 h-36 v-22 l-10 -4z" fill="${S}" ${L}/>${spark(200, 44, .7)}`,
    chores: () => `
      ${kid(92, 78, 1, { shirt: R, hair: "boy" })}
      <path d="M122 110 l30 -40" ${LN} stroke-width="3"/>
      <path d="M144 76 q14 6 22 22 q-10 4 -18 -2 q-8 -6 -10 -14z" fill="${G}" ${L}/>
      <path d="M160 146 v-16 h28 v16z" fill="${P}" ${L}/><path d="M164 130 q10 -18 20 0" ${LN}/>
      ${leaf(182, 126, -60, R)}${leaf(174, 124, 220, RD)}${ground(150)}`,
    spill: () => `
      <ellipse cx="120" cy="138" rx="66" ry="14" fill="${WATER}" ${L}/>
      <path d="M84 122 l-6 -34 h34 l-6 34z" fill="${W}" ${L} transform="rotate(70 94 108)"/>
      ${kid(160, 66, .85, { shirt: S, hair: "hijab", hijab: P, mood: "wow" })}
      <path d="M58 70 q-6 -12 6 -18" ${LN} stroke-width="2"/>${spark(60, 44, .7)}`,
    toothbrush: () => `
      ${kid(98, 76, 1, { shirt: S, hair: "boy" })}
      <rect x="124" y="70" width="44" height="8" rx="4" fill="${P}" ${L} transform="rotate(-20 146 74)"/>
      <rect x="160" y="54" width="10" height="12" rx="2" fill="${W}" ${L} transform="rotate(-20 165 60)"/>
      <circle cx="176" cy="104" r="6" fill="${W}" ${L} stroke-width="1.8"/><circle cx="188" cy="92" r="4" fill="${W}" ${L} stroke-width="1.6"/>${ground(148)}`,
    starchart: () => `
      <rect x="44" y="34" width="152" height="112" rx="10" fill="${W}" ${L}/>
      ${[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => (r * 5 + c < 9 ? star(66 + c * 27, 64 + r * 30, .95, [G, P, R][r]) : `<circle cx="${66 + c * 27}" cy="${64 + r * 30}" r="8" fill="none" ${L} stroke-width="1.8" stroke-dasharray="3 4"/>`)).join("")).join("")}`,

    /* ---------- iman & menjaga tubuh ---------- */
    prayerkid: () => `
      <rect x="66" y="118" width="108" height="34" rx="4" fill="${R}" ${L}/><path d="M80 126 h80 M80 144 h80" ${LN} stroke-width="1.6"/>
      ${kid(120, 60, 1, { shirt: W, hair: "hijab", hijab: W, mood: "calm" })}
      <path d="M104 98 q-6 12 4 18 M136 98 q6 12 -4 18" ${LN}/>
      ${spark(60, 50, .8)}${spark(184, 46, .7, R)}<path d="M192 64 a12 12 0 1 0 8 20 a9 9 0 1 1 -8 -20z" fill="${G}" ${L}/>`,
    nature: () => `
      <circle cx="176" cy="48" r="18" fill="${G}" ${L}/>
      <path d="M176 20 v-6 M176 82 v-6 M148 48 h-6 M210 48 h-6" ${LN} stroke-width="2"/>
      <path d="M56 150 v-44" ${LN} stroke-width="3"/><circle cx="56" cy="92" r="24" fill="${R}" ${L}/>
      ${kid(124, 86, .9, { shirt: P, hair: "girl", mood: "wow" })}
      <path d="M150 140 q6 -10 12 0 q6 -10 12 0" fill="none" stroke="${PD}" stroke-width="2.4"/>${ground(150)}`,
    bodysafe: () => `
      <path d="M120 26 l52 18 v38 q0 46 -52 72 q-52 -26 -52 -72 v-38z" fill="${R}" ${L}/>
      ${kid(120, 62, .9, { shirt: G, hair: "boy" })}
      ${heart(176, 128, .9, P)}${spark(56, 46, .7)}`,
    highfive: () => `
      ${kid(78, 78, .95, { shirt: S, hair: "boy" })}${kid(162, 78, .95, { shirt: P, hair: "hijab", hijab: R })}
      <path d="M98 104 q10 -26 14 -42 M142 104 q-10 -26 -14 -42" ${LN}/>
      <circle cx="113" cy="56" r="7" fill="${SK}" ${L} stroke-width="2"/><circle cx="127" cy="56" r="7" fill="${SK}" ${L} stroke-width="2"/>${spark(120, 34, .8)}${ground(150)}`,
    stophand: () => `
      <path d="M96 150 v-50 q0 -8 8 -8 v-30 q0 -8 8 -8 q8 0 8 8 v-6 q0 -8 8 -8 q8 0 8 8 v6 q0 -6 8 -6 q8 0 8 8 v26 q0 -6 7 -6 q8 0 8 8 v40 q0 22 -24 22z" fill="${SK}" ${L}/>
      <circle cx="120" cy="96" r="70" fill="none" stroke="${RED}" stroke-width="5" opacity=".75"/>
      ${txt(196, 40, "tidak!", 15, RED)}`,
    secret: () => `
      ${kid(88, 76, 1, { shirt: S, hair: "girl", mood: "sad" })}
      <rect x="140" y="96" width="56" height="44" rx="6" fill="${G}" ${L}/><path d="M140 110 h56" ${LN}/>
      <rect x="160" y="104" width="16" height="12" rx="3" fill="${W}" ${L} stroke-width="2"/>
      ${bubble(130, 30, 70, 40, W, "left")}${txt(170, 56, "ssst…", 14)}`,
    tellmom: () => `
      ${mom(150, 74, .95, RD)}${kid(84, 98, .85, { shirt: P, hair: "boy", mood: "sad" })}
      ${bubble(40, 28, 64, 36, W, "right")}<path d="M54 46 h36" ${LN} stroke-width="2"/>
      ${heart(196, 54, .9)}`,

    /* ---------- layar ---------- */
    tablet: () => `
      <rect x="62" y="46" width="116" height="84" rx="10" fill="${W}" ${L}/><rect x="72" y="56" width="96" height="64" rx="4" fill="${S}"/>
      <path d="M108 74 l22 14 l-22 14z" fill="${W}" ${L} stroke-width="2"/>
      ${hourglass(196, 116, .8)}${spark(48, 46, .7)}`,
    watchtogether: () => `
      <rect x="72" y="28" width="96" height="58" rx="8" fill="${S}" ${L}/><path d="M112 46 l18 11 l-18 11z" fill="${W}" ${L} stroke-width="2"/>
      ${mom(150, 104, .62, RD)}${kid(98, 112, .7, { shirt: G, hair: "boy" })}
      <path d="M40 160 h160" ${LN}/>${heart(188, 40, .8)}`,
    gamepad: () => `
      <path d="M62 82 q20 -14 58 -14 q38 0 58 14 q14 32 0 52 q-12 6 -24 -8 l-10 -10 h-48 l-10 10 q-12 14 -24 8 q-14 -20 0 -52z" fill="${R}" ${L}/>
      <path d="M86 92 v20 M76 102 h20" ${LN} stroke-width="3"/><circle cx="152" cy="94" r="5" fill="${P}" ${L} stroke-width="1.8"/><circle cx="164" cy="106" r="5" fill="${G}" ${L} stroke-width="1.8"/>
      ${hourglass(196, 52, .7)}${spark(48, 52, .7)}`,
    lockphone: () => `
      ${phone(104, 92, 2.2, W, S)}
      <rect x="152" y="96" width="44" height="36" rx="6" fill="${G}" ${L}/><path d="M160 96 v-10 a14 14 0 0 1 28 0 v10" ${LN}/>
      <circle cx="174" cy="112" r="4" fill="${INK}"/>${spark(56, 44, .7)}`,
    wifishield: () => `
      <path d="M120 30 l54 18 v38 q0 46 -54 70 q-54 -24 -54 -70 v-38z" fill="${S}" ${L}/>
      <path d="M94 88 q26 -24 52 0 M104 100 q16 -14 32 0" ${LN} stroke="${W}" stroke-width="5"/><circle cx="120" cy="112" r="5" fill="${W}"/>
      ${spark(196, 46, .8)}`,
    gamingkid: () => `
      ${kid(110, 70, 1.05, { shirt: P, hair: "boy", mood: "wow" })}
      <rect x="94" y="108" width="34" height="18" rx="7" fill="${S}" ${L}/>
      <rect x="150" y="38" width="56" height="40" rx="6" fill="${W}" ${L}/><path d="M160 66 l10 -12 l10 8 l14 -14" ${LN} stroke="${RD}"/>
      <path d="M180 92 a10 10 0 1 0 0 0.1" ${LN}/><path d="M180 86 v6 h5" ${LN} stroke-width="2"/>${ground(150)}`,
    familyplan: () => `
      <rect x="66" y="26" width="108" height="128" rx="8" fill="${W}" ${L}/>
      ${txt(120, 50, "Kesepakatan", 13)}
      ${[0, 1, 2, 3].map((k) => `<path d="M82 ${68 + k * 16} h76" ${LN} stroke-width="2"/>`).join("")}
      <path d="M82 138 q8 -10 16 0 t16 0 M128 138 q8 -10 16 0" ${LN} stroke="${RD}" stroke-width="2"/>
      <path d="M170 130 l22 -40 l8 4 l-22 40 l-10 6z" fill="${G}" ${L} stroke-width="2"/>${heart(52, 50, .8)}`,
    outdoor: () => `
      <circle cx="188" cy="44" r="14" fill="${G}" ${L}/>
      ${kid(86, 76, .95, { shirt: S, hair: "boy" })}
      <circle cx="150" cy="132" r="16" fill="${P}" ${L}/><path d="M138 124 q12 6 24 0 M144 146 q6 -14 14 -16" ${LN} stroke-width="1.8"/>
      <path d="M40 152 q40 -10 80 0 t80 0" fill="${R}" ${L}/>${leaf(200, 138, -30, R)}`,

    /* ---------- sekolah ---------- */
    schoolgate: () => `
      <rect x="56" y="58" width="128" height="84" fill="${W}" ${L}/><path d="M48 62 l72 -36 l72 36z" fill="${RD}" ${L}/>
      <rect x="104" y="100" width="32" height="42" fill="${S}" ${L}/><circle cx="120" cy="54" r="9" fill="${G}" ${L}/><path d="M120 54 v-6 M120 54 h5" ${LN} stroke-width="1.8"/>
      <rect x="68" y="78" width="22" height="18" rx="2" fill="${G}" ${L} stroke-width="2"/><rect x="150" y="78" width="22" height="18" rx="2" fill="${G}" ${L} stroke-width="2"/>
      ${kid(196, 118, .5, { shirt: P, hair: "hijab", hijab: R })}${ground(150)}`,
    abc: () => `
      ${[["A", P, 60], ["B", S, 120], ["C", G, 180]].map(([t, c, x], k) => `<rect x="${x - 26}" y="${70 - k * 6}" width="52" height="52" rx="8" fill="${c}" ${L} transform="rotate(${(k - 1) * 8} ${x} ${96 - k * 6})"/>${txt(x, 108 - k * 6, t, 30)}`).join("")}
      <path d="M40 150 h160" ${LN}/>${spark(204, 40, .8)}`,
    desk: () => `
      <path d="M40 112 h160" ${LN} stroke-width="3"/><path d="M58 112 v40 M182 112 v40" ${LN} stroke-width="3"/>
      ${kid(110, 54, .9, { shirt: R, hair: "girl", mood: "calm" })}
      <path d="M84 112 l12 -10 h40 l-4 10z" fill="${W}" ${L} stroke-width="2"/>
      <path d="M170 112 v-40 l-16 -10" ${LN}/><path d="M146 58 l22 -6 l4 14z" fill="${G}" ${L}/>`,
    homework: () => `
      ${mom(176, 82, .72, RD)}${kid(92, 84, .9, { shirt: S, hair: "boy", mood: "calm" })}
      <path d="M56 144 h128" ${LN} stroke-width="3"/>
      <rect x="104" y="122" width="44" height="22" rx="2" fill="${W}" ${L} stroke-width="2"/><path d="M112 130 h28 M112 136 h20" ${LN} stroke-width="1.6"/>
      ${star(46, 52, .8)}`,
    teacher: () => `
      <rect x="132" y="36" width="76" height="52" rx="4" fill="${R}" ${L}/>${txt(170, 68, "1+1", 18, W)}
      ${mom(84, 70, .9, S)}${mom(170, 116, .5, P)}
      <path d="M118 110 l14 -8" ${LN}/>${heart(52, 48, .8)}`,
    cryingate: () => `
      <rect x="140" y="40" width="64" height="104" fill="${W}" ${L}/><path d="M140 64 h64" ${LN}/><path d="M150 144 v-34 h44 v34" fill="${S}" ${L}/>
      ${mom(86, 70, .9, RD)}${kid(126, 102, .72, { shirt: P, hair: "girl", mood: "cry" })}${ground(152)}`,
    lunchbox: () => `
      <rect x="44" y="70" width="152" height="76" rx="14" fill="${S}" ${L}/><rect x="54" y="80" width="132" height="56" rx="8" fill="${W}" ${L}/>
      <path d="M120 80 v56 M120 108 h66" ${LN} stroke-width="2"/>
      <circle cx="78" cy="100" r="10" fill="${W}" ${L} stroke-width="2"/><circle cx="94" cy="112" r="10" fill="${W}" ${L} stroke-width="2"/>
      <path d="M140 96 q10 -10 20 0 q-10 10 -20 0z" fill="${R}" ${L} stroke-width="2"/><circle cx="172" cy="92" r="6" fill="${PD}" ${L} stroke-width="1.8"/>
      <path d="M134 126 h40" stroke="${GD}" stroke-width="7" stroke-linecap="round"/>
      <path d="M100 70 v-14 h40 v14" ${LN}/>`,
    sleepkid: () => `
      <path d="M40 132 h160 v20 h-160z" fill="${W}" ${L}/><path d="M48 132 q2 -24 22 -24 h120 q10 0 10 24" fill="${S}" ${L}/>
      <circle cx="78" cy="112" r="14" fill="${SK}" ${L}/><path d="M66 108 q0 -16 12 -16 q12 0 12 12" fill="${HAIR}" ${L} stroke-width="2"/>
      <path d="M71 114 q3 3 6 0" ${LN} stroke-width="1.8"/>
      <path d="M182 34 a16 16 0 1 0 12 28 a12 12 0 1 1 -12 -28z" fill="${G}" ${L}/>${star(144, 44, .7)}${star(112, 60, .5)}`,
    running: () => `
      <g transform="rotate(-8 110 100)">${kid(110, 70, 1, { shirt: P, hair: "boy" })}</g>
      <path d="M96 134 l-14 18 M124 134 l18 14" ${LN} stroke-width="4"/>
      <path d="M44 86 h22 M36 102 h26 M48 118 h16" ${LN} stroke="${RD}"/>
      <circle cx="184" cy="132" r="16" fill="${G}" ${L}/><path d="M172 124 q12 6 24 0" ${LN} stroke-width="1.8"/>${ground(156)}`,
    growchart: () => `
      <rect x="64" y="22" width="34" height="134" rx="4" fill="${G}" ${L}/>
      ${[0, 1, 2, 3, 4, 5, 6].map((k) => `<path d="M64 ${40 + k * 17} h${k % 2 ? 10 : 16}" ${LN} stroke-width="1.8"/>`).join("")}
      ${kid(146, 76, 1, { shirt: S, hair: "hijab", hijab: R })}
      <path d="M98 58 h28" ${LN} stroke="${RD}" stroke-dasharray="3 5"/>${spark(196, 44, .8)}`,

    /* ---------- teman & saudara ---------- */
    friends: () => `
      ${kid(76, 80, .9, { shirt: G, hair: "boy" })}${kid(120, 76, .95, { shirt: S, hair: "hijab", hijab: P })}${kid(164, 80, .9, { shirt: R, hair: "girl" })}
      <path d="M92 116 q8 6 14 0 M134 116 q8 6 14 0" ${LN}/>${heart(120, 38, .9)}${ground(150)}`,
    quarrel: () => `
      ${kid(78, 78, .95, { shirt: P, hair: "boy", mood: "mad" })}${kid(162, 78, .95, { shirt: S, hair: "girl", mood: "mad", flip: -1 })}
      <path d="M112 50 l8 10 l-6 2 l8 12" ${LN} stroke="${RED}"/><path d="M128 52 l-6 8 l6 2 l-8 12" ${LN} stroke="${RED}"/>
      <rect x="104" y="120" width="32" height="20" rx="4" fill="${G}" ${L}/>`,
    siblings: () => `
      ${kid(92, 64, 1.05, { shirt: R, hair: "boy" })}${kid(150, 92, .75, { shirt: G, hair: "girl" })}
      <path d="M114 106 q14 -2 22 8" ${LN}/>${heart(182, 52, .9)}${spark(46, 56, .7)}${ground(152)}`,
    referee: () => `
      ${mom(120, 54, .78, RD)}
      ${kid(66, 100, .7, { shirt: P, hair: "boy", mood: "sad" })}${kid(174, 100, .7, { shirt: S, hair: "girl", mood: "sad" })}
      <path d="M86 128 q34 18 68 0" ${LN} stroke-dasharray="3 6"/>${heart(120, 30, .7, P)}`,
    alone: () => `
      ${kid(160, 78, .9, { shirt: S, hair: "boy" })}${kid(196, 82, .8, { shirt: G, hair: "girl" })}
      ${kid(68, 92, .8, { shirt: P, hair: "hijab", hijab: R, mood: "sad" })}
      <path d="M112 156 v-80" ${LN} stroke-dasharray="4 8" opacity=".5"/>${ground(156)}`,
    meanchat: () => `
      ${phone(120, 90, 2.6, W, B)}
      ${bubble(96, 50, 40, 22, S)}${bubble(112, 80, 36, 22, P, "right")}
      <circle cx="104" cy="122" r="9" fill="${G}" ${L} stroke-width="1.8"/><path d="M99 125 q5 -4 10 0" ${LN} stroke-width="1.6"/>
      <path d="M182 60 l10 -10 M186 74 l14 -2" stroke="${RED}" stroke-width="3" stroke-linecap="round"/>`,
    bystander: () => `
      ${kid(82, 82, .85, { shirt: P, hair: "boy", mood: "mad" })}${kid(132, 92, .7, { shirt: S, hair: "girl", mood: "sad" })}
      ${kid(196, 78, .8, { shirt: G, hair: "hijab", hijab: R, mood: "wow" })}
      <path d="M176 74 q-10 -14 -24 -12" ${LN} stroke-dasharray="3 5"/>${ground(150)}`,
    standup: () => `
      ${kid(96, 76, 1, { shirt: G, hair: "boy" })}${kid(158, 84, .85, { shirt: S, hair: "girl", mood: "sad" })}
      <path d="M118 104 q14 4 22 0" ${LN}/>${heart(196, 50, 1)}${star(48, 50, .8)}${ground(150)}`,
    reportcall: () => `
      ${phone(92, 90, 2.4, W, R)}
      <path d="M140 64 q14 -10 28 0 M148 52 q12 -8 24 0" ${LN} stroke="${RD}"/>
      <path d="M172 92 l28 -6 v52 l-28 -6z" fill="${P}" ${L}/>${txt(92, 96, "129", 16, INK)}`,
    homeshield: () => `
      <path d="M120 22 l70 24 v46 q0 50 -70 76 q-70 -26 -70 -76 v-46z" fill="${R}" opacity=".55" ${L}/>
      <rect x="86" y="88" width="68" height="52" fill="${W}" ${L}/><path d="M78 92 l42 -32 l42 32z" fill="${RD}" ${L}/>
      <path d="M110 140 v-22 a10 10 0 0 1 20 0 v22" fill="${S}" ${L}/>${heart(120, 104, .8, P)}`,
    empathy: () => `
      ${kid(84, 80, .95, { shirt: S, hair: "girl" })}${kid(156, 80, .95, { shirt: P, hair: "boy", mood: "sad" })}
      <path d="M104 116 q16 -12 32 -2" ${LN}/>${heart(120, 46, 1.2, P)}${heart(146, 30, .6, RD)}${ground(150)}`,

    /* ---------- ibadah ---------- */
    puasa: () => `
      <path d="M50 120 h140 q-6 28 -70 28 q-64 0 -70 -28z" fill="${W}" ${L}/>
      ${[0, 1, 2, 3].map((k) => `<ellipse cx="${82 + k * 18}" cy="112" rx="8" ry="11" fill="#9a6a52" ${L} stroke-width="1.8"/>`).join("")}
      <path d="M158 74 h22 l-3 44 h-16z" fill="${WATER}" ${L}/>
      <path d="M178 34 a14 14 0 1 0 10 24 a11 11 0 1 1 -10 -24z" fill="${G}" ${L}/>${star(56, 48, .7)}${star(118, 40, .5)}`,
    quran: () => `
      <path d="M60 128 l60 -24 l60 24 l-60 24z" fill="${GD}" ${L}/>
      <path d="M66 124 q24 -30 54 -20 v32 q-30 -8 -54 18z" fill="${W}" ${L}/><path d="M174 124 q-24 -30 -54 -20 v32 q30 -8 54 18z" fill="${W}" ${L}/>
      ${kid(120, 34, .7, { shirt: R, hair: "hijab", hijab: S, mood: "calm" })}${spark(198, 50, .8)}`,
    dadprayer: () => `
      <rect x="40" y="128" width="160" height="22" rx="4" fill="${R}" ${L}/>
      ${dad(96, 66, .82, W)}${kid(160, 90, .7, { shirt: W, hair: "boy", mood: "calm" })}
      <rect x="149" y="74" width="22" height="7" rx="2" fill="${INK}" opacity=".85"/>
      <path d="M198 40 a12 12 0 1 0 8 20 a9 9 0 1 1 -8 -20z" fill="${G}" ${L}/>`,

    /* ---------- praremaja ---------- */
    growing: () => `
      ${kid(70, 104, .6, { shirt: G, hair: "boy" })}${kid(120, 86, .8, { shirt: S, hair: "boy" })}${kid(176, 64, 1, { shirt: R, hair: "boy" })}
      <path d="M58 40 q56 -24 120 0" ${LN} stroke-dasharray="3 6"/>${ground(150)}`,
    mirror: () => `
      <ellipse cx="88" cy="84" rx="40" ry="56" fill="${S}" ${L}/><ellipse cx="88" cy="84" rx="30" ry="46" fill="${B}" ${L} stroke-width="2"/>
      ${kid(160, 76, 1, { shirt: P, hair: "hijab", hijab: RD })}
      <path d="M78 66 l14 -14 M86 80 l10 -10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>${spark(204, 44, .7)}`,
    talkdaughter: () => `
      ${mom(80, 70, .92, RD)}${kid(164, 88, .82, { shirt: G, hair: "hijab", hijab: P })}
      ${bubble(104, 24, 48, 30, W)}${heart(128, 40, .7, P)}`,
    kitpuber: () => `
      <rect x="54" y="74" width="132" height="74" rx="12" fill="${R}" ${L}/><path d="M98 74 v-12 h44 v12" ${LN}/>
      <rect x="70" y="40" width="20" height="44" rx="5" fill="${W}" ${L} transform="rotate(-10 80 62)"/>
      <rect x="148" y="46" width="22" height="34" rx="4" fill="${S}" ${L}/><path d="M152 46 v-6 h14 v6" ${LN} stroke-width="2"/>
      ${heart(120, 112, 1.4, W)}`,

    /* ---------- Ayah ---------- */
    daddaughter: () => `
      ${dad(98, 68, 1, S)}${kid(162, 96, .78, { shirt: P, hair: "hijab", hijab: R })}
      <path d="M128 112 q14 -6 22 4" ${LN}/>${heart(194, 52, 1)}${spark(50, 52, .8)}`,
    dadson: () => `
      ${dad(98, 68, 1, R)}${kid(162, 96, .78, { shirt: S, hair: "boy" })}
      <path d="M128 112 q14 -6 22 4" ${LN}/>${star(194, 52, 1)}${spark(50, 52, .8)}`,
    dadread: () => `
      ${dad(84, 70, .9, S)}${kid(158, 96, .74, { shirt: G, hair: "girl" })}
      <path d="M100 128 l24 -10 l24 10 v18 l-24 -8 l-24 8z" fill="${W}" ${L}/><path d="M124 118 v20" ${LN} stroke-width="2"/>
      <path d="M190 40 a12 12 0 1 0 8 20 a9 9 0 1 1 -8 -20z" fill="${G}" ${L}/>`,
    dadcall: () => `
      ${phone(80, 92, 2.4, W, S)}
      <g transform="translate(80 84) scale(.5)">${dad(0, 0, 1, R)}</g>
      ${kid(166, 84, .9, { shirt: G, hair: "girl" })}
      <path d="M120 66 q10 -8 20 0" ${LN} stroke="${RD}"/>${heart(196, 46, .8)}`,
    dadbike: () => `
      <circle cx="80" cy="128" r="22" fill="none" ${L}/><circle cx="160" cy="128" r="22" fill="none" ${L}/>
      <path d="M80 128 l26 -34 h32 l22 34 M106 94 l14 34 l18 -34" ${LN}/>
      ${kid(118, 58, .62, { shirt: P, hair: "boy" })}${dad(186, 82, .6, S)}
      <circle cx="44" cy="48" r="12" fill="${G}" ${L}/>`,
    dadcook: () => `
      ${dad(88, 66, .9, R)}${kid(168, 96, .72, { shirt: G, hair: "hijab", hijab: S })}
      <path d="M100 136 h60 q-4 20 -30 20 q-26 0 -30 -20z" fill="${W}" ${L}/><path d="M118 128 q-4 -10 2 -16 M136 128 q-4 -10 2 -16" ${LN} stroke-width="1.8"/>
      <path d="M150 120 l18 -26" ${LN} stroke-width="3"/>`,
    hero: () => `
      ${kid(120, 70, 1.1, { shirt: S, hair: "boy" })}
      <path d="M98 96 q-26 20 -36 54 l30 -10 z M142 96 q26 20 36 54 l-30 -10z" fill="${P}" ${L}/>
      ${star(120, 112, 1, G)}${spark(52, 50, .8)}${spark(190, 46, .7, R)}`,
    tearsok: () => `
      ${dad(92, 70, .95, S, "calm")}${kid(160, 96, .76, { shirt: P, hair: "boy", mood: "cry" })}
      <path d="M124 112 q16 -14 30 -4" ${LN}/>${heart(194, 54, .9)}`,
    weekend: () => `
      <circle cx="190" cy="42" r="14" fill="${G}" ${L}/>
      ${familyGround()}
      ${kid(80, 92, .7, { shirt: P, hair: "boy" })}${kid(124, 96, .62, { shirt: G, hair: "hijab", hijab: R })}
      <path d="M150 140 l20 -40 l6 4 l-14 38z" fill="${S}" ${L} stroke-width="2"/><circle cx="174" cy="96" r="12" fill="${R}" ${L}/>`,
  });
  function familyGround() { return `<path d="M30 150 q50 -14 90 0 t90 0 v10 h-180z" fill="${R}" ${L}/>`; }
})();
