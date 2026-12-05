#!/usr/bin/env python3
"""Naskah minibook "Untuk Calon Suami" (ekspor markdown dari Claude Docs)
→ content/cs-pembuka.md, cs-1.md … cs-6.md, cs-penutup.md.

Pakai:  python3 tools/convert_calon_suami.py   (lalu python3 build.py)
File cs-*.md DITIMPA setiap kali dijalankan; sunting naskah/untuk-calon-suami.md, bukan hasilnya.

Aturan:
- "## Bagian N: Judul"  → "# Bagian N: Judul" (satu file per bagian)
- "### N.x …" → "## N.x …", "#### …" → "### …"
- "### Pesan Ummi" → "## Pesan Ummi di Akhir Bagian"; "### Tugas Abang" tetap ### (jadi checklist)
- "### Catatan penulis …": dibuang, kecuali baris miring "*… ditinjau … sebelum terbit.*"
  yang dipertahankan sebagai catatan editor (tampil hanya bila showEditorNotes: true).
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "naskah" / "untuk-calon-suami.md"
OUT = ROOT / "content"
META = "*Untuk Calon Suami — Teman Ummi*"


def split_top(md: str):
    """Pisah per heading ## → [(judul, [baris])]"""
    out, cur = [], None
    for line in md.splitlines():
        m = re.match(r"^## (.+)$", line)
        if m:
            cur = (m.group(1).strip(), [])
            out.append(cur)
        elif cur:
            cur[1].append(line)
    return out


def body(lines, demote=True):
    """Geser heading satu tingkat ke atas & buang catatan penulis."""
    res, skipping, note = [], False, None
    for line in lines:
        m = re.match(r"^(#{3,4}) (.+)$", line)
        if m:
            title = m.group(2).strip()
            if re.match(r"(?i)catatan penulis", title):
                skipping = True
                continue
            skipping = False
            level = len(m.group(1)) - (1 if demote else 0)
            if re.fullmatch(r"(?i)pesan ummi", title):
                title, level = "Pesan Ummi di Akhir Bagian", 2
            elif re.fullmatch(r"(?i)tugas abang", title):
                level = 3
            res.append("#" * level + " " + title)
            continue
        if skipping:
            if note is None and re.match(r"^\*[^*].*ditinjau.*\*$", line.strip()):
                note = "*(" + line.strip().strip("*").rstrip(".") + ".)*"
            continue
        res.append(line)
    if note:
        res += ["", note]
    return "\n".join(res).strip() + "\n"


def main():
    parts = split_top(SRC.read_text(encoding="utf-8"))
    get = lambda pat: next((p for p in parts if re.match(pat, p[0])), None)
    files = {}

    # Pembuka: surat + cara membaca (### tetap ###)
    surat, cara = get(r"Pembuka"), get(r"Cara Membaca")
    files["cs-pembuka.md"] = (
        f"# Pembuka\n\n{META}\n\n## Surat dari Ummi\n\n" + body(surat[1], demote=False)
        + f"\n## {cara[0]}\n\n" + body(cara[1], demote=False)
    )

    for n in range(1, 7):
        title, lines = get(rf"Bagian {n}:")
        files[f"cs-{n}.md"] = f"# {title}\n\n{META}\n\n" + body(lines)

    penutup, refl = get(r"Penutup"), get(r"Lembar Refleksi")
    files["cs-penutup.md"] = (
        f"# Penutup\n\n{META}\n\n## Surat dari Ummi\n\n" + body(penutup[1], demote=False)
        + "\n## Lembar Refleksi\n\n" + body(refl[1], demote=False)
    )

    for name, text in files.items():
        (OUT / name).write_text(text, encoding="utf-8")
        print(f"  {name}: {len(text.splitlines())} baris")


if __name__ == "__main__":
    main()
