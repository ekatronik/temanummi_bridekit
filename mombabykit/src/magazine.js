/* Tata letak gaya majalah — Mom & Baby Kit.
 * Kepala subbab berilustrasi, drop cap, pull quote, kotak Tips/Pesan/Penting, kartu Mitos vs Fakta,
 * kotak "Kapan ke dokter", alur langkah bergambar, linimasa dari tabel, sumber rujukan,
 * serta ilustrasi & infografis sisipan di tengah teks (lihat `spots` di content/tata-letak.js).
 * Dipakai oleh app.js lewat window.MAG.
 */
(function () {
  "use strict";
  const LAYOUT = window.BOOK_LAYOUT || {};
  const IMAGES = window.BOOK_IMAGES || {};

  const TIP_RE = /^(Tips|Saran Ummi|Latihan|Cara menyendawakan)/i;
  const LETTER_RE = /pesan ummi|surat (dari|untuk|penutup)|kenalan dengan ummi/i;
  const WARN_RE = /^(Yang sebaiknya tidak dilakukan|Segera periksakan|Kapan demam harus|Kalau Bunda sudah terlanjur|Tanda bahaya)/i;
  const TOC_RE = /(akan (kita )?(membahas|bicara|obrolkan)|hal yang akan kita|Di bab ini)/i;
  const MYTH_RE = /^Mitos vs fakta/i;
  const DOC_RE = /^Kapan (ke dokter|dan ke mana|perlu konsultasi|harus bertindak)/i;
  const TOOLS_RE = /^(Alat untuk (Bunda|Ayah)|Misi Ayah|Tugas Ayah)/i;
  const SRC_RE = /^Informasi lanjutan/i;
  const REVIEW_RE = /^Lembar (Review|Refleksi)/i;
  const LABEL_RE = /^\*\*(Tips Ummi|Pesan Ummi|Catatan Ummi)\s*:?\*\*\s*:?\s*/i;
  const WARN_P_RE = /^\*\*(Jangan pernah|Jangan |Waspada|Segera bawa|Segera ke IGD|Bunda perlu segera|Penting)/i;

  function create(h) {
    const { inline, plain, esc, slug, renderBlock, embed } = h;
    const ILL = () => window.ILLUS;
    const INFO = () => window.INFO;

    function art(key, motif, tone, seed) {
      const img = IMAGES[key];
      if (img) return `<img src="${img}" alt="" loading="lazy">`;
      return motif && ILL() ? ILL().compose(motif, { tone, seed }) : "";
    }

    const secNum = (title) => {
      const m = title.match(/^(\d+\.\d+)\s+(.*)$/);
      return m ? { num: m[1], rest: m[2] } : null;
    };

    function sectionClass(s) {
      if (LETTER_RE.test(s.title)) return " letter";
      if (MYTH_RE.test(s.title)) return " myth-sec";
      if (DOC_RE.test(s.title)) return " doctor";
      if (TOOLS_RE.test(s.title)) return " tools";
      if (SRC_RE.test(s.title)) return " sources";
      return "";
    }

    function heroArt(ch) {
      const L = LAYOUT[ch.id] || {};
      return art(ch.id, L.hero, L.tone, ch.num);
    }

    // kepala kotak khusus: ikon kecil + label
    const SPECIAL_HEAD = [
      [MYTH_RE, "myth", "Mitos vs Fakta", "rose"],
      [DOC_RE, "stethoscope", "Kapan ke Dokter", "cream"],
      [/^Misi Ayah/i, "star", "Misi minggu ini", "gold"],
      [TOOLS_RE, "toolkit", "Checklist", "sage"],
      [SRC_RE, "bookshelf", "Bacaan lanjutan", "gold"],
      [REVIEW_RE, "pen", "Isi sendiri", "rose"],
    ];

    function sectionHead(ch, s, idx) {
      const L = LAYOUT[ch.id] || {};
      if (LETTER_RE.test(s.title))
        return `<header class="sec-head small"><span class="sh-icon">${art("", /surat/i.test(s.title) ? "letter" : /kenalan/i.test(s.title) ? "ummi" : "heartmail", "rose", 2)}</span><h2>${inline(s.title)}</h2></header>`;
      for (const [re, motif, tag, tone] of SPECIAL_HEAD) {
        if (re.test(s.title))
          return `<header class="sec-head small special"><span class="sh-icon">${art("", motif, tone, 1)}</span><div><span class="sh-tag">${tag}</span><h2>${inline(s.title)}</h2></div></header>`;
      }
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

    const isBoldLead = (b) => b && b.type === "p" && /^\*\*[^*]+\*\*\s*\S/.test(b.text) && !LABEL_RE.test(b.text) && !WARN_P_RE.test(b.text);
    const splitTerm = (t) => {
      const m = t.match(/^\*\*(.+?)\*\*\s*[:.,]?\s*(.*)$/);
      return m ? { term: m[1].replace(/[.:]$/, ""), body: m[2] } : { term: "", body: t };
    };
    const blockText = (b) =>
      b.type === "p" || b.type === "h" || b.type === "quote" ? plain(b.text)
      : b.items ? plain(b.items.join(" "))
      : b.rows ? plain(b.rows.map((r) => r.join(" ")).join(" "))
      : "";

    /* ---------- komponen ---------- */
    function flow(b, icons) {
      const items = b.items.map(splitTerm);
      const titled = b.items.every((x) => /^\*\*[^*]+\*\*/.test(x));
      return `<ol class="flow${icons ? " has-icons" : ""}" start="${b.start}">${b.items
        .map((raw, k) => {
          const it = items[k];
          const ic = icons && icons[k] && INFO() ? INFO().icon(icons[k]) : "";
          const body = titled
            ? `<h4>${inline(it.term)}</h4>${it.body ? `<p>${inline(it.body)}</p>` : ""}`
            : `<p>${inline(raw)}</p>`;
          return `<li class="fl-step"><span class="fl-node" aria-hidden="true">${b.start + k}</span>${ic ? `<span class="fl-icon" aria-hidden="true">${ic}</span>` : ""}<div class="fl-body">${body}</div></li>`;
        })
        .join("")}</ol>`;
    }

    function myths(b) {
      const rows = b.rows.slice(1);
      return `<div class="myths">${rows
        .map((r) => `<div class="myth">
          <div class="m-myth"><span class="m-tag"><b aria-hidden="true">✕</b> Mitos</span><p>${inline(r[0].replace(/^["“]|["”]$/g, ""))}</p></div>
          <div class="m-fact"><span class="m-tag"><b aria-hidden="true">✓</b> Fakta</span><p>${inline(r[1] || "")}</p></div></div>`)
        .join("")}</div>`;
    }

    function isTimeline(b) {
      if (b.type !== "table" || b.rows.length < 4) return false;
      const h0 = plain(b.rows[0][0] || "");
      return /^(Usia|Contoh jam|Waktu|Tahap|Jam)/i.test(h0) && b.rows[0].length <= 5;
    }
    function timeline(b) {
      const [head, ...rows] = b.rows;
      const two = head.length === 2;
      return `<ol class="tl${two ? " tl-2" : ""}" aria-label="${esc(plain(head.join(" · ")))}">${rows
        .map((r) => `<li><span class="tl-k">${inline(r[0])}</span><div class="tl-card">${two
          ? `<p>${inline(r[1] || "")}</p>`
          : `<dl>${r.slice(1).map((c, k) => (c.trim() ? `<div><dt>${inline(head[k + 1] || "")}</dt><dd>${inline(c)}</dd></div>` : "")).join("")}</dl>`
        }</div></li>`)
        .join("")}</ol>`;
    }

    function sources(b) {
      return `<ul class="src-list">${b.items
        .map((x) => {
          const m = x.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)\s*[—-]?\s*(.*)$/);
          if (!m) return `<li class="src">${inline(x)}</li>`;
          let host = "";
          try { host = new URL(m[2]).hostname.replace(/^www\./, ""); } catch (e) { /* abaikan */ }
          return `<li class="src"><a href="${esc(m[2])}" target="_blank" rel="noopener"><span class="src-t">${inline(m[1])}</span><span class="src-d">${inline(m[3])}</span><span class="src-h">${esc(host)} ↗</span></a></li>`;
        })
        .join("")}</ul>`;
    }

    function spotFigure(sp, k) {
      let body = "";
      if (sp.info && INFO()) body = INFO().render(sp.info);
      else if (sp.art) body = art(sp.key || "", sp.art, sp.tone || ["sage", "gold", "rose", "cream"][k % 4], k);
      if (!body) return "";
      const kind = sp.info ? "info" : "spot";
      const side = sp.info ? "" : sp.side || (k % 2 ? "left" : "right");
      return `<figure class="${kind}${side ? " " + side : ""}${sp.wide ? " wide" : ""}">${body}${sp.caption ? `<figcaption>${inline(sp.caption)}</figcaption>` : ""}</figure>`;
    }

    function renderBlocks(blocks, ctx) {
      ctx.skipTo = null;
      let out = "";
      const L = LAYOUT[ctx.chapter.id] || {};
      const spots = ctx.spots || [];
      const afterBlock = (b) => {
        let extra = "";
        if (!spots.length) return extra;
        const t = blockText(b);
        spots.forEach((sp, k) => {
          if (sp.done || !t) return;
          if (b.type === "h" ? t === sp.at || t.startsWith(sp.at) : t.includes(sp.at)) {
            sp.done = true;
            extra += spotFigure(sp, k);
          }
        });
        return extra;
      };

      for (let i = 0; i < blocks.length; i++) {
        const b = blocks[i];
        if (b.type === "h") ctx.lastH = b.text;
        const before = out.length;
        out += renderOne(blocks, i, b, ctx, L);
        // renderOne bisa melompati blok (grup); posisi baru disimpan di ctx.skipTo
        if (ctx.skipTo != null) {
          for (let j = i; j <= ctx.skipTo; j++) out += afterBlock(blocks[j]);
          i = ctx.skipTo;
          ctx.skipTo = null;
        } else if (out.length >= before) out += afterBlock(b);
      }
      return out;
    }

    function renderOne(blocks, i, b, ctx, L) {
      // komponen tersemat dari naskah: [embedded content: peta perjalanan …]
      if (b.type === "p" && /embedded content:\s*peta perjalanan/i.test(b.text) && embed) return embed("journey");

      // tanda tangan surat: "Peluk hangat," + **Ummi** + *Teman Ummi*
      if (b.type === "p" && /^(Peluk hangat|Dengan sayang),?$/i.test(b.text.trim())) {
        let j = i + 1;
        const lines = [];
        while (j < blocks.length && blocks[j].type === "p" && /^\*/.test(blocks[j].text) && lines.length < 2) lines.push(plain(blocks[j++].text));
        ctx.skipTo = j - 1;
        return `<div class="signature"><span class="sig-greet">${inline(b.text)}</span>${lines[0] ? `<span class="sig-name">${esc(lines[0])}</span>` : ""}${lines[1] ? `<span class="sig-role">${esc(lines[1])}</span>` : ""}</div>`;
      }

      // kotak tips / penting: judul ### + isinya sampai judul berikutnya
      if (b.type === "h" && b.level === 3 && (TIP_RE.test(b.text) || WARN_RE.test(b.text)) && !ctx.inCallout) {
        const warn = WARN_RE.test(b.text);
        const group = [];
        let j = i + 1;
        while (j < blocks.length && !(blocks[j].type === "h" && blocks[j].level <= 3)) group.push(blocks[j++]);
        ctx.skipTo = j - 1;
        return `<aside class="callout ${warn ? "warn" : "tip"}">
          <span class="callout-tag">${warn ? "Penting" : "Tips Ummi"}</span>
          <h3 id="${slug(b.text)}">${inline(b.text)}</h3>${renderBlocks(group, { ...ctx, inCallout: true, spots: ctx.spots })}</aside>`;
      }

      // "Tahap 1. …" → kartu tahap bernomor dengan garis penghubung
      const tm = b.type === "h" && b.level === 3 && b.text.match(/^Tahap (\d+)\.\s*(.*)$/);
      if (tm) {
        const group = [];
        let j = i + 1;
        while (j < blocks.length && !(blocks[j].type === "h" && blocks[j].level <= 3)) group.push(blocks[j++]);
        ctx.skipTo = j - 1;
        const last = !(blocks[j] && /^Tahap \d+\./.test(blocks[j].text || ""));
        return `<div class="stage${last ? " last" : ""}"><span class="stage-n" aria-hidden="true"><small>Tahap</small>${tm[1]}</span>
          <div class="stage-body"><h3 id="${slug(b.text)}">${inline(tm[2])}</h3>${renderBlocks(group, { ...ctx, inCallout: true })}</div></div>`;
      }

      // kartu doa: transliterasi miring + terjemahan dalam tanda kutip
      if (b.type === "p" && /^\*[^*].+\*$/.test(b.text) && !/^\*(Assalamu|Wassalamu|Bunda yang|Teman Ummi)/.test(b.text) &&
          blocks[i + 1] && blocks[i + 1].type === "p" && /^["“]/.test(blocks[i + 1].text)) {
        ctx.skipTo = i + 1;
        return `<figure class="doa"><span class="doa-orn" aria-hidden="true">✦</span>
          <blockquote class="doa-latin">${inline(b.text.slice(1, -1))}</blockquote>
          <figcaption>${inline(blocks[i + 1].text)}</figcaption></figure>`;
      }

      // "**Tips Ummi:** …", "**Pesan Ummi:** …" di tengah teks
      const lm = b.type === "p" && b.text.match(LABEL_RE);
      if (lm && !ctx.inCallout) {
        const heart = /pesan/i.test(lm[1]);
        return `<aside class="callout ${heart ? "heart" : "tip"} mini"><span class="callout-tag">${heart ? "♡ Pesan Ummi" : "✿ Tips Ummi"}</span><p>${inline(b.text.replace(LABEL_RE, ""))}</p></aside>`;
      }
      // "**Jangan pernah …**", "**Waspada …**" → peringatan kecil
      if (b.type === "p" && WARN_P_RE.test(b.text) && !ctx.inCallout && !ctx.doctor) {
        return `<aside class="callout warn mini"><span class="callout-tag">⚠ Penting</span><p>${inline(b.text)}</p></aside>`;
      }

      // Mitos vs fakta → kartu
      if (b.type === "table" && ctx.myth && b.rows[0].length === 2) return myths(b);
      // tabel usia/jam/tahap → linimasa
      if (isTimeline(b)) return timeline(b);

      // sumber rujukan
      if (ctx.sources && b.type === "ul") return sources(b);
      // tanda bahaya di kotak "Kapan ke dokter"
      if (ctx.doctor && b.type === "ul" && !b.checklist) return `<ul class="flags">${b.items.map((x) => `<li>${inline(x)}</li>`).join("")}</ul>`;

      // ≥3 paragraf berturut-turut yang diawali istilah tebal → kartu
      if (isBoldLead(b) && !ctx.inCallout && !ctx.doctor) {
        let j = i;
        while (isBoldLead(blocks[j])) j++;
        if (j - i >= 3) {
          const items = blocks.slice(i, j).map((x) => splitTerm(x.text));
          const short = items.every((x) => x.body.length <= 380);
          ctx.skipTo = j - 1;
          return `<div class="${short ? "term-grid" : "term-list"}">${items
            .map((x, k) => `<div class="term"><span class="term-k">${String(k + 1).padStart(2, "0")}</span><h4>${inline(x.term)}</h4><p>${inline(x.body)}</p></div>`)
            .join("")}</div>`;
        }
      }

      // daftar "Di bab ini…" di pembuka
      if (ctx.intro && b.type === "ol" && !b.checklist && i > 0 && blocks[i - 1].type === "p" && TOC_RE.test(blocks[i - 1].text)) {
        return `<nav class="toc-card"><span class="toc-label">Dalam bab ini</span><ol>${b.items
          .map((x, k) => `<li><span class="toc-n">${String(k + 1).padStart(2, "0")}</span><span>${inline(x)}</span></li>`)
          .join("")}</ol></nav>`;
      }

      // daftar bernomor → alur langkah (dengan ikon bila diatur di tata-letak.js → flows)
      if (b.type === "ol" && !b.checklist && !b.questions && b.items.length >= 2) {
        const flows = L.flows || {};
        const first = plain(b.items[0] || "");
        const key = Object.keys(flows).find((k) => first.startsWith(k)) || (flows[ctx.lastH] ? ctx.lastH : flows[ctx.secKey] ? ctx.secKey : null);
        const icons = key ? flows[key] : null;
        if (key) ctx.flowKeys = (ctx.flowKeys || 0) + 1;
        return flow(b, icons);
      }

      // daftar biasa yang semua butirnya diawali istilah tebal → kartu fitur
      if (b.type === "ul" && !b.checklist && !b.task && b.items.length >= 3 && b.items.length <= 6 &&
          b.items.every((x) => /^\*\*[^*]+\*\*/.test(x)) && !ctx.inCallout) {
        const items = b.items.map(splitTerm);
        const avg = items.reduce((a, x) => a + x.body.length, 0) / items.length;
        return `<div class="feature-grid${avg > 240 ? " wide" : ""}">${items
          .map((x, k) => `<div class="feature"><span class="feature-k">${k + 1}</span><h4>${inline(x.term)}</h4>${x.body ? `<p>${inline(x.body)}</p>` : ""}</div>`)
          .join("")}</div>`;
      }

      // contoh pesan WhatsApp → gelembung chat
      // "Kalimat yang bisa Ayah ucapkan": kutipan biasa “…” → gelembung chat
      if (b.type === "quote" && /^[“"]/.test(b.text.trim())) {
        return `<div class="chat-bubble"><span class="cb-head">💬 Coba ucapkan</span><p>${inline(b.text)}</p></div>`;
      }
      if (b.type === "quote" && /^\*[“"]/.test(b.text)) {
        return `<div class="chat-bubble"><span class="cb-head">💬 Contoh pesan</span><p>${inline(b.text.replace(/^\*|\*$/g, ""))}</p></div>`;
      }

      // paragraf biasa: lead + drop cap, lalu pull quote bila cocok
      if (b.type === "p" && !/^\*\*.+\*\*$/.test(b.text) && !/^\*[^*].*\*$/.test(b.text)) {
        let cls = "";
        let out = "";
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
        return out;
      }
      // kutipan curhat pembuka bab (paragraf miring dalam tanda kutip)
      if (b.type === "p" && ctx.intro && /^\*[“"]/.test(b.text)) return `<blockquote class="story">${inline(b.text.slice(1, -1))}</blockquote>`;

      return renderBlock(b);
    }

    function quoteAnchor(blocks, text) {
      const isP = (b) => b && b.type === "p" && !/^\*/.test(b.text) && !LABEL_RE.test(b.text);
      const k = blocks.findIndex((b) => b.type === "p" && plain(b.text).includes(text));
      if (k < 0) return null;
      if (isP(blocks[k + 1]) && isP(blocks[k + 2])) return blocks[k + 1];
      if (isP(blocks[k - 2]) && k - 2 > 0) return blocks[k - 2];
      if (isP(blocks[k + 1])) return blocks[k + 1];
      return blocks[k];
    }

    function sideAnchor(blocks, text) {
      const isP = (b) => b && b.type === "p" && !/^\*/.test(b.text) && !LABEL_RE.test(b.text);
      const k = blocks.findIndex((b) => b.type === "p" && plain(b.text).includes(text));
      if (k < 0) return null;
      let best = null, dist = 1e9;
      for (let i = 1; i < blocks.length; i++) {
        if (i === k || i === k + 1 || !isP(blocks[i])) continue;
        let chars = 0;
        for (let r = i; isP(blocks[r]); r++) chars += blocks[r].text.length;
        if (chars < 380) continue;
        const d = Math.abs(i - k);
        if (d < dist) { dist = d; best = blocks[i]; }
      }
      return dist <= 6 ? best : null;
    }

    function sectionKey(s) {
      const n = secNum(s.title);
      return s.intro ? "0" : n ? n.num : s.title;
    }

    function renderSection(ch, s, idx) {
      const L = LAYOUT[ch.id] || {};
      const qKey = sectionKey(s);
      const qText = qKey && (L.quotes || {})[qKey];
      const special = LETTER_RE.test(s.title) || MYTH_RE.test(s.title) || DOC_RE.test(s.title) || TOOLS_RE.test(s.title) || SRC_RE.test(s.title) || REVIEW_RE.test(s.title);
      const spots = ((L.spots || {})[qKey] || []).map((x) => ({ ...x }));
      const ctx = {
        chapter: ch,
        secKey: qKey,
        intro: !!s.intro,
        lead: !special,
        leadDone: false,
        myth: MYTH_RE.test(s.title),
        doctor: DOC_RE.test(s.title),
        sources: SRC_RE.test(s.title),
        spots,
        quote: qText ? { text: qText, side: idx % 2 === 1, done: false } : null,
      };
      if (ctx.quote) {
        const before = ctx.quote.side ? sideAnchor(s.blocks, qText) : null;
        if (before) ctx.quote.before = before;
        else {
          ctx.quote.side = false;
          ctx.quote.after = quoteAnchor(s.blocks, qText);
        }
      }
      const head = s.intro ? "" : sectionHead(ch, s, idx);
      // sisipan di awal bagian (at: "awal"): sebelum paragraf pertama
      let first = "";
      spots.forEach((sp, k) => { if (sp.at === "awal") { sp.done = true; first += spotFigure(sp, k); } });
      let body = first + renderBlocks(s.blocks, ctx);
      // sisipan dengan at: "akhir" (atau yang teksnya tidak ditemukan) diletakkan di akhir bagian
      spots.filter((sp) => !sp.done).forEach((sp, k) => {
        if (sp.at && sp.at !== "akhir") console.warn(`[tata letak] sisipan ${ch.id} ${qKey} tidak ditemukan:`, sp.at);
        body += spotFigure(sp, k);
      });
      if (ctx.quote && !ctx.quote.done) console.warn(`[tata letak] kutipan ${ch.id} ${qKey} tidak ditemukan:`, qText);
      return { head, body, missingQuote: ctx.quote && !ctx.quote.done ? qText : null };
    }

    function figureCount(ch) {
      const L = LAYOUT[ch.id] || {};
      let n = L.hero ? 1 : 0;
      n += Object.keys(L.art || {}).length;
      Object.values(L.spots || {}).forEach((a) => (n += a.length));
      n += Object.keys(L.flows || {}).length;
      return n;
    }

    return { heroArt, renderSection, sectionClass, figureCount };
  }

  window.MAG = { create };
})();
