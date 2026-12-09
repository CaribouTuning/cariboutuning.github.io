import { useEffect, useRef, useState } from "react";

/*
  One engine cycle from the "One cylinder" page in ECU Lab's Physics app, which is in an open
  pull request on DNiev/ecu-lab (#176, part of the #174-#179 stack) and not yet in the released
  app. Captured in Dec 2026 from a build of that pull request, stock VQ35DE preset at 4600 RPM
  and wide-open throttle: the app's own Pause and crank-angle slider stepped it through 0-714°
  in 6° steps, one 2x screenshot per step (120 frames, played at 30 fps = 4 s a cycle, so it
  loops exactly). Every frame is the app's drawing at that angle; nothing drawn or edited.
  Two cuts: the panel as the app lays it out, and for phones the cylinder with its
  pressure-volume chart stacked underneath, so the labels stay readable. No sound: the page has
  none. Plays only while on screen; reduced-motion visitors see the still frame.
*/
const TAKES = { d: { f: "ecu-cylinder", w: 2236, h: 1060 }, m: { f: "ecu-cylinder-m", w: 1104, h: 1520 } };

export default function CylClip() {
  const v = useRef(null);
  const [take, setTake] = useState("d");
  const [blocked, setBlocked] = useState(false);
  useEffect(() => { if (matchMedia("(max-width: 700px)").matches) setTake("m"); }, []);
  useEffect(() => {
    const el = v.current;
    el.muted = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setBlocked(true); return undefined; }
    // iPhone Low Power Mode refuses play() until a tap: offer the Play button then.
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => setBlocked(true)); else el.pause(); }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [take]);
  const t = TAKES[take];
  const play = () => v.current?.play().then(() => setBlocked(false)).catch(() => {});
  return (
    <div className="cyl-wrap">
    <video key={take} ref={v} className={`cyl-clip ${take}`} onPlaying={() => setBlocked(false)} muted loop playsInline preload="metadata" poster={`/video/${t.f}-poster.jpg`} width={t.w} height={t.h}
      aria-label="Recording of ECU Lab's Physics app, One cylinder page: a cutaway of one VQ35DE cylinder runs through intake, compression, power and exhaust while a dot traces the pressure-volume loop">
      <source src={`/video/${t.f}.webm`} type="video/webm" />
      <source src={`/video/${t.f}.mp4`} type="video/mp4" />
    </video>
    {blocked && <button type="button" className="hero-play cyl-play" onClick={play}>
      <svg viewBox="0 0 12 14" width="11" height="13" aria-hidden="true"><path d="M0 0l12 7-12 7z" fill="currentColor" /></svg>
      Play
    </button>}
    </div>
  );
}
