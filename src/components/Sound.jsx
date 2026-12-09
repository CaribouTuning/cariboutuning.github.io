import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/*
  Sound for every clip on the site that has it (the ECU Lab engine recording and the Garage Log
  player), with one rule: the clip you are looking at plays with sound, nothing else does.

  - One site-wide switch (the speaker in the header, and each clip's own button). It starts on
    and is remembered on this device.
  - Sound is tried straight away. Where the browser allows it (it remembers sites you've
    listened to before), the clip simply plays with sound. Most browsers refuse sound until the
    visitor has tapped, clicked or pressed a key on the page once, and no site can get round
    that; scrolling doesn't count. So when the first try is refused the clip keeps playing
    silently, and the first tap anywhere on the page (not just the sound button) turns sound on.
    In that same tap every clip is given permission to play with sound later (iPhones keep that
    permission per video, so they don't need a tap per clip).
  - After that, whichever clip is most visible, and actually on top (the homepage panels slide
    over each other, so "on screen" is not enough), gets sound. Scroll away, switch tabs, or let
    another panel cover it, and it goes quiet.
*/

const KEY = "caribou-sound";
const listeners = new Set();
const clips = new Map(); // id -> { box: () => Element, setAudible(bool), bless() }
let pref = true;
let unlocked = false;
let denied = false; // the browser refused sound before the first tap
let active = null;
let forced = null;
let snap = "1|0|";
let started = false;

const emit = () => { snap = `${pref ? 1 : 0}|${unlocked ? 1 : 0}|${active ?? ""}`; listeners.forEach((f) => f()); };
const subscribe = (f) => { listeners.add(f); start(); return () => listeners.delete(f); };

/** { on, unlocked, active } — on: the site switch; unlocked: the visitor has tapped once; active: the clip with sound. */
export function useSound() {
  const s = useSyncExternalStore(subscribe, () => snap, () => "1|0|");
  const [on, un, act] = s.split("|");
  return { on: on === "1", unlocked: un === "1", active: act || null };
}

function unlock() {
  if (unlocked) return;
  unlocked = true;
  denied = false;
  clips.forEach((c) => { try { c.bless?.(); } catch { /* one clip failing must not stop the rest */ } });
}

function setPref(v) {
  pref = v;
  try { localStorage.setItem(KEY, v ? "1" : "0"); } catch { /* private mode: just this visit */ }
  if (!v) forced = null;
  recompute();
}

/** The site-wide switch. Call from a click: the click itself is what lets sound start. */
export function toggleSound() { unlock(); setPref(!pref); }

/** "Sound on" from a clip's own button: turns the switch on and gives that clip the sound. */
export function soundOnFor(id) { unlock(); forced = id; clips.get(id)?.bless?.(); setPref(true); }

/** A clip turned its own sound on (e.g. YouTube's own unmute button): treat it as the clip with sound. */
export function claimActive(id) {
  if (!clips.has(id) || active === id) return;
  // The tap happened inside the clip's own frame, which this page can't see: count it as the go-ahead.
  unlocked = true; forced = id; setPref(true);
}

/** A clip's attempt at sound was refused. Before the first tap that's expected: stop trying until then. */
export function refused() {
  if (unlocked || denied) return;
  denied = true;
  recompute();
}

/** How much of `box` is in the viewport AND topmost there, 0-1, from a 3x3 grid of samples. */
function seen(box) {
  if (!box || !box.isConnected) return 0;
  const r = box.getBoundingClientRect();
  if (r.width < 2 || r.height < 2) return 0;
  let hit = 0;
  for (const fx of [0.2, 0.5, 0.8]) for (const fy of [0.2, 0.5, 0.8]) {
    const x = r.left + r.width * fx, y = r.top + r.height * fy;
    if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue;
    const top = document.elementFromPoint(x, y);
    if (top && (top === box || box.contains(top))) hit++;
  }
  return hit / 9;
}

function recompute() {
  let next = null;
  if ((unlocked || !denied) && pref && !document.hidden) {
    let best = 0.5;
    clips.forEach((c, id) => {
      const s = seen(c.box());
      if (forced === id && s > 0.2) { next = id; best = Infinity; }
      else if (s > best) { best = s; next = id; }
    });
  }
  if (forced && next !== forced && !clips.has(forced)) forced = null;
  if (next !== active) {
    if (active && clips.has(active)) clips.get(active).setAudible(false);
    if (next) clips.get(next).setAudible(true);
    if (forced && next !== forced) forced = null;
    active = next;
  }
  emit();
}

