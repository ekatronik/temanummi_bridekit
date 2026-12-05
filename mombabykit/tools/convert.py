#!/usr/bin/env python3
"""Pecah naskah induk Mom & Baby Kit menjadi file per bab di content/.

Pakai:  python3 tools/convert.py
Sumber: naskah/Mom & Baby Kit - Naskah Ebook.md  (dokumen utuh dari penulis)

Aturan konversi:
- "## Bab N. Judul"      → content/bab-N.md dengan "# Bab N: Judul"
- "### Judul subbab"     → "## N.k Judul" (subbab bernomor, berilustrasi)
- Kotak khusus (Mitos vs fakta, Kapan ke dokter, Pesan Ummi, Alat untuk Bunda,
  Informasi lanjutan) → "## Judul" tanpa nomor (punya tampilan sendiri).
- Paragraf yang seluruhnya tebal (mis. "**Cara memulai:**") → "### Cara memulai"
- Minibook (MINIBOOKS, mis. Ayah Siaga) → content/ayah-0.md (Pengantar), content/ayah-N.md
- Bagian sebelum "# Bagian 1" → pembuka.md, "# Penutup" → penutup.md, "# Lampiran" → lampiran.md
- Tabel "Peta perjalanan Bunda" diganti komponen peta interaktif (content/peta.js).
- Pertanyaan isian dari naskah/Lembar Review.md disisipkan sebagai "## Lembar Review"
  tepat setelah kotak "Alat untuk Bunda" (sesudah kartu checklist) di tiap bab dan Penutup.

Catatan: setelah konversi, file di content/ boleh disunting langsung. Menjalankan
skrip ini lagi akan MENIMPA file bab, pembuka, penutup, dan lampiran.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "naskah" / "Mom & Baby Kit - Naskah Ebook.md"
OUT = ROOT / "content"

SPECIAL = re.compile(
    r"^(Mitos vs fakta|Kapan ke dokter|Kapan harus bertindak|Pesan (Ummi|Abi)|Alat untuk (Bunda|Ayah)|Misi Ayah"
    r"|Kartu kalimat|Lembar Review|Informasi lanjutan)", re.I)
KEEP_BOLD = re.compile(r"^\*\*(Ummi|Abi|Kuncinya:.*|Bayangkan jika.*|Tentang .*|Menoleh ke belakang|Melangkah ke depan)\*\*$")

# Minibook pendamping: naskah di folder saudara, keluar sebagai content/<prefix>N.md
MINIBOOKS = [
    {"src": ROOT.parent / "ayahsiaga" / "naskah" / "Ayah Siaga - Naskah.md", "prefix": "ayah-", "name": "Ayah Siaga"},
]


def bold_to_heading(lines):
    """Paragraf satu baris yang seluruhnya tebal → ### judul (kecuali tanda tangan & penekanan)."""
    out = []
    for i, line in enumerate(lines):
        t = line.strip()
        prev_blank = i == 0 or not lines[i - 1].strip()
        next_blank = i + 1 >= len(lines) or not lines[i + 1].strip()
        if prev_blank and next_blank and re.fullmatch(r"\*\*[^*]+\*\*:?", t) and not KEEP_BOLD.match(t.rstrip(":")):
            title = t.rstrip(":")[2:-2].strip().rstrip(":")
            out.append(f"### {title}")
        else:
            out.append(line)
    return out


def clean(text):
    # "&#91;Catatan ...\]" → penanda catatan editor yang dikenali app.js
    text = text.replace("&#91;", "\\[")
    return re.sub(r"\n{3,}", "\n\n", text).strip() + "\n"


def split_sections(lines):
    """Kembalikan daftar (judul ### atau None, baris isi)."""
    secs, cur = [], (None, [])
    for line in lines:
        m = re.match(r"^### (.*)$", line)
        if m:
            secs.append(cur)
            cur = (m.group(1).strip(), [])
        else:
            cur[1].append(line)
    secs.append(cur)
    return secs


def chapter_md(num, title, part, lines, numbered=True):
    out = [f"# Bab {num}: {title}" if num else f"# {title}", ""]
    if part:
        out += [f"*Mom & Baby Kit — {part}*", ""]
    k = 0
    for head, body in split_sections(lines):
        if head is not None:
            if numbered and not SPECIAL.match(head):
                k += 1
                out.append(f"## {num}.{k} {head}")
            else:
                out.append(f"## {head}")
        out += bold_to_heading(body)
    return clean("\n".join(out))


REVIEW_SRC = ROOT / "naskah" / "Lembar Review.md"
REVIEW_INTRO = (
    "Bayangkan situasinya, lalu tuliskan apa yang akan Bunda lakukan, rasakan, dan butuhkan. "
    "Tidak ada jawaban benar atau salah. Jawaban Bunda boleh berbeda dari isi bab ini, "
    "karena setiap keluarga punya keadaannya sendiri."
)


def load_reviews():
    """{"Bab 1": "isi...", "Penutup": "isi..."} dari naskah/Lembar Review.md"""
    if not REVIEW_SRC.exists():
        return {}
    out, cur = {}, None
    for line in REVIEW_SRC.read_text(encoding="utf-8").replace("\r", "").split("\n"):
        m = re.match(r"^## (.+)$", line)
        if m:
            cur = m.group(1).strip()
            out[cur] = []
        elif cur:
            out[cur].append(line)
    return {k: "\n".join(v).strip() for k, v in out.items()}


