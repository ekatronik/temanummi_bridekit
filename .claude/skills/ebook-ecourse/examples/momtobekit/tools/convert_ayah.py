#!/usr/bin/env python3
"""Naskah minibook "Untuk Ayah" (naskah/untuk-ayah.md)
→ content/ay-pembuka.md, ay-1.md … ay-6.md, ay-penutup.md (satu file per bagian).

Pakai:  python3 tools/convert_ayah.py   (lalu python3 build.py)
File ay-*.md DITIMPA setiap kali dijalankan; sunting naskah/untuk-ayah.md, bukan hasilnya.

Aturan:
- "## Pembuka: X" / "## Bagian N: X" / "## Penutup: X" → "# …" (satu file per bagian)
- "### …" → "## …", "#### …" → "### …"
- "## Lembar Refleksi Ayah" ikut di file Penutup sebagai "## Lembar Refleksi Ayah"
- Kotak "> **Tugas Ayah — Bagian N**" berisi daftar tugas tetap apa adanya (mesin membukanya jadi checklist).
- Bagian "Catatan untuk penulis" (bila ada) dibuang.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "naskah" / "untuk-ayah.md"
OUT = ROOT / "content"
META = "*Minibook untuk Ayah — Teman Ummi*"


def split_top(md: str):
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
    res, skipping = [], False
    for line in lines:
        m = re.match(r"^(#{3,4}) (.+)$", line)
        if m:
            title = m.group(2).strip()
            skipping = bool(re.match(r"(?i)catatan (untuk )?penulis", title))
            if skipping:
                continue
            res.append("#" * (len(m.group(1)) - 1) + " " + title)
            continue
        if not skipping:
            res.append(line)
    # buang garis pemisah di ujung
    while res and res[-1].strip() in ("", "---"):
        res.pop()
    return "\n".join(res).strip() + "\n"


def main():
    parts = split_top(SRC.read_text(encoding="utf-8"))
    get = lambda pat: next((p for p in parts if re.match(pat, p[0])), None)
    files = {}
    t, lines = get(r"Pembuka")
    files["ay-pembuka.md"] = f"# {t}\n\n{META}\n\n" + body(lines)
    for n in range(1, 7):
        t, lines = get(rf"Bagian {n}:")
        files[f"ay-{n}.md"] = f"# {t}\n\n{META}\n\n" + body(lines)
    t, lines = get(r"Penutup")
    rt, rlines = get(r"Lembar Refleksi")
    files["ay-penutup.md"] = f"# {t}\n\n{META}\n\n" + body(lines) + f"\n## {rt}\n\n" + body(rlines)
    for name, text in files.items():
        (OUT / name).write_text(text, encoding="utf-8")
        print("→", name, len(text.splitlines()), "baris")


if __name__ == "__main__":
    main()
