import { useEffect, useRef, useState } from "react";

/*
  The homepage's opening loop: 9 silent seconds of the 350Z, cut from Caribou's own footage
  (a slide at the karting complex, then a smoke donut and close pass on the pad). Two cuts:
  16:9 for wide screens, and a 9:16 version whose frame follows the car for phones.
  It sits on top of the still photo and fades in only once it is actually playing, so a slow
  connection, Low Power Mode or a blocked autoplay just leaves the photo. Skipped for people who
  prefer reduced motion or have data saver on. Pauses while the opening is off screen.
*/
export default function HeroVideo() {
  const v = useRef(null);
  const [cut, setCut] = useState(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (navigator.connection?.saveData) return;
    setCut(matchMedia("(max-aspect-ratio: 1/1)").matches ? "m" : "d");
  }, []);

  useEffect(() => {
    const el = v.current;
    if (!el) return undefined;
    el.muted = true;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => {}); else el.pause(); }, { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, [cut]);

  if (!cut) return null;
  const f = cut === "m" ? "hero-m" : "hero";
  return (
    <video ref={v} className={`hero-vid${on ? " on" : ""}`} muted loop playsInline autoPlay preload="auto" aria-hidden="true" onPlaying={() => setOn(true)}>
      <source src={`/video/${f}.mp4`} type="video/mp4" />
      <source src={`/video/${f}.webm`} type="video/webm" />
    </video>
  );
}
