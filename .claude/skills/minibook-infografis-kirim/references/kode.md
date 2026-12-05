# Kode acuan — minibook + infografis + kirim

Disalin dari repo `ekatronik/temanummi_bridekit` (Bride Kit + minibook "Untuk Calon Suami", commit `33c3108`).
Ganti `suami` → id buku baru, "Bang" → sapaan penerima, "calon suami/istri" → penerima/pengirim.
Bila repo kit induk sudah punya bagian ini (mis. mesin disalin dari Bride Kit terbaru), cukup sesuaikan teksnya.

## 1. config.js — buku & bab
```js
    { title: "Saling Mengenal Lebih Dalam", chapters: ["bab-3", "bab-4", "bab-5"] },
    { title: "Urusan Teknis Pernikahan", chapters: ["bab-6", "bab-7", "bab-8", "bab-9"] },
    { title: "Hari H", chapters: ["bab-10"] },
    { title: "Setelah Akad", chapters: ["bab-11"] },
    { title: "Untuk Calon Suami", book: "suami", chapters: ["cs-pembuka", "cs-1", "cs-2", "cs-3", "cs-4", "cs-5", "cs-6", "cs-penutup"] },
  ],
  // Minibook bonus. Bab dengan `book: "suami"` tampil di kotak minibook di sidebar,
  // dan bisa dibuka sendiri oleh calon suami lewat tautan ...?baca=suami (tanpa bab Bride Kit).
  books: {
    suami: {
      title: "Untuk Calon Suami",
      subtitle: "Minibook Teman Ummi",
      kind: "Minibook",
      mark: "✦",
      tagline: "Bekal singkat untuk laki-laki yang sebentar lagi menjadi imam.",
      bonusIntro: "Alat kecil dari Ummi untuk menemani persiapanmu, Bang. Klik tombolnya untuk membuka, lalu centang “Sudah kuambil”.",
      bonusFoot: "Bonus ini hadiah dari calon istrimu, Bang. Mohon tidak disebarluaskan, ya. 🤍",
      shareText: "{Bang}, ini buku kecil dari Ummi untukmu. Baca pelan-pelan, ya. 🤍",
    },
  },
    // bab:
      id: "cs-1", file: "cs-1.md", book: "suami", num: 1, prefix: "Bagian", 
      navTitle: "Niat dan kesiapan", checklists: [
        { heading: "Cemas yang wajar menjelang akad", kind: "self", hint: "Cek diri: centang yang sedang Abang rasakan." },
        { heading: "Tugas Abang", hint: "Centang yang sudah Abang kerjakan." },
      ],
    },
    {
```

