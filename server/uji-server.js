#!/usr/bin/env node
// Uji server Teman Ummi dari ujung ke ujung (lokal, dengan rahasia UJI — bukan rahasia asli).
// Pakai: node server/uji-server.js <base-url, mis. http://127.0.0.1:8099/> <webhook-secret> <redirect-secret> <folder-_data> [folder-screenshot]
// Server harus memakai mail.mode = 'log' supaya link email bisa dibaca dari _data/surat-uji.log.
const crypto = require("crypto"), fs = require("fs"), path = require("path");
const { chromium, devices } = require("playwright");
const [BASE, WH, RS, DATA, SHOT = "uji-server"] = process.argv.slice(2);
fs.mkdirSync(SHOT, { recursive: true });
const fails = [];
const ok = (c, m) => { console.log((c ? "✓ " : "✗ ") + m); if (!c) fails.push(m); };
const b64u = (b) => Buffer.from(b).toString("base64url");
const jwt = (claims, secret = RS) => {
  const h = b64u(JSON.stringify({ alg: "HS256", typ: "JWT" })), p = b64u(JSON.stringify(claims));
  return `${h}.${p}.${crypto.createHmac("sha256", secret).update(`${h}.${p}`).digest("base64url")}`;
};
const now = () => Math.floor(Date.now() / 1000);
async function hook(body, { secret = WH, ts = now(), sig } = {}) {
  const raw = JSON.stringify(body);
  const r = await fetch(BASE + "api/webhook.php", { method: "POST", headers: { "Content-Type": "application/json", "X-Averion-Event": "order.paid", "X-Averion-Timestamp": String(ts), "X-Averion-Signature": sig || "sha256=" + crypto.createHmac("sha256", secret).update(raw).digest("hex") }, body: raw });
  return r.status;
}
const order = (email, code, id) => ({ event: "order.paid", status: "active", email, name: "Uji", phone: "08", program_code: code, order_id: id, timestamp: now() });

