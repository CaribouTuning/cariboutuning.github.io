import { useEffect, useRef, useState } from "react";
import { SoundButton, soundOnFor, toggleSound, useSoundClip, useVideoSound } from "./Sound";

/*
  A 10-second recording of the real ECU Lab LIVE screen (v1.13, stock VQ35DE preset): idle,
  held wide open to the rev limiter, released, one short blip. Picture and sound were captured
  together from the live app in Dec 2026: the audio is the app's own engine sound from that run,
  taken from its audio output. Nothing is drawn or edited in the picture; the sound was only
  mastered (raised to streaming loudness, with its mid-range harmonics lifted so a phone speaker
  can reproduce an engine that sits mostly below 500 Hz). Two takes: the app's desktop layout,
  and its own phone layout (`-m`) so the numbers stay readable on a small screen.

  Plays silently while on screen; gets its sound from the site-wide sound rules in Sound.jsx
  (sound while it's the clip you're looking at, quiet when you scroll away). People who prefer
  reduced motion see the still frame until they press play.
*/
const TAKES = { d: { w: 1280, h: 744 }, m: { w: 720, h: 916 } };
let seq = 0;

export default function LabClip({ className = "" }) {
  const v = useRef(null);
  const wrap = useRef(null);
  const id = useRef(`lab-${++seq}`);
  const [take, setTake] = useState("d");
  useEffect(() => { if (matchMedia("(max-width: 860px)").matches) setTake("m"); }, []);

  useEffect(() => {
    const el = v.current;
    el.muted = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => {}); else el.pause(); }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [take]);

  const [audible, blocked, setAudible, bless] = useVideoSound(v);
  useSoundClip(id.current, wrap, setAudible, bless);

  const f = take === "m" ? "lab-live-m" : "lab-live";
  return (
    <div className={`lab-clip-w ${take} ${className}`} ref={wrap}>
      <video key={take} ref={v} className={`lab-clip ${take}`} muted loop playsInline preload="metadata" poster={`/video/${f}-poster.jpg`} width={TAKES[take].w} height={TAKES[take].h}
        aria-label="Recording of ECU Lab's live engine screen with its engine sound: the rev counter climbs from idle to the limiter and falls back as the throttle is pressed and released">
        <source src={`/video/${f}.webm`} type="video/webm" />
        <source src={`/video/${f}.mp4`} type="video/mp4" />
      </video>
      <SoundButton audible={audible} blocked={blocked} onClick={() => (audible ? toggleSound() : soundOnFor(id.current))} className="on-clip" />
    </div>
  );
}