## 2. app.js — mode buku, cakupan, bonus, init
```js
  /* Minibook (mis. "Untuk Calon Suami") ikut di file yang sama, ditandai `book` di config.
     Dibuka dengan ?baca=suami → mode baca minibook: hanya bab minibook yang tampil, tema warnanya sendiri. */
  const BOOKS = CFG.books || {};
  const MODE = (() => {
    // window.BOOK_FORCE_MODE: untuk berkas pratinjau mode minibook (mis. di penampil yang membuang ?query)
    try { const q = window.BOOK_FORCE_MODE || new URLSearchParams(location.search).get("baca"); return q && BOOKS[q] ? q : ""; } catch (e) { return ""; }
  })();
  const inScope = (c) => (MODE ? c.book === MODE : !c.book);
  const scoped = readable.filter(inScope);
  const PARTS = [];
  { const cnt = {}; (CFG.parts || []).forEach((pt) => { const k = pt.book || ""; cnt[k] = (cnt[k] || 0) + 1; PARTS.push({ ...pt, n: cnt[k] }); }); }
  const partOf = (c) => c && PARTS.find((pt) => pt.chapters.includes(c.id));
  const partName = (pt) => (pt.book ? `${(BOOKS[pt.book] || {}).kind || "Minibook"} · ${pt.title}` : `Bagian ${pt.n} · ${pt.title}`);
  // Dalam mode minibook hanya bonus milik buku itu, plus bonus Bride Kit yang ditandai `alsoFor: ["suami"]`.
  const bonusItems = () => (MODE ? BONUS.items.filter((b) => b.book === MODE || (b.alsoFor || []).includes(MODE)) : BONUS.items);
// ... di route(): document.body.dataset.book = MODE; simpan store.data["last_" + MODE]
  const nick = () => (MODE ? "" : (profile().nick || "").trim());
  const dik = () => (nick() ? `Dik ${nick()}` : "Dik");
  // nama calon suami di mode minibook: dari tautan (&untuk=…), lalu diingat di perangkatnya
  const guest = () => (MODE ? (store.data["guest_" + MODE] || "").trim() : "");
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// ... init:
  /* ---------- init ---------- */
  store.load(); // muat dulu sebelum menyimpan apa pun (mis. nama dari tautan), supaya data lama tidak tertimpa
  if (MODE) {
    const bk = BOOKS[MODE];
    document.body.classList.add("mode-" + MODE);
    document.body.dataset.book = MODE;
    $("#brand-title").textContent = bk.title;
    $("#brand-sub").textContent = bk.subtitle;
    try {
      const u = cleanName(new URLSearchParams(location.search).get("untuk"));
      if (u) { store.data["guest_" + MODE] = u; store.save(); }
    } catch (e) {}
    $("#brand-tag").textContent = (guest() ? `Untuk Bang ${guest()}. ` : "") + (bk.tagline || "");
    const mark = $(".brand-mark"); if (mark) mark.textContent = bk.mark || "✦";
  } else {
    $("#brand-title").textContent = CFG.title;
    $("#brand-sub").textContent = CFG.subtitle;
    $("#brand-tag").textContent = CFG.tagline;
  }
  updateMarksCount();
  updateProfileChip();
  unlockBook().then(() => checkIncomingLink()).finally(() => {
    window.addEventListener("hashchange", async () => {
      if (await checkIncomingLink()) return;
      route();
    });
    route();
  });
```

