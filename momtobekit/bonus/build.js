#!/usr/bin/env node
/*
 * LEMBAR SIAP CETAK — bonus Mom To Be Kit & Minibook untuk Ayah · Teman Ummi
 * --------------------------------------------------------------------------
 * Pakai:   node bonus/build.js            → semua PDF ke bonus/pdf/
 *          node bonus/build.js planner    → bonus yang id-nya mengandung "planner" saja
 *          HTML=1 node bonus/build.js     → sekalian simpan versi HTML untuk diperiksa
 * Isi diambil dari naskah (content/*.md). Lembar Refleksi dibaca langsung dari naskah;
 * isi lain disalin ke sini, jadi bila naskah berubah, sesuaikan juga di file ini.
 * Butuh Playwright + Chromium.
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(__dirname, "pdf");
global.window = {};
require(path.join(ROOT, "src", "illustrations.js"));
require(path.join(ROOT, "src", "infographics.js"));
const ILLUS = window.ILLUS, INFO = window.INFO;
const naskah = (f) => fs.readFileSync(path.join(ROOT, "content", f), "utf8");

/* ---------------- helper ---------------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");
const CB = '<span class="cb"></span>';
const tag = (t) => (t ? `<span class="tag">${esc(t)}</span>` : "");
const KIT = "Mom To Be Kit · Teman Ummi";
const KA = "Minibook untuk Ayah · Teman Ummi";

function head(o) {
  const art = o.icon ? `<div class="art icon">${INFO.icon(o.icon)}</div>` : o.art ? `<div class="art">${ILLUS.compose(o.art, { tone: o.tone || "sage", seed: o.seed || 0 })}</div>` : "";
  return `<header class="head">
    <div class="ht">
      <p class="kicker">${esc(o.kicker || KIT)} <span>· ${esc(o.kind || "Lembar siap cetak")}</span></p>
      <h1>${esc(o.title)}</h1>
      ${o.lead ? `<p class="lead">${md(o.lead)}</p>` : ""}
      ${o.ref ? `<p class="ref">Pendamping ${esc(o.ref)}</p>` : ""}
    </div>${art}
  </header>`;
}
const sec = (title, body, o = {}) =>
  `<section class="sec${o.keep ? " keep" : ""}${o.cls ? " " + o.cls : ""}"${o.id ? ` id="${o.id}"` : ""}><h2>${md(title)}${o.sub ? ` <small>${md(o.sub)}</small>` : ""}</h2>${body}</section>`;
const note = (html, title) => `<div class="note">${title ? `<p class="nt">${esc(title)}</p>` : ""}${html}</div>`;
const p = (s, cls) => `<p${cls ? ` class="${cls}"` : ""}>${md(s)}</p>`;
const ul = (items) => `<ul class="dots">${items.map((i) => `<li>${md(i)}</li>`).join("")}</ul>`;
const lines = (n, cls = "") => `<div class="lines ${cls}">${"<i></i>".repeat(n)}</div>`;
const field = (label, w = "") => `<span class="field ${w}"><em>${md(label)}</em><i></i></span>`;
const fields = (arr) => `<div class="fields">${arr.map((f) => (Array.isArray(f) ? field(f[0], f[1]) : field(f))).join("")}</div>`;

// daftar centang: item = "teks" | { t, sub, tag }
function check(items, o = {}) {
  return `<ul class="check${o.cols ? " cols" : ""}">${items
    .map((it) => {
      const x = typeof it === "string" ? { t: it } : it;
      return `<li>${CB}<span class="ct">${md(x.t)}${x.sub ? `<small>${md(x.sub)}</small>` : ""}</span>${tag(x.tag)}${o.date ? '<span class="dt">tgl ……</span>' : ""}</li>`;
    })
    .join("")}</ul>`;
}

// tabel isian: cols = [{h, w, cb}], rows = isi awal, blank = jumlah baris kosong
function table(cols, rows = [], o = {}) {
  const colg = `<colgroup>${cols.map((c) => `<col style="width:${c.w || "auto"}">`).join("")}</colgroup>`;
  const th = `<thead><tr>${cols.map((c) => `<th>${md(c.h)}</th>`).join("")}</tr></thead>`;
  const cell = (v) => (v === CB ? `<td class="c">${CB}</td>` : `<td>${v == null ? "" : md(v)}</td>`);
  const body = rows.map((r) => `<tr${r.group ? ' class="grp"' : ""}>${r.group ? `<td colspan="${cols.length}">${md(r.group)}</td>` : r.map(cell).join("")}</tr>`).join("");
  const blank = Array.from({ length: o.blank || 0 }, () => `<tr>${cols.map((c) => (c.cb ? `<td class="c">${CB}</td>` : "<td></td>")).join("")}</tr>`).join("");
  return `<table class="form${o.tall ? " tall" : ""}${o.cls ? " " + o.cls : ""}">${colg}${th}<tbody>${body}${blank}</tbody></table>`;
}
const G = (group) => ({ group });

/* ---------------- gaya: palet Mom To Be Kit (sage) & Ayah (taupe) ---------------- */
const CSS = `
:root{--ink:#34332e;--soft:#66625a;--muted:#8f8a80;--acc:#7a9283;--accd:#566e60;--accs:#e6ede7;--blush:#f0f3ee;--warm:#c29274;--warms:#f5e9e0;--gold:#c4a676;--line:#e6e0d4;--paper:#fff}
body.ayah{--ink:#373230;--soft:#6e6661;--muted:#8e857f;--acc:#9a8679;--accd:#76645a;--accs:#efe8e3;--blush:#f3efeb;--warm:#8fa38c;--warms:#e9efe7;--line:#e8e1dc}
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font:400 9.6pt/1.45 "Plus Jakarta Sans",system-ui,sans-serif;color:var(--ink);background:var(--paper)}
b{font-weight:700}
.head{display:flex;gap:6mm;align-items:center;border-bottom:1.4pt solid var(--acc);padding-bottom:4mm;margin-bottom:5mm}
.ht{flex:1}
.kicker{margin:0 0 1mm;font:700 7.6pt/1 "Plus Jakarta Sans";letter-spacing:.12em;text-transform:uppercase;color:var(--accd)}
.kicker span{color:var(--muted);font-weight:600}
h1{margin:0;font:600 23pt/1.1 Fraunces,Georgia,serif;color:var(--ink)}
.lead{margin:2mm 0 0;color:var(--soft);font-size:9.6pt;max-width:125mm}
.ref{margin:1.6mm 0 0;font-size:8pt;color:var(--muted)}
.art{width:38mm;flex:none}.art svg{width:100%;height:auto;display:block}
.art.icon{width:22mm;background:var(--accs);border-radius:50%;padding:3mm}
h2{font:600 13pt/1.2 Fraunces,Georgia,serif;color:var(--accd);margin:0 0 2.4mm;break-after:avoid}
h2 small{font:500 8.4pt "Plus Jakarta Sans";color:var(--muted);margin-left:1.5mm}
h3{font:700 9.6pt/1.3 "Plus Jakarta Sans";margin:3mm 0 1.4mm;color:var(--ink);break-after:avoid}
.sec{margin:0 0 5.5mm}.sec.keep{break-inside:avoid}
p{margin:0 0 2mm}
.note{background:var(--blush);border-radius:3mm;padding:3mm 4mm;margin:0 0 4.5mm;font-size:8.9pt;color:var(--soft);break-inside:avoid}
.note p{margin:0 0 1.2mm}.note p:last-child{margin:0}
.note .nt{font:700 7.6pt "Plus Jakarta Sans";letter-spacing:.1em;text-transform:uppercase;color:var(--accd);margin-bottom:1.2mm}
.note ul{margin:0;padding-left:4mm}
ul.dots{margin:0 0 2mm;padding-left:4.4mm}ul.dots li{margin:0 0 .8mm}
.cb{display:inline-block;width:3.6mm;height:3.6mm;border:1.1pt solid var(--acc);border-radius:.9mm;flex:none;vertical-align:-.6mm;background:#fff}
ul.check{list-style:none;margin:0;padding:0}
ul.check li{display:flex;gap:2.4mm;align-items:flex-start;padding:1.5mm 0;border-bottom:.6pt solid var(--line);break-inside:avoid}
ul.check li .cb{margin-top:.4mm}
ul.check .ct{flex:1}ul.check .ct small{display:block;color:var(--muted);font-size:8pt;margin-top:.3mm}
ul.check.cols{columns:2;column-gap:8mm}ul.check.cols li{break-inside:avoid}
.tag{flex:none;font:600 7pt/1 "Plus Jakarta Sans";color:var(--accd);background:var(--accs);border-radius:9pt;padding:1mm 2mm;margin-top:.2mm}
.dt{flex:none;font-size:7.6pt;color:var(--muted);width:17mm;text-align:right}
table.form{width:100%;border-collapse:collapse;table-layout:fixed;margin:0 0 2mm;font-size:8.8pt}
table.form th{background:var(--accs);color:var(--accd);font:700 7.8pt/1.25 "Plus Jakarta Sans";text-align:left;padding:1.8mm 2mm;border:.6pt solid var(--line)}
table.form td{border:.6pt solid var(--line);padding:1.3mm 2mm;height:7.2mm;vertical-align:middle}
table.form.tall td{height:9.5mm}
table.form.compact td{height:6.3mm;padding:.9mm 2mm}
table.form td.c{text-align:center}
table.form tr{break-inside:avoid}
table.form tr.grp td{background:var(--blush);font:700 8pt "Plus Jakarta Sans";color:var(--accd);height:auto;padding:1.4mm 2mm}
.fields{display:flex;flex-wrap:wrap;gap:2.6mm 6mm;margin:0 0 3.5mm}
.field{display:flex;align-items:flex-end;gap:2mm;flex:1 1 70mm;min-width:0}
.field.s{flex:1 1 38mm}.field.l{flex:1 1 100%}
.field em{font-style:normal;font-size:8.4pt;color:var(--soft);white-space:nowrap}
.field i{flex:1;border-bottom:.7pt solid var(--muted);height:5mm}
.lines i{display:block;height:7mm;border-bottom:.6pt solid var(--line)}
.lines.tight i{height:6mm}
.two{display:grid;grid-template-columns:1fr 1fr;gap:6mm}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm}
.box{border:.8pt solid var(--line);border-radius:3mm;padding:3mm;break-inside:avoid}
.box h3{margin-top:0}
.pb{break-before:page}
.draft{border:1.2pt dashed #b5533c;color:#b5533c;background:#fff5f2;border-radius:2mm;padding:2mm 3mm;margin:0 0 4mm;font:700 8.4pt/1.35 "Plus Jakarta Sans"}
.end{margin-top:6mm;text-align:center;font:italic 500 9.4pt Fraunces,Georgia,serif;color:var(--soft)}
.small{font-size:8pt;color:var(--muted)}
.lamp{display:grid;grid-template-columns:24mm 1fr 1fr;border:.8pt solid var(--line);border-radius:3mm;overflow:hidden;margin:0 0 2.4mm;break-inside:avoid}
.lamp>div{padding:2.4mm 3mm;font-size:8.6pt}
.lamp .lt{font:700 8.6pt/1.25 "Plus Jakarta Sans";color:#fff;display:flex;align-items:center}
.lamp.red .lt{background:#b5533c}.lamp.yel .lt{background:#c49a3c}.lamp.grn .lt{background:#6f8f6a}
.lamp .lh{font:700 7pt "Plus Jakarta Sans";letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:.8mm}
.big119{display:flex;gap:4mm;align-items:center;background:#b5533c;color:#fff;border-radius:3mm;padding:3mm 4mm;margin:0 0 4mm;break-inside:avoid}
.big119 b{font:700 22pt/1 Fraunces,Georgia,serif}
.big119 span{font-size:9pt;line-height:1.4}
.q{break-inside:avoid;margin:0 0 2.6mm}
.q .qq{display:flex;gap:2mm;font-weight:600;margin-bottom:.6mm;font-size:9pt}
.q .qq b{color:var(--acc);flex:none;width:5mm}
.q .qq em{font-style:normal;font:600 7pt "Plus Jakarta Sans";color:var(--accd);background:var(--accs);border-radius:9pt;padding:.6mm 1.6mm;flex:none;height:fit-content}
.q .lines i{height:6.2mm}
`;

