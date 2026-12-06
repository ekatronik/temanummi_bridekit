#!/usr/bin/env python3
"""Buat paket unggah server Teman Ummi → dist/temanummi-server.zip

Pakai:  python3 server/paket.py
Isi zip diekstrak LANGSUNG di folder dokumen domain temanummi.my.id (tanpa subfolder):
  kode PHP dari server/temanummi/  +  _data/bridekit/{app.html, minibook-suami.html, manifest.json, bonus/*.pdf}
config.php, database, dan rahasia TIDAK pernah ikut di zip.
"""
import json
import shutil
import subprocess
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRV = ROOT / "server" / "temanummi"
OUT = ROOT / "dist" / "server" / "temanummi"
ZIP = ROOT / "dist" / "temanummi-server.zip"
KIT = "bridekit"
SKIP = {"config.php", "rahasia-tiket.php", "rahasia-kunci.php", "temanummi.sqlite", "surat-uji.log"}
SITE = "https://temanummi.my.id"
KITS = {"bridekit": "Bride Kit", "momtobekit": "Mom To Be Kit", "mombabykit": "Mom & Baby Kit", "smartkidskit": "Smart Kids Kit"}


def bonus_items() -> list:
    js = "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.BOOK_BONUS.items))"
    return json.loads(subprocess.check_output(["node", "-e", js, str(ROOT / "content" / "bonus.js")]))


def halaman_kunci(server: str = SITE, out: Path = ROOT / "dist" / "halaman-kunci") -> None:
    """Materi HTML untuk member area Sebarin: satu per seri + satu untuk paket bundling."""
    tpl = (ROOT / "server" / "sebarin" / "halaman-kunci.html").read_text(encoding="utf-8")
    out.mkdir(parents=True, exist_ok=True)
    for kit, judul in list(KITS.items()) + [("all", "Semua Seri")]:
        buka = f"{server}/{kit}/" if kit != "all" else f"{server}/"
        html = tpl.replace("{{SERVER}}", server).replace("{{KIT}}", kit).replace("{{JUDUL}}", judul).replace("{{BUKA}}", buka)
        (out / f"halaman-kunci-{kit}.html").write_text(html, encoding="utf-8")


def main() -> None:
    subprocess.check_call(["python3", str(ROOT / "build.py")])
    if OUT.exists():
        shutil.rmtree(OUT)
    shutil.copytree(SRV, OUT, ignore=lambda d, names: [n for n in names if n in SKIP or n.endswith(".sqlite")])

    kit = OUT / "_data" / KIT
    (kit / "bonus").mkdir(parents=True)
    shutil.copy(ROOT / "dist" / "index.html", kit / "app.html")
    books = {}
    for mb in (ROOT / "dist").glob("minibook-*.html"):
        book = mb.stem.split("-", 1)[1]
        shutil.copy(mb, kit / mb.name)
        books[book] = True

    bonus, missing = {}, []
    for b in bonus_items():
        f = b.get("file")
        if not f:
            continue
        src = ROOT / "bonus" / "pdf" / f
        if not src.is_file():
            missing.append(f)
            continue
        shutil.copy(src, kit / "bonus" / f)
        # minibook yang boleh mengunduh file ini lewat tautan calon suami
        bonus[f] = sorted({b["book"]} if b.get("book") in books else set()) or sorted(set(b.get("alsoFor", [])) & set(books))
    (kit / "manifest.json").write_text(json.dumps({"books": books, "bonus": bonus}, indent=2, ensure_ascii=False), encoding="utf-8")
    if missing:
        raise SystemExit("PDF belum ada (jalankan node bonus/build.js): " + ", ".join(missing))

    if ZIP.exists():
        ZIP.unlink()
    with zipfile.ZipFile(ZIP, "w", zipfile.ZIP_DEFLATED) as z:
        for p in sorted(OUT.rglob("*")):
            z.write(p, p.relative_to(OUT))
    halaman_kunci()
    print("OK → dist/halaman-kunci/ (tempel ke materi HTML produk di Sebarin)")
    print(f"OK → {ZIP} ({ZIP.stat().st_size // 1024} KB): {len(bonus)} PDF, minibook: {', '.join(books) or '-'}")


if __name__ == "__main__":
    main()
