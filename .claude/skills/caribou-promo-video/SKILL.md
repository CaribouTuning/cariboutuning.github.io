---
name: caribou-promo-video
description: Make short vertical promo videos (TikTok, Reels, YouTube Shorts; 1080x1920, about 30 s, with sound) for Caribou Tuning from real screen recordings of cariboutuning.com and the live ECU Lab app, plus Matthew's own drift footage, with brand captions, an end card and a sound mix. Use this whenever Matthew asks for a promo, short, reel, TikTok, ad, teaser or "viral video" about Caribou, the website, ECU Lab, free consulting, the mission, a meet, merch or a season, even if he doesn't say "video skill". Also use it to re-cut, re-time or re-caption one of these videos.
---

# Caribou promo videos

Short vertical videos built from things that are real: screen recordings of the live site and the
live ECU Lab app, and Matthew's own footage. Nothing is mocked up, nothing is generated. That's
the brand ("Real cars. Real drivers. Real engineering.") and it's also what makes the videos
believable enough to share.

The pipeline, all in `scripts/`:

1. `record.cjs plan.json outdir`: drives a real browser through the site at a true 1080x1920 and
   captures every repaint (plus ECU Lab's own engine sound when asked).
2. `prep_footage.sh` + `track_plate.py` + `blur_plates.py`: turns phone clips into tone-mapped
   frames with every licence plate blurred.
3. `compose.py spec.json`: cuts footage and recordings together with captions, the end card and the
   audio mix. Writes `<out>.mp4`, `<out>-no-sound.mp4` and `<out>-cover.jpg`.
4. `sheet.py`: timestamped contact sheets, for checking recordings and finished videos by eye.

Formats are in `references/spec.md`. Footage sources, HDR and plate blurring are in
`references/footage.md`. Working plans and specs for the ECU Lab, free-consultation and mission
videos are in `examples/`; start from the closest one.

Needs: Node with Playwright (preinstalled), Python 3 with Pillow, numpy, opencv-python,
fonttools and brotli (`pip install fonttools brotli opencv-python-headless`), ffmpeg.

## What makes these work

Matthew loved the first one (the Christmas tree drift promo), so keep what made it land:

- **Hook in the first second, on real footage.** A drift or a revving engine, full screen, with
  sound, and a two-line caption that makes people stay ("THIS ENGINE ISN'T REAL. / THE PHYSICS
  ARE."). Never open on a logo, a title card or a still page.
- **A new beat every 2–4 seconds.** Each shot answers one idea with one caption. Cut on the idea,
  not on the clock. Use `flash` on hard cuts between screens.
- **Captions carry the story without sound.** Most people watch muted. Two short lines in Anton
  caps on brand plates: setup in cream, punchline in red or gold. At most ~22 characters a line.
- **Show the real screen doing something.** Scrolling, typing, a dyno pull, a 3-D map turning.
  A static page is dead air. Punch in (`zoom`) when the detail matters (a number, a table).
- **Break up screens with footage.** Every 8–10 s of site recording, cut back to a full-screen
  drift for 2 s. It resets attention.
- **Sound all the way through.** Real engine or tyre audio under everything, louder on footage,
  lower (gain 0.3–0.55) under screens. Master at -14 LUFS. No silent gaps.
- **End on one action.** End card: crest, an eyebrow line, CARIBOUTUNING.COM, one red call to
  action, one or two plain lines. 3–5 s.
- **Deliver three files**: with sound, without sound (so he can add a trending sound in the app,
  which helps reach), and the cover frame. Tell him the cover time.

## Truth rules (non-negotiable)

These videos speak for Caribou in public. Everything on screen has to be something the site or
app really says or does today.

- **Write captions from the site's own words.** Read the page (and `src/config.js`) before writing.
  Rewording is fine; new claims are not. If a caption needs a fact the site doesn't state, leave it
  out or ask Matthew.
- **ECU Lab**: only what's in the live app. Unmerged pull requests don't exist yet. Its numbers are
  simulated; quote them as what the app shows, never as a real car's result. It never connects to a
  real car.
- **Consulting is free, full stop.** Never call it limited-time, a giveaway or a deal that ends.
- **Blur every licence plate** in footage, including background cars, and verify on a crop sheet.
- **No photos of Matthew** (his own footage of him drifting is fine). Say "a small crew", no names.
- **No other brands' marks as Caribou's.** No Nissan, NISMO or Z emblems used as branding.
- Public email: matt@cariboutuning.com. Never show his personal email.
- **Seasons**: during Dec 1 – Jan 6 the site shows snow and lights. For a seasonal video use
  `"theme": "xmas"`; for one meant to last, record with `"evergreen": true` and use
  `"theme": "plain"`.

## Workflow

1. **Script it first.** Write the beat sheet as a list: time, shot, caption, sound. Pick the hook.
   Check each caption against the site's wording.
2. **Record.** Copy the nearest plan from `examples/`, adjust steps and marks, run
   `node scripts/record.cjs plan.json work/rec_x`, then `python3 scripts/sheet.py work/rec_x
   work/rec_x.jpg 0.5` and look at it. Fix the plan and re-record until each beat has a clean
   stretch (no half-loaded pages, no blank frames). Marks make the spec robust to re-recording.
3. **Prepare footage** if you use new clips (`references/footage.md`): tone-map, blur plates,
   verify.
4. **Compose stills first**: `python3 scripts/compose.py spec.json --stills <one time per shot>`
   and look at them together. Check for clipped text, captions covering what matters, and zooms
   that crop a page's left margin.
5. **Render** (`compose.py spec.json`, ~1.5 min), then make a 1 s contact sheet of the result and
   check the audio level per half-second has no silent gaps.
6. **Send** the three files with `SendUserFile`, plus a short note: what each beat shows, the cover
   time, and a suggested post caption and hashtags.

## Long-form compilations (horizontal YouTube videos)

For a "best of" or recap video, use `scripts/compile_longform.py spec.json` (spec format in the
script's docstring). It cuts 1920x1080 videos from Matthew's own original files: chapter cards in
the brand style, long clips with their own sound levelled to the same loudness, lower-third labels,
vertical phone clips over a blurred fill, and a 20 s end card left clear for YouTube end-screen
elements. It also writes `<out>-chapters.txt` with timestamps for the description.
Pass `"frames"` (a folder of plate-blurred frames from `track_plate.py` + `blur_plates.py`) for any
clip that shows a license plate. YouTube can't be downloaded or screen-recorded from this server
(Google shows a bot check), so ask Matthew for his files via YouTube Studio → Content → ⋮ → Download.
