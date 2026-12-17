"""Contact sheet with timestamps, for checking a recording or a finished video by eye.

usage: python3 sheet.py <recording dir | video file> out.jpg [every_seconds=1] [thumb_width=216] [cols=8]
A recording dir is one written by record.cjs (it reads index.json).
"""
import json, os, subprocess, sys, tempfile
from PIL import Image, ImageDraw

src, out = sys.argv[1], sys.argv[2]
step = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
tw = int(sys.argv[4]) if len(sys.argv) > 4 else 216
cols = int(sys.argv[5]) if len(sys.argv) > 5 else 8

shots = []
if os.path.isdir(src):
    d = json.load(open(os.path.join(src, 'index.json')))
    fr = d['frames']; end = fr[-1][0]; t = 0.0; i = 0
    while t <= end:
        while i + 1 < len(fr) and fr[i + 1][0] <= t: i += 1
        shots.append((t, Image.open(os.path.join(src, fr[i][1])).convert('RGB'))); t += step
else:
    tmp = tempfile.mkdtemp()
    subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-vf', f'fps=1/{step}', os.path.join(tmp, '%04d.png')], check=True)
    for k, f in enumerate(sorted(os.listdir(tmp))):
        shots.append((k * step, Image.open(os.path.join(tmp, f)).convert('RGB')))

w0, h0 = shots[0][1].size; th = int(tw * h0 / w0)
rows = (len(shots) + cols - 1) // cols
sheet = Image.new('RGB', (cols * tw, rows * th), (0, 0, 0))
d = ImageDraw.Draw(sheet)
for k, (t, im) in enumerate(shots):
    x, y = (k % cols) * tw, (k // cols) * th
    sheet.paste(im.resize((tw, th), Image.LANCZOS), (x, y))
    d.rectangle((x, y, x + 54, y + 18), fill=(0, 0, 0)); d.text((x + 4, y + 3), f'{t:.1f}s', fill=(255, 230, 0))
sheet.save(out, quality=88)
print(out, len(shots), 'shots')
