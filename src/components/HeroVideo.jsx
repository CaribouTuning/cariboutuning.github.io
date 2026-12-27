import { useEffect, useRef, useState } from "react";

/*
  The homepage's opening loop: 9.2 silent seconds from Caribou's own phone recordings. Three
  drifts of the 350Z with a Christmas tree strapped to the roof (1080 x 1920 clip at 3.3-5.6 s,
  11.3-13.4 s and 19.6-23.2 s), then the tree being strapped down at the garden centre (1920 x 1080
  clip at 10.8-13.4 s), joined with short dissolves. Its last 0.35 s dissolves into its first, so
  it loops without a jump. Both clips were shot in iPhone HDR (HLG) and are tone-mapped to
  standard colour; without that they look washed out. Licence plates are blurred, frame by frame,
  wherever they show.

  Wide screens get a 1080 x 608 band around the car from the vertical clip (and the full
  landscape clip), at 1600 x 900. Phones get a 920 x 1406 window that keeps the car above the
  headline (and a 707 x 1080 slice of the landscape clip), at 720 x 1100.

  It is in the page's HTML from the start, so the browser starts fetching it with the page,
  and the still underneath is the loop's own first frame: there is no other photo to swap out,
  so what you see first is the loop, and it simply starts moving. Pauses while off screen.

  iPhone Low Power Mode blocks every web video until a tap. Animated images are not blocked, so
  on a phone a refused video is swapped for the same loop as an animated WebP (tree-loop-m.webp:
  full size, 12 frames a second). It only downloads in that case. On a wide screen a refused
  video shows a Play button instead, and the first tap anywhere starts it. Visitors who've asked
  their device for reduced motion get the still frame and the button.
*/
/*
  Out of season (Jan 7 - Nov 30) the loop is the 350Z sliding through the corner at the karting
  complex (hero*.mp4, 5.5 s from a 60 fps recording, slowed to 80%), with hero-loop-m.webp as its
  phone fallback. The pick is made at build time (__XMAS_HERO__, see vite.config.js).
*/
const XMAS = typeof __XMAS_HERO__ !== "undefined" && __XMAS_HERO__;
const LOOP = XMAS
  ? { d: "tree", m: "tree-m", anim: "tree-loop-m.webp", alt: "The Caribou 350Z drifting a parking lot with a Christmas tree strapped to the roof", play: "Play the drift loop" }
  : { d: "hero", m: "hero-m", anim: "hero-loop-m.webp", alt: "The Caribou 350Z drifting through a corner at the karting complex", play: "Play the drift loop" };
const CUTS = { d: { f: LOOP.d, media: "(min-aspect-ratio: 1/1)" }, m: { f: LOOP.m, media: "(max-aspect-ratio: 1/1)" } };

/** The loop's first frame, chosen by screen shape. Sits under the video. */
export function HeroStill() {
  return (
    <picture className="hero-still">
      <source media={CUTS.m.media} srcSet={`/video/${CUTS.m.f}-poster.jpg`} />
      <img src={`/video/${CUTS.d.f}-poster.jpg`} alt={LOOP.alt} width="1600" height="900" fetchpriority="high" decoding="async" />
    </picture>
  );
}

export default function HeroVideo() {
  const v = useRef(null);
  const [blocked, setBlocked] = useState(false);
  const [anim, setAnim] = useState(false);
  const calm = useRef(false);

  useEffect(() => {
    const el = v.current;
    if (!el) return undefined;
    el.muted = true;
    // Browsers that ignore `media` on <source> take the first one; make sure the shape matches.
    const want = matchMedia(CUTS.m.media).matches ? CUTS.m.f : CUTS.d.f;
    if (el.currentSrc && !el.currentSrc.includes(`/${want}.mp4`)) { el.src = `/video/${want}.mp4`; el.load(); }
    calm.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm.current) { el.pause(); setBlocked(true); return undefined; }

    let wanted = true;
    const tryPlay = () => el.play().catch(() => setBlocked(true));
    tryPlay();
    const io = new IntersectionObserver(([e]) => {
      wanted = e.isIntersecting;
      if (wanted) tryPlay(); else el.pause();
    }, { threshold: 0.05 });
    io.observe(el);
    // Some browsers neither play nor refuse: treat "still not playing after 3 s" as blocked.
    const t = setTimeout(() => { if (wanted && el.paused) setBlocked(true); }, 3000);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);

  // Refused on a phone: switch to the animated image, which plays without permission.
  useEffect(() => {
    if (blocked && !calm.current && matchMedia(CUTS.m.media).matches) setAnim(true);
  }, [blocked]);

  // Autoplay was refused: the first tap anywhere on the page counts as permission.
  useEffect(() => {
    if (!blocked || anim) return undefined;
    const go = () => v.current?.play().catch(() => {});
    document.addEventListener("pointerup", go, { once: true });
    document.addEventListener("touchend", go, { once: true });
    return () => { document.removeEventListener("pointerup", go); document.removeEventListener("touchend", go); };
  }, [blocked, anim]);

  return (
    <>
      <video ref={v} className={`hero-vid${anim ? " off" : ""}`} muted loop playsInline autoPlay preload="auto" aria-hidden="true" tabIndex={-1}
        onPlaying={() => setBlocked(false)}>
        <source media={CUTS.m.media} src={`/video/${CUTS.m.f}.mp4`} type="video/mp4" />
        <source src={`/video/${CUTS.d.f}.mp4`} type="video/mp4" />
      </video>
      {anim && <img className="hero-anim" src={`/video/${LOOP.anim}`} alt="" aria-hidden="true" decoding="async" />}
      {blocked && !anim && (
        <button type="button" className="hero-play" onClick={() => v.current?.play().catch(() => {})}>
          <svg viewBox="0 0 12 14" width="11" height="13" aria-hidden="true"><path d="M0 0l12 7-12 7z" fill="currentColor" /></svg>
          Play the drift loop
        </button>
      )}
    </>
  );
}
