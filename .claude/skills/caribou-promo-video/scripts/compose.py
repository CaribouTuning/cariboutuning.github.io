"""Compose a vertical promo (1080x1920) from a JSON spec: footage, screen recordings, captions,
an end card and a sound mix. Writes <out>.mp4 (with sound), <out>-no-sound.mp4 and <out>-cover.jpg.

usage: python3 compose.py spec.json                 render everything
       python3 compose.py spec.json --stills 0.5 4 12  write preview PNGs at those times only

The spec format is documented in ../references/spec.md. Paths in the spec are relative to the
spec file's folder unless absolute.
"""
import json, math, os, random, re, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))  # <repo>/.claude/skills/<name>/scripts
W, H = 1080, 1920
INK, CREAM, RED, GOLD, PINE = (14, 13, 12), (239, 232, 218), (196, 38, 28), (220, 181, 108), (24, 53, 38)
STYLES = {  # caption plate styles: (text colour, plate colour)
    'cream': (CREAM, INK + (232,)), 'red': (CREAM, RED + (255,)), 'gold': (GOLD, INK + (232,)),
    'pine': (CREAM, PINE + (255,)), 'light': (INK, CREAM + (255,)),
}

# ---------------- fonts: the site's own Anton and Archivo, converted from its woff2 files ----------------
def site_font(name):
    cache = os.path.expanduser('~/.cache/caribou-promo-fonts'); os.makedirs(cache, exist_ok=True)
    ttf = os.path.join(cache, name + '.ttf')
    if not os.path.exists(ttf):
        from fontTools.ttLib import TTFont  # pip install fonttools brotli
        f = TTFont(os.path.join(REPO, 'public', 'fonts', name + '.woff2')); f.flavor = None; f.save(ttf)
    return ttf
ANTON, ARCH = site_font('anton-normal-latin'), site_font('archivo-normal-latin')
def font(path, size, wght=None):
    f = ImageFont.truetype(path, size)
    if wght:
        try: f.set_variation_by_axes([wght, 100])
        except Exception: pass
    return f

ease_out = lambda x: 1 - (1 - x) ** 3
ease_io = lambda x: 4 * x ** 3 if x < .5 else 1 - (-2 * x + 2) ** 3 / 2
def ease_back(x, s=1.7):
    x -= 1; return x * x * ((s + 1) * x + s) + 1
clamp = lambda x, a=0.0, b=1.0: max(a, min(b, x))
lerp = lambda a, b, k: a + (b - a) * k

# ---------------- spec ----------------
spec_path = sys.argv[1]
SPEC = json.load(open(spec_path))
BASE = os.path.dirname(os.path.abspath(spec_path))
rel = lambda p: p if os.path.isabs(p) else os.path.join(BASE, p)
FPS = SPEC.get('fps', 30); DUR = float(SPEC['duration'])
THEME = SPEC.get('theme', 'plain')
F_CAP = font(ANTON, SPEC.get('caption_size', 100))

# ---------------- sources ----------------
def cover(im):  # scale and centre-crop any frame to fill 1080x1920
    w, h = im.size; s = max(W / w, H / h)
    if abs(s - 1) < 1e-3 and (w, h) == (W, H): return im
    nw, nh = round(w * s), round(h * s); im = im.resize((nw, nh), Image.LANCZOS)
    x, y = (nw - W) // 2, (nh - H) // 2
    return im.crop((x, y, x + W, y + H))

class Rec:  # a record.cjs folder: frames at irregular times, named marks, optional audio
    def __init__(self, d):
        self.dir = rel(d); idx = json.load(open(os.path.join(self.dir, 'index.json')))
        self.fr = idx['frames']; self.ts = np.array([t for t, _ in self.fr]); self.marks = idx.get('marks', {})
        self.audio = os.path.join(self.dir, idx['audio']) if idx.get('audio') else None
        self.audio_offset = idx.get('audio_offset', 0.0); self.cache = {}
        self.dur = self.fr[-1][0]
    def t(self, v):  # "rev1+0.4" -> seconds on this recording's clock
        if isinstance(v, (int, float)): return float(v)
        m = re.fullmatch(r'\s*([A-Za-z_][\w-]*)\s*(?:([+-])\s*([\d.]+))?\s*', v)
        if not m or m.group(1) not in self.marks: raise ValueError(f'unknown mark in {v!r}; marks: {list(self.marks)}')
        return self.marks[m.group(1)] + (float(m.group(3)) * (1 if m.group(2) == '+' else -1) if m.group(2) else 0)
    def at(self, tau):
        i = int(np.searchsorted(self.ts, tau, side='right') - 1); i = max(0, min(i, len(self.fr) - 1))
        if i not in self.cache:
            if len(self.cache) > 60: self.cache.clear()
            self.cache[i] = cover(Image.open(os.path.join(self.dir, self.fr[i][1])).convert('RGB'))
        return self.cache[i]
    def audio_at(self, tau): return tau - self.audio_offset  # recording clock -> audio file clock

