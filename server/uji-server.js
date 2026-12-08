#!/usr/bin/env node
// Uji server Teman Ummi (model KUNCI HARIAN) dari ujung ke ujung, lokal.
// Pakai: node server/uji-server.js <temanummi-base> <sebarin-page-url> <folder-_data> <admin-key> [folder-screenshot]
//   temanummi-base   mis. http://127.0.0.1:8090/        (server PHP berisi zip yang diekstrak)
//   sebarin-page-url mis. http://127.0.0.1:8091/simulasi-sebarin.php?f=kunci-bridekit.html
//                    (meniru member area Sebarin: CSP connect-src 'self' + materi di iframe srcdoc; asal terdaftar di key_origins)
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const { chromium, devices } = require("playwright");
const [BASE, SEB, DATA, ADMIN, SHOT = "uji-server"] = process.argv.slice(2);
const SEB_ALL = SEB.replace("kunci-bridekit", "kunci-all");
// Halaman Kunci dibuat oleh server uji sendiri (berisi token Halaman Kunci), sama seperti yang disalin dari admin.php
const SEBDIR = process.env.SEBDIR;
const makePages = () => { for (const k of ["bridekit", "all"]) fs.writeFileSync(path.join(SEBDIR, `kunci-${k}.html`), php(`echo tu_key_page_html('${k}');`)); };
const SEB_BLOK = SEB + "&blokir=bingkai";
const keyIn = async (pg) => { // kunci di dalam: halaman Sebarin → iframe materi (srcdoc) → bingkai temanummi
  const f = pg.frameLocator("#materi").frameLocator("#tk-frame");
  await f.locator(".key, .err").first().waitFor({ timeout: 8000 }).catch(() => {});
  return { f, key: ((await f.locator(".key").first().textContent().catch(() => "")) || "").trim() };
};
fs.mkdirSync(SHOT, { recursive: true });
const fails = [];
const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) fails.push(m); };
const php = (code) => execFileSync("php", ["-r", `require '${DATA}/lib.php'; ${code}`], { encoding: "utf8" });
if (!SEBDIR) { console.error("Set SEBDIR=<folder simulasi Sebarin>"); process.exit(2); }
// seri yang sudah aktif di server uji (punya app.html); sisanya dari 4 seri tampil "segera hadir"
const LIVE = ["bridekit", "momtobekit", "mombabykit", "smartkidskit"].filter((k) => fs.existsSync(path.join(DATA, k, "app.html"))).length;
const SOON = 4 - LIVE;
makePages();

