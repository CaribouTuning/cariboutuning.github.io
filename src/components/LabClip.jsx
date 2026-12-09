import { useEffect, useRef, useState } from "react";

/*
  A 10-second screen recording of the real ECU Lab LIVE screen (v1.13, stock VQ35DE preset):
  idle, held wide open to the rev limiter, released, one short blip. Captured from the live app
  in Dec 2026; nothing in it is drawn or edited. Two takes of the same run: the app's desktop
  layout, and its own phone layout (`-m`) so the numbers stay readable on a small screen.
  Muted, loops, plays only while on screen; people who prefer reduced motion see the still frame.
*/
const TAKES = { d: { w: 1280, h: 744 }, m: { w: 720, h: 916 } };

export default function LabClip({ className = "" }) {
  const v = useRef(null);
  const [take, setTake] = useState("d");
  useEffect(() => { if (matchMedia("(max-width: 860px)").matches) setTake("m"); }, []);
  useEffect(() => {
    const el = v.current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => {}); else el.pause(); }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [take]);
  const f = take === "m" ? "lab-live-m" : "lab-live";
  return (
    <video key={take} ref={v} className={`lab-clip ${take} ${className}`} muted loop playsInline preload="metadata" poster={`/video/${f}-poster.jpg`} width={TAKES[take].w} height={TAKES[take].h}
      aria-label="Screen recording of ECU Lab's live engine screen: the rev counter climbs from idle to the limiter and falls back as the throttle is pressed and released">
      <source src={`/video/${f}.webm`} type="video/webm" />
      <source src={`/video/${f}.mp4`} type="video/mp4" />
    </video>
  );
}
