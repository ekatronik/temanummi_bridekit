#!/usr/bin/env node
// Uji alur Kirim + kata sandi minibook dari ujung ke ujung.
// Pakai: node uji-kirim-kunci.js <dist/index.html> [folder-screenshot] [hash-awal]
// Butuh tombol [data-share-book] (tombol Kirim di bab / kartu minibook di halaman bonus).
const path = require("path"), fs = require("fs");
const { chromium, devices } = require("playwright");
const F = "file://" + path.resolve(process.argv[2] || "dist/index.html");
const out = path.resolve(process.argv[3] || "uji");
fs.mkdirSync(out, { recursive: true });
const startHash = process.argv[4] || "#bonus";
const PASS = "kopi123";
const fails = [], errs = [];
const ok = (cond, msg) => { console.log((cond ? "✓ " : "✗ ") + msg); if (!cond) fails.push(msg); };
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 1280, height: 900 }, permissions: ["clipboard-read", "clipboard-write"] });
  // lewati popup disclaimer kunjungan pertama (kit induk) supaya tidak menghalangi klik
  await c.addInitScript(() => { for (const k of Object.keys(window.BOOK_CONFIG || {})) {} try { const m = document.documentElement; } catch (e) {} });
  const p = await c.newPage(); p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(F); await p.evaluate(() => localStorage.setItem(window.BOOK_CONFIG.storageKey + "-disclaimer", "1"));
  await p.goto(F + startHash); await p.waitForTimeout(400);
  if (!(await p.$("[data-share-book]"))) { await p.goto(F + "#bonus"); await p.waitForTimeout(400); }
  await p.click("[data-share-book]");
  await p.fill("#sb-name", "Fajar");
  ok((await p.$$("#share-book-dialog .share-opt")).length === 4, "tepat 4 tombol kirim (WA, Telegram, Email, Salin)");
  await p.click("#sb-copy", { force: true }); await p.waitForTimeout(200);
  ok(/minimal 6/.test(await p.textContent("#toast")), "tombol tertahan sebelum kata sandi diisi");
  await p.fill("#sb-pass", "abc"); await p.waitForTimeout(100);
  ok(/Kurang 3 karakter/.test(await p.textContent("#sb-pass-hint")), "petunjuk 'Kurang N karakter lagi'");
  await p.fill("#sb-pass", PASS); await p.waitForTimeout(900);
  ok(/✓/.test(await p.textContent("#sb-pass-hint")), "kata sandi diterima, tautan terkunci");
  await p.screenshot({ path: path.join(out, "kirim.png") });
  await p.click("#sb-copy"); await p.waitForTimeout(200);
  const clip = await p.evaluate(() => navigator.clipboard.readText());
  const url = clip.split("\n").find((l) => l.includes("?baca=")) || "";
  ok(/&kunci=[\w-]+\.[\w-]+/.test(url) && !url.includes(PASS), "tautan membawa kunci, bukan kata sandi");
  ok(/Fajar/.test(clip), "pesan menyapa nama penerima");
  const m = await (await b.newContext(devices["iPhone 13"])).newPage(); m.on("pageerror", (e) => errs.push(e.message));
  await m.goto(url); await m.waitForTimeout(500);
  ok(await m.evaluate(() => document.body.classList.contains("locked")), "penerima melihat layar kunci");
  await m.screenshot({ path: path.join(out, "kunci-hp.png") });
  await m.fill("#lk-pass", "salah1"); await m.click("#lk-go"); await m.waitForTimeout(1200);
  ok(/belum cocok/.test(await m.textContent("#lk-err")), "kata sandi salah ditolak");
  await m.fill("#lk-pass", PASS); await m.click("#lk-go"); await m.waitForTimeout(1200);
  ok(!(await m.evaluate(() => document.body.classList.contains("locked"))), "kata sandi benar membuka buku");
  await m.reload(); await m.waitForTimeout(600);
  ok(!(await m.evaluate(() => document.body.classList.contains("locked"))), "tetap terbuka setelah reload");
  await m.screenshot({ path: path.join(out, "terbuka-hp.png") });
  const n = await (await b.newContext()).newPage();
  await n.goto(url.replace(/&kunci=[^#&]*/, "")); await n.waitForTimeout(400);
  ok(await n.evaluate(() => document.body.classList.contains("locked") && !document.querySelector("#lk-bad").hidden), "tautan tanpa kunci ditolak");
  ok(!errs.length, "tidak ada error JavaScript" + (errs.length ? ": " + errs.join(" | ") : ""));
  await b.close();
  console.log(fails.length ? `GAGAL (${fails.length})` : "LULUS");
  process.exit(fails.length ? 1 : 0);
})();
