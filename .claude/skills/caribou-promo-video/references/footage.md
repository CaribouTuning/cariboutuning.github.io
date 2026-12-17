# Footage: where it comes from and how to make it safe to post

## Sources that work

- **Clips Matthew uploads** (iPhone .mov). The best material: real drifting with real sound.
  Uploads live in `/root/.claude/uploads/<session>/`, so they disappear with the session; ask for
  them again in a new session.
- **The live site and the live ECU Lab app**, recorded with `record.cjs`.
- **Site photos** in `public/photos/` (plates already removed) as `image` sources with a slow push-in.

## Sources that don't

- **YouTube** downloads are blocked from cloud servers (yt-dlp gets 403 or "sign in to confirm
  you're not a bot"), and embeds won't play in a headless browser.
- **Instagram** needs a login. Never ask for a password. Ask for the original file instead.
- Screen recordings of Instagram carry its watermark and UI; avoid them when the original exists.

## iPhone HDR

iPhone clips are usually HLG (`color_transfer=arib-std-b67`, bt2020). Played straight they look
grey and washed out. `scripts/prep_footage.sh` detects this and tone-maps with
`zscale=t=linear:npl=200 … tonemap=mobius:desat=0 … bt709`. That filter won the side-by-side
against hable, naive and direct conversion. Tag everything bt709 on output (compose.py does).

## Licence plates: blur every one before posting

Check every frame where a car faces the camera, including cars in the background. The workflow:

1. `prep_footage.sh clip.mov 19.6 23.2 work/C` writes `work/C/fr/0001.png …`.
2. Make a contact sheet (`sheet.py`) and find a frame where the plate is clear. Note the plate's
   box `x,y,w,h` in that frame (zoom in on a crop to get it tight).
3. `python3 scripts/track_plate.py work/C <seed_index> x,y,w,h <first> <last> front`
   follows the plate forwards and backwards by template matching and writes `track_front.json`.
   Indexes are 0-based (file 0001 is index 0). Check the printed boxes: confidence below ~0.6
   means it lost the plate; add a second seed or hand boxes in `work/C/extra.json`
   (`{"index": [[x,y,w,h], …]}`).
4. `python3 scripts/blur_plates.py work/C front[,rear]` writes blurred frames to `work/C/fb/`
   (feathered elliptical Gaussian blur, padded so the plate frame is covered too).
5. Verify: crop the plate area from every 5th blurred frame into one sheet and look at all of it.
   Then use `work/C/fb` as the `frames` source.

The tree-drift clip (IMG_5488) has blurred, verified frame sets for its three drifts
(3.3–5.6 s, 11.3–13.4 s, 19.6–23.2 s of the original), so reuse those if they still exist in the
scratchpad rather than redoing the tracking.

## ECU Lab recordings

- Record on the live app: `https://cariboutuning.com/ecu-lab-edits-by-Caribou-/`.
- Show only what exists in the live version. An open pull request isn't a feature. Check
  `git merge-base --is-ancestor` against DNiev/ecu-lab main before showing anything new.
- Real flow on v1.13.0: title (CAREER / SANDBOX / TUTORIAL) → Sandbox engine list → Garage
  (BUILD) → TUNE (VE table, 3-D view, SPARK, FUEL…) → LIVE (START ENGINE, press and hold to rev,
  with engine sound) → DYNO (RUN DYNO PULL, peak WHP and torque, power and AFR curves).
- Numbers on screen (e.g. 233 whp peak on the stock VQ35DE tune) are simulated. Captions may quote
  them as what the app shows ("STOCK TUNE: 233 WHP"), never as a measured car.
