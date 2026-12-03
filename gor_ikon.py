#!/usr/bin/env python3
"""Ikoner för Livscykeln: en cirkel med pil (kretsloppet) på appens gröna platta.
Kör: python3 gor_ikon.py"""
import math
import os
from PIL import Image, ImageDraw

GRON = (59, 110, 78)
PAPPER = (251, 247, 239)
GULD = (232, 185, 74)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), GRON)
    d = ImageDraw.Draw(im)
    cx = cy = S / 2
    ro, ri = S * 0.30, S * 0.185
    # ringen: yttre papperscirkel, inre grön
    d.ellipse([cx - ro, cy - ro, cx + ro, cy + ro], fill=PAPPER)
    d.ellipse([cx - ri, cy - ri, cx + ri, cy + ri], fill=GRON)
    # pilhuvud uppe till höger, pekar medurs
    ang = math.radians(-35)
    px, py = cx + math.cos(ang) * ro, cy + math.sin(ang) * ro
    t = S * 0.085
    d.polygon([(px + t * 0.2, py - t), (px + t * 0.2, py + t), (px + t * 1.15, py)], fill=PAPPER)
    # guldmärke i mitten
    r = S * 0.075
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=GULD)
    if not maskable:
        dq = int(S * 0.06)
        d.ellipse([S * .82 - dq, S * .18 - dq, S * .82 + dq, S * .18 + dq], fill=GULD)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    m = draw(512, maskable=True)
    full = Image.new("RGB", (512, 512), GRON)
    inner = m.resize((int(512 * 0.8), int(512 * 0.8)), Image.LANCZOS)
    full.paste(inner, (51, 51))
    full.save(os.path.join(PUB, "icon-maskable-512.png"))
    svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Livscykeln">
<rect width="512" height="512" rx="96" fill="#3B6E4E"/>
<circle cx="256" cy="256" r="154" fill="#FBF7EF"/>
<circle cx="256" cy="256" r="95" fill="#3B6E4E"/>
<path d="M300 130 L360 158 L300 186 Z" fill="#FBF7EF"/>
<circle cx="256" cy="256" r="38" fill="#E8B94A"/>
</svg>
'''
    with open(os.path.join(PUB, "favicon.svg"), "w", encoding="utf-8") as f:
        f.write(svg)


if __name__ == "__main__":
    main()
