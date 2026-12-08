/* Teman Ummi · Mom & Baby Kit e-course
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
  const isReady = (b) => !!(bonusUrl(b) || (b.code && b.code.trim()));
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
  let BABS = null; // diisi setelah daftar bab siap
  const inline = (s) =>
    babLinks(inlineBase(s).replace(/\[([^\]]+)\]/g, (m, k) => {
      const b = bonusByPlaceholder.get(k.trim().toLowerCase());
      return b ? bonusLink(b) : m;
    }));
  // "Bab 3" di dalam kalimat → tautan ke bab buku utama ("Bab 3 Mom & Baby Kit" juga).
  // Di dalam bab minibook, "Bagian 2" → bagian minibook itu. Dalam mode baca minibook (?baca=)
  // bab buku utama tidak ditautkan, karena tidak bisa dibuka di sana.
  let LINK_BOOK = null; // id buku (mis. "ayah") dari bab yang sedang dirender, diisi renderChapter
  function babLinks(html) {
    if (!BABS) return html;
    const main = esc(CFG.title).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`\\b(Bab|Bagian) (\\d{1,2})((?: ${main})?)\\b`, "g");
    return html.split(/(<a\b[^>]*>.*?<\/a>|<[^>]+>)/).map((part) => {
      if (part.startsWith("<")) return part;
      return part.replace(re, (m, kind, n) => {
        let c = null;
        if (kind === "Bab") c = MODE ? null : BABS.find((x) => !x.book && x.num === +n && !x.label);
        else if (LINK_BOOK) c = BABS.find((x) => x.book === LINK_BOOK && x.num === +n && !x.label);
        return c ? `<a class="xref" href="#${c.id}">${m}</a>` : m;
      });
    }).join("");
  }
  const inlineBase = (s) =>
    esc(s.replace(/\\([\[\]])/g, "$1"))
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (m, t, u) => `<a class="ext" href="${u}" target="_blank" rel="noopener">${t}</a>`)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g, "$1<em>$2</em>");
  const plain = (s) => s.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\*(.+?)\*/g, "$1");

  /* ---------- storage ---------- */
  /* Versi data: 2 = setelah Bab 4 "Siap Sehat Berdua" disisipkan (bab lama ≥ 4 bergeser +1). */
  const DATA_VERSION = 1; // ebook baru: belum ada migrasi data
  function migrateData(d) {
    if (!d || (d.v || 1) >= DATA_VERSION) return d;
    const shift = (s) => String(s).replace(/^bab-(\d+)/, (m, n) => (+n >= 4 ? `bab-${+n + 1}` : m));
    const remap = (obj) => Object.fromEntries(Object.entries(obj || {}).map(([k, v]) => [shift(k), v]));
    d.checks = remap(d.checks);
    d.answers = remap(d.answers);
    d.read = remap(d.read);
    const shiftSec = (s) => String(s || "").replace(/^(\d+)-/, (m, n) => (+n >= 4 ? `${+n + 1}-` : m));
    d.marks = Object.fromEntries(Object.entries(d.marks || {}).map(([k, m]) => [shift(k), { ...m, ch: shift(m.ch), sec: shiftSec(m.sec), secTitle: String(m.secTitle || "").replace(/^(\d+)\./, (x, n) => (+n >= 4 ? `${+n + 1}.` : x)) }]));
    if (d.last) d.last = shift(d.last);
    d.v = DATA_VERSION;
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
      if ((pm = t.match(/^\*Mom & Baby Kit\s*[—-]\s*(Bagian[^*]+)\*$/))) { part = pm[1].trim(); i++; continue; }
      if (/^\*(Mom & Baby Kit|Ayah Siaga)\b/.test(t)) { i++; continue; } // baris meta draf
      // catatan penulis/editor: "\[Catatan penulis: ...\]" atau "\[Opsional ...\]"
      if (/^\\\[(Catatan penulis|Catatan editor|Opsional)/i.test(t)) {
        const para = [];
        while (i < lines.length && lines[i].trim()) para.push(lines[i++].trim());
        blocks.push({ type: "enote", text: para.join(" ").replace(/^\\\[|\\\]$/g, "") });
        continue;
      }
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
        // kutipan berparagraf (mis. doa: transliterasi + terjemahan) → paragraf terpisah
        if (parts.includes("")) {
          parts.join("\n").split(/\n\s*\n/).forEach((x) => blocks.push({ type: "p", text: x.replace(/\n/g, " ").trim() }));
        } else blocks.push({ type: "quote", text: parts.join(" ") });
        continue;
      }
      if (/^[-*] /.test(t) || /^\d+\. /.test(t)) {
        const ordered = /^\d+\. /.test(t);
        const start = ordered ? parseInt(t, 10) : 1;
        const items = [];
        while (i < lines.length) {
          const l = lines[i].trim();
          const re = ordered ? /^\d+\. (.*)$/ : /^[-*] (.*)$/;
          const mm = l.match(re);
          if (mm) { items.push(mm[1].replace(/^\[[ xX]\]\s+/, "")); i++; continue; }
          if (!l && i + 1 < lines.length && re.test(lines[i + 1].trim()) && ordered) { i++; continue; }
          // baris lanjutan (indent) masuk item sebelumnya
          if (l && /^\s{2,}/.test(lines[i]) && items.length) { items[items.length - 1] += " " + l; i++; continue; }
          break;
        }
        const task = !ordered && items.length && items.every((x) => /^\[[ xX]\] /.test(x));
        blocks.push({ type: ordered ? "ol" : "ul", start, items: task ? items.map((x) => x.slice(4)) : items, task });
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
    const name = tm ? tm[2] : title;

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
    // buang bagian kosong (mis. judul ganda tanpa isi)
    const cleaned = sections.filter((s) => s.blocks.length);
    const seen = new Set();
    for (const s of cleaned) {
      let id = s.id, n = 2;
      while (seen.has(id)) id = s.id + "-" + n++;
      s.id = id; seen.add(id);
    }

    const checklists = [];
    const questions = [];
    for (const s of cleaned) {
      s.isReflection = /lembar (refleksi|review)/i.test(s.title);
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
        if (!pendingCl && b.task) {
          const n = checklists.filter((c) => c.section === s.id).length;
          pendingCl = { heading: s.title + (n ? ` ${n + 1}` : ""), hint: /alat untuk bunda/i.test(s.title) ? "Centang yang sudah Bunda siapkan atau lakukan." : "Centang yang sudah beres." };
        }
        if (pendingCl && (b.type === "ul" || b.type === "ol")) {
          const id = `${ch.id}:${slug(pendingCl.heading)}`;
          b.checklist = {
            id,
            heading: pendingCl.heading,
            kind: pendingCl.kind || "todo",
            hint: pendingCl.hint || "Centang yang sudah Bunda lakukan.",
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
    return { ...ch, num, name, title, part, sections: cleaned, checklists, questions };
  }

  const chapters = CFG.chapters.map((c, idx) => buildChapter(c, idx + 1));
  const readable = chapters.filter((c) => !c.comingSoon);
  BABS = readable;
  const printable = readable.filter((c) => c.checklists.length || c.questions.length);
  const chLabel = (c) => c.label || `${c.prefix || "Bab"} ${c.num}`;
  /* Minibook (mis. "Untuk Calon Suami") ikut di file yang sama, ditandai `book` di config.
     Dibuka dengan ?baca=ayah → mode baca minibook: hanya bab minibook yang tampil, tema warnanya sendiri. */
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
  const partName = (pt) => (pt.book ? `${(BOOKS[pt.book] || {}).kind || "Minibook"} · ${pt.title}` : pt.unnumbered ? pt.title : `Bagian ${pt.n} · ${pt.title}`);
  // Dalam mode minibook hanya bonus milik buku itu, plus bonus kit induk yang ditandai `alsoFor: ["ayah"]`.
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
          if (pt && pt !== lastPart && !pt.book) head = `<li class="part-label" aria-hidden="true"><span>${pt.tag || (pt.unnumbered ? "Akhir buku" : `Bagian ${pt.n}`)}</span>${esc(pt.title)}</li>`;
          lastPart = pt || lastPart;
          return head + chapterItem(ch);
        })
        .join("");
    };
    $("#chapter-nav").innerHTML = list(chapters.filter(inScope));
    const bk = $("#book-nav");
    if (bk) {
      const items = MODE ? [] : chapters.filter((c) => c.book);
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
            <span class="ch-num">${ch.label ? "✦" : ch.num}</span>
            <span class="ch-text"><span class="ch-label">${esc(chLabel(ch))}${ch.navTitle ? " · segera hadir" : ""}</span><span class="ch-title">${esc(ch.navTitle || "Segera hadir")}</span></span>
          </div></li>`;
        }
        const p = chapterProgress(ch);
        const active = ch.id === activeId;
        const subs = active
          ? `<ul class="sub">${ch.sections
              .filter((s) => !s.intro)
              .map((s) => `<li><a href="#${ch.id}/${s.id}" data-sec="${s.id}">${esc(s.title)}</a></li>`)
              .join("")}</ul>`
          : "";
        return `<li class="ch${active ? " active" : ""}${p.pct === 100 ? " complete" : ""}">
          <a class="ch-link" href="#${ch.id}">
            <span class="ch-num">${p.pct === 100 ? "✓" : ch.label ? "✦" : ch.num}</span>
            <span class="ch-text"><span class="ch-label">${ch.book && ch.label ? esc(ch.label) : ch.id === CFG.chapters[0].id ? "Mulai di sini" : chLabel(ch)}</span><span class="ch-title">${esc(ch.navTitle || ch.name)}</span>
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
      li.querySelector(".ch-num").textContent = p.pct === 100 ? "✓" : ch.label ? "✦" : ch.num;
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
        if (/^\*[^*].*\*$/.test(b.text) && /ditinjau|perlu dicek|sebelum terbit|^\*\(?Rujukan/i.test(b.text)) return renderNote(b.text);
        if (/^\*\*.+\*\*$/.test(b.text)) return `<p class="group-title">${inline(b.text)}</p>`;
        return `<p>${inline(b.text)}</p>`;
      case "enote":
        return CFG.showEditorNotes ? `<p class="editor-note"><span>Catatan penulis</span>${inline(b.text.replace(/^Catatan (penulis|editor):\s*/i, ""))}</p>` : "";
      case "quote":
        return `<blockquote>${inline(b.text)}</blockquote>`;
      case "hr":
        return `<hr>`;
      case "table": {
        const [head, ...rows] = b.rows;
        return `<div class="table-wrap"><table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead>
          <tbody>${rows.map((r) => `<tr>${r.map((c, k) => `<td data-label="${esc(plain(head[k] || ""))}">${cellHtml(c, head[k])}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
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

  function cellHtml(c, head) {
    if (/^bab/i.test(plain(head || "")) && /^\d+(\s*,\s*\d+)*$/.test(c.trim()))
      return c.split(",").map((n) => {
        const t = readable.find((x) => x.num === +n.trim() && !x.label);
        return t ? `<a class="bab-link" href="#${t.id}">Bab ${+n} →</a>` : esc(n);
      }).join(" ");
    const m = c.trim().match(/^Bab (\d+)$/);
    const target = m && !MODE && readable.find((x) => x.num === +m[1] && !x.label && !x.book);
    return target ? `<a class="bab-link" href="#${target.id}">${esc(c.trim())} →</a>` : inline(c);
  }

  /* ---------- peta perjalanan (Pembuka): mengikuti usia si kecil ---------- */
  const JOURNEY = window.BOOK_JOURNEY || { stages: [] };
  // dateStr = tanggal lahir si kecil, atau HPL bila belum lahir (tanggal di masa depan)
  function journeyStatus(dateStr) {
    if (!dateStr) return { idx: -1, days: null };
    const born = new Date(dateStr + "T00:00:00");
    if (isNaN(born)) return { idx: -1, days: null };
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const days = Math.round((today - born) / 86400000); // negatif = belum lahir (menuju HPL)
    const months = days / 30.44;
    const idx = JOURNEY.stages.findIndex((s) => months >= s.from && months < s.to);
    return { idx, days, months };
  }
  // "3 bulan 12 hari", "2 tahun 1 bulan", "H-20 menuju HPL"
  function babyAgeText(dateStr, short) {
    const st = journeyStatus(dateStr);
    if (st.days === null) return "";
    if (st.days < 0) return `H${st.days} menuju HPL`;
    if (st.days === 0) return short ? "Lahir hari ini" : "Hari ini hari lahirnya";
    const b = new Date(dateStr + "T00:00:00"), t = new Date();
    let m = (t.getFullYear() - b.getFullYear()) * 12 + t.getMonth() - b.getMonth();
    if (t.getDate() < b.getDate()) m--;
    if (st.days < 42) return `${st.days} hari`;
    if (m < 24) {
      const anchor = new Date(b); anchor.setMonth(b.getMonth() + m);
      const d = Math.round((t - anchor) / 86400000);
      return `${m} bulan${d > 0 && !short ? ` ${d} hari` : ""}`;
    }
    return `${Math.floor(m / 12)} tahun${m % 12 ? ` ${m % 12} bulan` : ""}`;
  }
  const babyName = () => ((store.data.profile || {}).baby || "").trim();
  function renderJourney() {
    const date = store.data.babyDate || "";
    const st = journeyStatus(date);
    const who = babyName() || "si kecil";
    const count =
      st.days === null ? "Isi tanggal lahir si kecil, atau HPL bila masih hamil, untuk melihat posisi Bunda di peta."
      : st.days < 0 ? `<b>H${st.days}</b> menuju hari perkiraan lahir. Semoga dimudahkan, ${esc(dik())} 🤍`
      : st.days === 0 ? `<b>Selamat datang, ${esc(who)}!</b> Barakallah, ${esc(dik())} 🤍`
      : `Usia ${esc(who)}: <b>${esc(babyAgeText(date))}</b>`;
    const stages = JOURNEY.stages
      .map((s, k) => {
        const state = st.idx < 0 ? (st.days !== null && st.months >= JOURNEY.stages[JOURNEY.stages.length - 1].to ? "past" : "") : k < st.idx ? "past" : k === st.idx ? "now" : "";
        const chips = (s.chapters || [])
          .map((id) => readable.find((c) => c.id === id))
          .filter(Boolean)
          .map((c) => `<a class="jr-chip" href="#${c.id}">${chLabel(c)}</a>`)
          .join("");
        return `<li class="jr-stage ${state}">
          <span class="jr-dot" aria-hidden="true">${state === "past" ? "✓" : s.icon || k + 1}</span>
          <div class="jr-card">
            <div class="jr-top"><span class="jr-when">${esc(s.when)}</span>${state === "now" ? `<span class="jr-here">Bunda di sini</span>` : ""}</div>
            <h4>${esc(s.title)}</h4>
            ${s.worry ? `<p class="jr-worry">${esc(s.worry)}</p>` : ""}
            <ul>${(s.items || []).map((x) => `<li>${inline(x)}</li>`).join("")}</ul>
            ${chips ? `<div class="jr-chips"><span>Baca:</span>${chips}</div>` : ""}
          </div></li>`;
      })
      .join("");
    const any = JOURNEY.anytime;
    const anyHtml = any
      ? `<div class="jr-anytime"><span class="jr-any-tag">${esc(any.when)}</span><p>${esc(any.text)}</p><div class="jr-chips">${(any.chapters || [])
          .map((id) => readable.find((c) => c.id === id)).filter(Boolean)
          .map((c) => `<a class="jr-chip" href="#${c.id}">${chLabel(c)}</a>`).join("")}</div></div>`
      : "";
    return `<div class="journey" id="journey">
      <div class="jr-date">
        <label for="baby-date">👶 Tanggal lahir si kecil <small>(atau HPL)</small></label>
        <input type="date" id="baby-date" value="${esc(date)}">
        <span class="jr-count">${count}</span>
      </div>
      ${JOURNEY.subtitle ? `<p class="jr-sub">${esc(JOURNEY.subtitle)}</p>` : ""}
      <ol class="jr-list">${stages}</ol>${anyHtml}</div>`;
  }
  document.addEventListener("change", (e) => {
    if (e.target.id !== "baby-date") return;
    if (e.target.value) store.data.babyDate = e.target.value;
    else delete store.data.babyDate;
    store.save();
    updateProfileChip();
    const el = $("#journey");
    if (el) el.outerHTML = renderJourney();
    const inp = $("#baby-date");
    if (inp) inp.focus({ preventScroll: true });
  });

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
          <textarea id="q-${slug(q.id)}" data-answer="${q.id}" rows="3" placeholder="Tulis jawaban Bunda di sini...">${esc(val)}</textarea>
        </li>`;
      })
      .join("")}</ol>`;
  }

  /* ---------- render: chapter ---------- */
  const mag = window.MAG.create({ inline, plain, esc, slug, renderBlock, embed: (k) => (k === "journey" ? renderJourney() : "") });
  function renderChapter(ch) {
    LINK_BOOK = ch.book || null;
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
            <span>✎ Jawaban Bunda tersimpan otomatis di browser ini. <button class="linkish" data-open-data>Pindah perangkat?</button></span>
            <span id="refl-count">${ch.questions.filter((q) => (store.data.answers[q.id] || "").trim()).length}/${ch.questions.length} terisi</span></div>`;
        }
        return `<section id="${s.id}" class="sec${s.intro ? " intro" : ""}${s.isReflection ? " reflection" : ""}${mag.sectionClass(s)}">
          ${head}${extra}${r.body}</section>`;
      })
      .join("");

    main.innerHTML = `
      <header class="ch-hero mag">
        <div class="hero-text">
        <div class="eyebrow">${partOf(ch) ? esc(partName(partOf(ch))) : ch.part ? esc(ch.part) : `${esc(CFG.title)} — ${esc(CFG.subtitle)}`}</div>
        <div class="hero-num${ch.label ? " word" : ""}" aria-hidden="true">${ch.label ? "✦" : String(ch.num).padStart(2, "0")}</div>
        <h1>${ch.label ? "" : `<span class="sr-only">${chLabel(ch)}: </span>`}${esc(ch.name)}</h1>
        ${ch.deck ? `<p class="hero-deck">${esc(ch.deck)}</p>` : ""}
        <div class="hero-meta">
          <span>${(() => { const n = ch.sections.filter((s) => /^\d+\.\d+ /.test(s.title)).length; return n ? `${n} subbab` : `${ch.sections.filter((s) => !s.intro && !/pesan ummi|surat/i.test(s.title)).length} bagian`; })()}</span>
          ${mag.figureCount(ch) ? `<span>${mag.figureCount(ch)} ilustrasi &amp; diagram</span>` : ""}
          ${todoItems ? `<span>${todoItems} poin checklist</span>` : ""}
          ${ch.questions.length ? `<span>${ch.questions.length} pertanyaan review</span>` : ""}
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
    $("#lk-hello").textContent = `Assalamu'alaikum, ${greetName()}.`;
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
        if (!pass) { err.textContent = `Ketik kata sandinya dulu, ${greetWord()}.`; return; }
        btn.disabled = true; err.textContent = "Memeriksa…";
        const ok = cryptoOk() && (await checkKunci(pass, kunci));
        if (!ok) {
          tries++;
          await new Promise((r) => setTimeout(r, Math.min(4000, 400 * tries))); // perlambat tebakan beruntun
          btn.disabled = false;
          err.textContent = tries >= 3 ? `Kata sandi belum cocok. Tanyakan lagi kepada ${(BOOKS[MODE] || {}).sender || "pengirimnya"}, ya. Huruf besar dan kecil dibedakan.` : "Kata sandi belum cocok. Coba lagi.";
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
  // Nama penerima ikut di tautan (&untuk=Fajar) supaya di minibook Ummi menyapa "Ayah Fajar".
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
    return (BOOKS[book].shareText || "{Ayah}, ini buku kecil dari Ummi.").replace(/\{[^}]+\}/, n ? `${BOOKS[book].greet || "Ayah"} ${n}` : (BOOKS[book].greet || "Ayah"));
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
    try { await navigator.clipboard.writeText(shareState.full); toast(`Pesan & tautan disalin. Tempel di chat untuk ${shareTo()}. 🤍`); }
    catch (e) { window.prompt(`Salin pesan ini untuk ${shareTo()}:`, shareState.full); }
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
      : `<div class="bc-icon" aria-hidden="true">${BONUS_ICONS[b.type] || "🎁"}</div>`;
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
          ${url
            ? `<a class="btn small" href="${esc(url)}" target="_blank" rel="noopener">${esc(b.button || BONUS_BTN[b.type] || "Buka")} ↗</a>`
            : ready ? "" : `<span class="btn small disabled" aria-disabled="true">Segera tersedia</span>`}
          ${ready ? `<label class="got-toggle"><input type="checkbox" data-bonus="${esc(b.id)}" ${got ? "checked" : ""}> Sudah kuambil</label>` : ""}
        </div>
      </div></div>`;
  }

  function minibookCard(b) {
    const first = chapters.find((c) => c.book === b.book);
    const share = MODE ? "" : `<button class="btn small ghost" data-share-book="${esc(b.book)}">Kirim ke ${esc(BOOKS[b.book].shareTo || "penerima")}</button>`;
    return `<div class="bonus-card minibook" data-cat="${esc(b.category || "")}">
      <div class="bc-icon" aria-hidden="true">${esc((BOOKS[b.book] || {}).mark || "📘")}</div>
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
      <p class="bonus-foot">${MODE ? esc(BOOKS[MODE].bonusFoot || "") : `Tautan bonus khusus untuk pembeli Mom &amp; Baby Kit. Mohon tidak disebarluaskan, ya, ${esc(dik())}. 🤍`}</p>`;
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
    if (current !== ch) {
      current = ch;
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
        const instant = wasOpen || !route.done; // buka langsung dari tautan: lompat tanpa animasi
        requestAnimationFrame(() => el.scrollIntoView({ behavior: instant ? "auto" : "smooth", block: "start" }));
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
          ? `<div class="p-refl"><h3>Lembar Review</h3>${ch.questions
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
      <div>Checklist${withAns ? " & Refleksi" : ""} · dicetak ${today}${CFG.version ? ` · Versi ${esc(CFG.version)}` : ""}</div>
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
    a.download = `bride-kit-cadangan-${new Date().toISOString().slice(0, 10)}.json`;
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
      c: Object.keys(data.checks || {}), a: data.answers || {}, r: Object.keys(data.read || {}), b: Object.keys(data.bonus || {}), k: data.babyDate || "", m: data.marks || {}, p: { n: (data.profile || {}).nick || "", b: (data.profile || {}).baby || "" },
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
    return { checks: toSet(p.c), answers: p.a || {}, read: toSet(p.r), bonus: toSet(p.b), babyDate: p.k || "", marks: p.m || {}, profile: { nick: (p.p || {}).n || "", baby: (p.p || {}).b || "" }, at: p.at };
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
    const hasProfile = !!(pf.nick || pf.baby || d.babyDate);
    const extra = (nM ? ` · ${nM} penanda` : "") + (hasProfile ? ` · profil${pf.nick ? ` (Bunda ${pf.nick})` : ""}` : "");
    return { nC, nA, nR, nM, text: `${nC} centang · ${nA ? `${nA} jawaban · ` : ""}${nR} bab selesai dibaca${extra}`, empty: !nC && !nA && !nR && !nM && !hasProfile };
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
    if (link.length > 60000) notes.push("Isian Bunda sangat panjang, sehingga linknya juga panjang. Kalau link terpotong saat dikirim, pakai “Unduh file cadangan”.");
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
      store.data = { v: DATA_VERSION, checks: inc.checks, answers: inc.answers, read: inc.read, bonus: inc.bonus, babyDate: inc.babyDate || "", marks: inc.marks || {}, profile: { ...(inc.profile || {}) }, last: cur.last };
    } else {
      cur.checks = { ...cur.checks, ...inc.checks };
      cur.read = { ...cur.read, ...inc.read };
      cur.bonus = { ...(cur.bonus || {}), ...inc.bonus };
      if (inc.babyDate) cur.babyDate = inc.babyDate;
      cur.marks = { ...(cur.marks || {}), ...(inc.marks || {}) };
      cur.profile = cur.profile || {};
      if (inc.profile && inc.profile.nick) cur.profile.nick = inc.profile.nick;
      if (inc.profile && inc.profile.baby) cur.profile.baby = inc.profile.baby;
      for (const [k, v] of Object.entries(inc.answers)) if (String(v).trim()) cur.answers[k] = v;
    }
    pending = null;
    store.save();
    closeDialog(impDlg);
    current = null;
    route();
    updateProfileChip();
    toast(`Alhamdulillah, data Bunda sudah masuk, ${dik()}. Silakan lanjut mengisi. 🌷`);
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

  /* isi pilihan bab di dialog cetak */
  $("#pr-scope").innerHTML =
    `<option value="all">Semua bab</option>` +
    printable.filter((c) => !MODE || inScope(c))
      .map((c) => `<option value="${c.id}">${c.book && !MODE ? "Minibook · " : ""}${chLabel(c)}: ${esc(c.name)}</option>`).join("");

  /* =====================================================================
     PROFIL: nama panggilan Bunda, nama si kecil, tanggal lahir / HPL
     ===================================================================== */
  const profile = () => (store.data.profile = store.data.profile || {});
  const nick = () => (MODE ? "" : (profile().nick || "").trim());
  const dik = () => (nick() ? `Bunda ${nick()}` : "Bunda");
  // nama penerima minibook di mode minibook: dari tautan (&untuk=…), lalu diingat di perangkatnya
  const greetWord = () => (MODE ? BOOKS[MODE].greet || "Ayah" : "Bunda");
  const greetName = () => (guest() ? `${greetWord()} ${guest()}` : greetWord());
  const shareTo = () => { const b = Object.values(BOOKS)[0] || {}; return b.shareTo || "penerima"; };
  const guest = () => (MODE ? (store.data["guest_" + MODE] || "").trim() : "");
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const unNick = (t) => (nick() ? t.replace(new RegExp(`\\bBunda ${escRe(nick())}`, "g"), "Bunda") : t);
  function cleanNick(v) {
    let t = String(v || "").replace(/\s+/g, " ").trim().replace(/^(bunda|bun|ibu|mama|umi)\.?\s+/i, "");
    if (t && t === t.toLowerCase()) t = t.replace(/(^|\s)\S/g, (c) => c.toUpperCase());
    return t.slice(0, 24);
  }
  // Sapaan "Bunda" → "Bunda Eka" hanya di surat & kotak Pesan Ummi (sekali per paragraf),
  // supaya tidak berulang-ulang di seluruh teks.
  function personalize(root) {
    const w = MODE ? (BOOKS[MODE].greet || "Ayah") : "Bunda"; // di minibook: "Ayah" → "Ayah Fajar"
    const n = MODE ? guest() : nick();
    if (!n || !root) return;
    const targets = root.querySelectorAll(".letter p, .letter-like, .callout.heart p, .dc-personal");
    targets.forEach((p) => {
      const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.parentElement.closest("textarea, input, script, style")) continue;
        const re = new RegExp(`\\b${w}\\b(?! ${escRe(n)})`);
        if (re.test(node.nodeValue)) { node.nodeValue = node.nodeValue.replace(re, `${w} ${n}`); break; }
      }
    });
  }
  function updateProfileChip() {
    const n = nick(), bn = babyName();
    const age = babyAgeText(store.data.babyDate || "", true);
    const sub = [bn, age].filter(Boolean).join(" · ");
    $("#pc-avatar").textContent = n ? n.charAt(0).toUpperCase() : "👤";
    $("#pc-avatar").classList.toggle("has-name", !!n);
    $("#pc-name").textContent = n ? `Halo, Bunda ${n}` : "Isi profil Bunda";
    $("#pc-sub").textContent = sub || (n ? "Tambahkan data si kecil" : "Supaya Ummi bisa menyapa Bunda dengan nama");
  }
  function helloCard() {
    const old = $("#hello-card");
    if (old) old.remove();
    if (MODE || !current || current.id !== CFG.chapters[0].id || nick() || profile().helloDismissed) return;
    const first = $("#content .prose .sec");
    if (!first) return;
    first.insertAdjacentHTML("beforebegin", `<div class="hello-card" id="hello-card">
      <span class="hc-wave" aria-hidden="true">👋</span>
      <div class="hc-text"><b>Boleh Ummi tahu nama panggilan Bunda?</b><span>Supaya surat dari Ummi terasa lebih dekat, mis. “Bunda Aisyah”. Bunda juga bisa mengisi tanggal lahir si kecil atau HPL.</span></div>
      <button class="btn small" data-open-profile>Isi profil</button>
      <button class="hc-close" data-dismiss-hello aria-label="Nanti saja">✕</button></div>`);
  }

  const pDlg = $("#profile-dialog");
  function profileHints() {
    const n = cleanNick($("#pf-nick").value);
    const bn = $("#pf-baby").value.trim();
    const date = $("#pf-date").value;
    $("#pf-nick-hint").innerHTML = n
      ? `Ummi akan menyapa: <b>“Bunda ${esc(n)}”</b>`
      : "Kosongkan bila ingin disapa “Bunda” saja.";
    $("#pf-baby-hint").textContent = bn ? `Nama ini tampil di profil dan Peta Perjalanan.` : "Boleh dikosongkan, atau isi nama panggilan si kecil.";
    let dh = "", ok = true;
    if (date) {
      const st = journeyStatus(date);
      if (st.days === null) { dh = `<span class="pf-err">Tanggal belum benar.</span>`; ok = false; }
      else if (st.days < -300) { dh = `<span class="pf-err">HPL terlalu jauh. Periksa lagi tanggalnya.</span>`; ok = false; }
      else if (st.days < 0) dh = `Si kecil belum lahir: <b>H${st.days}</b> menuju HPL. Peta Perjalanan akan menandai tahap “Menanti kelahiran”.`;
      else dh = `Usia si kecil sekarang <b>${esc(babyAgeText(date))}</b>. Tanggal ini dipakai di Peta Perjalanan.`;
      if (st.days > 0 && st.months > 48) dh += ` <span class="pf-warn">Buku ini menemani usia 0–3 tahun; untuk usia 4 tahun ke atas, lihat Penutup.</span>`;
    } else dh = "Isi tanggal lahir si kecil, atau hari perkiraan lahir (HPL) bila Bunda masih hamil.";
    $("#pf-date-hint").innerHTML = dh;
    return ok;
  }
  function openProfile() {
    closeSidebar();
    const pf = profile();
    $("#pf-nick").value = pf.nick || "";
    $("#pf-baby").value = pf.baby || "";
    $("#pf-date").value = store.data.babyDate || "";
    profileHints();
    openDialog(pDlg);
  }
  ["#pf-nick", "#pf-baby", "#pf-date"].forEach((s) => $(s).addEventListener("input", profileHints));
  $("#pf-nick").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); $("#pf-baby").focus(); } });
  $("#pf-baby").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); $("#pf-date").focus(); } });
  $("#pf-clear").addEventListener("click", () => {
    $("#pf-nick").value = ""; $("#pf-baby").value = ""; $("#pf-date").value = "";
    profileHints();
  });
  $("#pf-save").addEventListener("click", () => {
    if (!profileHints()) { $("#pf-date").focus(); return; }
    const pf = profile();
    const n = cleanNick($("#pf-nick").value);
    const bn = $("#pf-baby").value.replace(/\s+/g, " ").trim().slice(0, 24);
    if (n) pf.nick = n; else delete pf.nick;
    if (bn) pf.baby = bn; else delete pf.baby;
    if ($("#pf-date").value) store.data.babyDate = $("#pf-date").value; else delete store.data.babyDate;
    store.save();
    closeDialog(pDlg);
    const y = window.scrollY;
    current = null;
    route();
    window.scrollTo({ top: y });
    updateProfileChip();
    toast(n ? `Profil tersimpan. Halo, Bunda ${n} 🌷` : "Profil tersimpan.");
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
     VERSI & DISCLAIMER
     ===================================================================== */
  // versi server (temanummi.my.id): tombol kembali ke halaman utama untuk memilih seri lain
  if (SRV && SRV.home) {
    document.querySelectorAll("[data-home]").forEach((x) => { x.href = SRV.home; x.hidden = false; });
    document.body.classList.add("has-home");
  }
  document.querySelectorAll("[data-version]").forEach((x) => (x.textContent = CFG.version ? `Versi ${CFG.version}` : ""));
  document.querySelectorAll("[data-brand]").forEach((x) => (x.textContent = brandTitle()));
  const dDlg = $("#disclaimer-dialog");
  function renderDisclaimer() {
    const src = SOURCES["disclaimer.md"];
    if (!src) return "<p>Disclaimer belum tersedia.</p>";
    const { title, blocks } = parseBlocks(src);
    let out = `<h3 class="dc-title">${esc(title || "Disclaimer")}</h3>`;
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      if (b.type === "p" && /^(Peluk hangat|Dengan sayang),?$/i.test(b.text.trim())) {
        const lines = blocks.slice(i + 1, i + 3).filter((x) => x.type === "p").map((x) => plain(x.text));
        out += `<div class="signature"><span class="sig-greet">${esc(b.text)}</span>${lines[0] ? `<span class="sig-name">${esc(lines[0])}</span>` : ""}${lines[1] ? `<span class="sig-role">${esc(lines[1])}</span>` : ""}</div>`;
        i += lines.length;
        continue;
      }
      out += renderBlock(b);
    }
    return out;
  }
  function openDisclaimer() {
    closeSidebar();
    $("#disclaimer-body").innerHTML = renderDisclaimer();
    personalize($("#disclaimer-body"));
    openDialog(dDlg);
    dDlg.scrollTop = 0;
  }
  document.addEventListener("click", (e) => { if (e.target.closest("[data-open-disclaimer]")) openDisclaimer(); });
  // tautan kecil "Tentang isi ebook ini" di tempat yang relevan dalam naskah
  function disclaimerLinks() {
    for (const d of CFG.disclaimerLinks || []) {
      if (!current || current.id !== d.chapter) continue;
      const key = norm(d.after);
      const p = [...document.querySelectorAll("#content .prose p")].find((x) => norm(x.textContent).startsWith(key));
      if (p && !p.nextElementSibling?.classList.contains("dc-link"))
        p.insertAdjacentHTML("afterend", `<p class="dc-link"><button class="linkish" data-open-disclaimer>ⓘ Baca selengkapnya: Tentang isi ebook ini</button></p>`);
    }
  }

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
        if (!s.intro) add("judul", s.title);
        for (const b of s.blocks) {
          if (b.type === "h") add("judul", b.text);
          else if (b.type === "p") {
            const editorNote = /^\*[^*].*\*$/.test(b.text) && /ditinjau|perlu dicek|sebelum terbit/i.test(b.text);
            if (!/embedded content/i.test(b.text) && !(editorNote && !CFG.showEditorNotes)) add("teks", b.text);
          }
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
  const SUGGEST = ["ASI", "pelekatan", "tidur aman", "demam", "imunisasi", "MPASI", "stunting", "tersedak", "tantrum", "toilet training", "baby blues"];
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
        <p class="sd-tip">Tip: ketik dua kata atau lebih untuk hasil yang lebih tepat, mis. <i>mahar emas</i>.</p>`;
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
    sOut.innerHTML = html;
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
    disclaimerLinks();
    if (MODE || !(current && current.book)) personalize($("#content")); // bab minibook tidak dipersonalisasi dengan nama Bunda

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
        <p class="muted">Saat membaca, ketuk tombol <b>🔖 Tandai</b> di pojok kanan bawah untuk menandai paragraf yang sedang Bunda baca. Semua penanda Bunda akan muncul di sini.</p></div>`;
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
    $("#brand-tag").textContent = (guest() ? `Untuk ${greetName()}. ` : "") + (bk.tagline || "");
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
