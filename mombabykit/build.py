#!/usr/bin/env python3
"""Gabungkan src/ + content/*.md menjadi satu file HTML mandiri: dist/index.html.

Pakai:  python3 build.py
Untuk menambah bab: taruh file .md di content/, lalu daftarkan di src/config.js.
"""
import base64
import json
from pathlib import Path

ROOT = Path(__file__).parent
SRC, CONTENT, DIST = ROOT / "src", ROOT / "content", ROOT / "dist"


def safe_script(js: str) -> str:
    return js.replace("</script", "<\\/script")


MIME = {".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".gif": "image/gif", ".svg": "image/svg+xml"}


def load_images() -> dict:
    """content/images/bab-4.jpg → {"bab-4": "data:image/jpeg;base64,..."}"""
    out = {}
    folder = CONTENT / "images"
    if not folder.exists():
        return out
    for f in sorted(folder.iterdir()):
        mime = MIME.get(f.suffix.lower())
        if not mime:
            continue
        size_kb = f.stat().st_size // 1024
        if size_kb > 600:
            print(f"  ! {f.name} berukuran {size_kb} KB — sebaiknya dikompres agar web tetap ringan")
        out[f.stem.lower()] = f"data:{mime};base64," + base64.b64encode(f.read_bytes()).decode()
    if out:
        print(f"  {len(out)} gambar dari content/images/")
    return out


# Minibook yang juga dibuat sebagai halaman tersendiri (untuk server Teman Ummi): id buku → awalan file naskah
MINIBOOKS = {"ayah": "ayah-"}


def main() -> None:
    sources = {p.name: p.read_text(encoding="utf-8") for p in sorted(CONTENT.glob("*.md"))}
    DIST.mkdir(exist_ok=True)
    out = DIST / "index.html"
    out.write_text(render(sources), encoding="utf-8")
    print(f"OK → {out} ({out.stat().st_size // 1024} KB, {len(sources)} file naskah)")
    # Versi "hanya minibook": bab Mom & Baby Kit tidak ikut, jadi tautan untuk suami tidak membuka isi kit induk
    for book, prefix in MINIBOOKS.items():
        part = {k: v for k, v in sources.items() if k.startswith(prefix) or k == "disclaimer.md"}
        mb = DIST / f"minibook-{book}.html"
        mb.write_text(render(part), encoding="utf-8")
        print(f"OK → {mb} ({mb.stat().st_size // 1024} KB, {len(part)} file naskah)")


def render(sources: dict) -> str:
    html = (SRC / "index.html").read_text(encoding="utf-8")
    css = (SRC / "style.css").read_text(encoding="utf-8")
    def opt(path: Path) -> str:
        return path.read_text(encoding="utf-8") if path.exists() else ""

    scripts = [
        "window.BOOK_SOURCES = " + json.dumps(sources, ensure_ascii=False) + ";",
        "window.BOOK_IMAGES = " + json.dumps(load_images(), ensure_ascii=False) + ";",
        opt(CONTENT / "bonus.js"),
        opt(CONTENT / "tata-letak.js"),
        opt(CONTENT / "peta.js"),
        (SRC / "config.js").read_text(encoding="utf-8"),
        (SRC / "illustrations.js").read_text(encoding="utf-8"),
        (SRC / "illus-baby.js").read_text(encoding="utf-8"),
        (SRC / "infographics.js").read_text(encoding="utf-8"),
        opt(SRC / "infographics-ayah.js"),
        (SRC / "magazine.js").read_text(encoding="utf-8"),
        (SRC / "app.js").read_text(encoding="utf-8"),
    ]
    html = html.replace("<!--STYLE-->", f"<style>\n{css}</style>")
    html = html.replace(
        "<!--SCRIPTS-->", "\n".join(f"<script>\n{safe_script(s)}\n</script>" for s in scripts)
    )
    return html


if __name__ == "__main__":
    main()