/* ======================================================================
 * 1. CHECKLIST TANDA BAHAYA (tempel di kulkas) — Bab 9.1–9.3, Lampiran C
 * ==================================================================== */
const tandaBahaya = {
  id: "tanda-bahaya",
  file: "MomToBeKit-Checklist-Tanda-Bahaya",
  css: "ul.check li{padding:1.1mm 0} .sec{margin-bottom:4mm} .p2 ul.check li{padding:.75mm 0;font-size:9pt} .p2 .sec{margin-bottom:3.2mm} .p2 .end{margin-top:3mm}",
  html: () => `
${head({ title: "Tanda Bahaya Kehamilan", icon: "hospital", lead: "Tempel di pintu kulkas atau dekat pintu keluar, supaya semua orang di rumah tahu kapan harus **segera** berangkat.", ref: "Bab 9 dan Lampiran C" })}
<div class="big119"><b>119</b><span><b style="font:700 10pt 'Plus Jakarta Sans'">Layanan darurat.</b> Gawat darurat? Langsung ke IGD rumah sakit terdekat yang punya layanan kebidanan. Dengan BPJS, keadaan gawat darurat <b style="font:700 9pt 'Plus Jakarta Sans'">tidak memerlukan rujukan</b>. Jangan menyetir atau naik motor sendiri.</span></div>
${sec("Selama hamil: segera ke fasilitas kesehatan bila ada", check([
  "Perdarahan dari jalan lahir, sedikit ataupun banyak",
  "Bengkak di wajah, tangan, atau kaki disertai sakit kepala hebat, pandangan kabur, nyeri ulu hati, atau kejang",
  "Demam tinggi",
  "Air ketuban keluar sebelum waktunya",
  "Gerakan janin berkurang, berubah dari biasanya, atau tidak terasa",
  "Muntah terus-menerus sampai tidak bisa makan dan minum sama sekali",
  "Nyeri perut hebat",
  "Kontraksi teratur sebelum usia kehamilan 37 minggu",
  "Sesak napas, jantung berdebar sangat kencang, atau nyeri dada",
]), { sub: "Lampiran C" })}
${sec("Merah, kuning, hijau", `
<div class="lamp red"><div class="lt">Merah: berangkat sekarang</div><div><p class="lh">Contoh</p>Perdarahan banyak. Kejang. Pingsan atau sulit dibangunkan. Sesak berat atau nyeri dada. Nyeri perut hebat. Sakit kepala hebat dengan pandangan kabur. Ketuban pecah atau merembes. Gerakan janin tidak terasa atau jelas berkurang.</div><div><p class="lh">Yang dilakukan</p>Langsung ke IGD. Hubungi bidan atau dokter <b>sambil di perjalanan</b>. Tidak ada kendaraan: hubungi 119.</div></div>
<div class="lamp yel"><div class="lt">Kuning: hubungi hari ini</div><div><p class="lh">Contoh</p>Flek sedikit tanpa nyeri. Demam. Muntah sampai sulit minum. Perih saat buang air kecil. Bengkak bertambah. Keputihan berbau atau gatal. Kontraksi belum teratur di akhir kehamilan.</div><div><p class="lh">Yang dilakukan</p>Telepon bidan atau dokter saat itu juga. Tidak bisa dihubungi atau keluhan memberat: datang ke fasilitas kesehatan.</div></div>
<div class="lamp grn"><div class="lt">Hijau: tanyakan saat kontrol</div><div><p class="lh">Contoh</p>Pegal punggung, kram kaki, sembelit, sulit tidur ringan, keputihan biasa, mual yang masih bisa makan dan minum.</div><div><p class="lh">Yang dilakukan</p>Catat di planner, tanyakan saat kontrol. Memburuk: naikkan ke kuning.</div></div>
<p class="small">Pembagian lampu ini panduan sederhana dari Ummi, bukan pembagian resmi. <b>Kalau ragu, anggap merah.</b> Ikuti arahan bidan atau doktermu bila berbeda.</p>`, { sub: "Bab 9.2", keep: true })}
<div class="pb p2">${sec("Saat persalinan", check(["Perdarahan banyak dari jalan lahir", "Tali pusat atau tangan bayi keluar dari jalan lahir", "Air ketuban keruh, berwarna hijau, atau berbau", "Ibu kejang", "Ibu tidak kuat mengejan, atau persalinan berlangsung sangat lama", "Ibu demam tinggi atau menggigil"], { cols: true }), { keep: true })}
${sec("Masa nifas (sampai 42 hari setelah melahirkan)", check([
  "Perdarahan banyak: pembalut penuh dalam waktu singkat, atau keluar gumpalan darah besar",
  "Demam tinggi",
  "Cairan dari jalan lahir berbau busuk",
  "Nyeri perut hebat, atau luka jahitan/operasi merah, bengkak, bernanah, atau terbuka",
  "Bengkak di wajah, tangan, atau kaki disertai sakit kepala hebat, pandangan kabur, atau kejang",
  "Payudara bengkak, merah, panas, dan sangat nyeri, terutama bila disertai demam",
  "Nyeri, bengkak, dan kemerahan di salah satu betis",
  "Sesak napas atau nyeri dada",
  { t: "Sedih, cemas, atau hampa yang berat dan tidak reda, atau muncul pikiran menyakiti diri sendiri atau bayi", sub: "Bicarakan dengan suami, bidan, atau dokter, atau hubungi Healing119 Kemenkes: 119 ekstensi 8." },
]), { keep: true })}
${sec("Bayi baru lahir", check([
  "Tidak mau menyusu, menyusu sangat lemah, atau memuntahkan semua yang diminum",
  "Kejang",
  "Lemas, hanya bergerak kalau dirangsang, atau sulit dibangunkan",
  "Napas cepat (60 kali per menit atau lebih), sesak, merintih, atau dinding dada tertarik ke dalam",
  "Demam, atau sebaliknya tubuh teraba dingin",
  "Kulit kuning, terutama di hari pertama atau sampai ke telapak tangan dan kaki",
  "Tali pusat kemerahan sampai ke kulit perut, bernanah, atau berbau",
  "Diare, mata cekung, atau buang air kecil jauh lebih sedikit dari biasanya",
  "Bibir atau kulit kebiruan",
]), { keep: true })}
${sec("Nomor penting kami", table([{ h: "Siapa", w: "42%" }, { h: "Nomor telepon", w: "58%" }], [["Bidan / dokter kandungan", ""], ["IGD tempat bersalin", ""], ["IGD rumah sakit rujukan", ""], ["Layanan darurat", "**119**"], ["Ambulans / taksi terdekat", ""], ["Suami", ""], ["Keluarga / tetangga dekat", ""], ["Calon pendonor darah", ""]], { cls: "compact" }), { sub: "Bab 9.3", keep: true })}
<p class="end">Lebih baik datang lalu dinyatakan baik-baik saja, daripada menunggu lalu terlambat. 🤍</p>
<p class="small" style="text-align:center">Cocokkan dengan halaman tanda bahaya di Buku KIA milikmu. Isi Buku KIA bisa sedikit berbeda antar edisi.</p></div>`,
};

/* ======================================================================
 * 2. CHECKLIST TAS RUMAH SAKIT — Bab 10.3
 * ==================================================================== */
const tas = {
  id: "checklist-tas",
  file: "MomToBeKit-Checklist-Tas-Rumah-Sakit",
  css: "ul.check li{padding:.85mm 0} .sec{margin-bottom:3.6mm}",
  html: () => `
${head({ title: "Checklist Tas Rumah Sakit", art: "suitcase", lead: "Siapkan **sebelum usia kehamilan 36 minggu**, taruh di tempat yang diketahui suami dan keluarga, atau langsung di kendaraan yang akan dipakai.", ref: "Bab 10.3" })}
${note(`<p>Tanyakan dulu ke tempat bersalin apa saja yang sudah mereka sediakan (pembalut nifas, popok, baju bayi selama dirawat), supaya tasmu tidak terlalu berat.</p><p><b>Tas siap tanggal:</b> ……………………  <b>Disimpan di:</b> ……………………………………</p>`, "Sebelum mengemas")}
<div class="two">
<div>
${sec("Dokumen", check(["Buku KIA", "KTP ibu dan suami, serta fotokopinya", "Kartu Keluarga dan fotokopinya", "Kartu BPJS atau kartu asuransi", "Surat rujukan, kalau ada", "Hasil USG dan hasil lab terakhir", "Salinan rencana persalinan", { t: "Buku nikah", sub: "Untuk akta kelahiran; tanyakan ke tempat bersalin apakah diperlukan." }]))}
${sec("Untuk bayi", check(["Baju bayi dan celana panjang, 3–4 set", "Popok ukuran bayi baru lahir, atau popok kain", "Bedong atau kain selimut, 2–3 buah", "Topi, sarung tangan, dan sarung kaki", "Baju dan selimut untuk perjalanan pulang", "Tisu basah tanpa pewangi, atau kapas dan wadah air", "Kursi mobil bayi, kalau pulang naik mobil"]))}
${sec("Untuk pendamping", check(["Baju ganti dan perlengkapan mandi", "Uang tunai secukupnya (parkir, keperluan mendadak)", "Daftar nomor penting", "Camilan, karena pendamping juga butuh tenaga"]))}
</div>
<div>
${sec("Untuk ibu", check(["Baju ganti longgar berkancing depan, 2–3 set", "Jilbab instan dan kaus kaki", "Bra menyusui, 2–3 buah", "Celana dalam sekali pakai atau yang longgar", "Pembalut nifas yang tebal, satu bungkus", "Sandal yang tidak licin", "Perlengkapan mandi, sisir, dan handuk kecil", "Kain panjang atau sarung", "Mukena dan sajadah kecil", "Bantal kecil untuk menyangga punggung saat menyusui", "Kurma dan air minum dalam botol bersedotan", "Camilan ringan", "Ponsel, pengisi daya, dan kabel panjang", "Obat rutin, kalau ada", "Kartu doa dari kit ini"]))}
${sec("Tidak perlu dibawa", ul(["Perhiasan dan barang berharga yang tidak diperlukan", "Terlalu banyak baju bayi", "Bedak, minyak, atau parfum bayi (kulit bayi baru lahir sangat sensitif)"]))}
${note(`<p>Setelah selesai, <b>cek ulang isi tas bersama suami</b>, supaya ia tahu letak setiap barang. Di hari H, kamu mungkin tidak sempat mencarinya sendiri.</p>`)}
</div>
</div>`,
};

