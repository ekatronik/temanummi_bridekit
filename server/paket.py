#!/usr/bin/env python3
"""Buat paket unggah server Teman Ummi → dist/temanummi-server.zip

Pakai:  python3 server/paket.py                                   (Bride Kit + seri yang foldernya ada di repo ini, mis. momtobekit/)
        python3 server/paket.py mombabykit=../mombabykit ...      (tambah seri lain: slug=folder-repo-kit)
Slug harus ada di 'kits' pada _data/config.php (bridekit, momtobekit, mombabykit, smartkidskit).
Folder repo kit harus berisi build.py, content/bonus.js, bonus/pdf/ (bila ada PDF), dan menghasilkan
dist/index.html (+ dist/minibook-<book>.html bila punya minibook).

Isi zip diekstrak LANGSUNG di folder dokumen domain temanummi.my.id (tanpa subfolder):
  kode PHP dari server/temanummi/
  + <slug>/{index,bonus,share,<book>}.php  (dibuat otomatis)
  + _data/<slug>/{app.html, minibook-<book>.html, manifest.json, bonus/*.pdf}
config.php, database, dan rahasia TIDAK pernah ikut di zip.
HTML Halaman Kunci untuk Sebarin diambil dari admin.php (berisi token server).
Seri yang tidak ikut di zip tetap aman di server (ekstrak tidak menghapus apa pun).
"""
import json
import shutil
import subprocess
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRV = ROOT / "server" / "temanummi"
OUT = ROOT / "dist" / "server" / "temanummi"
ZIP = ROOT / "dist" / "temanummi-server.zip"
SKIP = {"config.php", "rahasia-tiket.php", "rahasia-kunci.php", "rahasia-halaman.php", "temanummi.sqlite", "surat-uji.log"}
SLUGS = {"bridekit", "momtobekit", "mombabykit", "smartkidskit"}

STUB = '<?php\n// {what}\nrequire __DIR__ . "/../_data/lib.php";\n{call};\n'


def bonus_items(repo: Path) -> list:
    js = "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify((window.BOOK_BONUS||{}).items||[]))"
    f = repo / "content" / "bonus.js"
    return json.loads(subprocess.check_output(["node", "-e", js, str(f)])) if f.is_file() else []


def add_kit(slug: str, repo: Path) -> str:
    if slug not in SLUGS:
        raise SystemExit(f"Slug '{slug}' tidak dikenal. Pilih: {', '.join(sorted(SLUGS))} (atau tambahkan ke SLUGS & config 'kits').")
    subprocess.check_call(["python3", str(repo / "build.py")], cwd=repo)
    dist = repo / "dist"
    if not (dist / "index.html").is_file():
        raise SystemExit(f"{slug}: {dist / 'index.html'} tidak ada setelah build.")
    kit = OUT / "_data" / slug
    (kit / "bonus").mkdir(parents=True)
    shutil.copy(dist / "index.html", kit / "app.html")
    books = {}
    for mb in dist.glob("minibook-*.html"):
        books[mb.stem.split("-", 1)[1]] = True
        shutil.copy(mb, kit / mb.name)

    bonus, missing = {}, []
    for b in bonus_items(repo):
        f = b.get("file")
        if not f:
            continue
        src = repo / "bonus" / "pdf" / f
        if not src.is_file():
            missing.append(f)
            continue
        shutil.copy(src, kit / "bonus" / f)
        # minibook yang boleh mengunduh file ini lewat tautan minibook
        bonus[f] = sorted({b["book"]} if b.get("book") in books else set()) or sorted(set(b.get("alsoFor", [])) & set(books))
    (kit / "manifest.json").write_text(json.dumps({"books": books, "bonus": bonus}, indent=2, ensure_ascii=False), encoding="utf-8")
    if missing:
        raise SystemExit(f"{slug}: PDF belum ada di {repo / 'bonus' / 'pdf'}: " + ", ".join(missing))

    # halaman PHP kit (dibuat otomatis, sama untuk semua seri)
    web = OUT / slug
    web.mkdir(exist_ok=True)
    (web / "index.php").write_text(STUB.format(what=f"{slug} · halaman e-book (masuk dengan kunci hari ini)", call=f'tu_serve_kit("{slug}")'))
    (web / "bonus.php").write_text(STUB.format(what=f"{slug} · unduh bonus PDF (khusus pembeli): bonus.php?f=nama.pdf", call=f'tu_serve_bonus("{slug}")'))
    if books:
        (web / "share.php").write_text(STUB.format(what=f"{slug} · tombol Kirim minibook meminta izin tautan di sini", call=f'tu_share("{slug}")'))
    for book in books:
        (web / f"{book}.php").write_text(STUB.format(what=f"{slug} · minibook '{book}' dibuka penerima tautan", call=f'tu_minibook("{slug}", "{book}")'))
    return f"{slug}: {len(bonus)} PDF, minibook: {', '.join(books) or '-'}"


def main() -> None:
    kits = {"bridekit": ROOT}
    # seri yang tinggal di folder repo ini (momtobekit/, mombabykit/, …) ikut otomatis
    for slug in sorted(SLUGS - {"bridekit"}):
        if (ROOT / slug / "build.py").is_file():
            kits[slug] = ROOT / slug
    for arg in sys.argv[1:]:
        slug, _, path = arg.partition("=")
        if not path:
            raise SystemExit("Format: slug=folder-repo-kit, mis. mombabykit=../mombabykit")
        kits[slug.strip()] = Path(path).expanduser().resolve()

    if OUT.exists():
        shutil.rmtree(OUT)
    shutil.copytree(SRV, OUT, ignore=lambda d, names: [n for n in names if n in SKIP or n.endswith(".sqlite")])
    shutil.copy(ROOT / "server" / "sebarin" / "halaman-kunci.html", OUT / "_data" / "halaman-kunci.html")
    report = [add_kit(slug, repo) for slug, repo in kits.items()]

    if ZIP.exists():
        ZIP.unlink()
    with zipfile.ZipFile(ZIP, "w", zipfile.ZIP_DEFLATED) as z:
        for p in sorted(OUT.rglob("*")):
            z.write(p, p.relative_to(OUT))
    print(f"OK → {ZIP} ({ZIP.stat().st_size // 1024} KB)\n  " + "\n  ".join(report))


if __name__ == "__main__":
    main()