(async () => {
  // ---- webhook ----
  ok((await hook(order("ani@uji.test", "BRIDEKIT", "A1"))) === 200, "webhook sah → 200");
  ok((await hook(order("ani@uji.test", "BRIDEKIT", "A1"))) === 200, "webhook sama dikirim ulang → tetap 200 (idempoten)");
  ok((await hook(order("ani@uji.test", "BRIDEKIT", "A2"), { secret: "salah" })) === 401, "tanda tangan salah → 401");
  ok((await hook(order("ani@uji.test", "BRIDEKIT", "A3"), { ts: now() - 600 })) === 401, "timestamp 10 menit lalu → 401");
  ok((await hook({ ...order("ani@uji.test", "BRIDEKIT", "A4"), email: "" })) === 400, "email kosong → 400");
  ok((await hook(order("ani@uji.test", "KITLAIN", "A5"))) === 404, "kode program tak dikenal → 404");
  ok((await hook(order("budi@uji.test", "TEMANUMMI_ALL", "B1"))) === 200, "webhook paket bundling → 200");

  const b = await chromium.launch();
  // ---- pola 1: token dari Sebarin ----
  const c1 = await b.newContext({ viewport: { width: 1280, height: 900 }, permissions: ["clipboard-read", "clipboard-write"] });
  const p = await c1.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
  let r = await p.goto(BASE + "bridekit/");
  ok(r.status() === 401 && /khusus pembeli/.test(await p.textContent("body")), "tanpa tiket → halaman 'khusus pembeli' (401)");
  await p.screenshot({ path: path.join(SHOT, "1-gerbang.png") });
  ok((await fetch(BASE + "bridekit/bonus.php?f=BrideKit-Daftar-Tamu.pdf")).status === 401, "bonus tanpa tiket → 401");
  const t1 = jwt({ sub: "citra@uji.test", name: "Citra", order_id: "C1", program_code: "BRIDEKIT", iat: now(), exp: now() + 900 });
  await p.goto(BASE + "api/login.php?token=" + t1);
  ok(/\/bridekit\/$/.test(p.url()), "token sah (webhook belum datang) → masuk Bride Kit, URL bersih tanpa token");
  ok(await p.evaluate(() => !!window.TU_SERVER && !!document.querySelector("main, #app, body")), "e-course tampil dengan TU_SERVER");
  const ck = (await c1.cookies()).find((x) => x.name === "tu_tiket");
  ok(ck && ck.httpOnly && Math.round((ck.expires - now()) / 86400) === 7, "cookie tiket HttpOnly, berlaku 7 hari");
  await p.goto(BASE + "api/login.php?token=" + t1);
  ok(/\/bridekit\/$/.test(p.url()), "token yang sama diklik lagi (tiket masih ada) → tetap masuk");
  const c0 = await b.newContext(); const q = await c0.newPage();
  r = await q.goto(BASE + "api/login.php?token=" + t1);
  ok(/sudah dipakai/.test(await q.textContent("body")), "token yang sama di perangkat lain → ditolak (sekali pakai)");
  r = await q.goto(BASE + "api/login.php?token=" + jwt({ sub: "citra@uji.test", program_code: "BRIDEKIT", iat: now() - 2000, exp: now() - 1000 }));
  ok(/tidak berlaku/.test(await q.textContent("body")), "token kedaluwarsa → ditolak");
  await q.goto(BASE + "api/login.php?token=" + jwt({ sub: "citra@uji.test", program_code: "BRIDEKIT", iat: now(), exp: now() + 900 }, "rahasia-palsu"));
  ok(/tidak berlaku/.test(await q.textContent("body")), "token dengan rahasia palsu → ditolak");

  // ---- bonus ----
  await p.goto(BASE + "bridekit/#bonus"); await p.waitForTimeout(500);
  const href = await p.getAttribute('.bonus-card a.btn[href*="bonus.php"]', "href");
  ok(!!href, "kartu bonus PDF berisi tombol unduh dari server");
  const pdf = await p.request.get(new URL(href, BASE).href);
  ok(pdf.status() === 200 && pdf.headers()["content-type"] === "application/pdf", "PDF bonus terunduh dengan tiket");
  ok((await p.request.get(BASE + "bridekit/bonus.php?f=../config.php")).status() === 404, "nama file aneh (../) ditolak");
  ok((await p.request.get(BASE + "bridekit/bonus.php?f=BrideKit-Doa-Doa-Pilihan.pdf")).status() === 404, "PDF DRAF tidak disajikan");
  await p.screenshot({ path: path.join(SHOT, "2-bonus.png") });

  // ---- kirim minibook ----
  await p.click("[data-share-book]");
  await p.fill("#sb-name", "Fajar"); await p.fill("#sb-pass", "kopi123"); await p.waitForTimeout(1500);
  ok(/✓/.test(await p.textContent("#sb-pass-hint")), "kata sandi diterima, server memberi izin tautan");
  await p.click("#sb-copy"); await p.waitForTimeout(200);
  const clip = await p.evaluate(() => navigator.clipboard.readText());
  const url = clip.split("\n").find((l) => l.includes("suami.php")) || "";
  ok(/suami\.php\?s=[\w-]+&untuk=Fajar&kunci=[\w-]+\.[\w-]+#cs-/.test(url), "tautan menuju suami.php dengan s= & kunci");
  await p.screenshot({ path: path.join(SHOT, "3-kirim.png") });
  const m = await (await b.newContext(devices["iPhone 13"])).newPage(); m.on("pageerror", (e) => errs.push(e.message));
  await m.goto(url); await m.waitForTimeout(500);
  ok(await m.evaluate(() => document.body.classList.contains("locked")), "calon suami (tanpa tiket) melihat layar kata sandi");
  await m.fill("#lk-pass", "kopi123"); await m.click("#lk-go"); await m.waitForTimeout(1500);
  ok(!(await m.evaluate(() => document.body.classList.contains("locked"))), "kata sandi benar membuka minibook");
  const srcKeys = await m.evaluate(() => Object.keys(window.BOOK_SOURCES));
  ok(srcKeys.length && srcKeys.every((k) => k.startsWith("cs-") || k === "disclaimer.md"), "halaman minibook TIDAK memuat bab Bride Kit");
  await m.screenshot({ path: path.join(SHOT, "4-minibook-hp.png") });
  await m.goto(url.split("#")[0] + "#bonus"); await m.waitForTimeout(500);
  const mh = await m.$$eval('a.btn[href*="suami.php"]', (as) => as.map((a) => a.getAttribute("href")));
  ok(mh.length >= 3, `bonus minibook terunduh lewat tautan calon suami (${mh.length} file)`);
  ok((await m.request.get(new URL(mh[0], url).href)).status() === 200, "PDF bonus minibook terunduh");
  const sid = new URL(url).searchParams.get("s");
  ok((await m.request.get(BASE + `bridekit/suami.php?s=${sid}&f=BrideKit-Lembar-Anggaran-Pernikahan.pdf`)).status() === 404, "PDF khusus Bride Kit tidak bisa diunduh lewat tautan calon suami");
  ok((await m.request.get(BASE + "bridekit/")).status() === 401, "calon suami tidak bisa membuka Bride Kit");
  ok(/tidak berlaku/.test(await (await m.request.get(url.replace(/s=[\w-]+/, "s=palsu"))).text()), "tautan dengan s= palsu ditolak");

  // ---- pola 2: link email ----
  const logf = path.join(DATA, "surat-uji.log");
  const c2 = await b.newContext(); const e = await c2.newPage();
  await e.goto(BASE + "bridekit/");
  await e.fill('input[name="email"]', "ani@uji.test"); await e.click('button[type="submit"]');
  ok(/Cek email/.test(await e.textContent("h1")), "minta link email → 'Cek email kamu'");
  const link = (fs.readFileSync(logf, "utf8").match(/http\S+masuk\.php\?t=[\w-]+/g) || []).pop();
  ok(!!link, "link masuk terkirim (log uji)");
  await e.goto(link);
  ok(/Masuk sebagai/.test(await e.textContent("h1")), "membuka link → konfirmasi (aman dari pemindai email)");
  await e.screenshot({ path: path.join(SHOT, "5-konfirmasi-email.png") });
  await Promise.all([e.waitForURL(/\/bridekit\/$/, { timeout: 5000 }).catch(() => {}), e.click('button[type="submit"]')]);
  console.log("  → " + e.url());
  ok(/\/bridekit\/$/.test(e.url()) && (await e.evaluate(() => !!window.TU_SERVER)), "konfirmasi → masuk Bride Kit");
  const e2 = await (await b.newContext()).newPage(); await e2.goto(link);
  ok(/tidak berlaku/.test(await e2.textContent("body")), "link email yang sama tidak bisa dipakai dua kali");
  const before = fs.readFileSync(logf, "utf8").length;
  const x = await (await b.newContext()).newPage(); await x.goto(BASE + "masuk.php");
  await x.fill('input[name="email"]', "bukanpembeli@uji.test"); await x.click('button[type="submit"]');
  ok(/Cek email/.test(await x.textContent("h1")) && fs.readFileSync(logf, "utf8").length === before, "email bukan pembeli: pesan sama, tapi tidak ada email terkirim");

  // ---- paket bundling & kit lain ----
  const tb = jwt({ sub: "budi@uji.test", program_code: "TEMANUMMI_ALL", order_id: "B1", iat: now(), exp: now() + 900 });
  const bp = await (await b.newContext()).newPage(); await bp.goto(BASE + "api/login.php?token=" + tb);
  ok(/\/bridekit\/$/.test(bp.url()), "pembeli bundling (baru 1 kit terunggah) → langsung Bride Kit");
  await bp.goto(BASE + "all/?daftar=1");
  ok(/Kit milikmu/.test(await bp.textContent("h1")) && /Mom To Be Kit · segera hadir/.test(await bp.textContent("body")), "halaman all/ menampilkan semua kit bundling");
  await bp.screenshot({ path: path.join(SHOT, "6-all.png") });
  await e.goto(BASE + "masuk.php?keluar=1"); await e.goto(BASE + "bridekit/");
  ok(/khusus pembeli/.test(await e.textContent("body")), "keluar → tiket terhapus");

  // ---- admin ----
  const ad = await (await b.newContext()).newPage(); await ad.goto(BASE + "admin.php");
  await ad.fill('input[name="key"]', "salah-salah-salah-1"); await ad.click("button");
  ok(/Admin Teman Ummi/.test(await ad.textContent("h1")) && !(await ad.$("text=Pemeriksaan")), "kunci admin salah ditolak");
  await ad.fill('input[name="key"]', "kunci-admin-uji-12345"); await ad.click("button");
  ok(!!(await ad.$("text=Pemeriksaan")), "kunci admin benar → halaman admin");
  await ad.fill('form[method="post"] input[name="email"]', "dewi@uji.test"); await ad.click('button[value="grant"]');
  ok(/ditambahkan/.test(await ad.textContent(".msg")), "admin menambah akses manual");
  await ad.screenshot({ path: path.join(SHOT, "7-admin.png"), fullPage: true });
  const logTxt = fs.readFileSync(path.join(DATA, "temanummi.sqlite")).toString("latin1");
  ok(!logTxt.includes(t1) && !logTxt.includes(t1.split(".")[2]), "token mentah tidak tersimpan di database");

  ok(!errs.length, "tidak ada error JavaScript" + (errs.length ? ": " + errs.join(" | ") : ""));
  await b.close();
  console.log(fails.length ? `GAGAL (${fails.length})` : "LULUS");
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
