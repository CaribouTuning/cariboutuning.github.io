import { useEffect, useRef, useState } from "react";

/*
  A 9.4-second recording of the "One cylinder" page in ECU Lab's Physics app, which is in an
  open pull request on DNiev/ecu-lab (#176, part of the #174-#179 stack) and not yet in the
  released app. Recorded in Dec 2026 from a build of that pull request, stock VQ35DE preset at
  4600 RPM and wide-open throttle, exactly as the app draws it: six whole engine cycles, so it
  loops without a jump. Two cuts of the same take: the panel as the app lays it out, and for
  phones the cylinder with its pressure-volume chart stacked underneath, so the labels stay
  readable. Nothing drawn or edited. No sound: the page has none. Plays only while on screen;
  reduced-motion visitors see the still frame.
*/
const TAKES = { d: { f: "ecu-cylinder", w: 1118, h: 562 }, m: { f: "ecu-cylinder-m", w: 552, h: 760 } };

export default function CylClip() {
  const v = useRef(null);
  const [take, setTake] = useState("d");
  useEffect(() => { if (matchMedia("(max-width: 700px)").matches) setTake("m"); }, []);
  useEffect(() => {
    const el = v.current;
    el.muted = true;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => {}); else el.pause(); }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, [take]);
  const t = TAKES[take];
  return (
    <video key={take} ref={v} className={`cyl-clip ${take}`} muted loop playsInline preload="metadata" poster={`/video/${t.f}-poster.jpg`} width={t.w} height={t.h}
      aria-label="Recording of ECU Lab's Physics app, One cylinder page: a cutaway of one VQ35DE cylinder runs through intake, compression, power and exhaust while a dot traces the pressure-volume loop">
      <source src={`/video/${t.f}.webm`} type="video/webm" />
      <source src={`/video/${t.f}.mp4`} type="video/mp4" />
    </video>
  );
}
