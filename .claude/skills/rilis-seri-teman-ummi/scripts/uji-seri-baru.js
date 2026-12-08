#!/usr/bin/env node
// Uji satu seri di server Teman Ummi lokal (setelah zip dari paket.py diekstrak & php -S berjalan).
// Pakai: node uji-seri-baru.js <base-url> <folder-_data> <slug> <admin-key>
//   mis.  node uji-seri-baru.js http://127.0.0.1:8092/ /tmp/srv/_data mombabykit kunci-admin-uji-12345
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const { chromium, devices } = require("playwright");
const [BASE, DATA, SLUG, ADMIN] = process.argv.slice(2);
if (!ADMIN) { console.error("Pakai: node uji-seri-baru.js <base-url> <folder-_data> <slug> <admin-key>"); process.exit(2); }
const php = (c) => execFileSync("php", ["-r", `require '${DATA}/lib.php'; ${c}`], { encoding: "utf8" });
const key = (s) => php(`echo tu_key_for('${s}', date('Y-m-d'));`).trim();
const man = JSON.parse(fs.readFileSync(path.join(DATA, SLUG, "manifest.json"), "utf8"));
const other = ["bridekit", "momtobekit", "mombabykit", "smartkidskit"].find((s) => s !== SLUG);
const fails = []; const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) fails.push(m); };

(async () => {
  const b = await chromium.launch(); const c = await b.newContext(); const p = await c.newPage();
  const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(BASE);
  ok((await p.locator(`a[href$="/${SLUG}/"]`).count()) >= 1, `halaman depan: AKSES ${SLUG} aktif`);
  await p.goto(BASE + SLUG + "/");
  ok((await p.locator('input[name="kunci"]').count()) === 1, "tanpa kunci → kolom 'kunci hari ini'");
  ok(!(await p.content()).includes("BOOK_BONUS"), "isi e-book tidak terkirim sebelum kunci benar");
  await p.fill('input[name="kunci"]', key(other)); await p.click('button[type="submit"]');
  ok(/belum cocok/i.test(await p.textContent("body")), `kunci seri lain (${other}) ditolak`);
  await p.fill('input[name="kunci"]', key(SLUG)); await p.click('button[type="submit"]'); await p.waitForTimeout(1200);
  ok((await p.locator("#sidebar").count()) === 1, `kunci ${SLUG} membuka e-book`);
  ok((await p.locator("[data-home]:not([hidden])").count()) >= 1, "tombol kembali ke halaman depan tampil (mode server)");
  const ck = (await c.cookies()).find((x) => x.name === "tu_tiket");
  ok(ck && ck.httpOnly && ck.expires * 1000 - Date.now() > 6.9 * 86400e3, "tiket HttpOnly ±7 hari");

  const files = Object.keys(man.bonus || {});
  for (const f of files) {
    const r = await p.request.get(BASE + SLUG + "/bonus.php?f=" + encodeURIComponent(f));
    ok(r.status() === 200 && /pdf/.test(r.headers()["content-type"] || ""), `bonus terunduh: ${f}`);
  }
  if (!files.length) console.log("· (tidak ada bonus PDF di manifest)");
  const anon = await (await b.newContext()).request.get(BASE + SLUG + "/bonus.php?f=" + encodeURIComponent(files[0] || "x.pdf"));
  ok(anon.status() !== 200 || !/pdf/.test(anon.headers()["content-type"] || ""), "bonus tanpa tiket → ditolak");
  for (const book of Object.keys(man.books || {})) {
    const r = await (await b.newContext()).request.get(BASE + SLUG + `/${book}.php?s=salah`);
    ok(r.status() === 404, `minibook '${book}': tautan palsu ditolak`);
  }

  const hp = await (await b.newContext(devices["iPhone 13"])).newPage();
  await hp.goto(BASE + SLUG + "/"); await hp.fill('input[name="kunci"]', key(SLUG)); await hp.click('button[type="submit"]'); await hp.waitForTimeout(1200);
  const tb = await hp.locator(".topbar").boundingBox().catch(() => null);
  ok(tb && tb.height < 90, "HP: bilah atas satu baris");

  const ad = await (await b.newContext()).newPage();
  await ad.goto(BASE + "admin.php"); await ad.fill('input[name="key"]', ADMIN); await ad.click("button");
  const body = await ad.textContent("body");
  ok(body.includes(key(SLUG)), "admin: kunci hari ini seri ini tampil");
  ok((await ad.locator(`#hk-${SLUG}`).count()) === 1 && (await ad.locator(`#hk-${SLUG}`).inputValue()).includes(`data-kit="${SLUG}"`), "admin: HTML Halaman Kunci seri ini tersedia");
  const tk = php("echo tu_page_token();").trim();
  const svg = await (await b.newContext()).request.get(BASE + `api/kunci-gambar.php?kit=${SLUG}&tk=${tk}`, { headers: { "Sec-Fetch-Dest": "image" } });
  ok((await svg.text()).includes(key(SLUG)), "gambar kunci (tanpa Referer, token benar) berisi kunci seri ini");
  ok(!errs.length, "tidak ada error JavaScript" + (errs.length ? ": " + errs[0] : ""));
  await b.close();
  console.log(fails.length ? `GAGAL (${fails.length})` : "LULUS"); process.exit(fails.length ? 1 : 0);
})();