/* ======================================================================
 * 3. CHECKLIST DOKUMEN PERSALINAN — Bab 10.3, 11.4, 9.2
 * ==================================================================== */
const dokumen = {
  id: "checklist-dokumen",
  file: "MomToBeKit-Checklist-Dokumen-Persalinan",
  css: ".sec{margin-bottom:4mm} table.form.tall td{height:8.4mm;padding:1mm 2mm}",
  html: () => `
${head({ title: "Checklist Dokumen Persalinan", icon: "docs", lead: "Satu map untuk dibawa saat bersalin, dan daftar surat-surat si kecil setelah lahir. Siapkan sejak trimester ketiga.", ref: "Bab 9.2, 10.3, dan 11.4" })}
${sec("Map persalinan", check([
  { t: "Buku KIA", sub: "Paling penting: berisi riwayat kehamilanmu." },
  "KTP ibu dan suami (asli + fotokopi)",
  "Kartu Keluarga (asli + fotokopi)",
  "Kartu BPJS Kesehatan atau kartu asuransi",
  "Surat rujukan, kalau ada",
  "Hasil USG dan hasil laboratorium terakhir",
  "Salinan rencana persalinan",
  { t: "Buku nikah (asli + fotokopi)", sub: "Untuk akta kelahiran; tanyakan ke tempat bersalin apakah perlu dibawa." },
], { cols: true }), { sub: "Bab 10.3", keep: true })}
${note(`<p>Dalam keadaan gawat darurat, kamu boleh langsung ke IGD rumah sakit <b>tanpa surat rujukan</b>. Jangan menunda berangkat karena urusan administrasi: keluarga bisa menyelesaikannya setelah kamu ditangani.</p>`, "Darurat")}
${sec("Surat-surat si kecil setelah lahir", table([{ h: "Dokumen", w: "30%" }, { h: "Batas waktu & tempat", w: "36%" }, { h: "Yang disiapkan", w: "26%" }, { h: "Beres", w: "8%", cb: true }], [
  ["**Surat keterangan lahir**", "Dari tempat bersalin. **Cek ejaan nama, tanggal lahir, dan nama orang tua sebelum pulang.**", "", CB],
  ["**Akta kelahiran**", "Lapor paling lambat **60 hari** sejak lahir (UU 24/2013). Dinas Dukcapil, layanan online, atau kelurahan. Gratis.", "Surat keterangan lahir, buku nikah, KK & KTP-el ayah ibu; di beberapa daerah KTP 2 saksi atau SPTJM", CB],
  ["**KK baru & NIK si kecil**", "Biasanya terbit bersama akta", "", CB],
  ["**BPJS Kesehatan bayi**", "Daftar paling lambat **28 hari** setelah lahir. Peserta mandiri bisa mendaftar sejak dalam kandungan.", "KK baru / NIK bayi", CB],
  ["**Kartu Identitas Anak (KIA)**", "Setelah akta terbit, bila tidak terbit sekaligus", "Akta, KK", CB],
], { tall: true }), { sub: "Bab 11.4", keep: true })}
${p("Sejak Agustus 2026 Kemenkes meluncurkan layanan yang menghubungkan data kelahiran di fasilitas kesehatan dengan Dukcapil, sehingga akta, KK, dan KIA bisa terbit sekaligus. Layanan ini belum ada di semua fasilitas kesehatan: tanyakan ke tempat bersalinmu.", "small")}
${p("Syarat bisa sedikit berbeda antar daerah: cek situs atau media sosial Dukcapil kota/kabupatenmu. Aturan BPJS bisa berubah: cek Mobile JKN atau Care Center 165.", "small")}
${sec("Siapa yang mengurus?", fields([["Akta & KK:", ""], ["BPJS bayi:", ""], ["Map disimpan di:", "l"]]), { keep: true })}
<p class="end">Kalau suami yang mengurus, ia bisa langsung bergerak tanpa mencari dokumen di lemari. 🤍</p>`,
};

/* ======================================================================
 * 4. CHECKLIST PERLENGKAPAN BAYI — Bab 11.1
 * ==================================================================== */
const COLS_BELI = [{ h: "Barang", w: "46%" }, { h: "Jumlah", w: "14%" }, { h: "Ada / beli / pinjam", w: "22%" }, { h: "Siap", w: "8%", cb: true }, { h: "Rp", w: "10%" }];
const belanja = (rows) => table(COLS_BELI, rows.map((r) => (r.group ? r : [r[0], r[1] || "", "", CB, ""])), { cls: "compact" });
const bayi = {
  id: "checklist-bayi",
  file: "MomToBeKit-Checklist-Perlengkapan-Bayi",
  html: () => `
${head({ title: "Checklist Perlengkapan Bayi", art: "onesie", tone: "rose", lead: "**Belanja secukupnya, bukan semampunya.** Beli yang dibutuhkan di bulan pertama; sisanya belakangan, setelah tahu kebiasaan si kecil. Bawa lembar ini saat berbelanja.", ref: "Bab 11.1" })}
${sec("Yang dibutuhkan sejak hari pertama", belanja([
  G("Pakaian dan popok"),
  ["Baju dan celana bayi (katun lembut, mudah dipakaikan)", "6–8 set"],
  ["Popok ukuran bayi baru lahir, atau popok kain", "secukupnya"],
  ["Bedong atau kain panjang", "4–6"],
  ["Topi, sarung tangan, sarung kaki", "beberapa pasang"],
  ["Selimut tipis", "2–3"],
  G("Tidur"),
  ["Tempat tidur bayi/boks dengan **kasur rata dan padat**", "1"],
  ["Seprai yang pas dengan kasur", "2"],
  G("Mandi dan perawatan"),
  ["Bak mandi bayi", "1"],
  ["Handuk lembut", "2–3"],
  ["Sabun bayi lembut tanpa pewangi", "1"],
  ["Kapas dan wadah air bersih", ""],
  ["Gunting kuku khusus bayi", "1"],
  ["Termometer digital", "1"],
  G("Bepergian"),
  ["Gendongan yang menopang kepala dan leher", "1"],
  ["Kursi mobil bayi (bila sering naik mobil)", "1"],
  ["Tas popok kecil", "1"],
]))}
${sec("Yang bisa menunggu", table([{ h: "Barang", w: "34%" }, { h: "Kapan dibutuhkan", w: "58%" }, { h: "✓", w: "8%", cb: true }], [
  ["Pompa ASI, botol, alat sterilisasi", "Kalau akan kembali bekerja atau dianjurkan memerah ASI. Tanya dulu ke konselor laktasi atau bidan", CB],
  ["Kereta dorong", "Saat mulai sering jalan-jalan; gendongan sering sudah cukup", CB],
  ["Kursi goyang / ayunan", "Opsional. Bayi tetap tidur di kasur yang rata", CB],
  ["Mainan", "Di bulan pertama, wajah dan suara orang tua sudah cukup", CB],
  ["Sepatu bayi", "Saat belajar berjalan", CB],
  ["Baju dalam jumlah banyak", "Bayi cepat tumbuh, dan biasanya ada hadiah baju", CB],
], { cls: "compact" }), { keep: true })}
${sec("Sebaiknya tidak dibeli", ul(["**Bantal, guling, dan bantal anti-peyang** untuk tidur bayi: barang empuk meningkatkan risiko pada bayi yang tidur", "**Pembatas boks yang empuk**", "**Bedak tabur**: bisa terhirup bayi", "**Ramuan atau benda untuk tali pusat** (koin, ramuan): cukup dijaga bersih dan kering"]), { keep: true })}
${sec("Daftar keinginan untuk keluarga", `${p("Barang yang boleh dihadiahkan, supaya hadiah tidak datang dobel:", "small")}${table([{ h: "Barang", w: "50%" }, { h: "Sudah dipesan oleh", w: "50%" }], [], { blank: 6, cls: "compact" })}`, { keep: true })}
${note(`<p><b>Lungsuran</b> dari keluarga boleh (baju, bak mandi, gendongan). Untuk <b>kasur bayi dan kursi mobil</b>, pastikan masih baik dan tidak rusak.</p><p><b>Anggaran perlengkapan:</b> Rp ……………………  <b>Terpakai:</b> Rp ……………………</p>`, "Hemat tanpa mengurangi keamanan")}`,
};

/* ======================================================================
 * 5. KARTU DOA — Lampiran D (dari Bab 2, 3.5, 8.5)
 * ==================================================================== */
