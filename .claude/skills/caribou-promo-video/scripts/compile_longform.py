"""Cut a horizontal long-form compilation (1920x1080, 30 fps) such as a "Best of the year" video.

usage: python3 compile_longform.py spec.json

spec:
{
  "out": "best-of-2026",
  "intro": {"title": "BEST OF 2026", "kicker": "CARIBOU TUNING", "seconds": 4},
  "clips": [
    {"chapter": "SEPTEMBER", "subtitle": "The S15 Spec-R"},          # a chapter card (3 s)
    {"file": "s15.mp4", "in": 62.0, "out": 95.5, "label": "First drive", "gain_db": 0},
    {"file": "IMG_5488.mov", "in": 3.0, "out": 14.0, "frames": "blurred_dir", "frames_fps": 29.97}
  ],
  "outro": {"lines": ["THANKS FOR 2026", "SEE YOU IN 2027"], "seconds": 20,
            "url": "CARIBOUTUNING.COM", "sub": "Free consulting · Free ECU Lab"}
}

- Clips keep their own sound, levelled to the same loudness, with 0.3 s dips through black
  between them so cuts read as deliberate.
- Vertical clips are centred over a blurred, darkened copy of themselves (no black bars).
- iPhone HDR (HLG/PQ) is tone-mapped to bt709 automatically.
- "frames": use a folder of already plate-blurred frames instead of the file's picture
  (sound still comes from "file" between in and out).
- "label": a small lower-third caption for the first 4 s of the clip.
- The outro is long enough for YouTube end-screen elements (5-20 s): leave its right half clear.
"""
import json, os, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
sys.argv_backup = sys.argv
spec_path = sys.argv[1]
SPEC = json.load(open(spec_path)); BASE = os.path.dirname(os.path.abspath(spec_path))
rel = lambda p: p if os.path.isabs(p) else os.path.join(BASE, p)
W, H, FPS = 1920, 1080, 30
INK, CREAM, RED, GOLD = (14, 13, 12), (239, 232, 218), (196, 38, 28), (220, 181, 108)
REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))

def site_font(name):
    cache = os.path.expanduser('~/.cache/caribou-promo-fonts'); os.makedirs(cache, exist_ok=True)
    ttf = os.path.join(cache, name + '.ttf')
    if not os.path.exists(ttf):
        from fontTools.ttLib import TTFont
        f = TTFont(os.path.join(REPO, 'public', 'fonts', name + '.woff2')); f.flavor = None; f.save(ttf)
    return ttf
ANTON, ARCH = site_font('anton-normal-latin'), site_font('archivo-normal-latin')
def font(path, size, wght=None):
    f = ImageFont.truetype(path, size)
    if wght:
        try: f.set_variation_by_axes([wght, 100])
        except Exception: pass
    return f

TMP = tempfile.mkdtemp(prefix='longform-')
ENC = ['-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', str(FPS),
       '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
       '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2']
def run(cmd): subprocess.run(['ffmpeg', '-v', 'error', '-y', *cmd], check=True)

def probe(f):
    out = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                          'stream=width,height,color_transfer:stream_side_data=rotation', '-of', 'json', f], capture_output=True, text=True).stdout
    s = json.loads(out)['streams'][0]; w, h = s['width'], s['height']
    rot = next((abs(int(d.get('rotation', 0))) for d in s.get('side_data_list', []) if 'rotation' in d), 0)
    if rot in (90, 270): w, h = h, w
    has_a = bool(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip())
    return w, h, s.get('color_transfer', ''), has_a