let raf = 0;
const later = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; recompute(); }); };

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  try { pref = localStorage.getItem(KEY) !== "0"; } catch { /* default on */ }
  // The input events browsers count as the visitor's go-ahead for sound.
  const gesture = () => { if (!unlocked) { unlock(); recompute(); } };
  for (const t of ["pointerdown", "pointerup", "touchend", "keydown", "click"]) addEventListener(t, gesture, { capture: true, passive: true });
  addEventListener("scroll", later, { passive: true });
  addEventListener("resize", later);
  document.addEventListener("visibilitychange", recompute);
  // Panels slide over each other with no scroll event of their own: re-check twice a second.
  setInterval(() => { if (clips.size) recompute(); }, 500);
  emit();
}

/** Registers a clip. `box` is the element whose visibility counts; `setAudible` and `bless` drive the media. */
export function useSoundClip(id, box, setAudible, bless) {
  const fns = useRef({ setAudible, bless });
  fns.current = { setAudible, bless };
  useEffect(() => {
    start();
    clips.set(id, { box: () => box.current, setAudible: (v) => fns.current.setAudible(v), bless: () => fns.current.bless?.() });
    later();
    return () => {
      if (active === id) { active = null; emit(); }
      clips.delete(id);
    };
  }, [id, box]);
  return useSound();
}

/**
 * Turns a <video>'s sound up or down with a short fade (desktop browsers; iPhones ignore volume
 * and simply switch). Returns [audible, blocked, setAudible, bless].
 */
export function useVideoSound(video) {
  const [audible, setA] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const fade = useRef(0);
  const ramp = (to, done) => {
    const el = video.current;
    cancelAnimationFrame(fade.current);
    if (!el) return;
    const from = el.muted ? 0 : el.volume, t0 = performance.now(), dur = 380;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      try { el.volume = from + (to - from) * k; } catch { /* read-only on iOS */ }
      if (k < 1) fade.current = requestAnimationFrame(step); else done?.();
    };
    fade.current = requestAnimationFrame(step);
  };
  // Refused: carry on silently. Some browsers pause the clip a beat after refusing, so check again.
  const silent = (el) => {
    el.muted = true; el.play().catch(() => {}); setBlocked(true); setA(false); refused();
    setTimeout(() => { if (el.muted && el.paused && el.isConnected) el.play().catch(() => {}); }, 300);
  };
  const setAudible = (v) => {
    const el = video.current;
    if (!el) return;
    if (v) {
      try { el.volume = 0; } catch { /* iOS */ }
      el.muted = false;
      const p = el.play();
      p?.then(() => { setBlocked(false); setA(true); ramp(1); }).catch(() => {
        // Refused (no permission yet): fall back to silent playback and say so on the button.
        silent(el);
      });
      // Some phones pause instead of refusing.
      setTimeout(() => { if (!el.muted && el.paused) silent(el); }, 400);
    } else {
      setA(false);
      ramp(0, () => { el.muted = true; });
    }
  };
  // Inside the visitor's first tap: play once with sound allowed, so the phone remembers it.
  const bless = () => {
    const el = video.current;
    if (!el) return;
    const wasMuted = el.muted, wasPaused = el.paused;
    el.muted = false;
    el.play().catch(() => {});
    if (wasPaused) el.pause();
    el.muted = wasMuted;
    setBlocked(false);
  };
  return [audible, blocked, setAudible, bless];
}

/** A clip's own sound button. */
export function SoundButton({ audible, blocked, onClick, className = "" }) {
  return (
    <button type="button" className={`rv-sound ${className}`} onClick={onClick} aria-pressed={audible}>
      <span className={`rv-ico${audible ? " on" : ""}`} aria-hidden="true"><i /><i /><i /></span>
      {audible ? "Mute" : blocked ? "Tap for sound" : "Sound on"}
    </button>
  );
}

/** The header's site-wide sound switch. */
export function SoundSwitch() {
  const { on, active } = useSound();
  return (
    <button type="button" className={`snd${on ? " on" : ""}${active ? " live" : ""}`} onClick={toggleSound}
      aria-pressed={on} aria-label={on ? "Sound on. Turn site sound off" : "Sound off. Turn site sound on"} title={on ? "Sound on" : "Sound off"}>
      <span className="rv-ico" aria-hidden="true"><i /><i /><i /><i /></span>
    </button>
  );
}
