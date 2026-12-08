#!/usr/bin/env python3
"""Sekali pakai: geser warna bawaan Bride Kit (rose/sage) ke palet Mom & Baby Kit (mauve/biru kabut)."""
import colorsys, re, sys
from pathlib import Path

def shift(r, g, b):
    h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
    deg = h * 360
    if s < 0.08:
        return r, g, b
    if deg >= 320 or deg < 18:        # rose/pink → mauve heather
        deg, s = 284, s * 0.62
    elif 80 <= deg < 175:             # sage → misty blue
        deg, s = 204, min(1, s * 1.05)
    elif 18 <= deg < 60:              # gold → champagne (sedikit lebih hangat)
        deg = deg - 4
    r2, g2, b2 = colorsys.hls_to_rgb((deg % 360) / 360, l, s)
    return round(r2 * 255), round(g2 * 255), round(b2 * 255)

def hexsub(m):
    h = m.group(1)
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    return "#%02x%02x%02x" % shift(r, g, b)

def rgbasub(m):
    r, g, b = shift(int(m.group(1)), int(m.group(2)), int(m.group(3)))
    return f"rgba({r},{g},{b},"

for f in sys.argv[1:]:
    p = Path(f)
    s = p.read_text(encoding="utf-8")
    s = re.sub(r"#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b", hexsub, s)
    s = re.sub(r"rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,", rgbasub, s)
    p.write_text(s, encoding="utf-8")
    print("recolored", f)