class Frames:  # a folder of numbered frames from real footage (already tone-mapped, plates blurred)
    def __init__(self, d, fps=30, audio=None, audio_start=0.0):
        self.dir = rel(d); self.files = sorted(f for f in os.listdir(self.dir) if f.lower().endswith(('.png', '.jpg', '.jpeg')))
        self.fps = fps; self.cache = {}; self.dur = len(self.files) / fps
        self.audio = rel(audio) if audio else None; self.audio_start = audio_start; self.marks = {}
    def t(self, v): return float(v)
    def at(self, tau):
        i = max(0, min(int(tau * self.fps + 1e-6), len(self.files) - 1))
        if i not in self.cache:
            if len(self.cache) > 60: self.cache.clear()
            self.cache[i] = cover(Image.open(os.path.join(self.dir, self.files[i])).convert('RGB'))
        return self.cache[i]
    def audio_at(self, tau): return self.audio_start + tau

class Still:  # a photo; motion comes from the shot's zoom/focus (a slow push-in)
    def __init__(self, path): self.im = cover(Image.open(rel(path)).convert('RGB')); self.audio = None; self.dur = 1e9; self.marks = {}
    def t(self, v): return float(v)
    def at(self, tau): return self.im

SRC = {}
for name, s in SPEC.get('sources', {}).items():
    if 'rec' in s: SRC[name] = Rec(s['rec'])
    elif 'frames' in s: SRC[name] = Frames(s['frames'], s.get('fps', 30), s.get('audio'), s.get('audio_start', 0.0))
    elif 'image' in s: SRC[name] = Still(s['image'])
    else: raise ValueError(f'source {name}: needs rec, frames or image')

# ---------------- captions ----------------
_plates = {}
def plate(text, style):
    key = (text, style)
    if key not in _plates:
        fg, bg = STYLES[style]
        l, t, r, b = F_CAP.getbbox(text)
        im = Image.new('RGBA', ((r - l) + 56, (b - t) + 34), bg)
        ImageDraw.Draw(im).text((28 - l, 17 - t), text, font=F_CAP, fill=fg)
        if im.width > W - 60: im = im.resize((W - 60, round(im.height * (W - 60) / im.width)), Image.LANCZOS)
        _plates[key] = im
    return _plates[key]

