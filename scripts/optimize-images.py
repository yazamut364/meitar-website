#!/usr/bin/env python3
"""Make WebP copies of site images at a few widths: <name>.w640.webp, .w1280.webp, .w1920.webp
(only widths smaller than the original; the largest copy is capped at the original width).
Run after adding images: python3 scripts/optimize-images.py. The build (scripts/build.mjs) then
serves these copies through srcset. Originals stay for social previews (og:image)."""
import os, sys
from PIL import Image
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SKIP = {"favicon.png", "og-share.png", "og-share.jpg", "logo.png"}
WIDTHS = (640, 1280, 1920)
made = 0
for d, _, files in os.walk(os.path.join(ROOT, "assets/img")):
    for f in files:
        if f in SKIP or not f.lower().endswith((".jpg", ".jpeg", ".png")):
            continue
        src = os.path.join(d, f); base = os.path.splitext(src)[0]
        im = Image.open(src); im = im.convert("RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB")
        logo = f.startswith("logo-")
        for w in ((600,) if logo else WIDTHS):
            out = f"{base}.w{w}.webp"
            if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(src):
                continue
            tw = min(w, im.width)
            if not logo and w > WIDTHS[0] and im.width < w * 0.9 and tw == im.width and w != WIDTHS[-1]:
                pass
            r = im.resize((tw, round(im.height * tw / im.width)), Image.LANCZOS) if tw < im.width else im
            r.save(out, "WEBP", quality=80 if not logo else 90, method=6); made += 1
print(f"made {made} webp files")
