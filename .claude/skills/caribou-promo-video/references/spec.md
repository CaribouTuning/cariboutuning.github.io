# Plan and spec formats

Two JSON files drive a video: a **plan** for `record.cjs` (what to do on the site while recording)
and a **spec** for `compose.py` (how to cut it together). Working examples: `examples/`.

## Recording plan (`record.cjs plan.json outdir`)

```json
{ "base": "https://cariboutuning.com", "viewport": "phone", "evergreen": false, "audio": false,
  "steps": [ ["goto", "/consulting/"], ["wait", 1500], ["start"], ["mark", "hero"], ... ] }
```

- `viewport`: `"phone"` (432x768 CSS px at 2.5x = exactly 1080x1920, the default and almost always
  right), `"desktop"` (1280x800 at 1.5x), or `{width, height, scale, mobile}`.
- `evergreen: true` records the site as it looks outside the Christmas season (removes
  `data-season`, hides the snow canvas). Use it for videos meant to outlive Dec 1 – Jan 6.
- `audio: true` records whatever the page plays through Web Audio (the ECU Lab engine and dyno
  sound) into `audio.webm`, aligned to the frames. The site itself makes no sound.

Steps (each an array, first item is the op):

| step | does |
|---|---|
| `["goto", path_or_url]` | load a page and wait for the network to settle |
| `["wait", ms]` | hold still (viewers need ~2 s to read a screen) |
| `["start"]` | begin capturing; everything before is setup and not recorded |
| `["mark", name]` | name this moment; the spec can say `"from": "name+0.5"` |
| `["scroll", target, ms]` | eased window scroll. target: px number, a selector (lands 90 px under the header), `{"by": px}`, or `{"offsetTop": "#id"}` (exact section top, for the homepage's sticky slide-over panels) |
| `["scrollIn", selector, by_px, ms]` | scroll inside a scrolling element. ECU Lab scrolls `[class*='_content_']`, not the window |
| `["jump", selector]` | instant scroll to an element (do it while not recording, or cut around it) |
| `["click", selector]` / `["clickIf", selector]` | Playwright selector. Prefer `button:text-is('SANDBOX')`: plain `text=` matches substrings case-insensitively and hits headings first |
| `["type", selector, text, delay_ms]` | types visibly, key by key |
| `["hold", selector, ms]` | press and hold the pointer (ECU Lab's "PRESS AND HOLD TO REV") |
| `["drag", selector, dx, dy, ms]` | eased drag from the element's centre (turns ECU Lab's 3-D table) |
| `["eval", js]` | run JavaScript in the page |

Output: `index.json` with `frames` ([seconds, file]), `marks`, and `audio`/`audio_offset`.
Frames only arrive when the page repaints, so a still screen gives few frames; that's fine.

## Composition spec (`compose.py spec.json`)

```json
{
  "out": "ecu-lab-promo", "duration": 30, "fps": 30, "theme": "xmas", "cover": 1.0,
  "card": {"scale": 0.70, "y": 500},
  "sources": {
    "lab":   {"rec": "rec_lab"},
    "drift": {"frames": "driftC", "fps": 29.97, "audio": "/path/IMG_5488.mov", "audio_start": 19.6},
    "photo": {"image": "/home/user/cariboutuning.github.io/public/photos/z-night.jpg"}
  },
  "shots": [ ... ], "captions": [ ... ], "end": { ... }, "audio": [ ... ], "master": { ... }
}
```

- `theme`: `"xmas"` (snow and the string of lights, for Dec 1 – Jan 6) or `"plain"` (ink with a soft
  lift and the red top stripe, year-round).
- `cover`: the time of the frame saved as `<out>-cover.jpg` (the thumbnail to upload).

### shots (back to back, covering 0 → duration)

```json
{"t": [0, 2.8], "src": "drift", "layout": "full", "from": 0.6, "zoom": [1.5, 1.32], "focus": [600, 1080], "zoom_ease": "out"}
{"t": [2.8, 6.4], "src": "lab", "from": "pick+0.3", "to": "build+1.2", "flash": true}
{"t": [26.2, 30], "layout": "end"}
```

- `layout`: `"card"` (default: the recording as a rounded phone card on the themed background,
  captions above it), `"full"` (edge to edge, for footage and hooks), `"end"` (the end card).
  A card that follows a full shot shrinks into place over 0.4 s.
- `from` / `to`: source time, a number or `"mark±seconds"`. With `to`, the source range is
  stretched or squeezed to fit the shot; otherwise it plays at `speed` (default 1; 0.8 = slow motion).
- `zoom: [start, end]` with `focus: [x, y]` (in 1080x1920 source pixels): a push-in or pull-back.
  On site pages keep the left margin: set `focus[0] = 540 / zoom` so text isn't clipped.
- `flash: true`: a 0.12 s white flash at the cut. Use it on hard cuts between screens.

### captions

```json
{"t": [0.05, 2.8], "y": 250, "lines": [["THIS ENGINE ISN'T REAL.", "cream"], ["THE PHYSICS ARE.", "red"]]}
```

Styles: `cream` (cream on ink), `red` (cream on red, the punchline), `gold` (gold on ink),
`pine`, `light` (ink on cream). Default `y` is 196 (above the card); use 250 on full shots so
the caption clears the top of the frame. Lines pop in 0.09 s apart.

### end card

```json
{"eyebrow": "ECU LAB · FREE · OPEN SOURCE", "eyebrow_color": "gold", "title": "CARIBOUTUNING.COM",
 "cta": "TRY ECU LAB FREE", "sub": ["Runs in your browser.", "Never connects to a real car."]}
```

The crest comes from `public/crest-512.png`, turned cream.

### audio (each clip is placed on the timeline; all are mixed)

```json
{"src": "lab", "from": "rev1+0.15", "to": "rev1+2.75", "at": 0, "gain": 1.0, "fade_in": 0.04, "fade_out": 0.25}
{"src": "lab", "from": "start+0.7", "to": "start+2.5", "length": 13.6, "at": 2.5, "gain": 0.55}
{"src": "/path/IMG_5488.mov", "from": 0, "to": 25.7, "at": 2.6, "gain": 0.3}
```

- `src`: a source name (times are that source's clock; recordings and footage map to their audio
  automatically) or a file path (times are the file's own).
- `length` longer than the clip loops it, for an idle or ambience bed.
- `master`: `{"fade_out": 1.5, "lufs": -14}`. -14 LUFS is what TikTok, Reels and Shorts normalise to.

Preview before rendering: `compose.py spec.json --stills 1.5 4 8 ...` writes `<out>_<t>.png`.
A full 30 s render takes about 1.5 minutes.