def draw_caption(canvas, lines, tl, y0, out_k=0.0, gap=12):
    """Each line pops in (scale + fade, staggered 0.09 s); out_k 0..1 fades the whole block out."""
    y = y0
    for i, (text, style) in enumerate(lines):
        im = plate(text, style); p = clamp((tl - i * 0.09) / 0.2)
        if p > 0:
            s = 0.82 + 0.18 * ease_back(p)
            w, h = max(1, int(im.width * s)), max(1, int(im.height * s))
            sc = im.resize((w, h), Image.LANCZOS)
            a = ease_out(p) * (1 - out_k)
            if a < 1: sc.putalpha(sc.getchannel('A').point(lambda v: int(v * a)))
            canvas.alpha_composite(sc, ((W - w) // 2, y + (im.height - h) // 2))
        y += im.height + gap

# ---------------- background themes ----------------
rng = random.Random(7)
FLAKES = [dict(x=rng.uniform(0, W), y=rng.uniform(0, H), r=rng.uniform(2, 5.5), v=rng.uniform(70, 170), s=rng.uniform(0, 6.28), a=rng.uniform(.45, .9)) for _ in range(90)]
def snow(canvas, t):
    d = ImageDraw.Draw(canvas)
    for f in FLAKES:
        y = (f['y'] + f['v'] * t) % (H + 20) - 10; x = (f['x'] + math.sin(f['s'] + t * 0.8) * 18) % W; r = f['r']
        d.ellipse((x - r, y - r, x + r, y + r), fill=(251, 250, 246, int(255 * f['a'])))
def _glow(c, r=26):
    im = Image.new('RGBA', (r * 2, r * 2), (0, 0, 0, 0)); ImageDraw.Draw(im).ellipse((r - 9, r - 9, r + 9, r + 9), fill=c + (255,))
    return im.filter(ImageFilter.GaussianBlur(9))
BULBS = [(224, 71, 60), (82, 178, 118), (227, 189, 111)]; GLOWS = [_glow(c) for c in BULBS]
def lights(canvas, t, y0=70, span=135):
    d = ImageDraw.Draw(canvas); n = W // span + 2; pts = []
    for k in range(n):
        for j in range(17):
            u = j / 16; pts.append((k * span + u * span - 20, y0 + 30 * (1 - (2 * u - 1) ** 2)))
    d.line(pts, fill=(239, 232, 218, 140), width=2)
    for k in range(n):
        x = k * span + span / 2 - 20; y = y0 + 30; c = k % 3
        tw = 0.35 + 0.65 * (0.5 + 0.5 * math.sin(2 * math.pi * t / 2.7 + c * 2.1))
        g = GLOWS[c].copy(); g.putalpha(g.getchannel('A').point(lambda v: int(v * tw)))
        canvas.alpha_composite(g, (int(x - 26), int(y - 12)))
        d.rectangle((x - 4, y + 1, x + 4, y + 8), fill=(239, 232, 218, 200)); d.ellipse((x - 7, y + 6, x + 7, y + 26), fill=BULBS[c] + (255,))
_VIG = None
def plain(canvas, t):
    """Year-round: ink with a soft warm lift behind the card and the brand's single red stripe."""
    global _VIG
    if _VIG is None:
        yy, xx = np.mgrid[0:H, 0:W]; r = np.sqrt(((xx - W / 2) / (W * .75)) ** 2 + ((yy - H * .58) / (H * .55)) ** 2)
        lift = (np.clip(1 - r, 0, 1) ** 2 * 22)[..., None]
        arr = np.clip(np.array(INK, float)[None, None] + lift * np.array([1.0, .9, .8]), 0, 255).astype(np.uint8)
        _VIG = Image.fromarray(arr).convert('RGBA'); ImageDraw.Draw(_VIG).rectangle((0, 0, W, 9), fill=RED + (255,))
    canvas.alpha_composite(_VIG)
def base_bg(t):
    bg = Image.new('RGBA', (W, H), INK + (255,))
    if THEME == 'xmas': snow(bg, t); lights(bg, t)
    else: plain(bg, t)
    return bg

# ---------------- layouts ----------------
CARD = SPEC.get('card', {}); CARD_S = CARD.get('scale', 0.70); CARD_Y = CARD.get('y', 500)
_mask = {}
def rounded(w, h, r):
    if (w, h, r) not in _mask:
        m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, w - 1, h - 1), r, fill=255); _mask[(w, h, r)] = m
    return _mask[(w, h, r)]