def card_png(path, big, small=None, kicker=None):
    im = Image.new('RGB', (W, H), INK); d = ImageDraw.Draw(im)
    d.rectangle((0, 0, W, 12), fill=RED)
    crest = Image.open(os.path.join(REPO, 'public', 'crest-512.png')).convert('L')
    cr = Image.new('RGBA', crest.size, CREAM + (0,)); cr.putalpha(crest.point(lambda v: int(max(0, min(1, (228 - v) / 208)) * 255)))
    cr = cr.resize((150, 150), Image.LANCZOS); im.paste(cr, (W // 2 - 75, 250), cr)
    y = 450
    if kicker:
        f = font(ARCH, 36, 700); w = d.textlength(kicker, font=f); d.text(((W - w) / 2, y), kicker, font=f, fill=GOLD); y += 70
    f = font(ANTON, 150); w = d.textlength(big, font=f); d.text(((W - w) / 2, y), big, font=f, fill=CREAM); y += 200
    if small:
        f = font(ARCH, 54, 600); w = d.textlength(small, font=f)
        d.rectangle(((W - w) / 2 - 26, y - 12, (W + w) / 2 + 26, y + 70), fill=RED); d.text(((W - w) / 2, y), small, font=f, fill=CREAM)
    im.save(path)

def card_clip(png, seconds, out, bed=None):
    # slow 4% push-in, fade in and out; silent unless a bed is given
    vf = (f"scale=2112:-2,zoompan=z='1+0.04*on/({seconds}*{FPS})':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s={W}x{H}:fps={FPS},"
          f"fade=t=in:d=0.4,fade=t=out:st={seconds - 0.4}:d=0.4,format=yuv420p")
    run(['-loop', '1', '-t', str(seconds), '-i', png, '-f', 'lavfi', '-t', str(seconds), '-i', 'anullsrc=r=48000:cl=stereo',
         '-vf', vf, '-map', '0:v', '-map', '1:a', *ENC, '-t', str(seconds), out])

def label_png(text, path):
    f = font(ANTON, 64); im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    w = d.textlength(text, font=f); x, y = 90, H - 190
    d.rectangle((x - 24, y - 14, x + w + 24, y + 86), fill=INK + (225,)); d.rectangle((x - 24, y - 14, x - 14, y + 86), fill=RED)
    d.text((x, y), text, font=f, fill=CREAM); im.save(path)

TM = 'zscale=t=linear:npl=200,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p'
def clip(c, out):
    f = rel(c['file']); a, b = float(c['in']), float(c['out']); dur = b - a
    w, h, trc, has_a = probe(f)
    inputs = ['-ss', str(a), '-t', str(dur), '-i', f]
    vsrc = '[0:v]'
    if c.get('frames'):
        inputs = ['-framerate', str(c.get('frames_fps', 30)), '-i', os.path.join(rel(c['frames']), '%04d.png' if os.path.exists(os.path.join(rel(c['frames']), '0001.png')) else '%04d.jpg')] + inputs
        vsrc = '[0:v]'; w, h = Image.open(sorted(os.path.join(rel(c['frames']), x) for x in os.listdir(rel(c['frames'])))[0]).size; trc = ''
        ai = 1
    else:
        ai = 0
    pre = (TM + ',') if trc in ('arib-std-b67', 'smpte2084') else ''
    if w / h < 1.5:  # vertical or square: blurred fill behind
        g = (f"{vsrc}{pre}fps={FPS},split[a][b];[a]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},boxblur=40:2,eq=brightness=-0.12[bg];"
             f"[b]scale=-2:{H}[fg];[bg][fg]overlay=(W-w)/2:0")
    else:
        g = f"{vsrc}{pre}fps={FPS},scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}"
    g += f",trim=duration={dur},setpts=PTS-STARTPTS,fade=t=in:d=0.3,fade=t=out:st={dur - 0.3}:d=0.3,format=yuv420p[v0]"
    vout = '[v0]'
    if c.get('label'):
        png = os.path.join(TMP, f'label{abs(hash(out))}.png'); label_png(c['label'], png)
        inputs += ['-loop', '1', '-t', str(dur), '-i', png]; li = ai + 1
        g += f";[{li}:v]format=rgba,fade=t=in:st=0.3:d=0.3:alpha=1,fade=t=out:st=3.7:d=0.3:alpha=1[lb];[v0][lb]overlay=0:0:enable='lt(t,4.1)'[v1]"; vout = '[v1]'
    gain = c.get('gain_db', 0)
    if has_a:
        g += (f";[{ai}:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-15:TP=-1.5:LRA=11,volume={gain}dB,"
              f"atrim=duration={dur},afade=t=in:d=0.3,afade=t=out:st={dur - 0.3}:d=0.3[a0]")
        amap = '[a0]'
    else:
        inputs += ['-f', 'lavfi', '-t', str(dur), '-i', 'anullsrc=r=48000:cl=stereo']; amap = f'{len([x for x in inputs if x == "-i"]) - 1}:a'
    run([*inputs, '-filter_complex', g, '-map', vout, '-map', amap, *ENC, '-t', str(dur), out])

parts = []
n = 0
def nxt():
    global n; n += 1; return os.path.join(TMP, f'{n:03d}.mp4')
if SPEC.get('intro'):
    i = SPEC['intro']; png = os.path.join(TMP, 'intro.png'); card_png(png, i['title'], i.get('subtitle'), i.get('kicker'))
    o = nxt(); card_clip(png, i.get('seconds', 4), o); parts.append(o)
for c in SPEC['clips']:
    o = nxt()
    if 'chapter' in c:
        png = o[:-4] + '.png'; card_png(png, c['chapter'], c.get('subtitle'), c.get('kicker')); card_clip(png, c.get('seconds', 3), o)
    else:
        clip(c, o)
    parts.append(o); print('built', os.path.basename(o), c.get('chapter') or c.get('label') or os.path.basename(c['file']), flush=True)
if SPEC.get('outro'):
    oc = SPEC['outro']; png = os.path.join(TMP, 'outro.png')
    im = Image.new('RGB', (W, H), INK); d = ImageDraw.Draw(im); d.rectangle((0, 0, W, 12), fill=RED)
    y = 300
    for k, line in enumerate(oc['lines']):
        f = font(ANTON, 120); d.text((120, y), line, font=f, fill=RED if k else CREAM); y += 150
    d.text((120, y + 40), oc.get('url', 'CARIBOUTUNING.COM'), font=font(ANTON, 72), fill=CREAM)
    d.text((120, y + 140), oc.get('sub', ''), font=font(ARCH, 44, 600), fill=GOLD)
    im.save(png); o = nxt(); card_clip(png, oc.get('seconds', 20), o); parts.append(o)

lst = os.path.join(TMP, 'list.txt'); open(lst, 'w').write(''.join(f"file '{p}'\n" for p in parts))
out = rel(SPEC.get('out', 'compilation')) + '.mp4'
run(['-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', '-movflags', '+faststart', out])
# chapter timestamps for the YouTube description
t = 0.0; chapters = []
for p, c in zip(parts[1:] if SPEC.get('intro') else parts, SPEC['clips']):
    if 'chapter' in c: chapters.append((t + (float(json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'json', parts[0]], capture_output=True, text=True).stdout)['format']['duration']) if SPEC.get('intro') else 0), c['chapter'], c.get('subtitle', '')))
    t += float(json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'json', p], capture_output=True, text=True).stdout)['format']['duration'])
with open(rel(SPEC.get('out', 'compilation')) + '-chapters.txt', 'w') as fh:
    fh.write('0:00 Intro\n')
    for s, ch, sub in chapters:
        fh.write(f"{int(s // 60)}:{int(s % 60):02d} {ch.title()}{' - ' + sub if sub else ''}\n")
print('wrote', out)