## 3. Pop-up Kirim (index.html + app.js)
```html
<dialog id="share-book-dialog" aria-label="Kirim minibook ke calon suami">
  <h3 id="sb-title">Kirim minibook</h3>
  <p class="muted">Ummi akan menyapanya dengan namanya di dalam buku, mis. “Bang Fajar”.</p>
  <label class="field">Nama panggilan calon suami
    <input type="text" id="sb-name" maxlength="24" placeholder="mis. Fajar" autocomplete="off" enterkeyhint="done">
  </label>
  <label class="field"><span>Kata sandi untuk membuka <small class="pass-min">minimal 6 karakter</small></span>
    <span class="pass-row"><input type="password" id="sb-pass" maxlength="40" minlength="6" placeholder="minimal 6 karakter" autocomplete="new-password" enterkeyhint="done"><button type="button" class="pass-eye" id="sb-pass-eye">Lihat</button></span>
  </label>
  <p class="pf-hint" id="sb-pass-hint"></p>
  <label class="field">Pesan
    <textarea id="sb-msg" rows="3"></textarea>
  </label>
  <p class="sb-link-row"><span class="sb-link" id="sb-link"></span><button class="linkish-muted" id="sb-reset" type="button">Kembalikan pesan awal</button></p>
  <div class="share-grid">
    <a class="share-opt wa" id="sb-wa" target="_blank" rel="noopener"><svg class="so-ic" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="#25D366"/><g transform="translate(8 8)"><path fill="#fff" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></g></svg>WhatsApp</a>
    <a class="share-opt tg" id="sb-tg" target="_blank" rel="noopener"><svg class="so-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#fff"/><path fill="#26A5E4" d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>Telegram</a>
    <a class="share-opt mail" id="sb-mail"><svg class="so-ic" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="#EA8A3B"/><rect x="10" y="13" width="20" height="14" rx="2.5" fill="none" stroke="#fff" stroke-width="2"/><path d="m11 14.5 9 7 9-7" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>Email</a>
    <button class="share-opt copy" id="sb-copy" type="button"><svg class="so-ic" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="#5B6B78"/><g fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M18.5 21.5a4 4 0 0 0 5.66 0l3.3-3.3a4 4 0 0 0-5.66-5.66l-1.2 1.2"/><path d="M21.5 18.5a4 4 0 0 0-5.66 0l-3.3 3.3a4 4 0 0 0 5.66 5.66l1.2-1.2"/></g></svg>Salin</button>
  </div>
  <p class="muted small-note">🔒 Tautan hanya berisi nama panggilan dan kunci yang tersandi, bukan kata sandinya. Centang dan jawabanmu tidak ikut terkirim.</p>
  <div class="dlg-actions"><button class="btn ghost" data-close type="button">Tutup</button></div>
```
```js
  /* ---------- kirim minibook ke calon suami: pop-up WA / Telegram / Email / Salin ---------- */
  // Nama calon suami ikut di tautan (&untuk=Fajar) supaya di minibook Ummi menyapa "Bang Fajar".
  const cleanName = (t) => String(t || "").replace(/[^\p{L}\p{M} .'-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 24);
  /* Kata sandi minibook: tautan hanya membawa "kunci" = garam + hash PBKDF2 dari kata sandi
     (kata sandinya sendiri tidak pernah ikut di tautan). Penerima harus mengetik kata sandi yang sama. */
  const KDF_ITER = 120000;
  const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
  const cryptoOk = () => !!(window.crypto && crypto.subtle && window.TextEncoder);
  async function kdf(pass, salt) {
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: KDF_ITER }, key, 128);
    return b64u(bits);
  }
  async function makeKunci(pass) {
    const salt = crypto.getRandomValues(new Uint8Array(9));
    return `${b64u(salt)}.${await kdf(pass, salt)}`;
  }
  async function checkKunci(pass, kunci) {
    const [s, h] = String(kunci || "").split(".");
    if (!s || !h) return false;
    try { return (await kdf(pass, unb64u(s))) === h; } catch (e) { return false; }
  }
  const PASS_MIN = 6;

  function bookLink(book, name, kunci) {
    const base = location.href.split(/[?#]/)[0];
    const first = chapters.find((c) => c.book === book);
    const n = cleanName(name);
    return `${base}?baca=${encodeURIComponent(book)}${n ? "&untuk=" + encodeURIComponent(n) : ""}${kunci ? "&kunci=" + kunci : ""}${first ? "#" + first.id : ""}`;
  }
  const shareMsg = (book, name) => {
    const n = cleanName(name);
    return (BOOKS[book].shareText || "{Bang}, ini buku kecil dari Ummi untukmu.").replace("{Bang}", n ? `Bang ${n}` : "Bang");
  };
  let shareState = null;
  function updateShare() {
    const { book } = shareState;
    const name = $("#sb-name").value;
    if (!shareState.edited) $("#sb-msg").value = shareMsg(book, name);
    const ready = !!shareState.kunci;
    document.querySelectorAll("#share-book-dialog .share-opt").forEach((b) => {
      b.classList.toggle("off", !ready);
      b.setAttribute("aria-disabled", ready ? "false" : "true");
    });
    const url = bookLink(book, name, shareState.kunci);
    const msg = $("#sb-msg").value.trim();
    const full = `${msg}\n${url}`.trim();
    $("#sb-link").textContent = url;
    $("#sb-wa").href = "https://wa.me/?text=" + encodeURIComponent(full);
    $("#sb-tg").href = "https://t.me/share/url?url=" + encodeURIComponent(url) + "&text=" + encodeURIComponent(msg);
    $("#sb-mail").href = "mailto:?subject=" + encodeURIComponent(`${BOOKS[book].title} — dari Ummi`) + "&body=" + encodeURIComponent(full);
    shareState.full = full;
  }
  function openShare(book) {
    if (!BOOKS[book]) return;
    shareState = { book, edited: false, kunci: "" };
    $("#sb-title").textContent = `Kirim “${BOOKS[book].title}”`;
    $("#sb-name").value = profile().partner || "";
    $("#sb-pass").value = "";
    $("#sb-pass-hint").textContent = cryptoOk() ? `Minimal ${PASS_MIN} karakter. Huruf besar dan kecil dibedakan.` : "Kata sandi butuh halaman yang dibuka lewat https.";
    $("#sb-pass-hint").classList.remove("ok");
    updateShare();
    openDialog($("#share-book-dialog"));
  }
  function saveShareName() {
    const n = cleanName($("#sb-name").value);
    if ((profile().partner || "") !== n) { profile().partner = n; store.save(); }
  }
  $("#sb-name").addEventListener("input", updateShare);
  let passTimer = 0, passSeq = 0;
  $("#sb-pass").addEventListener("input", () => {
    shareState.kunci = "";
    updateShare();
    clearTimeout(passTimer);
    const pass = $("#sb-pass").value.trim();
    const hint = $("#sb-pass-hint");
    hint.classList.remove("ok");
    if (pass.length < PASS_MIN || !cryptoOk()) {
      hint.textContent = !cryptoOk() ? "Kata sandi butuh halaman yang dibuka lewat https."
        : pass.length ? `Kurang ${PASS_MIN - pass.length} karakter lagi (minimal ${PASS_MIN}).`
        : `Minimal ${PASS_MIN} karakter. Huruf besar dan kecil dibedakan.`;
      return;
    }
    const seq = ++passSeq;
    passTimer = setTimeout(async () => {
      const k = await makeKunci(pass);
      if (seq !== passSeq) return;
      shareState.kunci = k;
      hint.textContent = "✓ Tautan terkunci. Beri tahu kata sandinya langsung, jangan di pesan yang sama.";
      hint.classList.add("ok");
      updateShare();
    }, 250);
  });
  $("#sb-pass-eye").addEventListener("click", () => {
    const i = $("#sb-pass"); const show = i.type === "password";
    i.type = show ? "text" : "password";
    $("#sb-pass-eye").textContent = show ? "Sembunyikan" : "Lihat";
  });
  // tombol kirim belum aktif sebelum kata sandi diisi
  document.querySelector("#share-book-dialog").addEventListener("click", (e) => {
    const b = e.target.closest(".share-opt.off");
    if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation();
    toast(`Isi kata sandi dulu (minimal ${PASS_MIN} karakter), ya.`);
    $("#sb-pass").focus();
  }, true);
  $("#sb-name").addEventListener("change", saveShareName);
  $("#sb-msg").addEventListener("input", () => { shareState.edited = true; updateShare(); });
  $("#sb-reset").addEventListener("click", () => { shareState.edited = false; updateShare(); });
  ["#sb-wa", "#sb-tg", "#sb-mail"].forEach((id) => $(id).addEventListener("click", saveShareName));
  $("#sb-copy").addEventListener("click", async () => {
    saveShareName();
    try { await navigator.clipboard.writeText(shareState.full); toast("Pesan & tautan disalin. Tempel di chat untuk calon suamimu. 🤍"); }
    catch (e) { window.prompt("Salin pesan ini untuk calon suamimu:", shareState.full); }
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-share-book]");
    if (b) { e.preventDefault(); openShare(b.dataset.shareBook); }
  });

  /* ---------- bonus ---------- */
```