def add_review(md, body):
    """Sisipkan "## Lembar Review" setelah bagian "## Alat untuk Bunda" (atau di akhir)."""
    if not body:
        return md
    block = f"## Lembar Review\n\n{REVIEW_INTRO}\n\n{body}\n\n"
    m = re.search(r"^## Alat untuk Bunda.*?(?=^## )", md, flags=re.M | re.S)
    if m:
        return md[: m.end()] + block + md[m.end():]
    return md.rstrip() + "\n\n" + block


JOURNEY_MARK = "[embedded content: peta perjalanan Bunda · usia si kecil]"


def convert_minibook(mb):
    """"## Pengantar" → <prefix>0.md, "## Bab N. Judul" → <prefix>N.md (### subbab bernomor)."""
    if not mb["src"].exists():
        return []
    lines = mb["src"].read_text(encoding="utf-8").replace("\r", "").split("\n")
    chs, cur = [], None
    for line in lines:
        m = re.match(r"^## (Pengantar|Penutup)\s*$", line) or re.match(r"^## Bab (\d+)\.\s*(.*)$", line)
        if m:
            if cur:
                chs.append(cur)
            cur = (m.group(1), m.group(2) if m.lastindex and m.lastindex > 1 else None, [])
        elif cur:
            cur[2].append(line)
    if cur:
        chs.append(cur)
    out = []
    for key, title, body in chs:
        if key.isdigit():
            f = f"{mb['prefix']}{key}.md"
            md = chapter_md(int(key), title[0].upper() + title[1:], "", body)
        else:
            f = f"{mb['prefix']}{'0' if key == 'Pengantar' else 'penutup'}.md"
            md = chapter_md(0, f"{key} {mb['name']}", "", body, numbered=False)
        (OUT / f).write_text(clean(md), encoding="utf-8")
        out.append(f)
    return out


def main():
    raw = SRC.read_text(encoding="utf-8").replace("\r", "")
    lines = raw.split("\n")
    # buang judul dokumen & baris meta draf di awal
    start = next(i for i, l in enumerate(lines) if l.startswith("## Halaman awal"))
    lines = lines[start:]

    # potong per "# " (Bagian / Penutup / Lampiran)
    blocks, cur = [], ("Pembuka", [])
    for line in lines:
        if re.match(r"^# ", line):
            blocks.append(cur)
            cur = (line[2:].strip(), [])
        else:
            cur[1].append(line)
    blocks.append(cur)

    written = []
    reviews = load_reviews()
    for name, body in blocks:
        if name == "Pembuka":
            # "## X" → bagian; "### Y" tidak ada di pembuka
            txt = "\n".join(bold_to_heading(body))
            # ganti tabel peta perjalanan dengan komponen interaktif
            txt = re.sub(
                r"(## Peta perjalanan Bunda\n\n[^\n]*\n\n)(\|.*?\n)(?=\n)",
                lambda m: m.group(1) + JOURNEY_MARK + "\n",
                txt,
                flags=re.S,
            )
            (OUT / "pembuka.md").write_text(clean("# Pembuka\n\n" + txt), encoding="utf-8")
            written.append("pembuka.md")
            continue
        pm = re.match(r"Bagian (\d+)\s*[—-]\s*(.*)$", name)
        if pm:
            part = f"Bagian {pm.group(1)}: {pm.group(2)}"
            chs, curc = [], None
            for line in body:
                m = re.match(r"^## Bab (\d+)\.\s*(.*)$", line)
                if m:
                    if curc:
                        chs.append(curc)
                    curc = (int(m.group(1)), m.group(2).strip(), [])
                elif curc:
                    curc[2].append(line)
            if curc:
                chs.append(curc)
            for num, title, cl in chs:
                title = title[0].upper() + title[1:]
                f = f"bab-{num}.md"
                md = add_review(chapter_md(num, title, part, cl), reviews.get(f"Bab {num}"))
                (OUT / f).write_text(clean(md), encoding="utf-8")
                written.append(f)
            continue
        if name == "Penutup":
            # "## Menyambut usia 4 tahun" (dengan ### subbab) + "## Surat penutup dari Ummi"
            secs, curs = [], None
            for line in body:
                m = re.match(r"^## (.*)$", line)
                if m:
                    if curs:
                        secs.append(curs)
                    curs = (m.group(1).strip(), [])
                elif curs:
                    curs[1].append(line)
            secs.append(curs)
            (title, main_lines), *rest = secs
            md = chapter_md(0, f"{title}", "", main_lines, numbered=False)
            for t, ls in rest:
                md += f"\n## {t}\n" + "\n".join(bold_to_heading(ls))
            md = add_review(clean(md), reviews.get("Penutup"))
            (OUT / "penutup.md").write_text(clean(md), encoding="utf-8")
            written.append("penutup.md")
            continue
        if name == "Lampiran":
            txt = "\n".join(bold_to_heading(body))
            (OUT / "lampiran.md").write_text(clean("# Lampiran: Rangkuman cepat\n\n" + txt), encoding="utf-8")
            written.append("lampiran.md")
    for mb in MINIBOOKS:
        written += convert_minibook(mb)
    print("OK →", ", ".join(written))


if __name__ == "__main__":
    main()
