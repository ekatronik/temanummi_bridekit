#!/usr/bin/env python3
"""Naskah minibook "Ayah Siaga" (../ayahsiaga/naskah/ayah-siaga.md)
→ content/ayah-pembuka.md, ayah-1.md … ayah-7.md, ayah-penutup.md.

Pakai:  python3 tools/convert_ayah_siaga.py   (lalu python3 build.py)
File ayah-*.md DITIMPA setiap kali dijalankan; sunting naskahnya, bukan hasilnya.

Aturan:
- "## Pembuka: …" → ayah-pembuka.md, "## Bagian N: Judul" → ayah-N.md, "## Penutup: …" → ayah-penutup.md
- "### …" → "## …", "#### …" → "### …"
- "### Catatan penulis …" dibuang, kecuali baris miring "*… ditinjau … sebelum terbit.*"
  yang menjadi catatan editor (tampil hanya bila showEditorNotes: true).
- Isi "Pesan Ummi" yang ditulis sebagai kutipan (> …) menjadi paragraf surat biasa.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT.parent / "ayahsiaga" / "naskah" / "ayah-siaga.md"
OUT = ROOT / "content"
META = "*Ayah Siaga — Teman Ummi*"


def split_top(md):
    out, cur = [], None
    for line in md.splitlines():
        m = re.match(r"^## (.+)$", line)
        if m:
            cur = (m.group(1).strip(), [])
            out.append(cur)
        elif cur:
            cur[1].append(line)
    return out


def body(lines):
    res, skipping, in_pesan, note = [], False, False, None
    for line in lines:
        m = re.match(r"^(#{3,4}) (.+)$", line)
        if m:
            title = m.group(2).strip()
            if re.match(r"(?i)catatan penulis", title):
                skipping = True
                continue
            skipping = False
            in_pesan = bool(re.fullmatch(r"(?i)pesan ummi", title))
            res.append("#" * (len(m.group(1)) - 1) + " " + title)
            continue
        if skipping:
            if note is None and re.match(r"^\*[^*].*ditinjau.*\*$", line.strip()):
                note = line.strip().strip("*").rstrip(".")
            continue
        if in_pesan and line.startswith(">"):
            line = line[1:].lstrip()
        res.append(line)
    if note:
        res += ["", f"\\[Catatan editor: {note}.\\]"]
    return res


def clean(text):
    text = text.replace("&#91;", "\\[")
    return re.sub(r"\n{3,}", "\n\n", text).strip() + "\n"


def main():
    parts = split_top(SRC.read_text(encoding="utf-8").replace("\r", ""))
    written = []
    for title, lines in parts:
        m = re.match(r"^Bagian (\d+)\s*:\s*(.+)$", title)
        if m:
            f = f"ayah-{m.group(1)}.md"
        elif title.lower().startswith("pembuka"):
            f = "ayah-pembuka.md"
        elif title.lower().startswith("penutup"):
            f = "ayah-penutup.md"
        else:
            continue
        md = f"# {title}\n\n{META}\n\n" + "\n".join(body(lines))
        (OUT / f).write_text(clean(md), encoding="utf-8")
        written.append(f)
    print("OK →", ", ".join(written))


if __name__ == "__main__":
    main()
