/* Tata letak gaya majalah: kepala subbab berilustrasi, drop cap, pull quote,
 * kotak tips/penting/doa, kartu istilah, dan daftar fitur.
 * Juga sisipan di tengah teks (`spots`: ilustrasi kecil / infografis dari src/infographics.js)
 * dan alur langkah bergambar (`flows`) — diatur di content/tata-letak.js.
 * Dipakai oleh app.js lewat window.MAG.
 */
(function () {
  "use strict";
  const LAYOUT = window.BOOK_LAYOUT || {};
  const IMAGES = window.BOOK_IMAGES || {};

  const CO = (window.BOOK_CONFIG || {}).callouts || {};
  const reOf = (list) => new RegExp(`^(${list.map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "i");
  // Judul ### yang isinya dijadikan kotak "Tips Ummi" / "Penting" (awal judul; diatur di src/config.js → callouts)
  const TIP_RE = reOf(CO.tip || ["Tips", "Saran Ummi", "Latihan", "Satu tips"]);
  const WARN_RE = reOf(CO.warn || ["Kapan perlu bantuan"]);
  const LETTER_RE = /pesan ummi|surat dari ummi/i;
  const INLINE_TIP_RE = /^(Tips kecil dari Ummi|Satu bisikan kecil dari Ummi|Satu ide kecil dari Ummi)/i;
  // Bagian ## khusus "Kapan Harus Segera ke Bidan atau Dokter" di akhir bab trimester
  const ALARM_RE = /^kapan harus segera/i;
  const TOC_RE = /(akan (kita )?(membahas|bicara|obrolkan)|hal yang akan kita|lima hal yang akan|Di bab ini|Isinya:\s*$|cukup \S+ hal:\s*$)/i;

  function create(h) {
    // h = { inline, plain, esc, slug, renderBlock }
    const { inline, plain, esc, slug, renderBlock, embed } = h;

    function art(key, motif, tone, seed) {
      const img = IMAGES[key];
      if (img) return `<img src="${img}" alt="" loading="lazy">`;
      return motif && window.ILLUS ? window.ILLUS.compose(motif, { tone, seed }) : "";
    }

    const secNum = (title) => {
      const m = title.match(/^(\d+\.\d+)\s+(.*)$/);
      return m ? { num: m[1], rest: m[2] } : null;
    };

    function heroArt(ch) {
      const L = LAYOUT[ch.id] || {};
      return art(ch.id, L.hero, L.tone, ch.num);
    }

    function sectionHead(ch, s, idx) {
      const L = LAYOUT[ch.id] || {};
      if (s.isReflection) return `<header class="sec-head small"><span class="sh-icon">${art("", "pen", "rose", 1)}</span><h2>${inline(s.title)}</h2></header>`;
      if (s.editor) return `<header class="sec-head small"><span class="sh-icon">${art("", "notebook", "gold", 3)}</span><h2>${inline(s.title)}</h2></header>`;
      if (ALARM_RE.test(s.title)) return `<header class="sec-head small alarm"><span class="sh-icon">${art("", "heartbeat", "rose", 4)}</span><h2>${inline(s.title)}</h2></header>`;
      if (LETTER_RE.test(s.title)) return `<header class="sec-head small"><span class="sh-icon">${art("", /surat/i.test(s.title) ? "pen" : "envelope", "rose", 2)}</span><h2>${inline(s.title)}</h2></header>`;
      const n = secNum(s.title);
      const rest = n ? n.rest : s.title;
      const ci = rest.indexOf(": ");
      const titleHtml = ci > 0
        ? `<h2><span class="sh-title">${inline(rest.slice(0, ci))}</span><span class="sh-deck">${inline(rest.slice(ci + 2))}</span></h2>`
        : `<h2><span class="sh-title">${inline(rest)}</span></h2>`;
      const tones = ["rose", "sage", "gold", "cream"];
      const fig = n
        ? art(`${ch.id.replace(/\d+$/, "")}${n.num.replace(".", "-")}`, (L.art || {})[n.num], tones[(idx + ch.num) % 4], idx)
        : art(`${ch.id}-${slug(s.title)}`, (L.art || {})[s.title], tones[(idx + ch.num) % 4], idx);
      return `<header class="sec-head${idx % 2 ? " flip" : ""}${fig ? "" : " no-art"}">
        <div class="sh-text">${n ? `<span class="sh-num">${n.num}</span>` : ""}${titleHtml}</div>
        ${fig ? `<figure class="sh-art">${fig}</figure>` : ""}
      </header>`;
    }

    const ucfirst = (s) => s.charAt(0).toUpperCase() + s.slice(1);
    const pullQuote = (q, side) =>
      `<aside class="pq${side ? " side" : ""}" aria-hidden="true"><p>${esc(ucfirst(q.replace(/^[,;\s]+/, "")))}</p></aside>`;

    const isBoldLead = (b) => b && b.type === "p" && /^\*\*[^*]+\*\*\s*\S/.test(b.text);
    const splitTerm = (t) => {
      const m = t.match(/^\*\*(.+?)\*\*\s*[:.,]?\s*(.*)$/);
      return m ? { term: m[1].replace(/[.:]$/, ""), body: m[2] } : { term: "", body: t };
    };

    /* ---------- sisipan & alur langkah (dari mesin Smart Kids Kit) ---------- */
    const INFO = () => window.INFO;
    const blockText = (b) =>
      b.type === "p" || b.type === "h" || b.type === "quote" ? plain(b.text)
        : b.items ? plain(b.items.join(" "))
        : b.rows ? plain(b.rows.map((r) => r.join(" ")).join(" "))
        : "";

    function spotFigure(sp, k) {
      let body = "";
      if (sp.info && INFO()) body = INFO().render(sp.info);
      else if (sp.art) body = art(sp.key || "", sp.art, sp.tone || ["sage", "gold", "rose", "cream"][k % 4], k);
      if (!body) return "";
      const kind = sp.info ? "info" : "spot";
      const side = sp.info ? "" : sp.side || (k % 2 ? "left" : "right");
      return `<figure class="${kind}${side ? " " + side : ""}">${body}${sp.caption ? `<figcaption>${inline(sp.caption)}</figcaption>` : ""}</figure>`;
    }

    function flow(b, icons) {
      const titled = b.items.every((x) => /^\*\*[^*]+\*\*/.test(x));
      return `<ol class="flow${icons ? " has-icons" : ""}" start="${b.start}">${b.items
        .map((raw, k) => {
          const it = splitTerm(raw);
          const ic = icons && icons[k] && INFO() ? INFO().icon(icons[k]) : "";
          const body = titled ? `<h4>${inline(it.term)}</h4>${it.body ? `<p>${inline(it.body)}</p>` : ""}` : `<p>${inline(raw)}</p>`;
          return `<li class="fl-step"><span class="fl-node" aria-hidden="true">${b.start + k}</span>${ic ? `<span class="fl-icon" aria-hidden="true">${ic}</span>` : ""}<div class="fl-body">${body}</div></li>`;
        })
        .join("")}</ol>`;
    }

    function renderBlocks(blocks, ctx) {
      let out = "";
      const spots = ctx.spots || [];
      // sisipan dengan jangkar teks: diletakkan setelah blok yang memuat teks itu
      const afterBlock = (b) => {
        let extra = "";
        const t = b && spots.length ? blockText(b) : "";
        if (!t) return extra;
        spots.forEach((sp, k) => {
          if (sp.done || !sp.at || sp.at === "awal" || sp.at === "akhir") return;
          if (b.type === "h" ? t === sp.at || t.startsWith(sp.at) : t.includes(sp.at)) {
            sp.done = true;
            extra += spotFigure(sp, k);
          }
        });
        return extra;
      };
      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i];
        const i0 = i;
        do { // `continue` di dalam blok ini keluar ke pemeriksaan sisipan di bawah

        if (b.type === "h") ctx.lastH = b.text;

        // komponen tersemat dari naskah, mis. [embedded content: peta perjalanan …]
        if (b.type === "p" && /embedded content:\s*peta perjalanan/i.test(b.text) && embed) {
          out += embed("journey");
          continue;
        }

        // tanda tangan surat: "Peluk hangat," + **Ummi** + *Teman Ummi*
        // tanda tangan satu baris: "Dengan sayang, **Ummi — Teman Ummi**"
        const sig1 = b.type === "p" && b.text.trim().match(/^(Peluk hangat|Dengan sayang),?\s+\*\*([^*]+?)\s+[—–-]\s+([^*]+)\*\*$/i);
        if (sig1) {
          out += `<div class="signature"><span class="sig-greet">${esc(sig1[1])},</span><span class="sig-name">${esc(sig1[2])}</span><span class="sig-role">${esc(sig1[3])}</span></div>`;
          continue;
        }
        if (b.type === "p" && /^(Peluk hangat|Dengan sayang),?$/i.test(b.text.trim())) {
          let j = i + 1;
          const lines = [];
          while (j < blocks.length && blocks[j].type === "p" && /^\*/.test(blocks[j].text) && lines.length < 2) {
            const one = blocks[j++].text.trim().match(/^\*\*([^*]+)\*\*\s+\*([^*]+)\*$/); // "**Ummi** *Teman Ummi*" dalam satu baris
            if (one) lines.push(one[1], one[2]); else lines.push(plain(blocks[j - 1].text));
          }
          out += `<div class="signature"><span class="sig-greet">${inline(b.text)}</span>${lines[0] ? `<span class="sig-name">${esc(lines[0])}</span>` : ""}${lines[1] ? `<span class="sig-role">${esc(lines[1])}</span>` : ""}</div>`;
          i = j - 1;
          continue;
        }

        // kotak tips / penting: judul ### + isinya sampai judul berikutnya
        if (b.type === "h" && b.level === 3 && (TIP_RE.test(b.text) || WARN_RE.test(b.text))) {
          const warn = WARN_RE.test(b.text);
          const group = [];
          let j = i + 1;
          while (j < blocks.length && !(blocks[j].type === "h" && blocks[j].level <= 3)) group.push(blocks[j++]);
          out += `<aside class="callout ${warn ? "warn" : "tip"}">
            <span class="callout-tag">${warn ? "Penting" : "Tips Ummi"}</span>
            <h3 id="${slug(b.text)}">${inline(b.text)}</h3>${renderBlocks(group, { ...ctx, inCallout: true })}</aside>`;
          i = j - 1;
          continue;
        }

        // kutipan berisi doa (> **Arab** / > *transliterasi* / > "terjemahan") → kartu doa
        if (b.type === "quote" && b.children) {
          const kids = b.children;
          const k0 = kids[0] && kids[0].type === "p" && /^\*\*[^*]+\*\*$/.test(kids[0].text) && /[\u0600-\u06FF]/.test(kids[0].text) ? 1 : 0;
          const lat = kids[k0], tr = kids[k0 + 1];
          if (lat && tr && lat.type === "p" && tr.type === "p" && /^\*[^*].+\*$/.test(lat.text) && /^["“]/.test(tr.text)) {
            out += `<figure class="doa"><span class="doa-orn" aria-hidden="true">✦</span>
              ${k0 ? `<p class="doa-arab" lang="ar" dir="rtl">${esc(plain(kids[0].text))}</p>` : ""}
              <blockquote class="doa-latin">${inline(lat.text.slice(1, -1))}</blockquote>
              <figcaption>${kids.slice(k0 + 1).map((x) => inline(x.text || "")).join(" ")}</figcaption></figure>`;
            continue;
          }
          // kutipan berjudul "🎁 …" → kotak hadiah/bonus
          if (kids[0] && kids[0].type === "p" && /^\*\*\s*🎁/u.test(kids[0].text)) {
            out += `<aside class="callout tip gift"><span class="callout-tag">Bonus</span>
              <h3>${inline(kids[0].text.replace(/^\*\*\s*🎁\s*/u, "").replace(/\*\*$/, ""))}</h3>${kids.slice(1).map((k) => (k.type === "p" && /^\*\*[^*]+\*\*$/.test(k.text.trim()) ? `<p class="alarm-title gift-title">${inline(plain(k.text))}</p>` : renderBlock(k))).join("")}${
              (() => { const r = ((window.BOOK_BONUS || {}).items || []).find((x) => x.read); return r ? `<p><a class="btn small" href="#${r.read}">Baca ${r.title.replace(/[“”"]/g, "")} sekarang →</a></p>` : ""; })()
            }</aside>`;
            continue;
          }
          // kutipan dengan judul tebal + daftar → kotak tanda bahaya
          if (kids.some((x) => x.type === "ul" || x.type === "ol") || (kids[0] && kids[0].type === "p" && /^\*\*\s*kapan harus segera/i.test(kids[0].text))) {
            const head = kids[0].type === "p" && /^\*\*.+\*\*$/.test(kids[0].text) ? kids[0] : null;
            out += `<aside class="callout warn alarm"><span class="callout-tag">Tanda bahaya</span>
              ${head ? `<p class="alarm-title">${inline(plain(head.text).replace(/^\W*(Kotak Penting:\s*)?/u, ""))}</p>` : ""}${(head ? kids.slice(1) : kids).map((k, j, arr) => (k.type === "p" && /^\*\*[^*]+\*\*$/.test(k.text.trim()) && arr[j + 1] && arr[j + 1].type === "ul" ? `<p class="alarm-title">${inline(plain(k.text))}</p>` : renderBlock(k))).join("")}</aside>`;
            continue;
          }
        }

        // kartu doa: transliterasi miring + terjemahan dalam tanda kutip
        if (b.type === "p" && /^\*[^*].+\*$/.test(b.text) && !/ditinjau|Rujukan/i.test(b.text) &&
            blocks[i + 1] && blocks[i + 1].type === "p" && /^["“]/.test(blocks[i + 1].text)) {
          out += `<figure class="doa"><span class="doa-orn" aria-hidden="true">✦</span>
            <blockquote class="doa-latin">${inline(b.text.slice(1, -1))}</blockquote>
            <figcaption>${inline(blocks[i + 1].text)}</figcaption></figure>`;
          i++;
          continue;
        }

        // tips kecil di tengah paragraf
        if (b.type === "p" && INLINE_TIP_RE.test(b.text) && !ctx.inCallout) {
          out += `<aside class="callout tip mini"><span class="callout-tag">Tips Ummi</span><p>${inline(b.text)}</p></aside>`;
          continue;
        }

        // ≥3 paragraf berturut-turut yang diawali istilah tebal → kartu
        if (isBoldLead(b) && !ctx.inCallout) {
          let j = i;
          while (isBoldLead(blocks[j])) j++;
          if (j - i >= 3) {
            const items = blocks.slice(i, j).map((x) => splitTerm(x.text));
            const short = items.every((x) => x.body.length <= 380);
            out += `<div class="${short ? "term-grid" : "term-list"}">${items
              .map((x, k) => `<div class="term"><span class="term-k">${String(k + 1).padStart(2, "0")}</span><h4>${inline(x.term)}</h4><p>${inline(x.body)}</p></div>`)
              .join("")}</div>`;
            i = j - 1;
            continue;
          }
        }

        // daftar isi lampiran: "**Lampiran A** — Judul"
        if (ctx.intro && b.type === "ul" && b.items.length > 1 && b.items.every((t) => /^\*\*Lampiran [A-Z]\*\*/.test(t))) {
          const secs = ctx.chapter.sections.filter((s) => /^Lampiran [A-Z]\b/.test(s.title));
          out += `<nav class="toc-card"><span class="toc-label">Isi lampiran</span><ol>${b.items
            .map((x) => {
              const L = x.match(/^\*\*Lampiran ([A-Z])\*\*\s*[—-]\s*(.*)$/);
              const sec = L && secs.find((s) => s.title.startsWith(`Lampiran ${L[1]}`));
              return `<li>${sec ? `<a href="#${ctx.chapter.id}/${sec.id}">` : ""}<span class="toc-n">${L ? L[1] : "•"}</span><span>${inline(L ? L[2] : x)}</span>${sec ? "</a>" : ""}</li>`;
            })
            .join("")}</ol></nav>`;
          continue;
        }

        // daftar "Di bab ini…" di pembuka
        if (ctx.intro && (b.type === "ol" || b.type === "ul") && !b.checklist && i > 0 && blocks[i - 1].type === "p" && (TOC_RE.test(blocks[i - 1].text) || (b.items.length > 2 && b.items.every((t) => /\(subbab \d+\.\d+\)\.?$/.test(t))))) {
          const secs = ctx.chapter.sections.filter((s) => !s.intro && /^\d+\.\d+/.test(s.title));
          const link = secs.length === b.items.length;
          out += `<nav class="toc-card"><span class="toc-label">Dalam bab ini</span><ol>${b.items
            .map((x, k) => `<li>${link ? `<a href="#${ctx.chapter.id}/${secs[k].id}">` : ""}<span class="toc-n">${String(k + 1).padStart(2, "0")}</span><span>${inline(link ? x.replace(/\s*\(subbab \d+\.\d+\)/i, "") : x)}</span>${link ? "</a>" : ""}</li>`)
            .join("")}</ol></nav>`;
          continue;
        }

        // daftar bernomor yang diberi ikon di tata-letak.js (flows) → alur langkah bergambar
        if (b.type === "ol" && !b.checklist && !b.questions && b.items.length >= 2) {
          const flows = (LAYOUT[ctx.chapter.id] || {}).flows || {};
          const first = plain(b.items[0] || "");
          const key = Object.keys(flows).find((k) => first.startsWith(k));
          if (key) { out += flow(b, flows[key]); continue; }
        }

        // daftar biasa yang semua butirnya diawali istilah tebal → kartu fitur
        if ((b.type === "ul" || b.type === "ol") && !b.checklist && !b.questions && !ctx.editor &&
            b.items.length >= 3 && b.items.length <= 6 && b.items.every((x) => /^\*\*[^*]+\*\*/.test(x))) {
          const items = b.items.map(splitTerm);
          const avg = items.reduce((a, x) => a + x.body.length, 0) / items.length;
          out += `<div class="feature-grid${avg > 240 ? " wide" : ""}">${items
            .map((x, k) => `<div class="feature"><span class="feature-k">${k + 1}</span><h4>${inline(x.term)}</h4>${x.body ? `<p>${inline(x.body)}</p>` : ""}</div>`)
            .join("")}</div>`;
          if (new RegExp(`^Isi ${(window.BOOK_CONFIG || {}).title}`, "i").test(ctx.lastH || ""))
            out += `<p class="cta-row"><a class="btn" href="#bonus">🎁 Buka halaman Bonus &amp; Template</a></p>`;
          continue;
        }

        // paragraf biasa: lead + drop cap, lalu pull quote bila cocok
        if (b.type === "p" && !/^\*\*.+\*\*$/.test(b.text) && !/^\*[^*].*\*$/.test(b.text)) {
          let cls = "";
          if (!ctx.leadDone && !ctx.inCallout && ctx.lead && plain(b.text).length >= 80) {
            cls = ctx.intro ? "opening dropcap" : "lead dropcap";
            ctx.leadDone = true;
          }
          if (ctx.quote && !ctx.quote.done && b === ctx.quote.before) {
            ctx.quote.done = true;
            out += pullQuote(ctx.quote.text, true);
          }
          out += `<p${cls ? ` class="${cls}"` : ""}>${inline(b.text)}</p>`;
          if (ctx.quote && !ctx.quote.done && b === ctx.quote.after) {
            ctx.quote.done = true;
            out += pullQuote(ctx.quote.text, ctx.quote.side);
          }
          continue;
        }

        out += renderBlock(b);
        } while (false);
        for (let j = i0; j <= i; j++) out += afterBlock(blocks[j]);
      }
      return out;
    }

    // Pull quote diletakkan agak jauh dari kalimat aslinya: sesudah paragraf berikutnya,
    // atau sebelum paragraf sebelumnya bila sumbernya paragraf terakhir.
    function quoteAnchor(blocks, text) {
      const isP = (b) => b && b.type === "p" && !/^\*/.test(b.text) && !INLINE_TIP_RE.test(b.text);
      const k = blocks.findIndex((b) => b.type === "p" && plain(b.text).includes(text));
      if (k < 0) return null;
      if (isP(blocks[k + 1]) && isP(blocks[k + 2])) return blocks[k + 1];
      if (isP(blocks[k - 2]) && k - 2 > 0) return blocks[k - 2];
      if (isP(blocks[k + 1])) return blocks[k + 1];
      return blocks[k];
    }

    function sideAnchor(blocks, text, intro) {
      const isP = (b) => b && b.type === "p" && !/^\*/.test(b.text) && !INLINE_TIP_RE.test(b.text);
      const k = blocks.findIndex((b) => b.type === "p" && plain(b.text).includes(text));
      if (k < 0) return null;
      let best = null, dist = 1e9;
      for (let i = intro ? 1 : 1; i < blocks.length; i++) {
        if (i === k || i === k + 1 || !isP(blocks[i])) continue;
        let chars = 0;
        for (let r = i; isP(blocks[r]); r++) chars += blocks[r].text.length;
        if (chars < 380) continue;
        const d = Math.abs(i - k);
        if (d < dist) { dist = d; best = blocks[i]; }
      }
      return dist <= 6 ? best : null;
    }

    function renderSection(ch, s, idx) {
      const L = LAYOUT[ch.id] || {};
      const n = secNum(s.title);
      const qKey = s.intro ? "0" : n ? n.num : s.title;
      const qText = qKey && (L.quotes || {})[qKey];
      const special = s.isReflection || s.editor || ALARM_RE.test(s.title) || /pesan ummi/i.test(s.title); // surat pembuka tetap memakai drop cap
      const spots = ((L.spots || {})[qKey] || []).map((x) => ({ ...x }));
      const ctx = {
        chapter: ch,
        editor: !!s.editor,
        spots,
        intro: !!s.intro,
        lead: !special,
        leadDone: false,
        quote: qText ? { text: qText, side: idx % 2 === 1, done: false } : null,
      };
      if (ctx.quote) {
        // Kutipan samping (mengambang di kanan) diletakkan SEBELUM rangkaian paragraf yang cukup panjang
        // untuk mengalir di sebelahnya; bila tidak ada, kutipan dibuat selebar halaman.
        const before = ctx.quote.side ? sideAnchor(s.blocks, qText, !!s.intro) : null;
        if (before) ctx.quote.before = before;
        else {
          ctx.quote.side = false;
          ctx.quote.after = quoteAnchor(s.blocks, qText);
        }
      }
      const head = s.intro ? "" : sectionHead(ch, s, idx);
      let body = "";
      spots.forEach((sp, k) => { if (sp.at === "awal") { sp.done = true; body += spotFigure(sp, k); } });
      body += renderBlocks(s.blocks, ctx);
      spots.filter((sp) => !sp.done).forEach((sp, k) => {
        if (sp.at && sp.at !== "akhir") console.warn(`[tata letak] sisipan ${ch.id} ${qKey} tidak ditemukan:`, sp.at);
        body += spotFigure(sp, k);
      });
      if (ctx.quote && !ctx.quote.done) console.warn(`[tata letak] kutipan ${ch.id} ${qKey} tidak ditemukan:`, qText);
      return { head, body, missingQuote: ctx.quote && !ctx.quote.done ? qText : null };
    }

    return { heroArt, renderSection };
  }

  window.MAG = { create };
})();