## 4. Layar kunci + zoom infografis
```html
<div id="book-lock" hidden>
  <div class="lk-card">
    <div class="lk-mark" aria-hidden="true">🔒</div>
    <p class="lk-kicker">Minibook Teman Ummi</p>
    <h1 id="lk-title">Untuk Calon Suami</h1>
    <p class="lk-hello" id="lk-hello"></p>
    <form id="lk-form" autocomplete="off">
      <p class="lk-text">Buku kecil ini dikunci oleh calon istrimu. Masukkan kata sandi yang ia berikan.</p>
      <label class="field">Kata sandi
        <span class="pass-row"><input type="password" id="lk-pass" maxlength="40" autocomplete="current-password" enterkeyhint="go"><button type="button" class="pass-eye" id="lk-eye">Lihat</button></span>
      </label>
      <p class="lk-err" id="lk-err" role="alert"></p>
      <button class="btn" id="lk-go" type="submit">Buka minibook</button>
      <p class="muted small-note">Cukup sekali. Setelah terbuka, perangkat ini akan mengingatnya.</p>
    </form>
    <p class="lk-text" id="lk-bad" hidden>Tautan ini tidak lengkap. Minta calon istrimu mengirim ulang tautannya dari halaman Bride Kit, ya.</p>
  </div>
</div>
<div id="app">
<dialog id="zoom-dialog" aria-label="Infografis diperbesar">
  <button class="zoom-close" data-close aria-label="Tutup">✕</button>
  <div class="zoom-body" id="zoom-body"></div>
  <p class="zoom-hint">Geser untuk melihat semuanya. Putar HP agar lebih lega.</p>
</dialog>
```
```js
  /* ---------- kunci minibook: calon suami memasukkan kata sandi dari calon istri ---------- */
  function unlockBook() {
    if (!MODE) return Promise.resolve();
    let kunci = window.BOOK_FORCE_KUNCI || "";
    try { kunci = kunci || new URLSearchParams(location.search).get("kunci") || ""; } catch (e) {}
    const memo = "unlock_" + MODE;
    if (!kunci && window.BOOK_FORCE_MODE) return Promise.resolve(); // berkas pratinjau tanpa kunci
    if (kunci && store.data[memo] === kunci) return Promise.resolve(); // sudah pernah dibuka di perangkat ini
    const bk = BOOKS[MODE];
    const lock = $("#book-lock");
    document.body.classList.add("locked");
    lock.hidden = false;
    $("#lk-title").textContent = bk.title;
    $("#lk-hello").textContent = guest() ? `Assalamu'alaikum, Bang ${guest()}.` : "Assalamu'alaikum, Bang.";
    const bad = !kunci || !/^[\w-]+\.[\w-]+$/.test(kunci);
    $("#lk-form").hidden = bad;
    $("#lk-bad").hidden = !bad;
    if (bad) return new Promise(() => {}); // tautan rusak: tetap terkunci
    if (!cryptoOk()) { $("#lk-err").textContent = "Buka tautan ini di browser utama (Chrome/Safari) lewat https."; }
    setTimeout(() => $("#lk-pass").focus(), 50);
    return new Promise((resolve) => {
      let tries = 0;
      $("#lk-eye").addEventListener("click", () => {
        const i = $("#lk-pass"); const show = i.type === "password";
        i.type = show ? "text" : "password";
        $("#lk-eye").textContent = show ? "Sembunyikan" : "Lihat";
      });
      $("#lk-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = $("#lk-go"), err = $("#lk-err");
        const pass = $("#lk-pass").value.trim();
        if (!pass) { err.textContent = "Ketik kata sandinya dulu, Bang."; return; }
        btn.disabled = true; err.textContent = "Memeriksa…";
        const ok = cryptoOk() && (await checkKunci(pass, kunci));
        if (!ok) {
          tries++;
          await new Promise((r) => setTimeout(r, Math.min(4000, 400 * tries))); // perlambat tebakan beruntun
          btn.disabled = false;
          err.textContent = tries >= 3 ? "Kata sandi belum cocok. Tanyakan lagi kepada calon istrimu, ya. Huruf besar dan kecil dibedakan." : "Kata sandi belum cocok. Coba lagi.";
          $("#lk-pass").select();
          return;
        }
        store.data[memo] = kunci;
        store.save();
        lock.hidden = true;
        document.body.classList.remove("locked");
        resolve();
      });
    });
  }

  /* ---------- infografis: ketuk untuk memperbesar ---------- */
  document.addEventListener("click", (e) => {
    const f = e.target.closest("figure.info");
    if (!f || !f.querySelector("svg")) return;
    $("#zoom-body").innerHTML = f.querySelector("svg").outerHTML;
    openDialog($("#zoom-dialog"));
  });
  $("#zoom-dialog").addEventListener("click", (e) => { if (e.target.id === "zoom-dialog") closeDialog(e.target); });
