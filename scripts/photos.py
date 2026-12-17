"""Makes the web copies of every photo in public/photos. Run after adding or replacing a photo:

    python3 scripts/photos.py          (needs Pillow: pip install pillow)

For each original NAME.jpg (at most 1600 px wide) it writes:
  NAME-720.webp   720 px wide WebP  (phones)
  NAME-1080.webp  1080 px wide WebP (large phones, tablets), only if the original is wider
  NAME.webp       full-size WebP    (laptops and desktops)
Photo.jsx offers the WebP sizes to the browser, which downloads only the one it needs; the
original JPEG stays as the fallback.
Existing copies are skipped unless the original is newer.
"""
import os, glob
from PIL import Image

D = os.path.join(os.path.dirname(__file__), "..", "public", "photos")
for src in sorted(glob.glob(os.path.join(D, "*.jpg"))):
    base = src[:-4]
    im = Image.open(src).convert("RGB")
    w, h = im.size
    jobs = [(base + "-720.webp", 720, "WEBP", 80), (base + ".webp", w, "WEBP", 80)]
    if w > 1080:
        jobs.append((base + "-1080.webp", 1080, "WEBP", 80))
    for out, tw, fmt, q in jobs:
        if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(src):
            continue
        r = im if tw >= w else im.resize((tw, round(h * tw / w)), Image.LANCZOS)
        r.save(out, fmt, quality=q, method=6)
        print("wrote", os.path.relpath(out, D))
