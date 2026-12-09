import { useEffect, useRef, useState } from "react";

/*
  The homepage's opening loop: about 8 silent seconds of the 350Z, cut from Caribou's own
  footage (a slide at the karting complex, then a smoke donut and close pass on the pad). Two
  cuts: 16:9 for wide screens, and a 9:16 version whose frame follows the car for phones.

  It sits on top of the still photo and fades in once it is actually playing. When the phone
  won't autoplay (iPhone Low Power Mode blocks every web video until a tap) or the visitor has
  asked for reduced motion or data saver, it doesn't start on its own: a Play button shows on
  the photo instead, and on a blocked autoplay the first tap anywhere starts it too, since a
  tap is what iOS waits for. Pauses while the opening is off screen.
*/
export default function HeroVideo() {
  const v = useRef(null);
  const [cut, setCut] = useState(null);
  const [auto, setAuto] = useState(true);
  const [on, setOn] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData;
    setAuto(!quiet);
    setCut(matchMedia("(max-aspect-ratio: 1/1)").matches ? "m" : "d");
  }, []);

  useEffect(() => {
    const el = v.current;
    if (!el) return undefined;
    el.muted = true;
    if (!auto) { setBlocked(true); return undefined; }
    let wanted = false;
    const tryPlay = () => el.play().catch(() => setBlocked(true));
    const io = new IntersectionObserver(([e]) => {
      wanted = e.isIntersecting;
      if (wanted) tryPlay(); else el.pause();
    }, { threshold: 0.05 });
    io.observe(el);
    // Some browsers neither play nor reject: treat "not playing after 2.5 s" as blocked.
    const t = setTimeout(() => { if (wanted && el.paused) setBlocked(true); }, 2500);
    return () => { io.disconnect(); clearTimeout(t); };
  }, [cut, auto]);

  // Autoplay was refused: the first tap anywhere on the page counts as permission.
  useEffect(() => {
    if (!blocked || !auto || on) return undefined;
    const go = () => v.current?.play().catch(() => {});
    document.addEventListener("pointerup", go, { once: true });
    document.addEventListener("touchend", go, { once: true });
    return () => { document.removeEventListener("pointerup", go); document.removeEventListener("touchend", go); };
  }, [blocked, auto, on]);

  if (!cut) return null;
  const f = cut === "m" ? "hero-m" : "hero";
  return (
    <>
      <video ref={v} className={`hero-vid${on ? " on" : ""}`} muted loop playsInline autoPlay={auto} preload={auto ? "auto" : "metadata"} aria-hidden="true"
        onPlaying={() => { setOn(true); setBlocked(false); }}>
        <source src={`/video/${f}.mp4`} type="video/mp4" />
        <source src={`/video/${f}.webm`} type="video/webm" />
      </video>
      {blocked && !on && (
        <button type="button" className="hero-play" onClick={() => v.current?.play().catch(() => {})}>
          <svg viewBox="0 0 12 14" width="11" height="13" aria-hidden="true"><path d="M0 0l12 7-12 7z" fill="currentColor" /></svg>
          Play the drift loop
        </button>
      )}
    </>
  );
}
