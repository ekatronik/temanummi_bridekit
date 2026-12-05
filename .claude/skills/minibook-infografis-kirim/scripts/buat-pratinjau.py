#!/usr/bin/env python3
"""Buat berkas pratinjau mode minibook untuk penampil artifact claude.ai (yang membuang ?query).

Pakai: python3 buat-pratinjau.py <dist/index.html> <id-buku> <sandi-contoh> <keluaran.html> ["Judul tab"]
Menyuntikkan window.BOOK_FORCE_MODE + BOOK_FORCE_KUNCI sebelum <script> pertama, sehingga
berkas langsung terbuka di mode minibook dengan layar kunci (sandi = <sandi-contoh>).
Format kunci sama dengan app.js: garam 9 byte + PBKDF2-SHA256 120.000 putaran, 16 byte, base64url.
"""
import base64
import hashlib
import json
import os
import re
import sys
from pathlib import Path

src, book, pw, out = sys.argv[1:5]
title = sys.argv[5] if len(sys.argv) > 5 else None


def b64u(b):
    return base64.urlsafe_b64encode(b).decode().rstrip("=")


salt = os.urandom(9)
kunci = f"{b64u(salt)}.{b64u(hashlib.pbkdf2_hmac('sha256', pw.encode(), salt, 120000, 16))}"
html = Path(src).read_text(encoding="utf-8")
inj = f"<script>window.BOOK_FORCE_MODE={json.dumps(book)};window.BOOK_FORCE_KUNCI={json.dumps(kunci)};</script>"
i = html.find("<script")
assert i >= 0, "tidak ada <script> di berkas"
html = html[:i] + inj + html[i:]
if title:
    html = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", html, count=1, flags=re.S)
Path(out).parent.mkdir(parents=True, exist_ok=True)
Path(out).write_text(html, encoding="utf-8")
print(f"{out}  (mode {book}, sandi contoh: {pw})")
