#!/usr/bin/env node
// Uji server Teman Ummi (model KUNCI HARIAN) dari ujung ke ujung, lokal.
// Pakai: node server/uji-server.js <temanummi-base> <sebarin-page-url> <folder-_data> <admin-key> [folder-screenshot]
//   temanummi-base   mis. http://127.0.0.1:8090/        (server PHP berisi zip yang diekstrak)
//   sebarin-page-url mis. http://127.0.0.1:8091/kunci-bridekit.html  (Halaman Kunci, asalnya terdaftar di key_origins)
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const { chromium, devices } = require("playwright");
const [BASE, SEB, DATA, ADMIN, SHOT = "uji-server"] = process.argv.slice(2);
const SEB_ALL = SEB.replace(/[^/]*$/, "kunci-all.html");
fs.mkdirSync(SHOT, { recursive: true });
const fails = [];
const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) fails.push(m); };
const php = (code) => execFileSync("php", ["-r", `require '${DATA}/lib.php'; ${code}`], { encoding: "utf8" });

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
  ok((await p.$$("span.b.solid.off")).length === 3, "3 seri lain: SEGERA HADIR");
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

  // ---- Halaman Kunci (di 'Sebarin') ----
  const s = await c1.newPage(); s.on("pageerror", (e) => errs.push(e.message));
  await s.goto(SEB); await s.waitForSelector(".tk-key", { timeout: 5000 }).catch(() => {});
  const key = ((await s.textContent(".tk-key").catch(() => "")) || "").trim();
  ok(/^[a-z]+[1-9]\d$/.test(key), `Halaman Kunci menampilkan kunci hari ini: ${key}`);
  ok(/Kunci untuk (Senin|Selasa|Rabu|Kamis|Jumat|Sabtu|Minggu), \d+ \w+ \d{4}/.test(await s.textContent("#tk-date")), "Halaman Kunci menampilkan hari & tanggal");
  ok(!(await s.content()).match(/[a-z]+[1-9]\d/g).some((w) => w !== key && /^[a-z]{6,}\d\d$/.test(w)), "tidak ada daftar kunci lain di Halaman Kunci");
  await s.click("button[data-i]"); await s.waitForTimeout(200);
  ok((await s.evaluate(() => navigator.clipboard.readText())) === key, "tombol Salin kunci menyalin kunci");
  await s.screenshot({ path: path.join(SHOT, "3-halaman-kunci.png"), fullPage: true });
  const sm = await (await b.newContext(devices["iPhone 13"])).newPage();
  await sm.goto(SEB); await sm.waitForSelector(".tk-key"); await sm.screenshot({ path: path.join(SHOT, "3b-halaman-kunci-hp.png"), fullPage: true });
  const sa = await c1.newPage(); await sa.goto(SEB_ALL); await sa.waitForSelector(".tk-kit");
  ok((await sa.$$(".tk-kit")).length === 4 && (await sa.$$(".tk-key")).length === 1 && (await sa.$$(".tk-soon")).length === 3, "Halaman Kunci bundling: 4 seri (Bride Kit + 3 segera hadir)");
  await sa.screenshot({ path: path.join(SHOT, "3c-halaman-kunci-semua.png"), fullPage: true });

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
  ok(/kunci-api/.test(logTxt) && /dibuka langsung/.test(logTxt), "admin mencatat permintaan kunci yang ditolak");
  await ad.screenshot({ path: path.join(SHOT, "4-admin.png"), fullPage: true });
  ad.on("dialog", (d) => d.accept());
  await ad.fill('input[name="yakin"]', "GANTI"); await ad.click('button[value="rotate"]');
  ok(/sudah diganti/.test(await ad.textContent(".msg")), "admin: Ganti semua kunci");
  await s.reload(); await s.waitForSelector(".tk-key");
  const key2 = (await s.textContent(".tk-key")).trim();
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
