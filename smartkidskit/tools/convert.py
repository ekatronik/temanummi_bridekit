#!/usr/bin/env python3
"""Pecah naskah induk Smart Kids Kit (buku utama + 3 minibook) menjadi file per bab di content/.

Pakai:  python3 tools/convert.py

Sumber (naskah/):
  Smart Kids Kit - Naskah Ebook.md            → pembuka.md, bab-1..12.md, penutup.md, lampiran.md
  Minibook Ananda dan Gawai.md                → gawai.md (pengantar), gawai-1..5.md
  Minibook Ayah Teladan Pertama Ananda.md     → ayah.md, ayah-1..5.md
  Minibook Lindungi Ananda dari Bullying.md   → bullying.md, bullying-1..6.md
  Lembar Review.md                            → pertanyaan reflektif per bab

Aturan konversi:
- "## Bab N. Judul"      → "# Bab N: Judul"
- "### Judul subbab"     → "## N.k Judul" (subbab bernomor, berilustrasi)
- Kotak khusus (Mitos vs fakta, Kapan minta bantuan, Pesan Ummi, Alat untuk Bunda/Ayah,
  Informasi lanjutan) → "## Judul" tanpa nomor (punya tampilan sendiri).
- Paragraf yang seluruhnya tebal (mis. "**Untuk anak perempuan:**") → "### Untuk anak perempuan"
- Kutipan curhat pembuka bab ditulis miring supaya tampil sebagai kutipan cerita.
- Tabel "Peta perjalanan" di Pembuka diganti komponen peta interaktif (content/peta.js).
- Surat penutup minibook ditempel di akhir bab terakhir minibook itu.
- Pertanyaan dari naskah/Lembar Review.md disisipkan sebagai "## Lembar Review"
  tepat setelah kotak "Alat untuk Bunda/Ayah" (sesudah kartu checklist).

Menjalankan skrip ini lagi MENIMPA semua file bab di content/.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NASKAH = ROOT / "naskah"
OUT = ROOT / "content"
KIT = "Smart Kids Kit"

SPECIAL = re.compile(r"^(Mitos vs fakta|Kapan minta bantuan|Kapan ke dokter|Pesan Ummi|Alat untuk (Bunda|Ayah)|Informasi lanjutan)", re.I)
KEEP_BOLD = re.compile(r"^\*\*(Ummi|Kuncinya:.*)\*\*$")

MINIBOOKS = [
    # (id, file naskah, nama minibook, kunci di Lembar Review, sapaan)
    ("gawai", "Minibook Ananda dan Gawai.md", "Minibook Ananda dan Gawai", "Gawai", "Bunda"),
    ("ayah", "Minibook Ayah Teladan Pertama Ananda.md", "Minibook Ayah, Teladan Pertama Ananda", "Ayah", "Ayah"),
    ("bullying", "Minibook Lindungi Ananda dari Bullying.md", "Minibook Lindungi Ananda dari Bullying", "Bullying", "Bunda"),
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


def italic_story(lines):
    """Paragraf pertama yang diawali tanda kutip (curhat pembaca) → miring."""
    for i, line in enumerate(lines):
        t = line.strip()
        if not t:
            continue
        if t.startswith("“") and not t.startswith("*"):
            lines = lines[:i] + [f"*{t}*"] + lines[i + 1:]
        break
    return lines


def tidy_heading(head):
    # "Kisah 1. Bangun paling pagi \[Kisah nyata\]" → "Kisah 1: Bangun paling pagi (kisah nyata)"
    head = re.sub(r"\s*\\\[(Kisah nyata|Ilustrasi)\\\]\s*$", lambda m: f" ({m.group(1).lower()})", head)
    head = re.sub(r"^(Kisah \d+)\.\s+", r"\1: ", head)
    return head


def chapter_md(num, title, part, lines, numbered=True):
    out = [f"# Bab {num}: {title}" if num else f"# {title}", ""]
    if part:
        out += [f"*{KIT} — {part}*", ""]
    k = 0
    for head, body in split_sections(italic_story(lines)):
        if head is not None:
            head = tidy_heading(head)
            if numbered and not SPECIAL.match(head):
                k += 1
                out.append(f"## {num}.{k} {head}")
            else:
                out.append(f"## {head}")
        out += bold_to_heading(body)
    return clean("\n".join(out))


REVIEW_SRC = NASKAH / "Lembar Review.md"


def review_intro(who):
    return (
        f"Bayangkan situasinya, lalu tuliskan apa yang akan {who} lakukan, rasakan, dan butuhkan. "
        f"Tidak ada jawaban benar atau salah. Jawaban {who} boleh berbeda dari isi bab ini, "
        "karena setiap keluarga punya keadaannya sendiri."
    )


def load_reviews():
    """{"Bab 1": "isi...", "Penutup": "...", "Gawai Bab 1": "..."} dari naskah/Lembar Review.md"""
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


def add_review(md, body, who="Bunda"):
    """Sisipkan "## Lembar Review" setelah bagian "## Alat untuk …" (atau di akhir)."""
    if not body:
        return md
    block = f"## Lembar Review\n\n{review_intro(who)}\n\n{body}\n\n"
    m = re.search(r"^## Alat untuk (Bunda|Ayah).*?(?=^## )", md, flags=re.M | re.S)
    if m:
        return md[: m.end()] + block + md[m.end():]
    return md.rstrip() + "\n\n" + block


JOURNEY_MARK = "[embedded content: peta perjalanan Bunda · usia ananda]"


def split_top(lines):
    """Potong per "# " → [(nama, baris)]"""
    blocks, cur = [], ("Pembuka", [])
    for line in lines:
        if re.match(r"^# ", line):
            blocks.append(cur)
            cur = (line[2:].strip(), [])
        else:
            cur[1].append(line)
    blocks.append(cur)
    return blocks


def split_chapters(body):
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
    return chs


def split_h2(body):
    secs, curs = [], None
    for line in body:
        m = re.match(r"^## (.*)$", line)
        if m:
            if curs:
                secs.append(curs)
            curs = (m.group(1).strip(), [])
        elif curs:
            curs[1].append(line)
    if curs:
        secs.append(curs)
    return secs


def read_source(name):
    raw = (NASKAH / name).read_text(encoding="utf-8").replace("\r", "")
    lines = raw.split("\n")
    start = next(i for i, l in enumerate(lines) if l.startswith("## Halaman awal"))
    return lines[start:]


def write(name, text, written):
    (OUT / name).write_text(clean(text), encoding="utf-8")
    written.append(name)


def convert_main(reviews, written):
    for name, body in split_top(read_source(f"{KIT} - Naskah Ebook.md")):
        if name == "Pembuka":
            txt = "\n".join(bold_to_heading(body))
            # ganti tabel peta perjalanan dengan komponen interaktif
            txt, n = re.subn(
                r"(## Peta perjalanan\n\n[^\n]*\n\n)(\|.*?\n)(?=\n)",
                lambda m: m.group(1) + JOURNEY_MARK + "\n",
                txt,
                flags=re.S,
            )
            assert n == 1, "tabel Peta perjalanan tidak ditemukan"
            write("pembuka.md", "# Pembuka\n\n" + txt, written)
            continue
        pm = re.match(r"Bagian (\d+)\s*[—-]\s*(.*)$", name)
        if pm:
            part = f"Bagian {pm.group(1)}: {pm.group(2)}"
            for num, title, cl in split_chapters(body):
                title = title[0].upper() + title[1:]
                md = add_review(chapter_md(num, title, part, cl), reviews.get(f"Bab {num}"))
                write(f"bab-{num}.md", md, written)
            continue
        if name == "Penutup":
            # "## Surat penutup dari Ummi" (dengan ### subbab)
            (title, main_lines), *rest = split_h2(body)
            md = chapter_md(0, title, "", main_lines, numbered=False)
            for t, ls in rest:
                md += f"\n## {t}\n" + "\n".join(bold_to_heading(ls))
            md = add_review(clean(md), reviews.get("Penutup"))
            write("penutup.md", md, written)
            continue
        if name == "Lampiran":
            write("lampiran.md", "# Lampiran: Rangkuman cepat\n\n" + "\n".join(bold_to_heading(body)), written)


def convert_minibook(mid, src, book, rkey, who, reviews, written):
    closing = []
    chapters = []
    for name, body in split_top(read_source(src)):
        if name == "Pembuka":
            write(f"{mid}.md", f"# {book}\n\n*{KIT} — {book}*\n\n" + "\n".join(bold_to_heading(body)), written)
        elif name == "Isi Minibook":
            chapters = split_chapters(body)
        elif name == "Penutup":
            closing = body
    for idx, (num, title, cl) in enumerate(chapters):
        title = title[0].upper() + title[1:]
        md = add_review(chapter_md(num, title, book, cl), reviews.get(f"{rkey} Bab {num}"), who)
        if idx == len(chapters) - 1 and closing:
            md = md.rstrip() + "\n\n" + "\n".join(bold_to_heading(closing)) + "\n"
        write(f"{mid}-{num}.md", md, written)


def main():
    OUT.mkdir(exist_ok=True)
    written = []
    reviews = load_reviews()
    convert_main(reviews, written)
    for mid, src, book, rkey, who in MINIBOOKS:
        convert_minibook(mid, src, book, rkey, who, reviews, written)
    used = {f"Bab {n}" for n in range(1, 13)} | {"Penutup"} | {
        f"{r} Bab {n}" for _, _, _, r, _ in MINIBOOKS for n in range(1, 7)}
    unknown = set(reviews) - used
    if unknown:
        print("  ! bagian Lembar Review tidak dikenal:", ", ".join(sorted(unknown)))
    print(f"OK → {len(written)} file:", ", ".join(written))


if __name__ == "__main__":
    main()