```

## 5. Kartu minibook di halaman bonus
```js
  function minibookCard(b) {
    const first = chapters.find((c) => c.book === b.book);
    const share = MODE ? "" : `<button class="btn small ghost" data-share-book="${esc(b.book)}">Kirim ke calon suami</button>`;
    return `<div class="bonus-card minibook" data-cat="${esc(b.category || "")}">
      <div class="bc-icon" aria-hidden="true">📘</div>
      <div class="bc-body">
        <div class="bc-tags"><span class="bc-cat">${esc(b.category || "Minibook")}</span></div>
        <h3>${esc(b.title)}</h3>
        ${b.desc ? `<p>${esc(b.desc)}</p>` : ""}
        <div class="bc-actions">
          ${first ? `<a class="btn small" href="#${first.id}">Buka minibook</a>` : ""}${share}
        </div>
      </div></div>`;
  }
```

## 6. CSS
Ambil dari `src/style.css` blok-blok berikut (cari komentarnya): tema `body[data-book="suami"]`,
`#book-nav`, pop-up share (`.share-grid`, `.share-opt`, `.share-opt.off`, `.pass-row`, `.pass-eye`, `.pass-min`),
`#book-lock`/`.lk-*`, `ol.flow`/`.fl-*`, `figure.info`/`figure.spot`, `#zoom-dialog`.