const DOA = [
  { t: "Doa sebelum berhubungan suami istri", ar: "بِسْمِ اللَّهِ، اللَّهُمَّ جَنِّبْنَا الشَّيْطَانَ، وَجَنِّبِ الشَّيْطَانَ مَا رَزَقْتَنَا", la: "Bismillaah, allaahumma jannibnasy syaithaana wa jannibisy syaithaana maa razaqtanaa.", id: "Dengan nama Allah. Ya Allah, jauhkanlah kami dari setan, dan jauhkanlah setan dari anak yang Engkau karuniakan kepada kami.", src: "HR. Bukhari dan Muslim" },
  { t: "Doa Nabi Zakariya memohon keturunan", ar: "رَبِّ هَبْ لِي مِنْ لَدُنْكَ ذُرِّيَّةً طَيِّبَةً ۖ إِنَّكَ سَمِيعُ الدُّعَاءِ", la: "Rabbi hab lii min ladunka dzurriyyatan thayyibah, innaka samii'ud du'aa'.", id: "Ya Tuhanku, karuniakanlah kepadaku dari sisi-Mu keturunan yang baik. Sungguh, Engkau Maha Mendengar doa.", src: "QS. Ali 'Imran: 38" },
  { t: "Doa Nabi Zakariya", ar: "رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنْتَ خَيْرُ الْوَارِثِينَ", la: "Rabbi laa tadzarnii fardan wa anta khairul waaritsiin.", id: "Ya Tuhanku, janganlah Engkau biarkan aku hidup seorang diri (tanpa keturunan), dan Engkaulah sebaik-baik pewaris.", src: "QS. Al-Anbiya: 89" },
  { t: "Doa Nabi Ibrahim", ar: "رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ", la: "Rabbi hab lii minash shaalihiin.", id: "Ya Tuhanku, anugerahkanlah kepadaku anak yang termasuk orang-orang saleh.", src: "QS. Ash-Shaffat: 100" },
  { t: "Doa penyejuk hati, dibaca berdua", ar: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا", la: "Rabbanaa hab lanaa min azwaajinaa wa dzurriyyaatinaa qurrata a'yun, waj'alnaa lil muttaqiina imaamaa.", id: "Ya Tuhan kami, anugerahkanlah kepada kami pasangan dan keturunan yang menjadi penyejuk mata kami, dan jadikanlah kami pemimpin bagi orang-orang yang bertakwa.", src: "QS. Al-Furqan: 74" },
  { t: "Doa Nabi Yunus, saat hati terasa sempit", ar: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ", la: "Laa ilaaha illaa anta subhaanaka innii kuntu minazh zhaalimiin.", id: "Tidak ada Tuhan selain Engkau. Mahasuci Engkau. Sungguh, aku termasuk orang-orang yang zalim.", src: "QS. Al-Anbiya: 87" },
  { t: "Doa untuk diri, orang tua, dan anak keturunan", ar: "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَصْلِحْ لِي فِي ذُرِّيَّتِي ۖ إِنِّي تُبْتُ إِلَيْكَ وَإِنِّي مِنَ الْمُسْلِمِينَ", la: "Rabbi auzi'nii an asykura ni'matakallatii an'amta 'alayya wa 'alaa waalidayya wa an a'mala shaalihan tardhaahu wa ashlih lii fii dzurriyyatii, innii tubtu ilaika wa innii minal muslimiin.", id: "Ya Tuhanku, berilah aku petunjuk agar dapat mensyukuri nikmat-Mu kepadaku dan kepada kedua orang tuaku, agar aku beramal saleh yang Engkau ridai, dan berilah kebaikan kepadaku melalui anak keturunanku. Sungguh, aku bertobat kepada-Mu, dan aku termasuk orang Muslim.", src: "QS. Al-Ahqaf: 15", long: true },
  { t: "Doa agar diri dan anak menegakkan salat", ar: "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ", la: "Rabbij'alnii muqiimash shalaati wa min dzurriyyatii, rabbanaa wa taqabbal du'aa'.", id: "Ya Tuhanku, jadikanlah aku dan anak cucuku orang-orang yang tetap menegakkan salat. Ya Tuhan kami, perkenankanlah doaku.", src: "QS. Ibrahim: 40" },
  { t: "Doa memohon kemudahan, menjelang persalinan", ar: "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا", la: "Allaahumma laa sahla illaa maa ja'altahu sahlaa, wa anta taj'alul hazna idzaa syi'ta sahlaa.", id: "Ya Allah, tidak ada yang mudah kecuali yang Engkau jadikan mudah, dan Engkau menjadikan yang sulit, jika Engkau kehendaki, menjadi mudah.", src: "HR. Ibnu Hibban · derajat riwayatnya dinilai berbeda oleh ulama hadis" },
];
const kartuDoa = {
  id: "kartu-doa",
  file: "MomToBeKit-Kartu-Doa",
  draft: "DRAF · teks Arab, transliterasi, dan terjemahan disalin dari Lampiran D. Mohon ditinjau ustadz/ustadzah sebelum terbit.",
  html: () => `
${head({ title: "Kartu Doa", icon: "pray", lead: "Sembilan doa dari ebook ini dalam kartu kecil. Gunting di garis putus-putus, simpan di dompet, tas persalinan, atau tempel di cermin.", ref: "Lampiran D (Bab 2, 3.5, 8.5)" })}
<div class="cards">${DOA.map((d, i) => `<div class="card${d.long ? " long" : ""}"><p class="cn">${i + 1} · ${esc(d.t)}</p><p class="ar" lang="ar" dir="rtl">${d.ar}</p><p class="la">${esc(d.la)}</p><p class="ar-id">“${esc(d.id)}”</p><p class="src">${esc(d.src)}</p></div>`).join("")}</div>
<p class="end">Berdoa boleh dengan bahasa apa pun dan kata-kata sendiri. Doa-doa ini contoh dari Al-Qur'an dan hadits, untuk dibaca kapan pun hatimu ingin mengadu. 🤍</p>`,
  css: `.cards{display:grid;grid-template-columns:1fr 1fr;gap:0}
.card{border:1pt dashed var(--muted);padding:4mm 4.6mm;break-inside:avoid;background:linear-gradient(160deg,#fff,var(--blush));min-height:62mm;display:flex;flex-direction:column}
.card.long{grid-column:1/-1;min-height:0}
.cn{margin:0 0 2mm;font:700 7.4pt "Plus Jakarta Sans";letter-spacing:.08em;text-transform:uppercase;color:var(--accd)}
.ar{margin:0 0 2.2mm;font:400 15pt/1.9 Amiri,serif;text-align:right;color:var(--ink)}
.la{margin:0 0 1.6mm;font:italic 400 8.6pt/1.45 "Plus Jakarta Sans";color:var(--soft)}
.ar-id{margin:0 0 1.6mm;font:400 9pt/1.45 Fraunces,Georgia,serif}
.src{margin:auto 0 0;font:700 7pt "Plus Jakarta Sans";letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}`,
};

/* ======================================================================
 * 6. PREGNANCY PLANNER — Bab 4, 6.4, 7.2, 9.3, 10.2, 10.4, Lampiran B, Lembar Refleksi
 *    Dipakai dua kali: PDF cetak (A4 tegak) dan versi GoodNotes (mendatar, tab bisa diketuk).
 * ==================================================================== */
// Lembar Refleksi dibaca langsung dari naskah supaya selalu sama
function refleksi(file) {
  const src = naskah(file);
  const title = (src.match(/^# (.+)$/m) || [, file])[1];
  const part = src.split(/^## Lembar Refleksi\s*$/m)[1] || "";
  const qs = [];
  for (const ln of part.split("\n")) {
    if (/^## /.test(ln)) break;
    const m = ln.match(/^\d+\.\s+(.+)$/);
    if (m) qs.push(m[1].trim());
  }
  return { title, qs };
}
const qBlock = (q, i, n = 2) => {
  const berdua = /^\(berdua\)\s*/.test(q);
  return `<div class="q"><p class="qq"><b>${i + 1}.</b><span>${md(q.replace(/^\(berdua\)\s*/, ""))}</span>${berdua ? "<em>berdua</em>" : ""}</p>${lines(n, "tight")}</div>`;
};
const TRI = [
  ["Trimester pertama (minggu 1–13)", ["Berapa usia kehamilan saya, dan kapan HPL-nya?", "Apakah kehamilan saya di dalam rahim, dan apakah detak jantung janin sudah terlihat?", "Suplemen apa yang perlu saya minum, berapa dosisnya, dan kapan waktunya?", "Apakah obat yang sedang saya minum aman untuk kehamilan?", "Bagaimana mengatasi mual dan muntah saya? Kapan dianggap berlebihan?", "Pemeriksaan laboratorium apa yang perlu saya jalani?", "Apakah ada makanan atau aktivitas yang perlu saya hindari?", "Apakah saya boleh tetap berpuasa, bekerja, atau berolahraga seperti biasa?", "Kapan jadwal kontrol berikutnya?"]],
  ["Trimester kedua (minggu 14–27)", ["Apakah pertumbuhan janin sesuai usia kehamilannya?", "Apakah kenaikan berat badan saya sudah sesuai?", "Bagaimana hasil tekanan darah dan laboratorium saya?", "Kapan saya mulai bisa merasakan gerakan janin?", "Bagaimana letak plasenta?", "Apakah saya boleh bepergian jauh atau naik pesawat?", "Apakah ada imunisasi yang dianjurkan selama hamil?", "Bagaimana mengatasi sakit punggung, sembelit, atau kram kaki?"]],
  ["Trimester ketiga (minggu 28–40)", ["Bagaimana posisi janin sekarang? Kalau sungsang, apa yang bisa dilakukan?", "Berapa perkiraan berat janin?", "Bagaimana menghitung gerakan janin, dan kapan saya harus khawatir?", "Bagaimana membedakan kontraksi palsu dengan tanda persalinan?", "Kapan saya harus berangkat ke tempat bersalin?", "Apakah ada kondisi yang membuat saya perlu melahirkan di rumah sakit atau dengan caesar?", "Apa saja pilihan untuk mengurangi rasa sakit saat persalinan?", "Apakah fasilitas ini mendukung IMD dan rawat gabung?", "KB apa yang cocok untuk saya setelah melahirkan?", "Dokumen apa saja yang harus dibawa saat persalinan?"]],
  ["Setelah melahirkan (kunjungan nifas)", ["Apakah perdarahan nifas saya normal?", "Bagaimana merawat luka jahitan atau luka operasi?", "Apakah pelekatan menyusui saya sudah benar?", "Kapan saya boleh kembali beraktivitas dan berhubungan suami istri?", "Perasaan saya sering sedih atau cemas. Apakah ini normal, dan ke mana saya bisa minta bantuan?"]],
];
const COLS_KONTROL = [{ h: "Tgl", w: "11%" }, { h: "UK (mg)", w: "8%" }, { h: "BB (kg)", w: "8%" }, { h: "Tensi", w: "10%" }, { h: "TFU / DJJ", w: "11%" }, { h: "Hasil & pesan bidan/dokter", w: "38%" }, { h: "Kontrol berikutnya", w: "14%" }];

// halaman-halaman planner: { id, tab, html }
const PLANNER = [
  { id: "data", tab: "Data", html: () => `
${sec("Data kehamilanku", `${fields([["Nama ibu:", "l"], ["Nama suami:", "l"], ["Kehamilan ke-:", "s"], ["Golongan darah & rhesus:", "s"], ["HPHT (hari pertama haid terakhir):", ""], ["HPL:", "s"], ["Faskes pertama BPJS:", "l"], ["Bidan / dokter:", ""], ["No. telepon:", "s"], ["Rencana tempat bersalin:", "l"], ["RS rujukan darurat (layanan kebidanan 24 jam):", "l"], ["Alergi / kondisi kesehatan:", "l"]])}`)}
${sec("Menghitung HPL (rumus Naegele)", `${note(`<p><b>Tanggal HPHT + 7 hari, bulan − 3, tahun + 1.</b> Bila HPHT di bulan Januari–Maret: bulan + 9, tahun tetap.</p><p>Contoh: HPHT 20 Agustus 2026 → 27 Mei 2027. HPHT 10 Maret 2026 → 17 Desember 2026.</p><p>Kalkulator HPL tersedia di halaman Bonus ebook. Usia kehamilan dan HPL yang ditulis bidan atau dokter tetap menjadi patokan.</p>`)}
${table([{ h: "HPHT", w: "26%" }, { h: "+ 7 hari", w: "18%" }, { h: "Bulan − 3 (atau + 9)", w: "22%" }, { h: "Tahun", w: "14%" }, { h: "HPL", w: "20%" }], [], { blank: 1, tall: true })}`, { keep: true })}
${sec("Doa untuk si kecil hari ini", lines(4), { keep: true })}` },
  { id: "jadwal", tab: "Jadwal", html: () => `
${sec("Jadwal kontrol kehamilan (ANC)", `${p("Kemenkes: **minimal 6 kali** selama hamil. Jadwal di Buku KIA dan arahan pemeriksamu adalah patokan yang paling tepat.", "small")}
${table([{ h: "Kunjungan", w: "14%" }, { h: "Trimester", w: "16%" }, { h: "Oleh", w: "24%" }, { h: "Rencana tgl", w: "16%" }, { h: "Terlaksana", w: "16%" }, { h: "✓", w: "14%", cb: true }], [
  ["1", "Pertama", "Dokter, termasuk USG", "", "", CB], ["2", "Kedua", "Bidan atau dokter", "", "", CB], ["3", "Kedua", "Bidan atau dokter", "", "", CB],
  ["4", "Ketiga", "Bidan atau dokter", "", "", CB], ["5", "Ketiga", "Dokter + USG (rencana persalinan)", "", "", CB], ["6", "Ketiga", "Bidan atau dokter", "", "", CB],
], { blank: 4 })}`, { keep: true })}
${sec("Kunjungan nifas (setelah melahirkan)", table([{ h: "Kunjungan", w: "16%" }, { h: "Waktu setelah melahirkan", w: "34%" }, { h: "Tanggal", w: "22%" }, { h: "Catatan", w: "28%" }], [["KF1", "6 jam – 2 hari", "", ""], ["KF2", "3 – 7 hari", "", ""], ["KF3", "8 – 28 hari", "", ""], ["KF4", "29 – 42 hari", "", ""]]), { sub: "Bab 10.4", keep: true })}` },
  { id: "kontrol", tab: "Kontrol", html: () => `
${sec("Catatan setiap kontrol", `${p("UK = usia kehamilan · BB = berat badan · TFU = tinggi fundus (tinggi rahim) · DJJ = denyut jantung janin.", "small")}${table(COLS_KONTROL, [], { blank: 16, tall: true })}`)}` },
  { id: "usg", tab: "USG & Lab", html: () => `
${sec("Hasil USG", table([{ h: "Tgl", w: "12%" }, { h: "UK", w: "9%" }, { h: "Taksiran berat / ukuran", w: "20%" }, { h: "Posisi / plasenta / ketuban", w: "25%" }, { h: "Catatan & foto ditempel di", w: "34%" }], [], { blank: 8, tall: true }))}
${sec("Hasil laboratorium", table([{ h: "Tgl", w: "12%" }, { h: "Pemeriksaan", w: "30%" }, { h: "Hasil", w: "20%" }, { h: "Catatan", w: "38%" }], [["", "Hb (hemoglobin)", "", ""], ["", "Golongan darah & rhesus", "", ""], ["", "Gula darah", "", ""], ["", "HIV, sifilis, hepatitis B", "", ""], ["", "Protein urine", "", ""]], { blank: 5 }))}` },
  { id: "berat", tab: "Berat badan", html: () => `
${sec("Kenaikan berat badan", `${fields([["BB sebelum hamil:", "s"], ["Tinggi badan:", "s"], ["IMT:", "s"], ["Target kenaikan:", "s"]])}
${p("IMT = BB sebelum hamil (kg) ÷ (tinggi badan dalam meter)². Contoh: 55 ÷ (1,6 × 1,6) = 21,5 (normal).", "small")}
${table([{ h: "IMT sebelum hamil", w: "30%" }, { h: "Kategori", w: "35%" }, { h: "Total kenaikan", w: "35%" }], [["di bawah 18,5", "Berat badan kurang", "12,5–18 kg"], ["18,5–24,9", "Normal", "11,5–16 kg"], ["25–29,9", "Berat badan lebih", "7–11,5 kg"], ["30 ke atas", "Obesitas", "5–9 kg"]], { cls: "compact" })}
${p("Acuan IOM; bidan atau doktermu bisa menyesuaikan targetnya. Di trimester 2–3, rata-rata sekitar 0,4 kg per minggu untuk IMT normal. Jangan diet ketat selama hamil.", "small")}`, { sub: "Bab 6.4", keep: true })}
${sec("Catatan berat badan", `<div class="three">${[0, 1, 2].map((k) => table([{ h: "Mg", w: "18%" }, { h: "Tanggal", w: "34%" }, { h: "BB", w: "24%" }, { h: "Naik", w: "24%" }], Array.from({ length: 13 }, (_, i) => [String(k * 13 + i + 4), "", "", ""]), { cls: "compact" })).join("")}</div>`)}` },
  { id: "vitamin", tab: "Vitamin", html: () => `
${sec("Centang vitamin & tablet tambah darah", `${p("Tulis nama suplemen dari bidan atau dokter di kolom kiri, lalu centang setiap hari. Satu tabel untuk satu bulan.", "small")}
${[1, 2, 3].map(() => `<div class="vt"><div class="vth">${field("Bulan:", "s")}</div><table class="form grid31"><thead><tr><th class="nm">Suplemen</th>${Array.from({ length: 31 }, (_, d) => `<th>${d + 1}</th>`).join("")}</tr></thead><tbody>${[0, 1, 2].map(() => `<tr><td class="nm"></td>${"<td></td>".repeat(31)}</tr>`).join("")}</tbody></table></div>`).join("")}`)}` },
  { id: "gerak", tab: "Gerakan", html: () => `
${sec("Hitung gerakan janin", `${note(`<p>Mulai usia kehamilan <b>28 minggu</b> (Buku KIA): pilih waktu si kecil biasanya aktif, berbaring miring atau duduk tenang, letakkan tangan di perut, hitung setiap tendangan, geliat, atau dorongan.</p><p>Target <b>minimal 10 gerakan dalam 2 jam</b>. Belum tercapai: ulangi 2 jam berikutnya, sampai paling lama 12 jam. <b>12 jam belum 10 gerakan → segera ke fasilitas kesehatan.</b> Gerakan jelas berkurang atau tidak terasa sama sekali: jangan menunggu, langsung berangkat.</p>`, "Cara (Bab 7.2)")}
${table([{ h: "Tanggal", w: "13%" }, { h: "UK", w: "7%" }, { h: "Mulai", w: "9%" }, { h: "1 · 2 · 3 · 4 · 5 · 6 · 7 · 8 · 9 · 10", w: "44%" }, { h: "Selesai", w: "9%" }, { h: "Lama", w: "9%" }, { h: "✓", w: "9%", cb: true }], [], { blank: 18 })}`)}` },
  { id: "darurat", tab: "Darurat", html: () => `
${sec("Rencana darurat (salin ke stiker P4K)", table([{ h: "Yang perlu diputuskan", w: "38%" }, { h: "Rencana kami", w: "62%" }], [["Tempat bersalin yang direncanakan + alamat", ""], ["RS rujukan darurat (kebidanan 24 jam + perawatan bayi)", ""], ["Penolong persalinan + nomor", ""], ["Pendamping persalinan + cadangan", ""], ["Transportasi utama, sopir, dan cadangan", ""], ["Waktu tempuh siang / malam / jam macet", ""], ["Calon pendonor darah (2–3 orang, gol. darah sama)", ""], ["Biaya: BPJS/asuransi + dana cadangan", ""], ["Yang menjaga rumah / anak lain", ""]], { tall: true }), { sub: "Bab 9.3", keep: true })}
${sec("Nomor penting", table([{ h: "Siapa", w: "45%" }, { h: "Nomor", w: "55%" }], [["Bidan / dokter", ""], ["IGD tempat bersalin", ""], ["IGD RS rujukan", ""], ["Layanan darurat", "119"], ["Ambulans / taksi", ""], ["Suami", ""], ["Orang tua / mertua", ""], ["Tetangga dekat", ""], ["Calon pendonor darah", ""], ["Care Center BPJS / asuransi", "165 / "]], { cls: "compact" }), { keep: true })}
${sec("Gladi resik rute", fields([["Tanggal latihan:", "s"], ["Waktu tempuh:", "s"], ["Pintu IGD & parkir:", "l"], ["Berkas untuk mendaftar:", "l"]]), { keep: true })}` },
  { id: "persalinan", tab: "Persalinan", html: () => `
${sec("Rencana persalinanku", `${p("Satu halaman sudah cukup. Tunjukkan ke bidan atau dokter, lalu simpan salinannya di tas. Rencana boleh berubah demi keselamatan.", "small")}
${table([{ h: "Bagian", w: "24%" }, { h: "Pertanyaan untuk diisi", w: "38%" }, { h: "Keinginan kami", w: "38%" }], [
  ["**Dasar**", "Tempat bersalin, penolong, pendamping, golongan darah, kondisi kesehatan", ""],
  ["**Kala satu**", "Bebas bergerak? Makan-minum ringan? Pereda nyeri tanpa obat dulu, atau ingin tahu pilihan medis?", ""],
  ["**Saat melahirkan**", "Posisi yang ingin dicoba; siapa yang boleh di ruangan", ""],
  ["**Setelah bayi lahir**", "Kontak kulit & IMD? Penundaan potong tali pusat bila memungkinkan? Siapa yang mengazankan?", ""],
  ["**Ari-ari**", "Dibawa pulang keluarga untuk dikuburkan?", ""],
  ["**Bila caesar**", "Suami boleh mendampingi? Tetap kontak kulit & IMD?", ""],
  ["**Menjaga aurat**", "Tenaga kesehatan perempuan bila memungkinkan; aurat tetap tertutup di luar bagian yang diperiksa", ""],
  ["**Bayi**", "Suntikan & imunisasi bayi baru lahir; rawat gabung?", ""],
], { tall: true })}`, { sub: "Bab 10.2" })}
${sec("Yang aku butuhkan dari suami", lines(3), { keep: true })}` },
  { id: "tanya", tab: "Pertanyaan", html: () => `
${sec("Pertanyaan untuk dibawa saat kontrol", `${p("Centang yang ingin ditanyakan, lalu tulis jawabannya. Tidak ada pertanyaan yang terlalu sepele.", "small")}
${TRI.map(([h, qs]) => `<h3>${esc(h)}</h3>${check(qs)}`).join("")}
<h3>Pertanyaanku sendiri</h3>${lines(5, "tight")}`, { sub: "Lampiran B" })}` },
  { id: "refleksi", tab: "Refleksi", html: () => `
${sec("Lembar Refleksi", p("Jawaban Lembar Refleksi di akhir setiap bab. Pertanyaan bertanda **berdua** dijawab bersama suami.", "small"))}
${Array.from({ length: 11 }, (_, i) => refleksi(`bab-${i + 1}.md`)).map((r, i) => `<section class="sec refl${i ? " pb" : ""}"><h2>${esc(r.title)}</h2>${r.qs.map((q, j) => qBlock(q, j)).join("")}</section>`).join("")}` },
];
const plannerCss = `.vt{margin:0 0 5mm;break-inside:avoid}.vth{margin:0 0 1.6mm;max-width:70mm;display:flex}
table.grid31{font-size:6.4pt}table.grid31 th,table.grid31 td{padding:.6mm .3mm;text-align:center;height:7mm}
table.grid31 th.nm,table.grid31 td.nm{width:30mm}
.refl h2{font-size:12pt}`;
const plannerPdf = {
  id: "planner-pdf",
  file: "MomToBeKit-Pregnancy-Planner",
  css: plannerCss + ".pl{break-before:page}.pl:first-of-type{break-before:auto}",
  html: () => `
${head({ title: "Pregnancy Planner", art: "notebook", kind: "Planner siap cetak", lead: "Catat jadwal kontrol, hasil USG, berat badan, vitamin, gerakan janin, rencana darurat, rencana persalinan, dan jawaban Lembar Refleksi. Bawa saat kontrol bersama Buku KIA.", ref: "Bab 4–11 dan Lampiran B" })}
${PLANNER.map((s) => `<div class="pl" id="${s.id}">${s.html()}</div>`).join("")}
<p class="end">Planner ini teman Buku KIA, bukan penggantinya. Catatan resmi tetap di Buku KIA. 🤍</p>`,
};
// versi GoodNotes: halaman mendatar, kolom tab di kanan yang bisa diketuk (tautan internal PDF)
const plannerGN = {
  id: "planner-goodnotes",
  file: "MomToBeKit-Pregnancy-Planner-GoodNotes",
  landscape: true,
  margin: { top: "10mm", bottom: "12mm", left: "12mm", right: "8mm" },
  css: plannerCss + `
.pl{break-before:page}.pl:first-of-type{break-before:auto}
body{padding-right:36mm}
.tabs{position:fixed;top:0;right:0;width:30mm;display:flex;flex-direction:column;gap:1.2mm}
.refl{display:grid;grid-template-columns:1fr 1fr;column-gap:7mm}.refl h2{grid-column:1/-1}
.refl .q .lines i{height:5.6mm}
table.form.compact td{height:5.2mm;padding:.5mm 2mm}
.tabs a{display:block;text-decoration:none;font:700 7.6pt/1.2 "Plus Jakarta Sans";color:var(--accd);background:var(--accs);border-radius:2mm;padding:2.3mm 2.6mm}
.tabs a.home{background:var(--accd);color:#fff}
.toc{display:grid;grid-template-columns:repeat(3,1fr);gap:3mm;margin-top:4mm}
.toc a{display:block;text-decoration:none;border:.8pt solid var(--line);border-radius:3mm;padding:4mm;color:var(--ink);font:600 11pt Fraunces,Georgia,serif;background:var(--blush)}
.toc a small{display:block;font:500 7.6pt "Plus Jakarta Sans";color:var(--muted);margin-top:1mm}`,
  html: () => `
<nav class="tabs"><a class="home" href="#isi">☰ Isi</a>${PLANNER.map((s) => `<a href="#${s.id}">${esc(s.tab)}</a>`).join("")}</nav>
<div id="isi">${head({ title: "Pregnancy Planner", art: "notebook", kind: "Planner digital (GoodNotes)", lead: "Buka di GoodNotes, Notability, atau aplikasi catatan lain yang bisa menulis di atas PDF. **Ketuk tab di kanan** untuk berpindah bagian; ketuk ☰ Isi untuk kembali ke halaman ini.", ref: "Bab 4–11 dan Lampiran B" })}
<div class="toc">${PLANNER.map((s) => `<a href="#${s.id}">${esc(s.tab)}<small>Ketuk untuk membuka</small></a>`).join("")}</div>
${note(`<p>Cara memasukkan ke GoodNotes: unduh PDF ini → buka → <b>Bagikan / Buka di</b> → GoodNotes → <b>Impor sebagai buku catatan baru</b>.</p>`, "Cara memakai")}</div>
${PLANNER.map((s) => `<div class="pl" id="${s.id}">${s.html()}</div>`).join("")}`,
};

/* ======================================================================
 * 7. BUMP JOURNAL PER BULAN — Bab 5, 6, 7 (Bulan demi bulan)
 * ==================================================================== */
const BULAN = [
  ["Bulan pertama", "minggu 1–4", "sebutir biji wijen", ["Pembuahan terjadi, lalu calon janin menempel di dinding rahim.", "Tubuhmu mulai membuat hormon hCG yang terdeteksi test pack."]],
  ["Bulan kedua", "minggu 5–8", "kacang polong, lalu anggur kecil", ["Tabung saraf menutup sekitar minggu ke-6.", "Jantung mulai berdetak dan bisa terlihat lewat USG.", "Akhir minggu ke-8: panjangnya sekitar 1,1–1,4 cm."]],
  ["Bulan ketiga", "minggu 9–13", "buah plum atau jeruk nipis", ["Jari tangan dan kaki mulai terpisah.", "Sebutannya berubah dari embrio menjadi janin.", "Minggu ke-12: sekitar 5,4 cm dari kepala sampai bokong."]],
  ["Bulan keempat", "minggu 14–17", "sebuah alpukat (± 150 gram di minggu ke-17)", ["Sidik jari mulai terbentuk.", "Gerakan tangan dan kakinya makin terkoordinasi."]],
  ["Bulan kelima", "minggu 18–22", "sebuah pisang (kepala sampai tumit, minggu ke-20)", ["Si kecil banyak bergerak dan bisa merespons suara keras dari luar.", "Kulitnya mulai dilapisi bulu halus dan lemak pelindung."]],
  ["Bulan keenam", "minggu 23–27", "sebuah jagung", ["Lemak di bawah kulit mulai bertambah.", "Ia punya waktu tidur dan bangun sendiri."]],
  ["Bulan ketujuh", "minggu 28–31", "terong ungu", ["Matanya mulai bisa membuka dan menutup.", "Ia merespons cahaya terang dan suara dari luar, termasuk suaramu."]],
  ["Bulan kedelapan", "minggu 32–35", "", ["Lemak terus bertambah, kulitnya tidak lagi keriput.", "Paru-parunya terus matang.", "Gerakannya terasa seperti dorongan dan geliat."]],
  ["Bulan kesembilan", "minggu 36–40", "", ["Minggu ke-37: kehamilan sudah dianggap cukup bulan.", "Kebanyakan bayi sudah dalam posisi kepala di bawah.", "Berat lahir normal umumnya 2,5–4 kg."]],
];
const bump = {
  id: "bump-journal",
  file: "MomToBeKit-Bump-Journal",
  html: () => `
${head({ title: "Bump Journal", art: "bump", tone: "rose", kind: "Jurnal per bulan", lead: "Satu halaman untuk setiap bulan kehamilan. Tempel foto perutmu, tulis perasaanmu, dan simpan sebagai kenangan untuk si kecil kelak.", ref: "Bab 5, 6, dan 7" })}
${note(`<p>Ukuran di sini hanya gambaran, dirangkum dari beberapa sumber (NHS, HSE Irlandia, Mayo Clinic). Setiap janin tumbuh dengan kecepatannya sendiri; bidan atau dokter memantaunya lewat tinggi rahim dan USG.</p><p>Foto di tempat dan posisi yang sama tiap bulan supaya perubahannya terlihat jelas.</p>`, "Cara memakai")}
${fields([["Nama si kecil (panggilan sayang):", "l"], ["HPL:", "s"], ["Mulai menulis:", "s"]])}
<div class="cover">${ILLUS.compose("bump", { tone: "rose", seed: 2 })}</div>
<h3>Doa kami untukmu</h3>${lines(5)}
${BULAN.map(([b, mg, uk, fakta], i) => `<section class="bj pb">
  <div class="bjh"><p class="bjn">${i + 1}</p><div><h2>${esc(b)} <small>${esc(mg)}</small></h2>${uk ? `<p class="uk">Kira-kira seukuran <b>${esc(uk)}</b></p>` : `<p class="uk">Ukuran dari USG atau kontrol: ……………………………</p>`}</div></div>
  <div class="bjg"><div class="photo"><span>Tempel foto perutmu di sini</span></div><div>
    <h3>Yang terjadi pada si kecil</h3>${ul(fakta)}
    ${fields([["Tanggal:", "s"], ["UK:", "s"], ["Berat badanku:", "s"], ["Lingkar perut:", "s"]])}
    <h3>Yang aku rasakan bulan ini</h3>${lines(9, "tight")}
  </div></div>
  <div class="two"><div><h3>Ngidam & keluhan</h3>${lines(5, "tight")}</div><div><h3>Momen yang ingin kuingat</h3>${lines(5, "tight")}</div></div>
  <h3>Surat kecil untukmu, Nak</h3>${lines(6, "tight")}
</section>`).join("")}
<section class="pb"><h2>Hari kita bertemu</h2><div class="photo big"><span>Tempel foto pertama kalian bertiga</span></div>${fields([["Lahir pada:", ""], ["Pukul:", "s"], ["Berat:", "s"], ["Panjang:", "s"], ["Nama:", "l"], ["Arti namanya:", "l"]])}<h3>Yang ingin kuceritakan tentang hari itu</h3>${lines(6, "tight")}</section>
<p class="end">Setiap bulan adalah babak baru. Semoga Allah menjaga kalian berdua sampai hari bertemu. 🤍</p>`,
  css: `.bjh{display:flex;gap:4mm;align-items:center;margin-bottom:4mm}
.bjn{margin:0;width:15mm;height:15mm;border-radius:50%;background:var(--accs);color:var(--accd);display:grid;place-items:center;font:600 20pt Fraunces,Georgia,serif;flex:none}
.bjh h2{margin:0}.uk{margin:1mm 0 0;color:var(--soft)}
.bjg{display:grid;grid-template-columns:78mm 1fr;gap:6mm;margin-bottom:3mm}
.photo{border:1.2pt dashed var(--acc);border-radius:4mm;height:128mm;display:grid;place-items:center;background:var(--blush)}
.photo.big{height:120mm;margin-bottom:4mm}
.cover{width:120mm;margin:8mm auto 6mm}.cover svg{width:100%;height:auto}
.photo span{font:500 8.4pt "Plus Jakarta Sans";color:var(--muted)}
.bj h3{margin-top:2mm}`,
};

/* ======================================================================
 * 8. DAFTAR NAMA BAYI ISLAMI & MAKNANYA — Bab 11.3
 * Naskah hanya memuat tuntunannya; DAFTAR NAMA disusun Ummi (DRAF) dan wajib ditinjau.
 * ==================================================================== */
const NAMA_L = [
  ["Abdullah", "hamba Allah", "nama yang paling dicintai Allah (HR. Muslim)"],
  ["Abdurrahman", "hamba Yang Maha Pengasih", "nama yang paling dicintai Allah (HR. Muslim)"],
  ["Abdurrahim", "hamba Yang Maha Penyayang", "penghambaan kepada Allah"],
  ["Abdul Karim", "hamba Yang Maha Mulia", "penghambaan kepada Allah"],
  ["Abdul Hakim", "hamba Yang Maha Bijaksana", "penghambaan kepada Allah"],
  ["Muhammad", "yang terpuji", "nama Rasulullah ﷺ"],
  ["Ahmad", "yang paling terpuji", "nama Rasulullah ﷺ"],
  ["Mahmud", "yang dipuji", "sifat"],
  ["Ibrahim", "—", "nama nabi"],
  ["Ismail", "—", "nama nabi"],
  ["Ishaq", "—", "nama nabi"],
  ["Yusuf", "—", "nama nabi"],
  ["Musa", "—", "nama nabi"],
  ["Harun", "—", "nama nabi"],
  ["Yahya", "—", "nama nabi, putra Nabi Zakariya"],
  ["Sulaiman", "—", "nama nabi"],
  ["Hasan", "baik, bagus", "cucu Rasulullah ﷺ"],
  ["Husain", "kebaikan kecil (bentuk kecil dari Hasan)", "cucu Rasulullah ﷺ"],
  ["Ali", "tinggi, luhur", "sahabat Nabi"],
  ["Zaid", "bertambah, berkembang", "sahabat Nabi"],
  ["Anas", "keramahan, keakraban", "sahabat Nabi"],
  ["Hamzah", "—", "paman Nabi"],
  ["Bilal", "—", "sahabat Nabi, muazin pertama"],
  ["Salman", "selamat", "sahabat Nabi"],
  ["Rasyid", "yang lurus, mendapat petunjuk", "sifat"],
  ["Hakim", "bijaksana", "sifat"],
  ["Karim", "mulia, dermawan", "sifat"],
  ["Shalih", "saleh, baik", "sifat; juga nama nabi"],
  ["Fadhil", "utama, mulia", "sifat"],
  ["Amin", "dapat dipercaya", "sifat"],
  ["Ihsan", "berbuat baik", "sifat"],
  ["Faris", "penunggang kuda, kesatria", "sifat"],
];
const NAMA_P = [
  ["Maryam", "—", "ibunda Nabi Isa, disebut dalam Al-Qur'an"],
  ["Khadijah", "—", "istri Rasulullah ﷺ"],
  ["Aisyah", "yang hidup", "istri Rasulullah ﷺ"],
  ["Fatimah", "—", "putri Rasulullah ﷺ"],
  ["Zainab", "—", "putri Rasulullah ﷺ"],
  ["Ruqayyah", "—", "putri Rasulullah ﷺ"],
  ["Hafshah", "—", "istri Rasulullah ﷺ"],
  ["Safiyyah", "yang murni, pilihan", "istri Rasulullah ﷺ"],
  ["Sumayyah", "—", "sahabiyah, syahidah pertama"],
  ["Asma", "luhur, tinggi", "sahabiyah, putri Abu Bakar"],
  ["Hajar", "—", "ibunda Nabi Ismail"],
  ["Jamilah", "cantik, indah", "nama pemberian Rasulullah ﷺ (HR. Muslim)"],
  ["Aminah", "yang dapat dipercaya, tenteram", "ibunda Rasulullah ﷺ"],
  ["Shalihah", "salehah, baik", "sifat"],
  ["Husna", "kebaikan, yang terbaik", "sifat"],
  ["Hasna", "cantik, baik", "sifat"],
  ["Afifah", "yang menjaga kehormatan diri", "sifat"],
  ["Azizah", "mulia, dihargai", "sifat"],
  ["Karimah", "mulia, dermawan", "sifat"],
  ["Latifah", "lembut", "sifat"],
  ["Hamidah", "yang memuji, terpuji", "sifat"],
  ["Rahmah", "kasih sayang", "sifat"],
  ["Huda", "petunjuk", "sifat"],
  ["Nur", "cahaya", "sifat"],
  ["Zahra", "yang bercahaya, berseri", "julukan Fatimah"],
  ["Salma", "selamat, damai", "sahabiyah"],
  ["Hana", "kebahagiaan", "sifat"],
  ["Syifa", "penyembuh", "sahabiyah (Asy-Syifa binti Abdullah)"],
  ["Najwa", "bisikan hati", "sifat"],
  ["Iman", "iman, keyakinan", "sifat"],
  ["Naila", "yang memperoleh", "sifat"],
  ["Raihanah", "harum, wangi", "sifat"],
];
const namaTable = (rows) => table([{ h: "Nama", w: "26%" }, { h: "Makna", w: "40%" }, { h: "Asal / keterangan", w: "34%" }], rows.map(([n, m, k]) => [`**${n}**`, m === "—" ? "*nama tokoh; cek arti bahasanya*" : m, k]), { cls: "compact" });
const namaBayi = {
  id: "nama-bayi",
  file: "MomToBeKit-Daftar-Nama-Bayi-Islami",
  draft: "DRAF · daftar nama dan makna disusun Ummi sebagai titik awal (naskah tidak memuat daftarnya). Wajib ditinjau ustadz/ustadzah atau ahli bahasa Arab sebelum terbit.",
  html: () => `
${head({ title: "Daftar Nama Bayi Islami & Maknanya", icon: "name", lead: "Titik awal mencari nama si kecil. Nama akan dipanggil ribuan kali seumur hidupnya: pilih yang maknanya baik, lalu **cek ulang maknanya ke ustadz/ustadzah atau kamus bahasa Arab yang terpercaya**.", ref: "Bab 11.3" })}
${sec("Tuntunan dalam Islam", ul(["**Nama yang paling dicintai Allah** adalah Abdullah dan Abdurrahman (HR. Muslim).", "**Nama para nabi dan orang saleh** juga pilihan yang baik.", "**Nama bermakna baik.** Rasulullah ﷺ pernah mengganti nama yang maknanya kurang baik menjadi Jamilah (HR. Muslim).", "**Hindari** nama yang hanya pantas untuk Allah, nama yang menyiratkan penghambaan kepada selain Allah, dan nama yang maknanya buruk atau menyombongkan diri.", "**Kapan memberi nama?** Bersamaan dengan aqiqah di hari ketujuh (HR. Abu Dawud, Tirmidzi, Nasa'i); Rasulullah ﷺ juga pernah menamai putranya di malam kelahirannya (HR. Muslim)."]), { keep: true })}
${sec("Aturan Dukcapil (Permendagri 73/2022)", ul(["Mudah dibaca, tidak bermakna negatif, tidak menimbulkan arti ganda.", "Paling banyak **60 huruf** termasuk spasi; dianjurkan minimal dua kata (imbauan).", "**Tanpa angka dan tanda baca**, termasuk tanda petik seperti pada \"Ni'mah\".", "Tidak disingkat (mis. \"Muh.\"), kecuali singkatannya tidak menimbulkan arti lain."]), { keep: true })}
${sec("Nama anak laki-laki", namaTable(NAMA_L), { cls: "pb" })}
${sec("Nama anak perempuan", namaTable(NAMA_P), { cls: "pb" })}
${p("Nama tokoh yang ditandai *cek arti bahasanya* dipilih karena teladan pemiliknya; arti bahasanya berbeda-beda menurut para ahli, jadi tanyakan sebelum menjadikannya alasan memilih.", "small")}
${sec("Kandidat nama kami", `${table([{ h: "Nama lengkap (tulis ejaan Latinnya)", w: "34%" }, { h: "Makna", w: "26%" }, { h: "Panggilan", w: "14%" }, { h: "Sudah dicek ke", w: "18%" }, { h: "♡", w: "8%", cb: true }], [G("Bila laki-laki")], { blank: 4, tall: true })}${table([{ h: "Nama lengkap (tulis ejaan Latinnya)", w: "34%" }, { h: "Makna", w: "26%" }, { h: "Panggilan", w: "14%" }, { h: "Sudah dicek ke", w: "18%" }, { h: "♡", w: "8%", cb: true }], [G("Bila perempuan")], { blank: 4, tall: true })}`, { cls: "pb" })}
${sec("Uji sebelum memutuskan", check(["Diucapkan dengan lantang, seperti memanggil dari dapur: enak diucapkan?", "Ditulis lengkap: ejaannya konsisten dan mudah dieja?", "Nama panggilannya juga bermakna baik?", "Dipilih berdua dengan suami; usulan kakek-nenek didengarkan dengan hormat", "Ada cadangan untuk laki-laki dan perempuan"]), { keep: true })}`,
};

/* ======================================================================
 * 9. AYAH · KARTU TUGAS AYAH — Minibook Bagian 1–6 (kotak Tugas Ayah) + 3.2
 * ==================================================================== */
const TUGAS = [
  ["Bagian 1 · Sebelum dua garis", ["Pilih satu kebiasaan yang akan kamu ubah mulai minggu ini.", "Jadwalkan pemeriksaan kesehatan berdua.", "Cek status BPJS kamu dan istri.", "Buka rekening atau pos khusus tabungan persalinan.", "Pastikan buku nikah, KTP, dan KK lengkap dan datanya sama."]],
  ["Bagian 2 · Sembilan bulan di sisinya", ["Catat jadwal kontrol berikutnya di kalender ponselmu.", "Simpan foto Buku KIA istrimu.", "Ambil alih satu pekerjaan rumah secara tetap.", "Tanyakan setiap malam: \"Hari ini yang paling berat apa?\""]],
  ["Bagian 3 · Penjaga gawang", ["Simpan nomor 119 dan Healing119 (119 ekstensi 8).", "Hafalkan tujuh tanda bahaya (kartu dompet di halaman ini).", "Isi stiker P4K bersama istri dan tempel di pintu.", "Uji coba rute ke fasilitas kesehatan, siang dan malam.", "Tentukan satu orang cadangan bila kamu sedang jauh.", "Isi bensin atau saldo transportasi agar tidak pernah kosong di trimester ketiga."]],
  ["Bagian 4 · Kru di pinggir lintasan", ["Ikut menghitung gerakan janin minimal sekali seminggu di trimester ketiga.", "Pasang aplikasi atau siapkan cara mencatat kontraksi.", "Siapkan map dokumen dan tasmu sendiri sebelum minggu ke-36.", "Baca rencana persalinan istrimu dan tanyakan apa yang ia harapkan darimu.", "Tanyakan aturan pendamping di tempat bersalin kalian."]],
  ["Bagian 5 · Empat puluh hari pertama", ["Susun jadwal jaga malam bersama istri dan keluarga.", "Sepakati aturan tamu dan sampaikan ke keluarga.", "Catat jadwal KF1–KF4 dan kunjungan bayi di ponsel.", "Urus BPJS bayi (≤ 28 hari) dan akta kelahiran (≤ 60 hari).", "Rencanakan aqiqah sesuai kemampuan."]],
  ["Bagian 6 · Menjadi ayah", ["Pilih satu kebiasaan ayah yang ingin kamu tanamkan sejak bayi: doa sebelum tidur, menggendong setiap pulang kerja, atau shalat di dekatnya.", "Bicarakan rencana KB berdua sebelum pemeriksaan nifas terakhir.", "Jadwalkan waktu berdua setiap minggu, sekecil apa pun."]],
];
const TANDA7 = ["Perdarahan dari jalan lahir, sedikit atau banyak", "Bengkak di wajah/tangan/kaki + sakit kepala hebat, pandangan kabur, atau kejang", "Demam tinggi", "Air ketuban keluar sebelum waktunya", "Gerakan janin berkurang atau tidak terasa", "Muntah terus sampai tidak bisa makan dan minum", "Nyeri perut hebat, sesak napas, atau pingsan"];
const tugasAyah = {
  id: "kartu-tugas-ayah",
  file: "Ayah-Kartu-Tugas-Ayah",
  theme: "ayah",
  html: () => `
${head({ kicker: KA, title: "Kartu Tugas Ayah", icon: "coach", lead: "Semua kotak \"Tugas Ayah\" dari minibook dalam satu lembar. Tempel di dekat meja kerja, centang yang sudah dikerjakan, dan simpan kartu dompet di bawah.", ref: "Minibook Bagian 1–6" })}
<div class="two">${TUGAS.map(([h, items]) => `<div class="box"><h3>${esc(h)}</h3>${check(items)}</div>`).join("")}</div>
<h2 style="margin-top:6mm">Kartu dompet <small>gunting di garis putus-putus, lipat dua</small></h2>
<div class="wallet"><div class="wc"><p class="wk">Tujuh tanda bahaya · bawa istrimu SEKARANG</p><ol>${TANDA7.map((t) => `<li>${esc(t)}</li>`).join("")}</ol></div>
<div class="wc"><p class="wk">Darurat</p><p class="w119">119</p><p>Langsung ke IGD. Dengan BPJS, gawat darurat <b>tanpa rujukan</b>. Jangan biarkan istrimu menyetir sendiri.</p>${fields([["Bidan/dokter:", "l"], ["IGD:", "l"], ["Gol. darah istri:", "l"]])}<p class="small">Healing119: 119 ext. 8</p></div></div>
<p class="end">Bukan penonton di tribun. Kamu bagian dari tim. 🤍</p>`,
  css: `.box{margin-bottom:0}.box ul.check li{padding:1mm 0;font-size:8.8pt}.two{gap:4mm}
.wallet{display:grid;grid-template-columns:1fr 1fr;width:170mm;border:1.2pt dashed var(--muted);break-inside:avoid}
.wc{padding:4mm 4.4mm;font-size:8.4pt}.wc+.wc{border-left:1pt dashed var(--muted)}
.wk{margin:0 0 1.6mm;font:700 7.4pt "Plus Jakarta Sans";letter-spacing:.08em;text-transform:uppercase;color:#b5533c}
.wc ol{margin:0;padding-left:4.4mm}.wc li{margin:0 0 .8mm}
.w119{margin:0 0 1mm;font:700 26pt/1 Fraunces,Georgia,serif;color:#b5533c}
.wc .fields{margin:2mm 0 1mm;gap:1.6mm}`,
};

/* ======================================================================
 * 10. AYAH · RENCANA DARURAT & NOMOR PENTING — Minibook 3.3, 3.4, 4.2; Bab 9.2–9.3
 * ==================================================================== */
const daruratAyah = {
  id: "rencana-darurat-ayah",
  file: "Ayah-Rencana-Darurat-dan-Nomor-Penting",
  theme: "ayah",
  css: ".sec{margin-bottom:4.6mm}",
  html: () => `
${head({ kicker: KA, title: "Rencana Darurat & Nomor Penting", icon: "car", lead: "Diisi berdua saat tenang, supaya tidak perlu diputuskan saat panik. Tempel di pintu depan, foto, dan kirim ke orang cadangan.", ref: "Minibook Bagian 3 dan 4" })}
${note(`<p>Tiga hal yang sering membuat ibu terlambat ditolong: <b>terlambat mengenali bahaya, terlambat memutuskan berangkat, dan terlambat sampai.</b> Dua yang pertama ada di tanganmu. Yang ketiga dikurangi dengan rencana di bawah.</p>`, "Kenapa lembar ini penting")}
${sec("Rencana kami (sama dengan stiker P4K)", table([{ h: "Yang perlu disepakati", w: "40%" }, { h: "Catatan kami", w: "60%" }], [["Perkiraan tanggal persalinan (HPL)", ""], ["Tempat bersalin + alamat", ""], ["Fasilitas cadangan / RS rujukan 24 jam", ""], ["Penolong persalinan (bidan/dokter) + nomor", ""], ["Pendamping persalinan + cadangan", ""], ["Kendaraan utama + pengemudi cadangan", ""], ["Waktu tempuh siang / malam", ""], ["Calon pendonor darah (gol. darah sama) + nomor", ""], ["Dana persalinan: BPJS/asuransi + dana siap ambil", ""], ["Orang cadangan bila Ayah sedang jauh", ""]], { tall: true }), { keep: true })}
${sec("Kapan berangkat?", table([{ h: "Tanda", w: "44%" }, { h: "Yang kamu lakukan", w: "56%" }], [
  ["Kontraksi tidak teratur, hilang bila istirahat/berganti posisi", "Temani, catat, ikuti arahan bidan"],
  ["Kontraksi teratur, makin sering, lama, kuat (mis. ± tiap 6 menit, ≥ 30 detik, selama 1 jam)", "Hubungi bidan/dokter, siapkan berangkat"],
  ["Lendir bercampur darah", "Hubungi bidan/dokter"],
  ["**Air ketuban keluar** (merembes atau mengalir)", "**Berangkat sekarang**, apa pun kontraksinya"],
  ["**Perdarahan banyak, gerakan janin berkurang, atau tanda bahaya lain**", "**Langsung ke IGD**"],
], { cls: "compact" }) + p("Patokan berangkat bisa berbeda untuk tiap ibu, terutama bila rumah jauh: ikuti arahan bidan atau dokter kalian.", "small"), { cls: "pb", keep: true })}
${sec("Saat menelepon bidan, dokter, atau IGD", `<ol class="say4"><li><b>Siapa:</b> nama istri, usia kehamilan, kehamilan ke berapa.</li><li><b>Keluhannya:</b> misalnya perdarahan, sakit kepala, ketuban merembes.</li><li><b>Sejak kapan:</b> jam berapa mulai, makin berat atau tidak.</li><li><b>Kondisi lain:</b> demam? gerakan janin? riwayat tekanan darah tinggi atau penyakit lain?</li></ol>`, { keep: true })}
${sec("Yang dibawa ke IGD", check(["Buku KIA (paling penting)", "KTP, Kartu Keluarga, kartu BPJS/asuransi", "Ponsel dan pengisi daya", "Obat-obatan yang sedang diminum", "Tas persalinan, bila sudah siap"], { cols: true }), { keep: true })}
${sec("Nomor penting", table([{ h: "Siapa", w: "44%" }, { h: "Nomor", w: "56%" }], [["Layanan darurat", "**119**"], ["Healing119 Kemenkes (kesehatan jiwa)", "**119 ekstensi 8**"], ["Bidan / dokter", ""], ["IGD tempat bersalin", ""], ["IGD RS rujukan", ""], ["Ambulans / taksi", ""], ["Orang tua / mertua", ""], ["Tetangga dekat", ""], ["Calon pendonor darah", ""], ["Care Center BPJS / asuransi", "165 / "]], { cls: "compact" }), { keep: true })}
${sec("Gladi resik rute", fields([["Tanggal latihan:", "s"], ["Waktu tempuh siang:", "s"], ["Waktu tempuh malam:", "s"], ["Pintu IGD & parkir:", "l"]]), { keep: true })}`,
  css2: "",
};
daruratAyah.css += `.say4{margin:0;padding-left:5mm}.say4 li{margin:0 0 1.2mm}`;

const ALL = [tandaBahaya, tas, dokumen, bayi, kartuDoa, plannerPdf, plannerGN, bump, namaBayi, tugasAyah, daruratAyah];

/* ---------------- render ---------------- */
const page = (b) => `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>${esc(b.file)}</title>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Amiri:wght@400;700&display=swap" rel="stylesheet">
<style>${CSS}${b.css || ""}</style></head><body class="${b.theme || ""}">${b.draft ? `<div class="draft">${esc(b.draft)}</div>` : ""}${b.html()}</body></html>`;

(async () => {
  const only = process.argv[2];
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const pg = await browser.newPage();
  for (const b of ALL.filter((x) => !only || x.id.includes(only))) {
    const html = page(b);
    if (process.env.HTML) fs.writeFileSync(path.join(OUT, b.file + ".html"), html);
    await pg.setContent(html, { waitUntil: "networkidle" });
    await pg.evaluate(() => document.fonts.ready);
    const label = b.theme === "ayah" ? KA : KIT;
    const color = b.theme === "ayah" ? "#8e857f" : "#8f8a80";
    await pg.pdf({
      path: path.join(OUT, b.file + ".pdf"),
      format: "A4",
      landscape: !!b.landscape,
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="width:100%;font:7px sans-serif;color:${color};padding:0 12mm;display:flex;justify-content:space-between"><span>${b.draft ? '<b style="color:#b5533c">DRAF, BELUM DITINJAU</b> · ' : ""}${label} — hanya untuk pembeli, mohon tidak disebarluaskan</span><span><span class="pageNumber"></span>/<span class="totalPages"></span></span></div>`,
      margin: b.margin || { top: "13mm", bottom: "15mm", left: "14mm", right: "14mm" },
    });
    const buf = fs.readFileSync(path.join(OUT, b.file + ".pdf"), "latin1");
    console.log(`✓ ${b.file}.pdf  (${(buf.match(/\/Type\s*\/Page[^s]/g) || []).length} hlm)`);
  }
  await browser.close();
})();
