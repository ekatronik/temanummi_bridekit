/* Teman Ummi · e-course (Mom To Be Kit)
 * Semua jawaban & centang disimpan di localStorage browser pengguna.
 */
(function () {
  "use strict";

  const CFG = window.BOOK_CONFIG;
  const SOURCES = window.BOOK_SOURCES || {};
  const BONUS = window.BOOK_BONUS || { items: [], categories: [] };
  const BONUS_ICONS = { canva: "🎨", video: "🎬", foto: "📸", pdf: "📄", link: "🔗", kupon: "🎟️" };
  // window.TU_SERVER disisipkan oleh server Teman Ummi bila halaman dibuka lewat temanummi.my.id
  const SRV = window.TU_SERVER || null;
  const bonusUrl = (b) => safeUrl(b.url) || (SRV && SRV.bonus && b.file ? SRV.bonus + encodeURIComponent(b.file) : "");
  const isReady = (b) => !!(bonusUrl(b) || (b.code && b.code.trim()) || b.read || b.tool);
  const BONUS_BTN = { canva: "Buka di Canva", video: "Lihat video", foto: "Lihat koleksi", pdf: "Unduh", link: "Buka" };
  const safeUrl = (u) => (u && !/^\s*(javascript|data|vbscript):/i.test(u) ? u.trim() : "");
  const bonusByPlaceholder = new Map(
    BONUS.items.filter((b) => b.placeholder).map((b) => [b.placeholder.toLowerCase(), b])
  );
  function bonusLink(b) {
    const url = bonusUrl(b);
    return url
      ? `<a class="bonus-link" href="${esc(url)}" target="_blank" rel="noopener">🎁 ${esc(b.title)} ↗</a>`
      : `<a class="bonus-link pending" href="#bonus">🎁 ${esc(b.title)} · segera tersedia</a>`;
  }

  /* ---------- util ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const slug = (s) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  // {{i: keterangan}} di naskah → ikon info yang memunculkan keterangan saat diklik
  const TIP_RE = /\s*\{\{i:\s*([\s\S]+?)\}\}/g;
  const tipBtn = (t) =>
    `<button type="button" class="info-tip" aria-label="Info tambahan" aria-expanded="false" data-tip="${t.trim()}">i</button>`;
  const inline = (s) =>
    inlineBase(s.replace(TIP_RE, (m, t) => `\u0001${t.replace(/\[/g, "\u0002")}\u0003`))
      .replace(/\[([^\]]+)\]/g, (m, k) => {
        const b = bonusByPlaceholder.get(k.trim().toLowerCase());
        return b ? bonusLink(b) : m;
      })
      .replace(/\u0001([\s\S]*?)\u0003/g, (m, t) => "\u00a0" + tipBtn(t.replace(/\u0002/g, "[")));
  const inlineBase = (s) =>
    esc(s.replace(/\\([\[\]])/g, "$1"))
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (m, t, u) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, "$1<em>$2</em>");
  const plain = (s) => s.replace(TIP_RE, "").replace(/\[([^\]]+)\]\(https?:[^)]*\)/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1");
  const HON = CFG.honorific || "Bun"; // sapaan pembaca di naskah, mis. "Bun"
  const HON_RE = new RegExp(`\\b${HON}\\b`);

  /* ---------- storage ---------- */
  /* Versi data. Bila suatu saat nomor bab bergeser, naikkan DATA_VERSION dan tambahkan aturan di migrateData
     (lihat riwayat repo Bride Kit untuk contohnya). */
  const DATA_VERSION = 1;
  function migrateData(d) {
    if (d && !d.v) d.v = DATA_VERSION;
    return d;
  }

  const store = {
    data: { v: DATA_VERSION, checks: {}, answers: {}, read: {}, last: null },
    load() {
      try {
        const raw = localStorage.getItem(CFG.storageKey);
        if (raw) Object.assign(this.data, migrateData(JSON.parse(raw)));
      } catch (e) {
        console.warn("Gagal membaca data tersimpan", e);
      }
    },
    save() {
      try {
        localStorage.setItem(CFG.storageKey, JSON.stringify(this.data));
        flashSaved();
      } catch (e) {
        toast("Tidak bisa menyimpan. Pastikan browser tidak dalam mode privat.");
      }
    },
  };

  /* ---------- markdown -> blocks ---------- */
  function parseBlocks(md) {
    const lines = md.replace(/\r/g, "").split("\n");
    const blocks = [];
    let i = 0;
    let title = "";
    let part = "";
    while (i < lines.length) {
      const line = lines[i];
      const t = line.trim();
      if (!t) { i++; continue; }
      if (/^# /.test(t)) { title = t.slice(2).trim(); i++; continue; }
      let pm;
      if ((pm = t.match(/^\*(?:[^*—]+[—-]\s*)?(Bagian \d+[^*]*)\*$/))) { part = pm[1].trim(); i++; continue; }
      if (t.startsWith(`*${CFG.title}`) || Object.values(CFG.books || {}).some((b) => t.startsWith(`*${b.title}`))) { i++; continue; } // baris meta draf
      if (/^[A-Z][a-z]{2} \d{1,2}, \d{4}\s*·/.test(t)) { i++; continue; } // tanggal draf
      let m;
      if ((m = t.match(/^(#{2,4}) (.*)$/))) {
        blocks.push({ type: "h", level: m[1].length, text: m[2].trim() });
        i++; continue;
      }
      if (/^---+$/.test(t)) { blocks.push({ type: "hr" }); i++; continue; }
      if (t.startsWith("|")) {
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          const r = lines[i].trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
          if (!r.every((c) => /^:?-+:?$/.test(c))) rows.push(r);
          i++;
        }
        blocks.push({ type: "table", rows });
        continue;
      }
      if (t.startsWith(">")) {
        const parts = [];
        while (i < lines.length && lines[i].trim().startsWith(">")) {
          parts.push(lines[i].trim().replace(/^>\s?/, ""));
          i++;
        }
        const inner = parseBlocks(parts.join("\n")).blocks;
        // kutipan berisi daftar tugas (- [ ]) → dibuka jadi blok biasa supaya daftarnya bisa jadi checklist
        if (inner.some((x) => x.task)) { inner.forEach((x) => blocks.push(x)); continue; }
        const text = inner.map((x) => (x.items ? x.items.join(" ") : x.text || "")).join(" ").trim();
        blocks.push({ type: "quote", text, children: inner });
        continue;
      }
      if (/^[-*] /.test(t) || /^\d+\. /.test(t)) {
        const ordered = /^\d+\. /.test(t);
        const start = ordered ? parseInt(t, 10) : 1;
        const items = [];
        let task = false;
        while (i < lines.length) {
          const l = lines[i].trim();
          const re = ordered ? /^\d+\. (.*)$/ : /^[-*] (.*)$/;
          const mm = l.match(re);
          if (mm) { if (/^\[[ xX]\]\s/.test(mm[1])) task = true; items.push(mm[1].replace(/^\[[ xX]\]\s+/, "")); i++; continue; }
          // baris lanjutan (indent) masuk item sebelumnya
          if (l && /^\s{2,}/.test(lines[i]) && items.length) { items[items.length - 1] += " " + l; i++; continue; }
          break;
        }
        blocks.push({ type: ordered ? "ol" : "ul", start, items, task });
        continue;
      }
      const para = [];
      while (i < lines.length) {
        const l = lines[i].trim();
        if (!l || /^(#|>|\||[-*] |\d+\. )/.test(l)) break;
        para.push(l);
        i++;
      }
      blocks.push({ type: "p", text: para.join(" ") });
    }
    return { title, part, blocks };
  }

  /* ---------- build chapter model ---------- */
  function buildChapter(ch, numFallback) {
    if (ch.comingSoon || !SOURCES[ch.file]) {
      return { ...ch, num: ch.num || numFallback, comingSoon: true, sections: [], checklists: [], questions: [] };
    }
    const { title, part, blocks } = parseBlocks(SOURCES[ch.file]);
    const tm = title.match(/^(?:Bab|Bagian)\s+(\d+)\s*:\s*(.*)$/i);
    const num = tm ? parseInt(tm[1], 10) : ch.num ?? numFallback;
    const name = ch.name ? ch.name : tm ? tm[2] : ch.label ? title.replace(new RegExp(`^${ch.label}\\s*:\\s*`, "i"), "") : title;

    const clCfg = (ch.checklists || []).map((c) => (typeof c === "string" ? { heading: c } : c));
    const clByHeading = new Map(clCfg.map((c) => [c.heading, c]));

    // bagi per h2
    const sections = [];
    let cur = { id: "pembuka", title: "Pembuka", blocks: [], intro: true };
    for (const b of blocks) {
      if (b.type === "h" && b.level === 2) {
        sections.push(cur);
        cur = { id: slug(b.text), title: b.text, blocks: [] };
      } else cur.blocks.push(b);
    }
    sections.push(cur);
    // "Catatan untuk penulis (hapus sebelum terbit)": tampil sebagai kotak editor, atau disembunyikan
    sections.forEach((s, k) => {
      if (!/catatan untuk penulis/i.test(s.title)) return;
      s.editor = true;
      const prev = sections[k - 1];
      if (prev && prev.blocks.length && prev.blocks[prev.blocks.length - 1].type === "hr") prev.blocks.pop();
    });
    // buang bagian kosong (mis. judul ganda tanpa isi)
    const cleaned = sections.filter((s) => s.blocks.length && !(s.editor && !CFG.showEditorNotes));
    const seen = new Set();
    for (const s of cleaned) {
      let id = s.id, n = 2;
      while (seen.has(id)) id = s.id + "-" + n++;
      s.id = id; seen.add(id);
    }

    const checklists = [];
    const questions = [];
    for (const s of cleaned) {
      s.isReflection = /lembar refleksi/i.test(s.title);
      let pendingCl = null;
      let skip = 0;
      for (const b of s.blocks) {
        if (b.type === "h") {
          pendingCl = clByHeading.get(b.text) || null;
          skip = pendingCl ? (pendingCl.nth || 1) - 1 : 0;
          continue;
        }
        if (!s.isReflection && b.type === "p" && /^\*\*[^*]+\*\*$/.test(b.text) && clByHeading.has(plain(b.text))) {
          pendingCl = clByHeading.get(plain(b.text));
          skip = (pendingCl.nth || 1) - 1;
          continue;
        }
        if (pendingCl && skip > 0 && (b.type === "ul" || b.type === "ol")) { skip--; continue; }
        if (pendingCl && (b.type === "ul" || b.type === "ol")) {
          const id = `${ch.id}:${slug(pendingCl.heading)}`;
          b.checklist = {
            id,
            heading: pendingCl.heading,
            kind: pendingCl.kind || "todo",
            hint: pendingCl.hint || "Centang yang sudah kamu lakukan.",
            tone: pendingCl.tone || "",
            alert: pendingCl.alert || "",
            section: s.id,
            items: b.items.map((text, k) => ({ id: `${id}:${k}`, text })),
          };
          checklists.push(b.checklist);
          pendingCl = null;
        }
        if (s.isReflection && b.type === "ol") {
          b.questions = b.items.map((text, k) => {
            const q = { id: `${ch.id}:refleksi:${b.start + k}`, num: b.start + k, text };
            questions.push(q);
            return q;
          });
        }
      }
      // tandai sub-judul refleksi (paragraf yang seluruhnya tebal)
      if (s.isReflection) {
        let group = "";
        for (const b of s.blocks) {
          if (b.type === "p" && /^\*\*.+\*\*/.test(b.text)) group = plain(b.text);
          if (b.questions) b.questions.forEach((q) => (q.group = group));
        }
      }
    }
    return { ...ch, num, name, title, part: part || ch.part, sections: cleaned, checklists, questions };
  }

  const chapters = CFG.chapters.map((c, idx) => buildChapter(c, idx + 1));
  const readable = chapters.filter((c) => !c.comingSoon);
  const printable = readable.filter((c) => c.checklists.length || c.questions.length);
  const chLabel = (c) => c.label || `${c.prefix || "Bab"} ${c.num}`;
  /* Minibook (mis. "Untuk Calon Suami") ikut di file yang sama, ditandai `book` di config.
     Dibuka dengan ?baca=<id buku> → mode baca minibook: hanya bab minibook yang tampil, tema warnanya sendiri. */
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
  const partName = (pt) => {
    if (!pt.book) return `Bagian ${pt.n} · ${pt.title}`;
    const kind = (BOOKS[pt.book] || {}).kind || "Minibook";
    return pt.title.toLowerCase().startsWith(kind.toLowerCase()) ? pt.title : `${kind} · ${pt.title}`; // hindari "Minibook · Minibook untuk Ayah"
  };
  // Dalam mode minibook hanya bonus milik buku itu, plus bonus kit induk yang ditandai `alsoFor: ["<id buku>"]`.
  const bonusItems = () => (MODE ? BONUS.items.filter((b) => b.book === MODE || (b.alsoFor || []).includes(MODE)) : BONUS.items);

  /* ---------- progress ---------- */
  function chapterProgress(ch) {
    let total = 0, done = 0;
    for (const cl of ch.checklists) {
      if (cl.kind === "self") continue;
      for (const it of cl.items) { total++; if (store.data.checks[it.id]) done++; }
    }
    for (const q of ch.questions) {
      total++;
      if ((store.data.answers[q.id] || "").trim()) done++;
    }
    total++; if (store.data.read[ch.id]) done++;
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }
  function overallProgress() {
    let total = 0, done = 0;
    scoped.forEach((c) => { const p = chapterProgress(c); total += p.total; done += p.done; });
    return total ? Math.round((done / total) * 100) : 0;
  }

  /* ---------- render: sidebar ---------- */
  function renderSidebar(activeId) {
    renderSidebar.activeId = activeId;
    const list = (arr) => {
      let lastPart = null;
      return arr
        .map((ch) => {
          const pt = partOf(ch);
          let head = "";
          if (pt && pt !== lastPart && !pt.book) head = `<li class="part-label" aria-hidden="true"><span>Bagian ${pt.n}</span>${esc(pt.title)}</li>`;
          if (ch.sideHead) head = `<li class="part-label" aria-hidden="true"><span>${esc(ch.sideHead.kicker || "")}</span>${esc(ch.sideHead.title)}</li>`;
          lastPart = pt || lastPart;
          return head + chapterItem(ch);
        })
        .join("");
    };
    $("#chapter-nav").innerHTML = list(chapters.filter(inScope));
    const bk = $("#book-nav");
    if (bk) {
      const items = MODE ? [] : chapters.filter((c) => c.book && !c.comingSoon);
      bk.hidden = !items.length;
      $("#book-list").innerHTML = list(items);
      bk.classList.toggle("active", items.some((c) => c.id === activeId));
    }
    finishSidebar(activeId);
  }

  function chapterItem(ch) {
    const activeId = renderSidebar.activeId;
    {
        if (ch.comingSoon) {
          return `<li class="ch soon"><div class="ch-link" aria-disabled="true">
            <span class="ch-num">${ch.num}</span>
            <span class="ch-text"><span class="ch-label">Bab ${ch.num}</span><span class="ch-title">Segera hadir</span></span>
          </div></li>`;
        }
        const p = chapterProgress(ch);
        const active = ch.id === activeId;
        const subs = active
          ? `<ul class="sub">${ch.sections
              .filter((s) => !s.intro)
              .map((s) => `<li><a href="#${ch.id}/${s.id}" data-sec="${s.id}">${esc(plain(s.title))}</a></li>`)
              .join("")}</ul>`
          : "";
        return `<li class="ch${active ? " active" : ""}${p.pct === 100 ? " complete" : ""}">
          <a class="ch-link" href="#${ch.id}">
            <span class="ch-num">${p.pct === 100 ? "✓" : ch.label ? ch.icon || "✦" : ch.num}</span>
            <span class="ch-text"><span class="ch-label">${ch.label ? esc(ch.navLabel || ch.label) : chLabel(ch)}</span><span class="ch-title">${esc(ch.navTitle || ch.name)}</span>
            <span class="ch-bar" aria-label="Progres ${p.pct}%"><span style="width:${p.pct}%"></span></span></span>
          </a>${subs}</li>`;
    }
  }

  function finishSidebar(activeId) {
    const op = overallProgress();
    $("#overall-pct").textContent = op + "%";
    $("#overall-bar").style.width = op + "%";
    const bn = $("#bonus-nav");
    bn.classList.toggle("active", activeId === "bonus");
    const all = bonusItems();
    const avail = all.filter(isReady).length;
    $("#bonus-count").textContent = avail
      ? `${avail} dari ${all.length} siap diambil`
      : `${all.length} bonus · segera hadir`;
  }

  function updateProgressUI(ch) {
    // update ringan tanpa merender ulang konten
    const p = chapterProgress(ch);
    const li = [...document.querySelectorAll("#chapter-nav .ch.active")][0];
    if (li) {
      li.querySelector(".ch-bar span").style.width = p.pct + "%";
      li.classList.toggle("complete", p.pct === 100);
      li.querySelector(".ch-num").textContent = p.pct === 100 ? "✓" : ch.label ? ch.icon || "✦" : ch.num;
    }
    const op = overallProgress();
    $("#overall-pct").textContent = op + "%";
    $("#overall-bar").style.width = op + "%";
    const cp = $("#chapter-pct");
    if (cp) cp.textContent = p.pct + "%";
    const cb = $("#chapter-bar");
    if (cb) cb.style.width = p.pct + "%";
    document.querySelectorAll(".checklist").forEach((el) => {
      const cl = ch.checklists.find((c) => c.id === el.dataset.cl);
      if (!cl) return;
      const n = cl.items.filter((it) => store.data.checks[it.id]).length;
      el.querySelector(".cl-count").textContent = `${n}/${cl.items.length}`;
      const al = el.querySelector(".cl-alert");
      if (al) al.hidden = !n;
    });
    const rc = $("#refl-count");
    if (rc) rc.textContent = `${ch.questions.filter((q) => (store.data.answers[q.id] || "").trim()).length}/${ch.questions.length} terisi`;
  }

  /* ---------- render: blocks ---------- */
  function renderBlock(b) {
    switch (b.type) {
      case "h":
        return `<h${b.level} id="${slug(b.text)}">${inline(b.text)}</h${b.level}>`;
      case "p":
        if (/^\*[^*].*\*$/.test(b.text) && /ditinjau|^\*\(?Rujukan/i.test(b.text)) return renderNote(b.text);
        if (/^\*\*.+\*\*$/.test(b.text)) return `<p class="group-title">${inline(b.text)}</p>`;
        return `<p>${inline(b.text)}</p>`;
      case "quote":
        return b.children && b.children.length > 1
          ? `<blockquote>${b.children.map(renderBlock).join("")}</blockquote>`
          : `<blockquote>${inline(b.text)}</blockquote>`;
      case "hr":
        return `<hr>`;
      case "table": {
        const [head, ...rows] = b.rows;
        return `<div class="table-wrap"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead>
          <tbody>${rows.map((r) => `<tr>${r.map((c, k) => `<td data-label="${esc(plain(head[k] || ""))}">${cellHtml(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      }
      case "ul":
      case "ol":
        if (b.questions) return renderQuestions(b);
        if (b.checklist) return renderChecklist(b.checklist);
        if (b.type === "ol")
          return `<ol start="${b.start}">${b.items.map((x) => `<li>${inline(x)}</li>`).join("")}</ol>`;
        return `<ul>${b.items.map((x) => `<li>${inline(x)}</li>`).join("")}</ul>`;
    }
    return "";
  }

  function cellHtml(c) {
    const m = c.trim().match(/^Bab (\d+)$/);
    const target = m && !MODE && readable.find((x) => x.num === +m[1] && !x.label && !x.book);
    return target ? `<a class="bab-link" href="#${target.id}">${esc(c.trim())} →</a>` : inline(c);
  }

  /* ---------- peta perjalanan (Pembuka) & hitungan kehamilan ---------- */
  const JOURNEY = window.BOOK_JOURNEY || { stages: [] };
  const DAY = 86400000;
  const toDate = (str) => { const d = str ? new Date(str + "T00:00:00") : null; return d && !isNaN(d) ? d : null; };
  const isoDate = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const longDate = (d) => d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  const today0 = () => { const t = new Date(); t.setHours(0, 0, 0, 0); return t; };
  // Rumus Naegele (subbab 4.2): HPHT + 7 hari, bulan − 3, tahun + 1. Kebalikannya untuk HPL → HPHT.
  const naegele = (hpht) => { const d = toDate(hpht); return d ? isoDate(new Date(d.getFullYear() + 1, d.getMonth() - 3, d.getDate() + 7)) : ""; };
  const naegeleBack = (hpl) => { const d = toDate(hpl); return d ? isoDate(new Date(d.getFullYear() - 1, d.getMonth() + 3, d.getDate() - 7)) : ""; };
  const ukText = (days) => `${Math.floor(days / 7)} minggu${days % 7 ? ` ${days % 7} hari` : ""}`;
  /* Status kehamilan dari HPL (diutamakan, karena bisa sudah disesuaikan dokter) atau HPHT.
     days = usia kehamilan dalam hari; toHpl = sisa hari menuju HPL. */
  function pregStatus(hpht, hpl) {
    const t = today0();
    const dHpl = toDate(hpl), dHpht = toDate(hpht);
    if (!dHpl && !dHpht) return { known: false, idx: -1 };
    const toHpl = dHpl ? Math.round((dHpl - t) / DAY) : Math.round((toDate(naegele(hpht)) - t) / DAY);
    const days = dHpl ? 280 - toHpl : Math.round((t - dHpht) / DAY);
    const st = { known: true, days, toHpl, hpl: dHpl || toDate(naegele(hpht)), future: days < 0, born: days > 44 * 7, idx: -1 };
    const wk = days / 7;
    if (!st.future && !st.born) st.idx = JOURNEY.stages.findIndex((s) => s.weeks && wk >= s.weeks[0] && wk < s.weeks[1]);
    return st;
  }
  const pregNow = () => pregStatus(store.data.hpht, store.data.hpl);
  function pregLine(st, html) {
    const b = (x) => (html ? `<b>${x}</b>` : x);
    if (!st.known) return "";
    if (st.future) return html ? `<span class="pf-err">Tanggal HPHT/HPL belum sesuai.</span>` : "";
    if (st.born) return "Kehamilan sudah lewat masanya. Semoga ibu dan si kecil sehat selalu 🤍";
    const hpl = `HPL ${longDate(st.hpl)}`;
    const left = st.toHpl > 0 ? ` (${b(`H-${st.toHpl}`)})` : st.toHpl === 0 ? ` (${b("hari ini")})` : ` (lewat ${-st.toHpl} hari)`;
    return `Usia kehamilan ${b(ukText(st.days))} · ${hpl}${left}`;
  }
  function renderJourney() {
    const hpht = store.data.hpht || "", hpl = store.data.hpl || "";
    const st = pregNow();
    const count = st.known ? pregLine(st, true)
      : "Isi HPHT atau HPL (di sini atau di Profil) untuk melihat posisimu. Kalau belum hamil, mulailah dari tahap 1 dan 2.";
    const stages = JOURNEY.stages
      .map((s, k) => {
        const state = st.born ? "past" : st.idx < 0 ? (st.known && !st.future && !s.weeks ? "past" : "") : k < st.idx ? "past" : k === st.idx ? "now" : "";
        const chips = (s.chapters || [])
          .map((id) => chapters.find((c) => c.id === id))
          .filter(Boolean)
          .map((c) => (c.comingSoon ? `<span class="jr-chip soon">${chLabel(c)}</span>` : `<a class="jr-chip" href="#${c.id}">${chLabel(c)}</a>`))
          .join("");
        return `<li class="jr-stage ${state}">
          <span class="jr-dot" aria-hidden="true">${state === "past" ? "✓" : k + 1}</span>
          <div class="jr-card">
            <div class="jr-top"><span class="jr-when">${esc(s.when)}</span>${state === "now" ? `<span class="jr-here">Kamu di sini</span>` : ""}</div>
            <h4>${esc(plain(s.title))}</h4>
            <ul>${(s.items || []).map((x) => `<li>${inline(x)}</li>`).join("")}</ul>
            ${chips ? `<div class="jr-chips"><span>Ditemani:</span>${chips}</div>` : ""}
          </div></li>`;
      })
      .join("");
    const note = JOURNEY.draft && CFG.showEditorNotes
      ? `<p class="editor-note"><span>Catatan editor</span>Peta ini masih draf. Sesuaikan isinya di <code>content/peta.js</code> setelah semua bab lengkap.</p>`
      : "";
    return `<div class="journey" id="journey">
      <div class="jr-date two">
        <label>📅 HPHT <small>hari pertama haid terakhir</small><input type="date" id="jr-hpht" value="${esc(hpht)}"></label>
        <label>👶 HPL <small>hari perkiraan lahir</small><input type="date" id="jr-hpl" value="${esc(hpl)}"></label>
        <span class="jr-count">${count}</span>
      </div>
      ${JOURNEY.subtitle ? `<p class="jr-sub">${esc(JOURNEY.subtitle)}</p>` : ""}
      <ol class="jr-list">${stages}</ol>${note}</div>`;
  }
  /* simpan HPHT/HPL; HPL ikut dihitung dari HPHT selama belum diubah sendiri */
  function setPregDates(hpht, hpl, changed) {
    const d = store.data;
    if (changed === "hpht") {
      if (hpht) d.hpht = hpht; else delete d.hpht;
      if (!d.hpl || d.hplAuto) {
        if (hpht) { d.hpl = naegele(hpht); d.hplAuto = true; } else { delete d.hpl; delete d.hplAuto; }
      }
    } else {
      if (hpl) { d.hpl = hpl; d.hplAuto = false; } else { delete d.hpl; delete d.hplAuto; }
    }
  }
  /* kalkulator HPL (kartu bonus `tool: "hpl"`): rumus yang sama dengan peta perjalanan */
  const HPL_MILES = [[13 * 7 + 6, "Akhir trimester pertama"], [14 * 7, "Mulai trimester kedua"], [28 * 7, "Trimester ketiga · mulai hitung gerakan janin"], [36 * 7, "Tas rumah sakit sudah siap"], [37 * 7, "Cukup bulan"]];
  function hplCalc() {
    const hpht = $("#hpl-hpht").value, out = $("#hpl-out");
    const d = toDate(hpht);
    $("#hpl-save").disabled = !d;
    if (!d) { out.innerHTML = ""; return; }
    const st = pregStatus(hpht, "");
    if (st.future) { out.innerHTML = `<p class="pf-err">HPHT tidak boleh setelah hari ini.</p>`; $("#hpl-save").disabled = true; return; }
    const add = (n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
    const t = today0();
    out.innerHTML = `<p>HPL (hari perkiraan lahir)</p><p class="hpl-big">${longDate(st.hpl)}</p>
      <p>${st.born ? "Kehamilan sudah lewat masanya." : `Usia kehamilan hari ini <b>${ukText(st.days)}</b>${st.toHpl > 0 ? ` · <b>H-${st.toHpl}</b>` : st.toHpl === 0 ? " · <b>HPL hari ini</b>" : ` · lewat ${-st.toHpl} hari`}`}</p>
      <ul>${HPL_MILES.map(([n, l]) => `<li${add(n) < t ? ' class="past"' : ""}><span>${l}</span><span>${longDate(add(n))}</span></li>`).join("")}</ul>`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest('[data-tool="hpl"]');
    if (!b) return;
    $("#hpl-hpht").value = store.data.hpht || "";
    $("#hpl-hpht").max = isoDate(today0());
    hplCalc();
    openDialog($("#hpl-dialog"));
  });
  $("#hpl-hpht").addEventListener("input", hplCalc);
  $("#hpl-save").addEventListener("click", () => {
    setPregDates($("#hpl-hpht").value, "", "hpht");
    store.save();
    updateProfileChip();
    const el = $("#journey");
    if (el) el.outerHTML = renderJourney();
    closeDialog($("#hpl-dialog"));
    toast("HPHT & HPL tersimpan. Peta perjalanan di Pembuka ikut menyesuaikan. 🤍");
  });

  document.addEventListener("change", (e) => {
    if (e.target.id !== "jr-hpht" && e.target.id !== "jr-hpl") return;
    const id = e.target.id;
    setPregDates($("#jr-hpht").value, $("#jr-hpl").value, id === "jr-hpht" ? "hpht" : "hpl");
    store.save();
    updateProfileChip();
    const el = $("#journey");
    if (el) el.outerHTML = renderJourney();
    const inp = $("#" + id);
    if (inp) inp.focus({ preventScroll: true });
  });

  /* ikon info (ⓘ): klik untuk memunculkan keterangan, klik di luar atau Esc untuk menutup */
  let tipOpen = null;
  function closeTip() {
    const pop = document.getElementById("tip-pop");
    if (pop) pop.remove();
    if (tipOpen) tipOpen.setAttribute("aria-expanded", "false");
    tipOpen = null;
  }
  function openTip(btn) {
    closeTip();
    const pop = document.createElement("div");
    pop.id = "tip-pop";
    pop.setAttribute("role", "tooltip");
    pop.innerHTML = `<span class="tip-head">Perlu diketahui</span><span class="tip-body"></span>`;
    pop.querySelector(".tip-body").textContent = btn.getAttribute("data-tip");
    document.body.appendChild(pop);
    const r = btn.getBoundingClientRect();
    const w = pop.offsetWidth, h = pop.offsetHeight, vw = document.documentElement.clientWidth;
    const left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), vw - w - 8);
    const above = r.top > h + 16;
    pop.style.left = `${left + window.scrollX}px`;
    pop.style.top = `${(above ? r.top - h - 10 : r.bottom + 10) + window.scrollY}px`;
    pop.style.setProperty("--arrow", `${r.left + r.width / 2 - left}px`);
    pop.classList.add(above ? "above" : "below");
    btn.setAttribute("aria-expanded", "true");
    tipOpen = btn;
  }
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".info-tip");
    if (btn) {
      e.preventDefault(); e.stopPropagation();
      if (tipOpen === btn) closeTip(); else openTip(btn);
      return;
    }
    if (!e.target.closest("#tip-pop")) closeTip();
  }, true);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && tipOpen) { const b = tipOpen; closeTip(); b.focus(); } });
  window.addEventListener("resize", closeTip);
  window.addEventListener("hashchange", closeTip);

  /* catatan editor ("perlu ditinjau ...") & rujukan */
  function renderNote(text) {
    const sentences = text.replace(/^\*\(?|\)?\*$/g, "").trim().split(/(?<!\b(?:HR|No|Nomor)\.)(?<=\.)\s+(?=[A-Z])/);
    const isReview = (x) => /ditinjau|perlu dicek|sebelum terbit/i.test(x);
    const review = sentences.filter(isReview);
    const t = sentences.filter((x) => !isReview(x)).join(" ").trim();
    let out = "";
    if (t) out += `<p class="ref-note">${inline(t)}</p>`;
    if (review.length && CFG.showEditorNotes)
      out += `<p class="editor-note"><span>Catatan editor</span>${inline(review.join(" "))}</p>`;
    return out;
  }

  function renderChecklist(cl) {
    const n = cl.items.filter((it) => store.data.checks[it.id]).length;
    return `<div class="checklist ${cl.kind === "self" ? "self" : ""} ${cl.tone}" data-cl="${cl.id}">
      <div class="cl-head">
        <span class="cl-tag">${cl.kind === "self" ? "Cek Diri" : "Checklist"}</span>
        <span class="cl-hint">${esc(cl.hint)}</span>
        <span class="cl-count">${n}/${cl.items.length}</span>
      </div>
      <ul>${cl.items
        .map(
          (it) => `<li><label class="check">
            <input type="checkbox" data-check="${it.id}" ${store.data.checks[it.id] ? "checked" : ""}>
            <span class="box" aria-hidden="true"></span>
            <span class="txt">${inline(it.text)}</span></label></li>`
        )
        .join("")}</ul>${cl.alert ? `<div class="cl-alert" ${n ? "" : "hidden"}>${inline(cl.alert)}</div>` : ""}</div>`;
  }

  function renderQuestions(b) {
    return `<ol class="questions" start="${b.start}">${b.questions
      .map((q) => {
        const val = store.data.answers[q.id] || "";
        return `<li class="q">
          <label for="q-${slug(q.id)}"><span class="q-num">${q.num}</span><span class="q-text">${inline(q.text)}</span></label>
          <textarea id="q-${slug(q.id)}" data-answer="${q.id}" rows="3" placeholder="Tulis jawabanmu di sini...">${esc(val)}</textarea>
        </li>`;
      })
      .join("")}</ol>`;
  }

  /* ---------- render: chapter ---------- */
  const mag = window.MAG.create({ inline, plain, esc, slug, renderBlock, embed: (k) => (k === "journey" ? renderJourney() : "") });
  function renderChapter(ch) {
    const main = $("#content");
    const seq = readable.filter((c) => (c.book || "") === (ch.book || ""));
    const idx = seq.indexOf(ch);
    const prev = seq[idx - 1];
    const next = seq[idx + 1];
    const p = chapterProgress(ch);
    const todoItems = ch.checklists.filter((c) => c.kind !== "self").reduce((a, c) => a + c.items.length, 0);

    const sectionsHtml = ch.sections
      .map((s, idx) => {
        const r = mag.renderSection(ch, s, idx);
        const head = r.head;
        let extra = "";
        if (s.isReflection) {
          extra = `<div class="refl-note">
            <span>✎ Jawabanmu tersimpan otomatis di browser ini. <button class="linkish" data-open-data>Pindah perangkat?</button></span>
            <span id="refl-count">${ch.questions.filter((q) => (store.data.answers[q.id] || "").trim()).length}/${ch.questions.length} terisi</span></div>`;
        }
        return `<section id="${s.id}" class="sec${s.intro ? " intro" : ""}${s.isReflection ? " reflection" : ""}${s.editor ? " editor-sec" : ""}${/pesan ummi|surat dari ummi/i.test(s.title) ? " letter" : ""}">
          ${head}${extra}${r.body}</section>`;
      })
      .join("");

    main.innerHTML = `
      <header class="ch-hero mag">
        <div class="hero-text">
        <div class="eyebrow">${partOf(ch) ? esc(partName(partOf(ch))) : ch.part ? esc(ch.part) : `${esc(CFG.title)} — ${esc(CFG.subtitle)}`}</div>
        <div class="hero-num${ch.label ? " word" : ""}" aria-hidden="true">${ch.label ? esc(ch.heroIcon || ch.icon || "✦") : String(ch.num).padStart(2, "0")}</div>
        <h1>${ch.label ? "" : `<span class="sr-only">${chLabel(ch)}: </span>`}${esc(ch.name)}</h1>
        ${ch.deck ? `<p class="hero-deck">${esc(ch.deck)}</p>` : ""}
        <div class="hero-meta">
          <span>${ch.sections.filter((s) => (ch.label ? !s.intro && !s.editor : /^\d+\.\d+ /.test(s.title))).length} ${ch.label ? "bagian" : "subbab"}</span>
          ${todoItems ? `<span>${todoItems} poin checklist</span>` : ""}
          ${ch.questions.length ? `<span>${ch.questions.length} pertanyaan refleksi</span>` : ""}
        </div>
        <div class="hero-progress"><div class="bar"><span id="chapter-bar" style="width:${p.pct}%"></span></div><b id="chapter-pct">${p.pct}%</b></div>
        </div>
        <figure class="hero-art">${mag.heroArt(ch)}</figure>
      </header>
      <article class="prose">${sectionsHtml}</article>
      ${renderChapterBonus(ch)}
      <div class="finish">
        <label class="check big">
          <input type="checkbox" id="mark-read" ${store.data.read[ch.id] ? "checked" : ""}>
          <span class="box" aria-hidden="true"></span>
          <span class="txt">Aku sudah selesai membaca ${ch.label ? "bagian ini" : "bab ini"}</span>
        </label>
        ${printable.includes(ch) ? `<button class="btn ghost" data-print="chapter">Cetak checklist bab ini</button>` : ""}
      </div>
      <nav class="pager">
        ${prev ? `<a href="#${prev.id}" class="prev"><small>← Sebelumnya</small><span>${prev.label ? esc(prev.name) : `${chLabel(prev)}: ${esc(prev.name)}`}</span></a>` : "<span></span>"}
        ${next ? `<a href="#${next.id}" class="next"><small>${partOf(next) && partOf(next) !== partOf(ch) ? `Masuk ${esc(partName(partOf(next)))} →` : "Berikutnya →"}</small><span>${next.label ? esc(next.name) : `${chLabel(next)}: ${esc(next.name)}`}</span></a>` : "<span></span>"}
      </nav>`;
  }

  const brandTitle = () => (MODE ? `${BOOKS[MODE].title} — ${CFG.title}` : `${CFG.title} — ${CFG.subtitle}`);

  /* ---------- kunci minibook: penerima memasukkan kata sandi dari pengirim ---------- */
  const bkHon = (book, name) => { const h = (BOOKS[book] || {}).hon || ""; return name ? `${h} ${name}`.trim() : h; };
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
    $("#lk-hello").textContent = `Assalamu'alaikum${bkHon(MODE, guest()) ? ", " + bkHon(MODE, guest()) : ""}.`;
    if (bk.lockText) $("#lk-text").textContent = bk.lockText;
    if (bk.lockBad) $("#lk-bad").textContent = bk.lockBad;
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
        if (!pass) { err.textContent = `Ketik kata sandinya dulu${bk.hon ? ", " + bk.hon : ""}.`; return; }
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

  /* ---------- kirim minibook ke penerima: pop-up WA / Telegram / Email / Salin ---------- */
  // Nama penerima ikut di tautan (&untuk=Fajar) supaya di minibook Ummi menyapanya dengan nama (mis. "Ayah Fajar").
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

  function bookLink(book, name, kunci, sig) {
    const first = chapters.find((c) => c.book === book);
    const n = cleanName(name);
    const tail = `${n ? "&untuk=" + encodeURIComponent(n) : ""}${kunci ? "&kunci=" + kunci : ""}${first ? "#" + first.id : ""}`;
    // di server: minibook dibuka dari halaman tersendiri yang hanya berisi minibook, dengan izin dari server
    if (SRV && SRV.minibook) return `${new URL(SRV.minibook.replace("{book}", book), location.href).href}?s=${encodeURIComponent(sig || "")}${tail}`;
    return `${location.href.split(/[?#]/)[0]}?baca=${encodeURIComponent(book)}${tail}`;
  }
  // minta izin tautan minibook ke server (dicatat atas nama pembeli). Tanpa server: langsung berhasil.
  async function serverShare(book, kunci) {
    if (!(SRV && SRV.share)) return "";
    const r = await fetch(SRV.share, { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ book, kunci }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.s) throw new Error(j.error || "Gagal membuat tautan. Periksa koneksi, lalu coba lagi.");
    return j.s;
  }
  const shareMsg = (book, name) => {
    const n = cleanName(name);
    return (BOOKS[book].shareText || "{hon}, ini buku kecil dari Ummi untukmu.").replace("{hon}", bkHon(book, n));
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
    const url = bookLink(book, name, shareState.kunci, shareState.sig);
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
    shareState = { book, edited: false, kunci: "", sig: "" };
    $("#sb-title").textContent = `Kirim “${BOOKS[book].title}”`;
    $("#sb-name").value = profile().partner || "";
    const bkc = BOOKS[book];
    if (bkc.nameLabel) $("#sb-name-label").textContent = bkc.nameLabel;
    if (bkc.shareIntro) $("#sb-intro").textContent = bkc.shareIntro;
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
    shareState.kunci = ""; shareState.sig = "";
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
      let sig = "";
      try { sig = await serverShare(shareState.book, k); }
      catch (err) { if (seq === passSeq) { hint.textContent = err.message; } return; }
      if (seq !== passSeq) return;
      shareState.sig = sig;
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
    try { await navigator.clipboard.writeText(shareState.full); toast(`Pesan & tautan disalin. Tempel di chat untuk ${BOOKS[shareState.book].recipient || "penerimanya"}. 🤍`); }
    catch (e) { window.prompt(`Salin pesan ini untuk ${BOOKS[shareState.book].recipient || "penerimanya"}:`, shareState.full); }
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-share-book]");
    if (b) { e.preventDefault(); openShare(b.dataset.shareBook); }
  });

  /* ---------- bonus ---------- */
  const bonusData = () => (store.data.bonus = store.data.bonus || {});
  function bonusCard(b, compact) {
    if (b.type === "minibook") return minibookCard(b);
    const url = bonusUrl(b);
    const ready = isReady(b);
    const code = (b.code || "").trim();
    const got = !!bonusData()[b.id];
    const ch = b.chapter && readable.find((c) => c.id === b.chapter);
    const cover = safeUrl(b.cover)
      ? `<div class="bc-cover" style="background-image:url('${esc(safeUrl(b.cover)).replace(/'/g, "%27")}')"></div>`
      : `<div class="bc-icon" aria-hidden="true">${b.icon || BONUS_ICONS[b.type] || "🎁"}</div>`;
    return `<div class="bonus-card${ready ? "" : " soon"}${got ? " got" : ""}${b.type === "kupon" ? " coupon" : ""}" data-cat="${esc(b.category || "")}">
      ${cover}
      <div class="bc-body">
        <div class="bc-tags"><span class="bc-cat">${esc(b.category || "Bonus")}</span>${!compact && ch ? `<a class="bc-ch" href="#${ch.id}">${chLabel(ch)}</a>` : ""}</div>
        <h3>${esc(b.title)}</h3>
        ${b.desc ? `<p>${esc(b.desc)}</p>` : ""}
        ${b.type === "kupon"
          ? `<div class="coupon-code">${code
              ? `<code>${esc(code)}</code><button class="copy-btn" data-copy="${esc(code)}">Salin kode</button>`
              : `<span class="code-soon">Kode kupon segera tersedia</span>`}</div>`
          : ""}
        ${b.note ? `<p class="bc-note">${esc(b.note)}</p>` : ""}
        <div class="bc-actions">
          ${b.tool
            ? `<button class="btn small" type="button" data-tool="${esc(b.tool)}">${esc(b.button || "Buka")}</button>`
            : b.read
            ? `<a class="btn small" href="#${esc(b.read)}">${esc(b.button || "Baca di sini")} →</a>`
            : url
            ? `<a class="btn small" href="${esc(url)}" target="_blank" rel="noopener">${esc(b.button || BONUS_BTN[b.type] || "Buka")} ↗</a>`
            : ready ? "" : `<span class="btn small disabled" aria-disabled="true">Segera tersedia</span>`}
          ${ready && !b.read && !b.tool ? `<label class="got-toggle"><input type="checkbox" data-bonus="${esc(b.id)}" ${got ? "checked" : ""}> Sudah kuambil</label>` : ""}
        </div>
      </div></div>`;
  }

  function minibookCard(b) {
    const first = chapters.find((c) => c.book === b.book);
    const share = MODE ? "" : `<button class="btn small ghost" data-share-book="${esc(b.book)}">${esc((BOOKS[b.book] || {}).shareLabel || "Kirim")}</button>`;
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

  function renderChapterBonus(ch) {
    const list = bonusItems().filter((b) => b.chapter === ch.id);
    if (!list.length) return "";
    return `<section class="chapter-bonus"><div class="cb-head"><h2>🎁 Bonus untuk bab ini</h2>
      <a href="#bonus">Lihat semua bonus →</a></div>
      <div class="bonus-grid">${list.map((b) => bonusCard(b, true)).join("")}</div></section>`;
  }

  let bonusFilter = "all";
  function renderBonusPage() {
    const items = bonusItems();
    const cats = (BONUS.categories && BONUS.categories.length ? BONUS.categories : [...new Set(items.map((b) => b.category))])
      .filter((c) => items.some((b) => b.category === c));
    const avail = items.filter(isReady).length;
    const got = items.filter((b) => isReady(b) && bonusData()[b.id]).length;
    $("#content").innerHTML = `
      <header class="ch-hero bonus-hero">
        <div class="eyebrow">${esc(brandTitle())}</div>
        <h1>Bonus & Template</h1>
        <p class="hero-intro">${esc(MODE ? BOOKS[MODE].bonusIntro || "" : BONUS.intro || "")}</p>
        <div class="hero-meta">
          <span>${items.length} bonus</span>
          <span>${avail} siap diambil</span>
          <span id="bonus-got">${got} sudah kuambil</span>
        </div>
      </header>
      <div class="chips" role="tablist">
        <button class="chip${bonusFilter === "all" ? " on" : ""}" data-filter="all">Semua</button>
        ${cats.map((c) => `<button class="chip${bonusFilter === c ? " on" : ""}" data-filter="${esc(c)}">${esc(c)}</button>`).join("")}
      </div>
      ${cats
        .map((c) => `<section class="bonus-cat" data-cat="${esc(c)}" ${bonusFilter !== "all" && bonusFilter !== c ? "hidden" : ""}>
          <h2>${esc(c)}</h2>
          <div class="bonus-grid">${items.filter((b) => b.category === c).map((b) => bonusCard(b)).join("")}</div>
        </section>`)
        .join("")}
      <p class="bonus-foot">${MODE ? esc(BOOKS[MODE].bonusFoot || "") : `Tautan bonus khusus untuk pembeli ${esc(CFG.title)}. Mohon tidak disebarluaskan, ya, ${esc(dik())}. 🤍`}</p>`;
  }
  document.addEventListener("click", async (e) => {
    const cp = e.target.closest("[data-copy]");
    if (cp) {
      try {
        await navigator.clipboard.writeText(cp.dataset.copy);
      } catch (err) {
        const ta = document.createElement("textarea");
        ta.value = cp.dataset.copy; document.body.appendChild(ta); ta.select();
        document.execCommand("copy"); ta.remove();
      }
      cp.textContent = "Tersalin ✓";
      setTimeout(() => (cp.textContent = "Salin kode"), 2000);
      return;
    }
  });
  document.addEventListener("click", (e) => {
    const c = e.target.closest("[data-filter]");
    if (!c) return;
    bonusFilter = c.dataset.filter;
    document.querySelectorAll(".chip").forEach((x) => x.classList.toggle("on", x === c));
    document.querySelectorAll(".bonus-cat").forEach((s) => (s.hidden = bonusFilter !== "all" && s.dataset.cat !== bonusFilter));
  });

  /* ---------- router ---------- */
  let current = null;
  function route() {
    const hash = decodeURIComponent(location.hash.slice(1));
    const [chId, secId] = hash.split("/");
    if (chId === "bonus") {
      if (!current || current.id !== "bonus") {
        current = { id: "bonus", checklists: [], questions: [] };
        document.body.dataset.theme = "";
        renderBonusPage();
        renderSidebar("bonus");
        updateFab();
        document.title = `Bonus & Template · ${brandTitle()}`;
        document.body.dataset.book = MODE;
        window.scrollTo({ top: 0 });
      }
      closeSidebar();
      return;
    }
    let ch = readable.find((c) => c.id === chId);
    if (!ch) ch = scoped.find((c) => c.id === (MODE ? store.data["last_" + MODE] : store.data.last)) || scoped[0];
    const changed = current !== ch;
    if (changed) {
      current = ch;
      document.body.dataset.theme = ch.theme || "";
      renderChapter(ch);
      renderSidebar(ch.id);
      requestAnimationFrame(() => {
        const side = $("#sidebar"), li = $("#chapter-nav .ch.active");
        if (li) side.scrollTop = Math.max(0, li.offsetTop - 160);
      });
      if (MODE) store.data["last_" + MODE] = ch.id;
      else if (!ch.book) store.data.last = ch.id;
      store.save();
      document.body.dataset.book = ch.book || "";
      document.title = `${ch.label ? ch.name : `${chLabel(ch)}: ${ch.name}`} · ${ch.book ? BOOKS[ch.book].title : `${CFG.title} — ${CFG.subtitle}`}`;
      if (!secId) window.scrollTo({ top: 0 });
    }
    const wasOpen = document.body.classList.contains("nav-open");
    closeSidebar(); // tutup dulu: saat sidebar terbuka, gulir halaman dikunci
    decorateChapter();
    if (pendingFocus) {
      requestAnimationFrame(applyPendingFocus);
    } else if (secId) {
      const el = document.getElementById(secId);
      if (el) {
        // buka langsung dari tautan / pindah bab: lompat tanpa animasi, lalu koreksi sekali lagi
        // (bagian di atasnya baru dirender saat dilewati, jadi posisinya bisa bergeser)
        const instant = wasOpen || !route.done || changed;
        requestAnimationFrame(() => el.scrollIntoView({ behavior: instant ? "auto" : "smooth", block: "start" }));
        if (instant) setTimeout(() => el.scrollIntoView({ block: "start" }), 250);
        if (!route.done && document.fonts) document.fonts.ready.then(() => el.scrollIntoView({ block: "start" }));
      }
    }
    route.done = true;
    observeSections();
  }

  /* highlight subbab aktif di sidebar */
  let spyQueued = false;
  function spy() {
    spyQueued = false;
    const line = window.innerHeight * 0.3;
    let active = null;
    document.querySelectorAll("#content section.sec:not([id='pembuka'])").forEach((s) => {
      if (s.getBoundingClientRect().top <= line) active = s.id;
    });
    document.querySelectorAll(".sub a").forEach((a) => a.classList.toggle("on", a.dataset.sec === active));
  }
  function observeSections() { requestAnimationFrame(spy); }
  window.addEventListener("scroll", () => {
    if (!spyQueued) { spyQueued = true; requestAnimationFrame(spy); }
  }, { passive: true });

  /* ---------- events ---------- */
  let saveTimer;
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.dataset.bonus) {
      if (t.checked) bonusData()[t.dataset.bonus] = true;
      else delete bonusData()[t.dataset.bonus];
      store.save();
      document.querySelectorAll(`[data-bonus="${t.dataset.bonus}"]`).forEach((x) => {
        x.checked = t.checked;
        x.closest(".bonus-card").classList.toggle("got", t.checked);
      });
      const g = $("#bonus-got");
      if (g) g.textContent = `${bonusItems().filter((b) => isReady(b) && bonusData()[b.id]).length} sudah kuambil`;
      return;
    }
    if (t.dataset.check) {
      if (t.checked) store.data.checks[t.dataset.check] = true;
      else delete store.data.checks[t.dataset.check];
      store.save();
      updateProgressUI(current);
    } else if (t.id === "mark-read") {
      if (t.checked) store.data.read[current.id] = true;
      else delete store.data.read[current.id];
      store.save();
      updateProgressUI(current);
      if (t.checked) toast(`Alhamdulillah, satu bab selesai. Semangat, ${dik()}! 🌷`);
    }
  });
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.dataset.answer) {
      if (t.value.trim()) store.data.answers[t.dataset.answer] = t.value;
      else delete store.data.answers[t.dataset.answer];
      autoGrow(t);
      clearTimeout(saveTimer);
      $("#save-state").textContent = "Menyimpan…";
      saveTimer = setTimeout(() => { store.save(); updateProgressUI(current); }, 400);
    }
  });
  function autoGrow(t) {
    t.style.height = "auto";
    t.style.height = t.scrollHeight + 2 + "px";
  }

  function flashSaved() {
    const el = $("#save-state");
    if (!el) return;
    el.textContent = "Tersimpan di browser ✓";
  }

  let toastTimer;
  function toast(msg, action) {
    const el = $("#toast");
    el.textContent = msg;
    if (action) {
      const b = document.createElement("button");
      b.className = "toast-act";
      b.textContent = action.label;
      b.addEventListener("click", action.onClick);
      el.appendChild(b);
    }
    el.classList.toggle("has-act", !!action);
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  /* sidebar mobile */
  function closeSidebar() { document.body.classList.remove("nav-open"); }
  $("#menu-btn").addEventListener("click", () => document.body.classList.toggle("nav-open"));
  $("#scrim").addEventListener("click", closeSidebar);
  $("#nav-close").addEventListener("click", closeSidebar);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSidebar();
  });
  /* garis progres baca (tampil di HP) */
  let rpQueued = false;
  window.addEventListener("scroll", () => {
    if (rpQueued) return;
    rpQueued = true;
    requestAnimationFrame(() => {
      rpQueued = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      $("#read-progress").style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0) + "%";
    });
  }, { passive: true });

  /* ---------- cetak ---------- */
  const dlg = $("#print-dialog");
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-print]");
    if (!b) return;
    $("#pr-scope").value = b.dataset.print === "chapter" ? current.id : "all";
    openDialog(dlg);
  });
  $("#pr-go").addEventListener("click", () => {
    const scope = $("#pr-scope").value;
    const withAns = $("#pr-answers").checked;
    const withSelf = $("#pr-self").checked;
    buildPrint(scope, withAns, withSelf);
    closeDialog(dlg);
    setTimeout(() => window.print(), 50);
  });

  function buildPrint(scope, withAns, withSelf) {
    const list = scope === "all" ? printable.filter(inScope) : printable.filter((c) => c.id === scope);
    const today = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    const html = list
      .map((ch) => {
        const cls = ch.checklists.filter((c) => withSelf || c.kind !== "self");
        const clHtml = cls
          .map(
            (cl) => `<div class="p-cl"><h3>${inline(cl.heading)}${cl.kind === "self" ? ' <small>(cek diri)</small>' : ""}</h3>
            <ul>${cl.items
              .map((it) => `<li class="${store.data.checks[it.id] ? "done" : ""}"><span class="p-box">${store.data.checks[it.id] ? "✓" : ""}</span><span>${inline(it.text)}</span></li>`)
              .join("")}</ul></div>`
          )
          .join("");
        const ansHtml = withAns && ch.questions.length
          ? `<div class="p-refl"><h3>Lembar Refleksi</h3>${ch.questions
              .map((q) => {
                const a = (store.data.answers[q.id] || "").trim();
                return `<div class="p-q"><div class="p-qt"><b>${q.num}.</b> ${inline(q.text)}</div>
                  <div class="p-a ${a ? "" : "empty"}">${a ? esc(a).replace(/\n/g, "<br>") : ""}</div></div>`;
              })
              .join("")}</div>`
          : "";
        return `<section class="p-ch"><h2><span>${chLabel(ch)}</span> ${esc(ch.name)}</h2>${clHtml}${ansHtml}</section>`;
      })
      .join("");
    $("#print-area").innerHTML = `<header class="p-head"><div><b>${esc(CFG.title)}</b> — ${esc(CFG.subtitle)}</div>
      <div>Checklist${withAns ? " & Refleksi" : ""} · dicetak ${today}</div>
      <div class="p-name">Nama: ________________________________</div></header>${html}`;
  }

  /* ---------- data: cadangan / pulihkan / hapus ---------- */
  const dataDlg = $("#data-dialog");
  $("#data-btn").addEventListener("click", () => openDialog(dataDlg));
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-data]")) { refreshDataDialog(); openDialog(dataDlg); }
  });
  $("#print-btn").addEventListener("click", () => {
    $("#pr-scope").value = "all";
    openDialog(dlg);
  });
  $("#export-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify({ app: CFG.storageKey, savedAt: new Date().toISOString(), data: store.data }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${slug(CFG.title)}-cadangan-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  $("#import-file").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const obj = JSON.parse(await f.text());
      if (!obj || obj.app !== CFG.storageKey || !obj.data) throw new Error("format");
      closeDialog(dataDlg);
      askImport(migrateData({ checks: {}, answers: {}, read: {}, bonus: {}, ...obj.data }));
    } catch (err) {
      toast("File cadangan tidak dikenali.");
    }
    e.target.value = "";
  });
  $("#reset-btn").addEventListener("click", () => {
    if (!confirm("Hapus semua centang dan jawaban di browser ini? Tindakan ini tidak bisa dibatalkan.")) return;
    store.data = { v: DATA_VERSION, checks: {}, answers: {}, read: {}, marks: {}, profile: {}, last: current && current.id };
    store.save();
    current = null;
    route();
    closeDialog(dataDlg);
    toast("Semua data sudah dihapus.");
  });

  /* ---------- pindah perangkat: link lanjutan ---------- */
  const B64 = {
    enc(bytes) {
      let s = "";
      for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
      return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    },
    dec(str) {
      str = str.replace(/-/g, "+").replace(/_/g, "/");
      while (str.length % 4) str += "=";
      return Uint8Array.from(atob(str), (c) => c.charCodeAt(0));
    },
  };
  const streamBytes = async (bytes, stream) =>
    new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());

  async function packData(data) {
    const payload = {
      app: CFG.storageKey, v: DATA_VERSION, at: Date.now(),
      c: Object.keys(data.checks || {}), a: data.answers || {}, r: Object.keys(data.read || {}), b: Object.keys(data.bonus || {}), k: data.hpht || "", l: data.hpl || "", la: data.hplAuto ? 1 : 0, m: data.marks || {}, p: { n: (data.profile || {}).nick || "", b: (data.profile || {}).birth || "" },
    };
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    if ("CompressionStream" in window) {
      try { return "z" + B64.enc(await streamBytes(bytes, new CompressionStream("deflate-raw"))); } catch (e) { /* lanjut tanpa kompresi */ }
    }
    return "j" + B64.enc(bytes);
  }
  async function unpackData(code) {
    let bytes = B64.dec(code.slice(1));
    if (code[0] === "z") {
      if (!("DecompressionStream" in window)) throw new Error("browser");
      bytes = await streamBytes(bytes, new DecompressionStream("deflate-raw"));
    } else if (code[0] !== "j") throw new Error("format");
    const p = JSON.parse(new TextDecoder().decode(bytes));
    if (!p || p.app !== CFG.storageKey) throw new Error("format");
    const toSet = (arr) => Object.fromEntries((arr || []).map((k) => [k, true]));
    if ((p.v || 1) < DATA_VERSION) {
      const m = migrateData({ v: p.v || 1, checks: toSet(p.c), answers: p.a || {}, read: toSet(p.r), marks: p.m || {} });
      p.c = Object.keys(m.checks); p.a = m.answers; p.r = Object.keys(m.read); p.m = m.marks;
    }
    return { checks: toSet(p.c), answers: p.a || {}, read: toSet(p.r), bonus: toSet(p.b), hpht: p.k || "", hpl: p.l || "", hplAuto: !!p.la, marks: p.m || {}, profile: { nick: (p.p || {}).n || "", birth: (p.p || {}).b || "" }, at: p.at };
  }
  const codeFrom = (text) => {
    const m = String(text || "").trim().match(/lanjut=([A-Za-z0-9_-]+)/);
    if (m) return m[1];
    const t = String(text || "").trim();
    return /^[zj][A-Za-z0-9_-]{8,}$/.test(t) ? t : null;
  };
  function summarize(d) {
    const nC = Object.keys(d.checks || {}).length;
    const nA = Object.values(d.answers || {}).filter((v) => String(v).trim()).length;
    const nR = Object.keys(d.read || {}).length;
    const nM = Object.keys(d.marks || {}).length;
    const pf = d.profile || {};
    const hasProfile = !!(pf.nick || pf.birth || d.hpht || d.hpl);
    const extra = (nM ? ` · ${nM} penanda` : "") + (hasProfile ? ` · profil${pf.nick ? ` (${HON} ${pf.nick})` : ""}` : "");
    return { nC, nA, nR, nM, text: `${nC} centang · ${nA} jawaban refleksi · ${nR} bab selesai dibaca${extra}`, empty: !nC && !nA && !nR && !nM && !hasProfile };
  }
  const baseUrl = () => location.href.split("#")[0];

  function refreshDataDialog() {
    $("#data-summary").textContent = "Di perangkat ini: " + summarize(store.data).text;
  }
  $("#data-btn").addEventListener("click", refreshDataDialog);

  $("#share-btn").addEventListener("click", async () => {
    const s = summarize(store.data);
    if (s.empty) { toast("Belum ada centang atau jawaban untuk dikirim."); return; }
    const link = `${baseUrl()}#lanjut=${await packData(store.data)}`;
    $("#share-link").value = link;
    $("#share-out").hidden = false;
    const notes = [];
    if (location.protocol === "file:")
      notes.push("Web ini sedang dibuka dari file di perangkat, jadi linknya tidak bisa diklik di perangkat lain. Salin link ini, lalu tempel di kolom “Terima dari perangkat lain” pada perangkat tujuan.");
    if (link.length > 60000) notes.push("Jawabanmu sangat panjang, sehingga linknya juga panjang. Kalau link terpotong saat dikirim, pakai “Unduh file cadangan”.");
    $("#share-note").textContent = notes.join(" ");
    if (navigator.share && location.protocol !== "file:") {
      try {
        await navigator.share({ title: `Lanjutkan ${CFG.title}`, text: `Link untuk melanjutkan ${CFG.title} — ${CFG.subtitle} di perangkat lain (${s.text}):`, url: link });
        return;
      } catch (e) { /* dibatalkan: biarkan link tetap terlihat untuk disalin */ }
    }
    $("#share-link").select();
  });
  $("#copy-link").addEventListener("click", async () => {
    const v = $("#share-link").value;
    try { await navigator.clipboard.writeText(v); } catch (e) { $("#share-link").select(); document.execCommand("copy"); }
    $("#copy-link").textContent = "Tersalin ✓";
    setTimeout(() => ($("#copy-link").textContent = "Salin link"), 2000);
  });
  $("#paste-go").addEventListener("click", async () => {
    const code = codeFrom($("#paste-link").value);
    if (!code) { toast("Link tidak dikenali. Pastikan seluruh link tersalin."); return; }
    try {
      const incoming = await unpackData(code);
      $("#paste-link").value = "";
      closeDialog(dataDlg);
      askImport(incoming);
    } catch (e) {
      toast(e.message === "browser" ? "Browser ini terlalu lama. Coba buka di Chrome/Safari terbaru." : "Link rusak atau terpotong. Coba salin ulang seluruh link.");
    }
  });

  /* terima data: tanya gabung / ganti */
  const impDlg = $("#import-dialog");
  let pending = null;
  function askImport(incoming) {
    pending = incoming;
    const inc = summarize(incoming), loc = summarize(store.data);
    const when = incoming.at ? ` (dikirim ${new Date(incoming.at).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })})` : "";
    $("#import-info").textContent = `Data dari perangkat lain${when}: ${inc.text}.`;
    $("#import-local").textContent = loc.empty
      ? "Perangkat ini belum punya isian, jadi data akan langsung dipakai."
      : `Di perangkat ini sudah ada: ${loc.text}.`;
    $("#imp-merge").textContent = loc.empty ? "Pakai data ini" : "Gabungkan dengan data di sini";
    $("#imp-replace").hidden = loc.empty;
    $("#import-help").textContent = loc.empty ? "" :
      "Gabungkan: semua centang digabung, dan jawaban dari link dipakai bila berbeda (jawaban yang hanya ada di sini tetap disimpan). Ganti: isian di perangkat ini dihapus dan diganti seluruhnya.";
    openDialog(impDlg);
  }
  function applyImport(mode) {
    if (!pending) return;
    const inc = pending, cur = store.data;
    if (mode === "replace") {
      store.data = { v: DATA_VERSION, checks: inc.checks, answers: inc.answers, read: inc.read, bonus: inc.bonus, hpht: inc.hpht || "", hpl: inc.hpl || "", hplAuto: !!inc.hplAuto, marks: inc.marks || {}, profile: { ...(inc.profile || {}) }, last: cur.last };
    } else {
      cur.checks = { ...cur.checks, ...inc.checks };
      cur.read = { ...cur.read, ...inc.read };
      cur.bonus = { ...(cur.bonus || {}), ...inc.bonus };
      if (inc.hpht) cur.hpht = inc.hpht;
      if (inc.hpl) { cur.hpl = inc.hpl; cur.hplAuto = !!inc.hplAuto; }
      cur.marks = { ...(cur.marks || {}), ...(inc.marks || {}) };
      cur.profile = cur.profile || {};
      if (inc.profile && inc.profile.nick) cur.profile.nick = inc.profile.nick;
      if (inc.profile && inc.profile.birth) cur.profile.birth = inc.profile.birth;
      for (const [k, v] of Object.entries(inc.answers)) if (String(v).trim()) cur.answers[k] = v;
    }
    pending = null;
    store.save();
    closeDialog(impDlg);
    current = null;
    route();
    updateProfileChip();
    toast(`Alhamdulillah, datamu sudah masuk, ${dik()}. Silakan lanjut mengisi. 🌷`);
  }
  $("#imp-merge").addEventListener("click", () => applyImport("merge"));
  $("#imp-replace").addEventListener("click", () => {
    if (confirm("Ganti semua isian di perangkat ini dengan data dari link?")) applyImport("replace");
  });

  /* buka lewat link #lanjut=... */
  async function checkIncomingLink() {
    const code = codeFrom(location.hash);
    if (!code) return false;
    history.replaceState(null, "", baseUrl() + (store.data.last ? "#" + store.data.last : ""));
    try {
      askImport(await unpackData(code));
    } catch (e) {
      toast(e.message === "browser" ? "Browser ini terlalu lama untuk membuka link ini. Coba Chrome/Safari terbaru." : "Link lanjutan rusak atau terpotong.");
    }
    return true;
  }

  function openDialog(d) {
    if (d.showModal) d.showModal();
    else d.setAttribute("open", "");
  }
  function closeDialog(d) {
    if (d.close) d.close();
    else d.removeAttribute("open");
  }
  document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => closeDialog(b.closest("dialog"))));

  /* versi & disclaimer: muncul sekali di kunjungan pertama, lalu bisa dibuka lagi dari footer / sidebar */
  const VERSION = CFG.version ? `Versi ${CFG.version}` : "";
  document.querySelectorAll("[data-version]").forEach((el) => (el.textContent = VERSION));
  if (SRV && SRV.home) {
    document.querySelectorAll("[data-home]").forEach((x) => { x.href = SRV.home; x.hidden = false; });
    document.body.classList.add("has-home");
  }
  document.querySelectorAll("[data-updated]").forEach((el) => (el.textContent = CFG.updated || ""));
  const dcDlg = $("#disclaimer-dialog");
  const DC_KEY = `${CFG.storageKey}-disclaimer`;
  const dcSeen = () => { try { return localStorage.getItem(DC_KEY) === "1"; } catch (e) { return false; } };
  const dcAck = () => { try { localStorage.setItem(DC_KEY, "1"); } catch (e) { /* mode privat: abaikan */ } };
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-disclaimer]")) { closeSidebar(); openDialog(dcDlg); }
    const go = e.target.closest("[data-close-disclaimer]");
    if (go) {
      // tutup dulu (dialog mengembalikan fokus ke tombol pembuka), baru pindah halaman
      e.preventDefault(); dcAck(); closeDialog(dcDlg);
      setTimeout(() => { location.hash = go.getAttribute("href").slice(1); }, 0);
    }
  });
  $("#dc-ok").addEventListener("click", () => { dcAck(); closeDialog(dcDlg); });
  dcDlg.addEventListener("close", dcAck);
  // popup disclaimer kunjungan pertama: dipanggil setelah buku terbuka (bukan di atas layar kunci minibook)
  const firstDisclaimer = () => setTimeout(() => {
    if (!dcSeen() && !document.body.classList.contains("locked") && !document.querySelector("dialog[open]")) openDialog(dcDlg);
  }, 600);

  /* isi pilihan bab di dialog cetak */
  $("#pr-scope").innerHTML =
    `<option value="all">Semua bab</option>` +
    printable.filter((c) => !MODE || inScope(c))
      .map((c) => `<option value="${c.id}">${c.book && !MODE ? "Minibook · " : ""}${chLabel(c)}: ${esc(c.name)}</option>`).join("");

  /* =====================================================================
     PROFIL: nama panggilan, tanggal lahir, HPHT & HPL
     ===================================================================== */
  const profile = () => (store.data.profile = store.data.profile || {});
  const nick = () => (MODE ? "" : (profile().nick || "").trim());
  const dik = () => (nick() ? `${HON} ${nick()}` : HON);
  // nama penerima minibook: dari tautan (&untuk=…), lalu diingat di perangkatnya
  const guest = () => (MODE ? (store.data["guest_" + MODE] || "").trim() : "");
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const unNick = (t) => (nick() ? t.replace(new RegExp(`\\b${HON} ${escRe(nick())}`, "g"), HON) : t);
  function cleanNick(v) {
    let t = String(v || "").replace(/\s+/g, " ").trim().replace(new RegExp(`^(${HON}|bunda|dik)\\.?\\s+`, "i"), "");
    if (t && t === t.toLowerCase()) t = t.replace(/(^|\s)\S/g, (c) => c.toUpperCase());
    return t.slice(0, 24);
  }
  function ageOn(birth, on) {
    const b = new Date(birth + "T00:00:00");
    if (!birth || isNaN(b)) return null;
    const d = on || new Date();
    let a = d.getFullYear() - b.getFullYear();
    const m = d.getMonth() - b.getMonth();
    if (m < 0 || (m === 0 && d.getDate() < b.getDate())) a--;
    return a;
  }
  // "Bun" → "Bun Eka" pada teks yang sudah dirender (judul & isian pengguna tidak disentuh)
  function personalize(root) {
    const w = MODE ? BOOKS[MODE].textHon : HON; // di minibook: sapaan di teks (mis. "Bang" → "Bang Fajar"); tanpa textHon tidak diubah
    if (!w) return;
    const n = MODE ? guest() : nick();
    if (!n || !root) return;
    const re = new RegExp(`\\b${w}\\b(?! ${escRe(n)})`, "g");
    const test = new RegExp(`\\b${w}\\b`);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      if (!test.test(node.nodeValue) || node.parentElement.closest("textarea, input, script, style")) continue;
      node.nodeValue = node.nodeValue.replace(re, `${w} ${n}`);
    }
  }
  function updateProfileChip() {
    const pf = profile(), n = nick();
    const age = ageOn(pf.birth);
    const st = pregNow();
    const preg = st.known && !st.future && !st.born ? `UK ${Math.floor(st.days / 7)} mg ${st.days % 7} hr` : "";
    const sub = [age != null ? `${age} tahun` : "", preg].filter(Boolean).join(" · ");
    $("#pc-avatar").textContent = n ? n.charAt(0).toUpperCase() : "👤";
    $("#pc-avatar").classList.toggle("has-name", !!n);
    $("#pc-name").textContent = n ? `Halo, ${HON} ${n}` : "Isi profilmu";
    $("#pc-sub").textContent = sub || (n ? "Atur profil" : "Supaya Ummi bisa menyapamu dengan nama");
  }
  function helloCard() {
    const old = $("#hello-card");
    if (old) old.remove();
    if (MODE || !current || current.id !== CFG.chapters[0].id || nick() || profile().helloDismissed) return;
    const first = $("#content .prose .sec");
    if (!first) return;
    first.insertAdjacentHTML("beforebegin", `<div class="hello-card" id="hello-card">
      <span class="hc-wave" aria-hidden="true">👋</span>
      <div class="hc-text"><b>Boleh Ummi tahu nama panggilanmu?</b><span>Supaya surat dan sapaan di ebook ini terasa lebih dekat, mis. “${HON} Aisyah”.</span></div>
      <button class="btn small" data-open-profile>Isi profil</button>
      <button class="hc-close" data-dismiss-hello aria-label="Nanti saja">✕</button></div>`);
  }

  const pDlg = $("#profile-dialog");
  let pfHplAuto = false; // HPL di dialog masih hasil hitungan otomatis?
  function profileHints() {
    const n = cleanNick($("#pf-nick").value);
    const birth = $("#pf-birth").value, hpht = $("#pf-hpht").value, hpl = $("#pf-hpl").value;
    $("#pf-nick-hint").innerHTML = n
      ? `Ummi akan menyapamu: <b>“${HON} ${esc(n)}”</b>`
      : `Kosongkan bila ingin disapa “${HON}” saja.`;
    let ok = true;
    const st = pregStatus(hpht, hpl);
    let bh = "";
    const now = ageOn(birth);
    if (birth && (now === null || now < 0 || new Date(birth) > new Date())) { bh = `<span class="pf-err">Tanggal lahir belum benar.</span>`; ok = false; }
    else if (now != null) {
      bh = `Usiamu sekarang <b>${now} tahun</b>`;
      const atHpl = st.known && !st.born ? ageOn(birth, st.hpl) : null;
      if (atHpl != null && atHpl !== now) bh += `, dan <b>${atHpl} tahun</b> saat HPL`;
      bh += ".";
      if (!st.known && now >= 35)
        bh += ` <span class="pf-warn">${now > 40 ? "Menurut patokan di subbab 3.4, kalau sedang berikhtiar, sebaiknya segera periksa ke dokter tanpa menunggu lama." : "Menurut patokan di subbab 3.4, periksakan diri ke dokter kalau belum hamil setelah 6 bulan berikhtiar."}</span>`;
    }
    $("#pf-birth-hint").innerHTML = bh;
    let hh = "";
    if (hpht && toDate(hpht) > today0()) { hh = `<span class="pf-err">HPHT tidak boleh lewat dari hari ini.</span>`; ok = false; }
    else if (st.known) hh = pregLine(st, true);
    else hh = "Kosongkan kalau belum hamil. HPL akan dihitung otomatis dengan rumus Naegele (subbab 4.2).";
    $("#pf-hpht-hint").innerHTML = hh;
    $("#pf-hpl-hint").textContent = hpl
      ? (pfHplAuto ? "Dihitung otomatis dari HPHT. Kalau dokter menetapkan HPL lain dari USG, ganti di sini." : "HPL ini yang dipakai untuk menghitung usia kehamilan dan Peta Perjalanan.")
      : "Dipakai untuk menghitung usia kehamilan dan Peta Perjalanan di Pembuka.";
    return ok;
  }
  function openProfile() {
    closeSidebar();
    const pf = profile();
    $("#pf-nick").value = pf.nick || "";
    $("#pf-birth").value = pf.birth || "";
    $("#pf-hpht").value = store.data.hpht || "";
    $("#pf-hpl").value = store.data.hpl || "";
    pfHplAuto = !!store.data.hplAuto;
    $("#pf-birth").max = $("#pf-hpht").max = isoDate(new Date());
    profileHints();
    openDialog(pDlg);
  }
  ["#pf-nick", "#pf-birth"].forEach((x) => $(x).addEventListener("input", profileHints));
  $("#pf-hpht").addEventListener("input", () => {
    if (!$("#pf-hpl").value || pfHplAuto) { $("#pf-hpl").value = naegele($("#pf-hpht").value); pfHplAuto = !!$("#pf-hpl").value; }
    profileHints();
  });
  $("#pf-hpl").addEventListener("input", () => { pfHplAuto = false; profileHints(); });
  $("#pf-nick").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); $("#pf-birth").focus(); } });
  $("#pf-clear").addEventListener("click", () => {
    ["#pf-nick", "#pf-birth", "#pf-hpht", "#pf-hpl"].forEach((x) => ($(x).value = ""));
    pfHplAuto = false;
    profileHints();
  });
  $("#pf-save").addEventListener("click", () => {
    if (!profileHints()) return;
    const pf = profile();
    const n = cleanNick($("#pf-nick").value);
    if (n) pf.nick = n; else delete pf.nick;
    if ($("#pf-birth").value) pf.birth = $("#pf-birth").value; else delete pf.birth;
    const d = store.data;
    if ($("#pf-hpht").value) d.hpht = $("#pf-hpht").value; else delete d.hpht;
    if ($("#pf-hpl").value) { d.hpl = $("#pf-hpl").value; d.hplAuto = pfHplAuto; } else { delete d.hpl; delete d.hplAuto; }
    store.save();
    closeDialog(pDlg);
    const y = window.scrollY;
    current = null;
    route();
    window.scrollTo({ top: y });
    updateProfileChip();
    toast(n ? `Profil tersimpan. Halo, ${HON} ${n} 🌷` : "Profil tersimpan.");
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-profile]")) openProfile();
    else if (e.target.closest("[data-dismiss-hello]")) {
      profile().helloDismissed = true;
      store.save();
      helloCard();
    }
  });

  /* =====================================================================
     PENCARIAN & PENANDA
     ===================================================================== */
  const norm = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/['’`ʼ‘]/g, "").toLowerCase();
  // versi ternormalisasi + peta indeks ke teks asli (untuk potongan kalimat & penyorotan)
  function normMap(s) {
    let n = "";
    const map = [];
    for (let i = 0; i < s.length; i++) {
      const piece = norm(s[i]);
      for (let k = 0; k < piece.length; k++) { n += piece[k]; map.push(i); }
    }
    return { n, map };
  }
  const hash = (s) => {
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  };

  /* ---------- indeks pencarian ---------- */
  const INDEX = [];
  (function buildIndex() {
    for (const ch of scoped) {
      for (const s of ch.sections) {
        const secTitle = s.intro ? "Pembuka bab" : plain(s.title);
        const add = (kind, text) => {
          const t = plain(String(text)).replace(/\\([\[\]])/g, "$1").trim();
          if (t.length > 1) INDEX.push({ ch, sec: s.id, secTitle, kind, text: t, n: norm(t) });
        };
        if (!s.intro) add("judul", plain(s.title));
        for (const b of s.blocks) {
          if (b.type === "h") add("judul", b.text);
          else if (b.type === "p") { if (!/embedded content/i.test(b.text)) add("teks", b.text); }
          else if (b.type === "quote") add("teks", b.text);
          else if (b.type === "ul" || b.type === "ol") b.items.forEach((x) => add(b.checklist ? "checklist" : b.questions ? "refleksi" : "daftar", x));
          else if (b.type === "table") b.rows.slice(1).forEach((r) => add("tabel", r.join(" · ")));
        }
      }
    }
    bonusItems().forEach((bn) => INDEX.push({ bonus: bn, secTitle: bn.category || "Bonus", kind: "bonus", text: `${bn.title}. ${bn.desc || ""}`, n: norm(`${bn.title} ${bn.desc || ""} ${bn.category || ""}`) }));
  })();

  function searchIndex(q) {
    const words = norm(q).split(/\s+/).filter((w) => w.length > 1);
    if (!words.length) return { words, hits: [] };
    const hits = [];
    for (const e of INDEX) {
      if (!words.every((w) => e.n.includes(w))) continue;
      let score = e.kind === "judul" ? 30 : e.kind === "bonus" ? 12 : 0;
      for (const w of words) {
        score += (e.n.split(w).length - 1) * 2;
        if (new RegExp(`(^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(e.n)) score += 4; // awal kata
      }
      hits.push({ e, score });
    }
    // urutan: per bab sesuai urutan buku, di dalam bab menurut skor
    const order = new Map(readable.map((c, i) => [c.id, i]));
    hits.sort((a, b) => {
      const ca = a.e.ch ? order.get(a.e.ch.id) : 999, cb = b.e.ch ? order.get(b.e.ch.id) : 999;
      return ca - cb || b.score - a.score;
    });
    return { words, hits };
  }

  function snippet(text, words, len = 150) {
    const { n, map } = normMap(text);
    let pos = -1;
    for (const w of words) { const k = n.indexOf(w); if (k >= 0 && (pos < 0 || k < pos)) pos = k; }
    const start0 = pos < 0 ? 0 : map[pos];
    let start = Math.max(0, start0 - 50);
    if (start > 0) { const sp = text.indexOf(" ", start); if (sp > 0 && sp < start0) start = sp + 1; }
    let end = Math.min(text.length, start + len);
    if (end < text.length) { const sp = text.lastIndexOf(" ", end); if (sp > start0) end = sp; }
    return (start > 0 ? "… " : "") + markWords(text.slice(start, end), words) + (end < text.length ? " …" : "");
  }
  function markWords(s, words) {
    const { n, map } = normMap(s);
    const ranges = [];
    for (const w of words) {
      let k = n.indexOf(w);
      while (k >= 0) { ranges.push([map[k], map[k + w.length - 1] + 1]); k = n.indexOf(w, k + w.length); }
    }
    ranges.sort((a, b) => a[0] - b[0]);
    let out = "", last = 0;
    for (const [a, b] of ranges) {
      if (a < last) continue;
      out += esc(s.slice(last, a)) + "<mark>" + esc(s.slice(a, b)) + "</mark>";
      last = b;
    }
    return out + esc(s.slice(last));
  }

  /* ---------- dialog pencarian ---------- */
  const sDlg = $("#search-dialog"), sInput = $("#search-input"), sOut = $("#search-results");
  const SUGGEST = CFG.searchSuggest || ["doa", "asam folat", "masa subur", "HPL", "buku KIA", "BPJS", "mual", "USG", "gerakan janin", "tidur miring", "kontraksi"];
  let lastHits = [], activeIdx = -1, sTimer;
  const recent = () => (store.data.recentSearch = store.data.recentSearch || []);

  function openSearch(q) {
    closeSidebar();
    openDialog(sDlg);
    if (q != null) sInput.value = q;
    renderSearch();
    setTimeout(() => { sInput.focus(); sInput.select(); }, 30);
  }
  function renderSearch() {
    const q = sInput.value.trim();
    if (norm(q).replace(/\s/g, "").length < 2) {
      const rec = recent();
      sOut.innerHTML = `${rec.length ? `<p class="sd-label">Pencarian terakhir</p><div class="sd-chips">${rec.map((r) => `<button class="chip" data-q="${esc(r)}">${esc(r)}</button>`).join("")}</div>` : ""}
        <p class="sd-label">Coba cari</p><div class="sd-chips">${SUGGEST.map((r) => `<button class="chip" data-q="${esc(r)}">${esc(r)}</button>`).join("")}</div>
        <p class="sd-tip">Tip: ketik dua kata atau lebih untuk hasil yang lebih tepat, mis. <i>asam folat</i>.</p>`;
      lastHits = [];
      return;
    }
    const { words, hits } = searchIndex(q);
    lastHits = hits.slice(0, 60);
    activeIdx = -1;
    if (!hits.length) {
      sOut.innerHTML = `<p class="sd-empty">Tidak ada hasil untuk “${esc(q)}”.<br>Coba kata lain atau periksa ejaannya.</p>
        <div class="sd-chips">${SUGGEST.slice(0, 6).map((r) => `<button class="chip" data-q="${esc(r)}">${esc(r)}</button>`).join("")}</div>`;
      return;
    }
    let html = `<p class="sd-count">${hits.length} hasil${hits.length > lastHits.length ? `, menampilkan ${lastHits.length} teratas` : ""}</p>`;
    let group = null;
    lastHits.forEach((h, i) => {
      const g = h.e.bonus ? "bonus" : h.e.ch.id;
      if (g !== group) {
        group = g;
        html += `<p class="sd-group">${h.e.bonus ? "🎁 Bonus &amp; Template" : (h.e.ch.label ? esc(h.e.ch.name) : `${esc(chLabel(h.e.ch))} · ${esc(h.e.ch.name)}`)}</p>`;
      }
      const kind = { judul: "Judul", checklist: "Checklist", refleksi: "Refleksi", tabel: "Tabel", bonus: "Bonus", daftar: "", teks: "" }[h.e.kind];
      html += `<button class="sd-hit" role="option" data-hit="${i}">
        <span class="sd-sec">${esc(h.e.secTitle)}${kind ? ` <em>${kind}</em>` : ""}</span>
        <span class="sd-snip">${snippet(h.e.text, words)}</span></button>`;
    });
    sOut.innerHTML = nick() ? html.replace(new RegExp(`\\b${HON}\\b`, "g"), esc(dik())) : html;
  }
  sInput.addEventListener("input", () => { clearTimeout(sTimer); sTimer = setTimeout(renderSearch, 120); });
  sInput.addEventListener("keydown", (e) => {
    const items = [...sOut.querySelectorAll(".sd-hit")];
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!items.length) return;
      e.preventDefault();
      activeIdx = (activeIdx + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      items.forEach((x, k) => x.classList.toggle("on", k === activeIdx));
      items[activeIdx].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      openHit(activeIdx >= 0 ? activeIdx : 0);
    }
  });
  sOut.addEventListener("click", (e) => {
    const c = e.target.closest("[data-q]");
    if (c) { sInput.value = c.dataset.q; renderSearch(); sInput.focus(); return; }
    const h = e.target.closest("[data-hit]");
    if (h) openHit(+h.dataset.hit);
  });
  function openHit(i) {
    const h = lastHits[i];
    if (!h) return;
    const q = sInput.value.trim();
    const rec = recent().filter((r) => r.toLowerCase() !== q.toLowerCase());
    rec.unshift(q);
    store.data.recentSearch = rec.slice(0, 6);
    store.save();
    closeDialog(sDlg);
    if (h.e.bonus) { location.hash = "#bonus"; return; }
    goTo(h.e.ch.id, h.e.sec, { text: h.e.text, words: norm(q).split(/\s+/).filter((w) => w.length > 1) });
  }

  /* ---------- lompat ke posisi + sorot ---------- */
  let pendingFocus = null;
  function goTo(chId, secId, focus) {
    pendingFocus = focus;
    const h = `#${chId}/${secId}`;
    if (decodeURIComponent(location.hash) === h) route();
    else location.hash = h;
  }
  const CANDIDATES = "p:not(.sd-label), li, h2, h3, h4, td, blockquote, figcaption, .q-text, .check .txt";
  function applyPendingFocus() {
    const f = pendingFocus;
    pendingFocus = null;
    if (!f) return;
    let el = null;
    if (f.bid) el = document.querySelector(`[data-bid="${f.bid}"]`);
    if (!el && f.text) {
      const key = norm(f.text).slice(0, 48);
      const scope = (f.sec && document.getElementById(f.sec)) || $("#content");
      const cands = [...scope.querySelectorAll(CANDIDATES)].filter((x) => !x.closest(".pq, .sd-hit"));
      const txt = (x) => norm(unNick(x.textContent));
      el = cands.find((x) => txt(x).includes(key)) ||
           cands.find((x) => (f.words || []).every((w) => txt(x).includes(w))) || null;
    }
    if (!el && f.sec) el = document.getElementById(f.sec);
    if (!el) return;
    const target = el.closest(".check, li, p, h2, h3, h4, td, blockquote, figure, .term, .feature, .q") || el;
    target.scrollIntoView({ block: "center" });
    if (f.words && f.words.length) highlightIn(target, f.words);
    target.classList.remove("flash");
    void target.offsetWidth;
    target.classList.add("flash");
    setTimeout(() => target.classList.remove("flash"), 2600);
  }
  function highlightIn(root, words) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      if (node.parentElement.closest("mark, textarea, input")) continue;
      const html = markWords(node.nodeValue, words);
      if (!html.includes("<mark>")) continue;
      const span = document.createElement("span");
      span.innerHTML = html.replace(/<mark>/g, '<mark class="hit">');
      node.replaceWith(...span.childNodes);
    }
  }

  /* ---------- penanda (bookmark) ---------- */
  const marks = () => (store.data.marks = store.data.marks || {});
  const MARKABLE = ".prose p:not(.small-note), .prose h3, .prose .checklist, .prose .doa, .prose .feature-grid, .prose .term-grid, .prose .term-list, .prose .table-wrap, .prose .q, .prose .toc-card, .prose .journey, .prose blockquote";
  let markables = [];
  function decorateChapter() {
    markables = [];
    updateMarksCount();
    if (!current || current.id === "bonus") { updateFab(); return; }
    const seen = new Map();
    document.querySelectorAll(MARKABLE).forEach((el) => {
      if (el.closest(".pq, .editor-note, .ref-note") || el.parentElement.closest(".checklist, .doa, .term-grid, .term-list, .feature-grid, .table-wrap, .toc-card, .journey")) return;
      const base = `${current.id}:${hash(norm(el.textContent).slice(0, 160))}`;
      const n = (seen.get(base) || 0) + 1;
      seen.set(base, n);
      el.dataset.bid = n > 1 ? `${base}-${n}` : base;
      el.classList.toggle("marked", !!marks()[el.dataset.bid]);
      markables.push(el);
    });
    if (MODE || !(current && current.book)) personalize($("#content"));
    helloCard();
    watchMarkables();
    updateFab();
  }
  // Paragraf yang sedang terlihat dipantau oleh IntersectionObserver (tanpa memaksa browser
  // menghitung ulang tata letak). "Posisi baca" = paragraf terlihat pertama dalam urutan bab.
  const visibleMarks = new Set(); // di "garis baca" (bagian atas layar)
  const onScreenMarks = new Set(); // di mana pun pada layar (cadangan)
  let markObserver = null, screenObserver = null;
  function watchMarkables() {
    [markObserver, screenObserver].forEach((o) => o && o.disconnect());
    visibleMarks.clear();
    onScreenMarks.clear();
    if (!("IntersectionObserver" in window)) { markObserver = screenObserver = null; return; }
    const top = (window.innerWidth <= 900 ? 72 : 16) + 32;
    const track = (set) => (entries) => {
      for (const e of entries) e.isIntersecting ? set.add(e.target) : set.delete(e.target);
      updateFab();
    };
    markObserver = new IntersectionObserver(track(visibleMarks), { rootMargin: `-${top}px 0px -40% 0px` });
    screenObserver = new IntersectionObserver(track(onScreenMarks), { rootMargin: `-${top}px 0px 0px 0px` });
    markables.forEach((el) => { markObserver.observe(el); screenObserver.observe(el); });
  }
  function currentMarkable() {
    if (!markObserver) {
      // cadangan untuk browser lama
      const top = (window.innerWidth <= 900 ? 72 : 16) + 8;
      return markables.find((el) => { const r = el.getBoundingClientRect(); return r.bottom > top + 24 && r.top < window.innerHeight * 0.6; }) || null;
    }
    for (const el of markables) if (visibleMarks.has(el)) return el;
    for (const el of markables) if (onScreenMarks.has(el)) return el;
    return null;
  }
  const fab = $("#mark-fab");
  function updateFab() {
    const onChapter = current && current.id !== "bonus" && markables.length;
    fab.hidden = !onChapter;
    if (!onChapter) return;
    const el = currentMarkable();
    const on = !!(el && marks()[el.dataset.bid]);
    fab.classList.toggle("on", on);
    fab.querySelector(".mf-text").textContent = on ? "Ditandai" : "Tandai";
    fab.setAttribute("aria-label", on ? "Hapus penanda di posisi ini" : "Tandai posisi ini");
  }
  window.addEventListener("scroll", () => { if (!markObserver) updateFab(); }, { passive: true });
  function sectionOf(el) {
    const sec = el.closest("section.sec");
    const s = sec && current.sections.find((x) => x.id === sec.id);
    return { sec: sec ? sec.id : "", secTitle: s ? (s.intro ? "Pembuka bab" : plain(s.title)) : "" };
  }
  fab.addEventListener("click", () => {
    const el = currentMarkable();
    if (!el) return;
    const id = el.dataset.bid;
    if (marks()[id]) {
      delete marks()[id];
      el.classList.remove("marked");
      toast("Penanda dihapus.");
    } else {
      const { sec, secTitle } = sectionOf(el);
      marks()[id] = { ch: current.id, sec, secTitle, snippet: el.textContent.replace(/\s+/g, " ").trim().slice(0, 160), note: "", at: Date.now() };
      el.classList.add("marked");
      toast("Posisi ini ditandai", { label: "Lihat penanda", onClick: openMarks });
    }
    store.save();
    updateFab();
    updateMarksCount();
  });
  function updateMarksCount() {
    const n = Object.keys(marks()).length;
    document.querySelectorAll("[data-marks-count]").forEach((x) => {
      x.textContent = n;
      if (x.classList.contains("marks-dot")) x.hidden = !n;
    });
  }

  const mDlg = $("#marks-dialog");
  function openMarks() {
    closeSidebar();
    renderMarks();
    openDialog(mDlg);
  }
  function renderMarks() {
    const all = Object.entries(marks());
    if (!all.length) {
      $("#marks-list").innerHTML = `<div class="mk-empty"><span aria-hidden="true">🔖</span>
        <p>Belum ada penanda.</p>
        <p class="muted">Saat membaca, ketuk tombol <b>🔖 Tandai</b> di pojok kanan bawah untuk menandai paragraf yang sedang kamu baca. Semua penandamu akan muncul di sini.</p></div>`;
      return;
    }
    const order = new Map(readable.map((c, i) => [c.id, i]));
    all.sort((a, b) => (order.get(a[1].ch) ?? 99) - (order.get(b[1].ch) ?? 99) || a[1].at - b[1].at);
    let html = "", group = null;
    for (const [id, m] of all) {
      const ch = readable.find((c) => c.id === m.ch);
      if (m.ch !== group) { group = m.ch; html += `<p class="sd-group">${ch ? (ch.label ? esc(ch.name) : `${esc(chLabel(ch))} · ${esc(ch.name)}`) : "Bab lain"}</p>`; }
      html += `<div class="mk-item" data-mid="${esc(id)}">
        <button class="mk-open" data-mk-open="${esc(id)}">
          <span class="sd-sec">${esc(m.secTitle || "")}</span>
          <span class="sd-snip">${esc(m.snippet)}${m.snippet.length >= 160 ? "…" : ""}</span>
        </button>
        <input class="mk-note" data-mk-note="${esc(id)}" value="${esc(m.note || "")}" placeholder="Tambah catatan (opsional)" maxlength="140">
        <div class="mk-foot"><span>${new Date(m.at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
          <button class="mk-del" data-mk-del="${esc(id)}">Hapus</button></div>
      </div>`;
    }
    $("#marks-list").innerHTML = html;
  }
  $("#marks-list").addEventListener("click", (e) => {
    const o = e.target.closest("[data-mk-open]");
    if (o) {
      const m = marks()[o.dataset.mkOpen];
      if (!m) return;
      closeDialog(mDlg);
      goTo(m.ch, m.sec, { bid: o.dataset.mkOpen, text: m.snippet, sec: m.sec });
      return;
    }
    const d = e.target.closest("[data-mk-del]");
    if (d) {
      delete marks()[d.dataset.mkDel];
      store.save();
      const el = document.querySelector(`[data-bid="${d.dataset.mkDel}"]`);
      if (el) el.classList.remove("marked");
      renderMarks();
      updateMarksCount();
      updateFab();
    }
  });
  $("#marks-list").addEventListener("change", (e) => {
    const n = e.target.closest("[data-mk-note]");
    if (!n || !marks()[n.dataset.mkNote]) return;
    marks()[n.dataset.mkNote].note = n.value.trim();
    store.save();
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-search]")) openSearch();
    else if (e.target.closest("[data-open-marks]")) openMarks();
  });
  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName) || document.activeElement.isContentEditable;
    if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing && !document.querySelector("dialog[open]"))) {
      e.preventDefault();
      openSearch();
    }
  });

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
    $("#brand-tag").textContent = (guest() ? `Untuk ${bkHon(MODE, guest())}. ` : "") + (bk.tagline || "");
    const mark = $(".brand-mark"); if (mark) mark.textContent = bk.mark || "✦";
    // disclaimer versi minibook: sapaan penerima & rujukan yang tidak ada di mode minibook
    if (bk.dcTitle) $("#dc-title").textContent = bk.dcTitle;
    if (bk.dcSource) $("#dc-src").textContent = bk.dcSource;
  } else {
    $("#brand-title").textContent = CFG.title;
    $("#brand-sub").textContent = CFG.subtitle;
    $("#brand-tag").textContent = CFG.tagline;
    const firstBook = Object.keys(BOOKS)[0];
    if (firstBook) {
      $("#bk-title").textContent = BOOKS[firstBook].title;
      $("#bk-kicker").textContent = BOOKS[firstBook].kind || "Minibook";
      $("#bk-share").dataset.shareBook = firstBook;
      $("#bk-share").setAttribute("aria-label", BOOKS[firstBook].shareLabel || "Kirim minibook");
    }
  }
  updateMarksCount();
  updateProfileChip();
  unlockBook().then(() => { firstDisclaimer(); return checkIncomingLink(); }).finally(() => {
    window.addEventListener("hashchange", async () => {
      if (await checkIncomingLink()) return;
      route();
    });
    route();
  });
  // auto-grow textarea yang sudah berisi
  // Ukur semua kolom refleksi sekaligus: satu kali hitung tata letak, bukan sekali per kolom.
  // Kolom kosong tidak perlu diukur (tinggi bawaan dari CSS sudah cukup).
  let growQueued = false;
  const growAll = () => {
    if (growQueued) return;
    growQueued = true;
    requestAnimationFrame(() => {
      growQueued = false;
      const tas = [...document.querySelectorAll("textarea[data-answer]")].filter((x) => x.value);
      tas.forEach((x) => (x.style.height = "auto"));
      const hs = tas.map((x) => x.scrollHeight);
      tas.forEach((x, i) => (x.style.height = hs[i] + 2 + "px"));
    });
  };
  new MutationObserver(growAll).observe($("#content"), { childList: true });
  growAll();
})();