## 7. infographics.js — kerangka
```js
/* Infografis & ikon langkah — minibook "Untuk Calon Suami" · Teman Ummi.
 * INFO.render(nama) → SVG selebar kolom (dipasang lewat `spots` di content/tata-letak.js, kolom `info`).
 * INFO.icon(nama)   → ikon 64×64 untuk alur langkah (kolom `flows` di tata-letak.js).
 * Semua angka & label diambil dari naskah (content/cs-*.md); bila naskah berubah, sesuaikan di sini.
 * Palet "Biru Dongker & Pasir", sama dengan tema minibook di style.css.
 */
(function () {
  "use strict";
  const INK = "#27313a", SOFT = "#56636e", MUTE = "#87939c";
  const N = "#dde8f0", ND = "#3f6e8c", NDD = "#2c4f68";
  const SA = "#f3e9d7", SAD = "#b98c4c";
  const SG = "#e1ece3", SGD = "#5b8a68";
  const RS = "#f7ded8", RED = "#b5533c";
  const YS = "#fbefc8", YD = "#d4a02a";
  const W = "#ffffff", BG = "#f6f8f9", SKIN = "#f1d2b8";
  const L = `stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"`;
  const LN = `${L} fill="none"`;
  const SANS = `font-family="Plus Jakarta Sans, system-ui, sans-serif"`;
  const SERIF = `font-family="Fraunces, Georgia, serif"`;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  /* ---------- helper ---------- */
  // teks; opsi: size, w (weight), fill, anchor, serif, italic
  const T = (x, y, s, o = {}) =>
    `<text x="${x}" y="${y}" ${o.serif ? SERIF : SANS} font-size="${o.size || 13}" font-weight="${o.w || 600}" fill="${o.fill || INK}" text-anchor="${o.anchor || "middle"}"${o.italic ? ' font-style="italic"' : ""}>${esc(s)}</text>`;
  const TL = (x, y, lines, o = {}) => lines.map((l, i) => T(x, y + i * (o.lh || (o.size || 13) * 1.3), l, o)).join("");
  function wrap(s, n) {
    const out = [""];
    s.split(" ").forEach((w) => {
      if ((out[out.length - 1] + " " + w).trim().length > n && out[out.length - 1]) out.push(w);
      else out[out.length - 1] = (out[out.length - 1] + " " + w).trim();
    });
    return out;
  }
  const svg = (w, h, body, label) =>
    `<svg class="ig" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label || "")}">${body}</svg>`;
  const card = (x, y, w, h, fill = W, stroke = "#e1e7eb", r = 16) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
  const arrow = (x1, y1, x2, y2, c = MUTE, sw = 2.4) => {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 8;
    return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"/>
      <path d="M${x2} ${y2} l${(-h * Math.cos(a - .5)).toFixed(1)} ${(-h * Math.sin(a - .5)).toFixed(1)} M${x2} ${y2} l${(-h * Math.cos(a + .5)).toFixed(1)} ${(-h * Math.sin(a + .5)).toFixed(1)}" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"/>`;
  };
  const check = (x, y, c = SGD, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - 5} ${y} l3.5 3.5 l6.5 -7" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const cross = (x, y, c = RED, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - 4.5} ${y - 4.5} l9 9 M${x + 4.5} ${y - 4.5} l-9 9" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`;
  const badge = (x, y, n, fill = ND, r = 14) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>${T(x, y + 5, String(n), { size: 14, fill: "#fff", w: 700, serif: true })}`;
  const heart = (x, y, s = 1, fill = RED) =>
    `<path d="M${x} ${y + 6 * s} l${-8 * s} ${-8 * s} a${5 * s} ${5 * s} 0 0 1 ${8 * s} ${-7 * s} a${5 * s} ${5 * s} 0 0 1 ${8 * s} ${7 * s}z" fill="${fill}"/>`;
  const head = (x, y, r = 10, fill = SKIN) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${L} stroke-width="2"/>`;
  const person = (x, y, s = 1, shirt = N) =>
    `<g transform="translate(${x} ${y}) scale(${s})">${head(0, -18, 9)}<path d="M-15 16 q1 -22 15 -24 q14 2 15 24z" fill="${shirt}" ${L} stroke-width="2"/></g>`;
  // ikon 64×64 ditempel di dalam infografis
  const place = (name, x, y, size = 48) => (IB[name] ? `<g transform="translate(${x - size / 2} ${y - size / 2}) scale(${size / 64})">${IB[name]()}</g>` : "");
  // titik y pada kurva bezier kubik untuk x tertentu (dipakai untuk menaruh titik di jalan)
  function bezY(segs, x) {
    for (const [p0, p1, p2, p3] of segs) {
      if (x < p0[0] || x > p3[0]) continue;
      let lo = 0, hi = 1;
      const at = (t, i) => (1 - t) ** 3 * p0[i] + 3 * (1 - t) ** 2 * t * p1[i] + 3 * (1 - t) * t * t * p2[i] + t ** 3 * p3[i];
      for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (at(m, 0) < x) lo = m; else hi = m; }
      return at(lo, 1);
    }
    return 0;
  }
  const title = (s, y = 30) => T(340, y, s, { size: 17, serif: true, w: 600 });

  /* =====================================================================
     ISI IKON (kotak 64×64) — dipakai di alur langkah dan di dalam infografis
     ===================================================================== */
  const IB = {
    shield: () => `<path d="M32 7 l21 8 v14 q0 19 -21 28 q-21 -9 -21 -28 v-14z" fill="${N}" ${L}/><path d="M23 32 l7 7 l12 -13" ${LN} stroke="${NDD}" stroke-width="3"/>`,
    carry: () => `<rect x="17" y="12" width="30" height="22" rx="4" fill="${SA}" ${L}/><path d="M17 20 h30" ${LN} stroke-width="1.8"/><path d="M8 44 q8 -8 18 -6 l8 2 M56 44 q-8 -8 -18 -6 l-8 2" ${LN}/><path d="M8 44 v10 M56 44 v10" ${LN}/>`,
    house: () => `<rect x="14" y="30" width="36" height="24" fill="${W}" ${L}/><path d="M8 32 l24 -20 l24 20z" fill="${ND}" ${L}/><rect x="28" y="40" width="9" height="14" fill="${SA}" ${L} stroke-width="1.8"/>`,
    moon: () => `<path d="M38 10 a22 22 0 1 0 16 34 a17 17 0 1 1 -16 -34z" fill="${YS}" ${L}/><path d="M18 18 l2 4 l4 1 l-4 2 l-2 4 l-2 -4 l-4 -2 l4 -1z" fill="${YD}"/>`,
    coins: () => `<ellipse cx="32" cy="46" rx="18" ry="6" fill="${SA}" ${L}/><path d="M14 46 v-8 M50 46 v-8" ${LN}/><ellipse cx="32" cy="38" rx="18" ry="6" fill="${SA}" ${L}/><path d="M14 38 v-8 M50 38 v-8" ${LN}/><ellipse cx="32" cy="30" rx="18" ry="6" fill="${YS}" ${L}/>`,
  // ... IB = { ikon 64×64 }, G = { infografis } ...
      ${T(60, 58, "jeda sesuai janji", { size: 11.5, w: 600, fill: SGD, anchor: "start" })}
      ${TL(340, 164, ["Rasulullah ﷺ melarang mendiamkan saudara lebih dari tiga hari.", "Terhadap istri yang tidur di sebelahmu, mestinya jauh lebih cepat."], { size: 12.5, w: 600, fill: SOFT, lh: 18 })}`,
      "Jangan mendiamkan lebih dari tiga hari"),
  };

  window.INFO = {
    render: (name) => (F[name] ? F[name]() : ""),
    icon: (name) => (ICONS[name] ? ICONS[name]() : ""),
    names: Object.keys(F),
    icons: Object.keys(ICONS),
  };
})();
```