def card(canvas, frame, s=CARD_S, y=CARD_Y):
    w, h = int(W * s), int(H * s); fr = frame.resize((w, h), Image.LANCZOS); x = (W - w) // 2
    r = max(1, int(48 * (1 - s) / (1 - CARD_S))) if s < 1 else 1
    sh = Image.new('RGBA', (w + 80, h + 80), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle((40, 50, w + 40, h + 50), r, fill=(0, 0, 0, 160))
    canvas.alpha_composite(sh.filter(ImageFilter.GaussianBlur(24)), (x - 40, y - 40))
    canvas.paste(fr, (x, y), rounded(w, h, r))
    if r > 1: ImageDraw.Draw(canvas).rounded_rectangle((x, y, x + w - 1, y + h - 1), r, outline=(60, 56, 50, 255), width=3)

def zoomed(img, z, focus):
    """Crop a 1/z window around focus (source px) and scale it back to 1080x1920: punch-ins and push-ins."""
    if z <= 1.0001: return img
    cw, ch = W / z, H / z; x0 = clamp(focus[0] - cw / 2, 0, W - cw); y0 = clamp(focus[1] - ch / 2, 0, H - ch)
    return img.resize((W, H), Image.LANCZOS, box=(x0, y0, x0 + cw, y0 + ch))

# ---------------- end card ----------------
END = SPEC.get('end', {})
def _txt(text, f, fill, bg=None, pad=(0, 0), maxw=W - 80):
    l, tp, r, b = f.getbbox(text); im = Image.new('RGBA', (r - l + 2 * pad[0], b - tp + 2 * pad[1]), bg or (0, 0, 0, 0))
    ImageDraw.Draw(im).text((pad[0] - l, pad[1] - tp), text, font=f, fill=fill)
    if im.width > maxw: im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    return im
_END = None
def end_parts():
    global _END
    if _END: return _END
    crest = Image.open(os.path.join(REPO, 'public', 'crest-512.png')).convert('L')
    cr = Image.new('RGBA', crest.size, CREAM + (0,)); cr.putalpha(crest.point(lambda v: int(clamp((228 - v) / 208) * 255)))
    parts = [(cr.resize((520, 520), Image.LANCZOS), 380, 0.0)]
    y = 960
    if END.get('eyebrow'):
        parts.append((_txt(END['eyebrow'], font(ARCH, 34, 700), {'gold': GOLD, 'cream': CREAM, 'red': (232, 90, 76)}[END.get('eyebrow_color', 'gold')]), y, 0.25)); y += 70
    if END.get('title'):
        im = _txt(END['title'], font(ANTON, END.get('title_size', 132)), CREAM); parts.append((im, y, 0.4)); y += im.height + 70
    if END.get('cta'):
        im = _txt(END['cta'], font(ANTON, 84), CREAM, RED + (255,), (34, 20)); parts.append((im, y, 0.7)); y += im.height + 54
    for k, line in enumerate(END.get('sub', [])):
        im = _txt(line, font(ARCH, 48, 600), (239, 232, 218, 215)); parts.append((im, y, 0.95 + 0.15 * k)); y += im.height + 22
    _END = parts; return parts
def end_card(t, tl):
    c = base_bg(t)
    for im, y, delay in end_parts():
        p = clamp((tl - delay) / 0.45)
        if p <= 0: continue
        im2 = im.copy(); im2.putalpha(im2.getchannel('A').point(lambda v: int(v * ease_out(p))))
        c.alpha_composite(im2, ((W - im.width) // 2, int(y + 30 * (1 - ease_out(p)))))
    return c

# ---------------- timeline ----------------
SHOTS = SPEC['shots']
for s in SHOTS:
    s['_t0'], s['_t1'] = s['t']
    if s.get('layout') != 'end':
        src = SRC[s['src']]; s['_from'] = src.t(s.get('from', 0)); s['_speed'] = s.get('speed', 1.0)
        if s.get('to') is not None:  # stretch or squeeze the source range to fit the shot
            s['_speed'] = (src.t(s['to']) - s['_from']) / (s['_t1'] - s['_t0'])

def frame(t):
    shot = next((s for s in SHOTS if s['_t0'] <= t < s['_t1']), SHOTS[-1]); k = SHOTS.index(shot)
    tl = t - shot['_t0']; L = shot['_t1'] - shot['_t0']
    if shot.get('layout') == 'end':
        c = end_card(t, tl)
    else:
        src = SRC[shot['src']]; tau = shot['_from'] + tl * shot['_speed']
        fr = src.at(tau)
        z0, z1 = shot.get('zoom', [1, 1]); e = ease_io(clamp(tl / L)) if shot.get('zoom_ease', 'io') == 'io' else ease_out(clamp(tl / L))
        focus = shot.get('focus', [W / 2, H / 2])
        fr = zoomed(fr, lerp(z0, z1, e), focus)
        if shot.get('layout', 'card') == 'full':
            c = fr.convert('RGBA')
        else:
            c = base_bg(t)
            prev = SHOTS[k - 1] if k else None
            if prev is not None and prev.get('layout') == 'full' and shot.get('enter', True) and tl < 0.4:
                p = ease_out(tl / 0.4); card(c, fr, 1 + (CARD_S - 1) * p, int(CARD_Y * p))  # full screen shrinks into the card
            else:
                card(c, fr)
    # a quick flash on hard cuts that ask for one ("flash": true): reads as a beat, hides jumps
    if shot.get('flash') and tl < 0.12:
        c.alpha_composite(Image.new('RGBA', (W, H), (255, 255, 255, int(150 * (1 - tl / 0.12)))))
    for cap in SPEC.get('captions', []):
        a, b = cap['t']
        if a <= t < b:
            out_k = clamp((t - (b - 0.15)) / 0.15) if cap.get('fade_out') else 0.0
            draw_caption(c, cap['lines'], t - a, cap.get('y', 196), out_k)
    return c.convert('RGB')

# ---------------- audio ----------------
def build_audio(out_wav):
    clips = SPEC.get('audio', [])
    if not clips: return None
    ins, parts = [], []
    for i, a in enumerate(clips):
        src = SRC.get(a['src']); path = src.audio if src else rel(a['src'])
        if not path: raise ValueError(f'audio clip {i}: source has no audio')
        t_from = src.t(a['from']) if src else float(a['from'])
        t_to = src.t(a['to']) if src else float(a['to'])
        f0 = src.audio_at(t_from) if src and hasattr(src, 'audio_at') else t_from
        f1 = f0 + (t_to - t_from)
        pre = max(0.0, -f0); f0 = max(0.0, f0)  # a clip that starts before the audio file begins waits
        at = float(a.get('at', 0)) + pre; g = a.get('gain', 1.0)
        fi, fo = a.get('fade_in', 0.04), a.get('fade_out', 0.08); d = f1 - f0
        loop = ''
        if a.get('length', 0) > d:  # repeat a short bed (e.g. idle) to fill a longer stretch
            loop = f"aloop=loop=-1:size={int(d * 48000)},atrim=0:{a['length']},"; d = a['length']
        ins += ['-i', path]
        parts.append(f"[{i}:a]atrim={f0:.3f}:{f1:.3f},asetpts=PTS-STARTPTS,aresample=48000,aformat=channel_layouts=stereo,{loop}"
                     f"volume={g},afade=t=in:d={fi},afade=t=out:st={max(0, d - fo):.3f}:d={fo},adelay={int(at * 1000)}:all=1[a{i}]")
    m = SPEC.get('master', {})
    mix = ''.join(f'[a{i}]' for i in range(len(clips))) + f"amix=inputs={len(clips)}:normalize=0:dropout_transition=0,"
    mix += f"apad,atrim=0:{DUR},afade=t=out:st={DUR - m.get('fade_out', 1.5)}:d={m.get('fade_out', 1.5)},"
    mix += f"loudnorm=I={m.get('lufs', -14)}:TP=-1.5:LRA=11,alimiter=limit=0.89,aresample=48000[out]"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(parts) + ';' + mix, '-map', '[out]', out_wav], check=True)
    return out_wav

# ---------------- main ----------------
if __name__ == '__main__':
    out = rel(SPEC.get('out', os.path.splitext(os.path.basename(spec_path))[0]))
    if '--stills' in sys.argv:
        for s in sys.argv[sys.argv.index('--stills') + 1:]:
            frame(float(s)).save(f'{out}_{s}.png')
        print('stills written'); sys.exit()
    silent = out + '-no-sound.mp4'
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-profile:v', 'high',
                           '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-movflags', '+faststart', silent], stdin=subprocess.PIPE)
    n = int(round(DUR * FPS))
    for i in range(n):
        ff.stdin.write(frame(i / FPS).tobytes())
        if i % 150 == 0: print(f'frame {i}/{n}', flush=True)
    ff.stdin.close(); ff.wait()
    wav = build_audio(out + '.wav')
    if wav:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', silent, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                        '-shortest', '-movflags', '+faststart', out + '.mp4'], check=True)
        os.remove(wav)
    cover_t = SPEC.get('cover', 1.0)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(cover_t), '-i', silent, '-frames:v', '1', '-q:v', '2', out + '-cover.jpg'], check=True)
    print('wrote', out + '.mp4' if wav else '', silent, out + '-cover.jpg')