(async () => {
  // ---- unit: kunci harian ----
  const u = JSON.parse(php(`
    $t = strtotime('2027-01-02 03:00:00'); $t2 = strtotime('2027-01-02 07:00:00');
    echo json_encode([
      'a' => tu_key_for('bridekit', '2027-01-01'), 'a2' => tu_key_for('bridekit', '2027-01-01'),
      'b' => tu_key_for('bridekit', '2027-01-02'), 'm' => tu_key_for('momtobekit', '2027-01-01'),
      'kemarinPagi' => tu_key_check('bridekit', tu_key_for('bridekit', '2027-01-01'), $t),
      'kemarinSiang' => tu_key_check('bridekit', tu_key_for('bridekit', '2027-01-01'), $t2),
      'hariIni' => tu_key_check('bridekit', strtoupper(' ' . tu_key_for('bridekit', '2027-01-02') . ' '), $t2),
      'lusa' => tu_key_check('bridekit', tu_key_for('bridekit', '2027-01-03'), $t2),
      'lain' => tu_key_check('bridekit', tu_key_for('momtobekit', '2027-01-02'), $t2),
      'kosong' => tu_key_check('bridekit', '', $t2),
      'unik' => count(array_unique(array_map(fn($i) => tu_key_for('bridekit', date('Y-m-d', strtotime('2027-01-01') + $i * 86400)), range(0, 364)))),
    ]);`));
  ok(/^[a-z]+[1-9]\d$/.test(u.a) && u.a === u.a2, `kunci terbaca & tetap untuk tanggal yang sama (contoh: ${u.a}, ${u.b})`);
  ok(u.a !== u.b && u.a !== u.m, "kunci beda tiap hari dan beda tiap seri");
  ok(u.kemarinPagi && !u.kemarinSiang, "kunci kemarin diterima sampai jam 06.00, lalu ditolak");
  ok(u.hariIni, "huruf besar & spasi di kunci tetap diterima");
  ok(!u.lusa && !u.lain && !u.kosong, "kunci besok / seri lain / kosong ditolak");
  ok(u.unik >= 363, `365 hari menghasilkan ${u.unik} kunci berbeda`);

  const b = await chromium.launch();
  const errs = [];
  // ---- halaman depan ----
  const c1 = await b.newContext({ viewport: { width: 1280, height: 900 }, permissions: ["clipboard-read", "clipboard-write"] });
  const p = await c1.newPage(); p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(BASE);
  ok((await p.$$("article.kit")).length === 4, "halaman depan: 4 kotak seri");
  ok((await p.getAttribute('article.kit a.b.solid', "href")) === "/bridekit/", "Bride Kit: tombol AKSES ke /bridekit/");
  ok((await p.$$("span.b.solid.off")).length === SOON, `${SOON} seri lain: SEGERA HADIR`);
  ok((await p.$$("a.b.line")).length >= 1 && /CARI TAU/.test(await p.textContent("article.kit")), "tombol CARI TAU tampil (sales_url Bride Kit diisi)");
  await p.screenshot({ path: path.join(SHOT, "1-depan.png"), fullPage: true });
  const m0 = await (await b.newContext(devices["iPhone 13"])).newPage();
  await m0.goto(BASE); await m0.screenshot({ path: path.join(SHOT, "1b-depan-hp.png"), fullPage: true });

  // ---- gerbang ----
  let r = await p.goto(BASE + "bridekit/");
  ok(r.status() === 401 && !!(await p.$('input[name="kunci"]')), "AKSES tanpa tiket → kolom 'kunci hari ini' (401)");
  ok(!(await p.content()).includes("BOOK_SOURCES"), "isi e-book TIDAK terkirim sebelum kunci benar");
  ok((await fetch(BASE + "bridekit/bonus.php?f=BrideKit-Daftar-Tamu.pdf")).status === 401, "bonus tanpa tiket → 401");
  await p.screenshot({ path: path.join(SHOT, "2-gerbang.png") });

  // ---- API kunci ----
  ok((await fetch(BASE + "api/kunci.php?kit=bridekit")).status === 403, "API kunci dibuka langsung (tanpa Origin) → 403");
  ok((await fetch(BASE + "api/kunci.php?kit=bridekit", { headers: { Origin: "https://orang-lain.example" } })).status === 403, "API kunci dari situs lain → 403");

  // ---- Halaman Kunci (di 'Sebarin', dengan CSP connect-src 'self') ----
  const s = await c1.newPage(); s.on("pageerror", (e) => errs.push(e.message));
  await s.goto(SEB);
  let { f: fr, key } = await keyIn(s);
  ok(/^[a-z]+[1-9]\d$/.test(key), `Halaman Kunci (bingkai) menampilkan kunci hari ini walau CSP Sebarin aktif: ${key}`);
  ok(/Kunci untuk (Senin|Selasa|Rabu|Kamis|Jumat|Sabtu|Minggu), \d+ \w+ \d{4}/.test(await fr.locator(".date").textContent()), "menampilkan hari & tanggal");
  const outer = await s.frameLocator("#materi").locator("body").innerHTML();
  ok(!/[a-z]{5,}[1-9]\d\b/.test(outer.replace(/tk-[\w-]+|kunci-[\w-]+/g, "")), "halaman Sebarin sendiri tidak berisi kunci (kunci hanya di bingkai)");
  await s.waitForTimeout(300);
  const fh = await s.frameLocator("#materi").locator("#tk-frame").evaluate((e) => e.getBoundingClientRect().height);
  ok(fh > 100 && fh < 400, `tinggi bingkai menyesuaikan isi (${Math.round(fh)}px)`);
  await fr.locator("button[data-k]").click(); await s.waitForTimeout(300);
  const clip = await s.evaluate(() => navigator.clipboard.readText()).catch(() => "");
  ok(clip === key, "tombol Salin kunci menyalin kunci" + (clip === key ? "" : ` (didapat: "${clip}")`));
  await s.screenshot({ path: path.join(SHOT, "3-halaman-kunci.png"), fullPage: true });
  const sm = await (await b.newContext(devices["iPhone 13"])).newPage();
  await sm.goto(SEB); await keyIn(sm); await sm.waitForTimeout(300); await sm.screenshot({ path: path.join(SHOT, "3b-halaman-kunci-hp.png") });
  const sa = await c1.newPage(); await sa.goto(SEB_ALL);
  const fa = (await keyIn(sa)).f;
  ok((await fa.locator(".kit").count()) === 4 && (await fa.locator(".key").count()) === LIVE && (await fa.locator(".soon").count()) === SOON, `Halaman Kunci bundling: 4 seri (${LIVE} aktif + ${SOON} segera hadir)`);
  // cadangan gambar bila bingkai diblokir
  const sb = await c1.newPage(); await sb.goto(SEB_BLOK); await sb.waitForTimeout(7500);
  const img = sb.frameLocator("#materi").locator("img.tk-img");
  ok((await img.count()) === 1 && (await img.evaluate((i) => i.naturalWidth)) > 100, "bingkai diblokir → kunci tampil sebagai gambar");
  ok((await img.evaluate((i) => i.naturalHeight)) > 80, "gambar berisi kunci (bukan penolakan), walau halaman memakai Referrer-Policy no-referrer");
  await sb.screenshot({ path: path.join(SHOT, "3c-cadangan-gambar.png") });
  const svgOk = await (await b.newContext()).request.get(BASE + "api/kunci-gambar.php?kit=bridekit", { headers: { Referer: new URL(SEB).origin + "/member/63", "Sec-Fetch-Dest": "image" } });
  ok((await svgOk.text()).includes(key), "gambar berisi kunci yang sama");
  const svgNo = await (await b.newContext()).request.get(BASE + "api/kunci-gambar.php?kit=bridekit", { headers: { Referer: "https://orang-lain.example/", "Sec-Fetch-Dest": "image" } });
  ok(!(await svgNo.text()).includes(key), "gambar dari situs lain → tanpa kunci");
  // Sebarin asli: tidak ada Referer sama sekali → kunci dikenali dari token Halaman Kunci
  const sp = await c1.newPage(); await sp.goto(SEB_BLOK + "&polos"); await sp.waitForTimeout(7500);
  const imgP = sp.frameLocator("#materi").locator("img.tk-img");
  ok((await imgP.count()) === 1 && (await imgP.evaluate((i) => i.naturalHeight)) > 80, "tanpa Referer sama sekali (seperti Sebarin asli) → kunci tetap tampil berkat token");
  const tok = php("echo tu_page_token();").trim();
  const svg = async (q, dest = "image") => (await (await b.newContext()).request.get(BASE + "api/kunci-gambar.php?kit=bridekit" + q, { headers: dest ? { "Sec-Fetch-Dest": dest } : {} })).text();
  ok((await svg("&tk=" + tok)).includes(key), "gambar tanpa Referer + token benar → kunci");
  ok(!(await svg("&tk=salah" + tok.slice(5))).includes(key), "gambar tanpa Referer + token salah → ditolak");
  ok(!(await svg("")).includes(key), "gambar tanpa Referer & tanpa token → ditolak");
  ok(!(await svg("&tk=" + tok, "document")).includes(key), "alamat gambar dibuka langsung di browser (walau token benar) → ditolak");
  // dibuka langsung / dipasang di situs lain
  const d = await c1.newPage(); await d.goto(BASE + "api/kunci-bingkai.php?kit=bridekit");
  ok(!(await d.$(".key")) && /member area Sebarin/.test(await d.textContent("body")), "bingkai dibuka langsung → ditolak");
  const ev = await c1.newPage();
  await ev.setContent(`<iframe id="x" src="${BASE}api/kunci-bingkai.php?kit=bridekit"></iframe>`); await ev.waitForTimeout(1500);
  const leaked = await ev.frames().some((fx) => fx !== ev.mainFrame() && /[a-z]+[1-9]\d/.test(fx.url()) === false && false);
  const evKey = await Promise.all(ev.frames().filter((fx) => fx !== ev.mainFrame()).map((fx) => fx.$eval(".key", (e) => e.textContent).catch(() => "")));
  ok(!evKey.some(Boolean) && !leaked, "bingkai dipasang di situs lain → browser menolak menampilkannya");

  // ---- masukkan kunci ----
  await p.goto(BASE + "bridekit/");
  await p.fill('input[name="kunci"]', "melatisalah12"); await p.click('button[type="submit"]');
  ok(/belum cocok/.test(await p.textContent(".err")), "kunci salah → 'Kunci belum cocok'");
  await p.fill('input[name="kunci"]', "  " + key.toUpperCase() + " "); await p.click('button[type="submit"]');
  await p.waitForLoadState();
  ok(/\/bridekit\/$/.test(p.url()) && (await p.evaluate(() => !!window.TU_SERVER && !!window.BOOK_SOURCES)), "kunci benar → Bride Kit terbuka");
  const ck = (await c1.cookies()).find((x) => x.name === "tu_tiket");
  ok(ck && ck.httpOnly && Math.round((ck.expires - Date.now() / 1000) / 86400) === 7, "tiket HttpOnly, berlaku 7 hari");
  await p.goto(BASE);
  ok(/Sudah terbuka/.test(await p.textContent("article.kit")), "halaman depan menandai Bride Kit 'sudah terbuka'");

  // ---- bonus & minibook ----
  await p.goto(BASE + "bridekit/#bonus"); await p.waitForTimeout(500);
  const href = await p.getAttribute('.bonus-card a.btn[href*="bonus.php"]', "href");
  const pdf = await p.request.get(new URL(href, BASE).href);
  ok(pdf.status() === 200 && pdf.headers()["content-type"] === "application/pdf", "bonus PDF terunduh setelah kunci benar");
  await p.click("[data-share-book]");
  await p.fill("#sb-name", "Fajar"); await p.fill("#sb-pass", "kopi123"); await p.waitForTimeout(1500);
  await p.click("#sb-copy"); await p.waitForTimeout(200);
  const url = (await p.evaluate(() => navigator.clipboard.readText())).split("\n").find((l) => l.includes("suami.php")) || "";
  ok(/^http.*suami\.php\?s=[\w-]+&untuk=Fajar&kunci=/.test(url), "tombol Kirim membuat tautan minibook");
  const m = await (await b.newContext(devices["iPhone 13"])).newPage(); m.on("pageerror", (e) => errs.push(e.message));
  await m.goto(url); await m.waitForTimeout(400);
  await m.fill("#lk-pass", "kopi123"); await m.click("#lk-go"); await m.waitForTimeout(1500);
  ok(!(await m.evaluate(() => document.body.classList.contains("locked"))) && (await m.evaluate(() => Object.keys(window.BOOK_SOURCES).every((k) => k.startsWith("cs-") || k === "disclaimer.md"))), "calon suami membuka minibook (tanpa isi Bride Kit)");
  ok((await m.request.get(BASE + "bridekit/")).status() === 401, "calon suami tetap tidak bisa membuka Bride Kit");

  // ---- admin: lihat & ganti kunci ----
  const ad = await (await b.newContext()).newPage(); await ad.goto(BASE + "admin.php");
  await ad.fill('input[name="key"]', ADMIN); await ad.click("button");
  ok((await ad.textContent("body")).includes(key), "admin menampilkan kunci hari ini (sama dengan Halaman Kunci)");
  const logTxt = await ad.textContent("body");
  ok(/kunci-api/.test(logTxt) && /ditolak/.test(logTxt), "admin mencatat permintaan kunci yang ditolak");
  await ad.screenshot({ path: path.join(SHOT, "4-admin.png"), fullPage: true });
  ad.on("dialog", (d) => d.accept());
  await ad.fill('form:has(button[value="rotate"]) input[name="yakin"]', "GANTI"); await ad.click('button[value="rotate"]');
  ok(/sudah diganti/.test(await ad.textContent(".msg")), "admin: Ganti semua kunci");
  // Halaman Kunci siap tempel di admin + ganti token
  ok((await ad.locator("#hk-bridekit").inputValue()).includes('data-tk="' + tok + '"') && (await ad.locator("#hk-all").count()) === 1, "admin: HTML Halaman Kunci (Bride Kit & bundling) berisi token server");
  await ad.fill('form:has(button[value="token"]) input[name="yakin"]', "GANTI"); await ad.click('button[value="token"]');
  ok(/Token Halaman Kunci sudah diganti/.test(await ad.textContent(".msg")), "admin: Ganti token Halaman Kunci");
  const tok2 = php("echo tu_page_token();").trim();
  ok(tok2 !== tok && (await ad.locator("#hk-bridekit").inputValue()).includes(tok2), "token baru tampil di HTML admin");
  const kNow = php("echo tu_key_for('bridekit', date('Y-m-d'));").trim();
  ok(!(await svg("&tk=" + tok)).includes(kNow) && (await svg("&tk=" + tok2)).includes(kNow), "token lama → gambar ditolak; token baru → kunci");
  makePages();
  await s.reload();
  const key2 = (await keyIn(s)).key;
  ok(key2 !== key, `Halaman Kunci langsung menampilkan kunci baru: ${key2}`);
  const c3 = await b.newContext(); const q = await c3.newPage();
  await q.goto(BASE + "bridekit/"); await q.fill('input[name="kunci"]', key); await q.click('button[type="submit"]');
  ok(/belum cocok/.test(await q.textContent(".err")), "kunci lama ditolak setelah diganti");
  await p.goto(BASE + "bridekit/");
  ok(await p.evaluate(() => !!window.BOOK_SOURCES), "perangkat yang sudah terbuka tetap terbuka setelah kunci diganti");

  // ---- batas percobaan ----
  let last = "";
  for (let i = 0; i < 21; i++) {
    const res = await fetch(BASE + "bridekit/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: "kunci=salah" + i });
    last = res.status;
  }
  ok(last === 429, "20 kali kunci salah → diblokir sementara (429)");

  ok(!errs.length, "tidak ada error JavaScript" + (errs.length ? ": " + errs.join(" | ") : ""));
  await b.close();
  console.log(fails.length ? `GAGAL (${fails.length})` : "LULUS");
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
