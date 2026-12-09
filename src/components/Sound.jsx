import { useEffect, useRef } from "react";

/*
  One rule for every clip on the site that can make sound (the ECU Lab recordings and the
  Garage Log player): sound plays only while the clip is on screen, the tab is visible and no
  other clip has taken over. Scrolling away, switching tabs or turning on another clip mutes it;
  leaving the page removes the clip, which stops it.
*/
const EVT = "caribou:sound";

/** Announce that clip `id` just turned its sound on, so every other clip mutes. */
export const claimSound = (id) => window.dispatchEvent(new CustomEvent(EVT, { detail: id }));

/** Calls `mute()` whenever clip `id` (element `el`) leaves the screen, the tab hides or another clip claims sound. */
export function useSoundGuard(el, id, mute) {
  const fn = useRef(mute);
  fn.current = mute;
  useEffect(() => {
    const node = el.current;
    if (!node) return undefined;
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) fn.current(); }, { threshold: 0.15 });
    io.observe(node);
    const onVis = () => { if (document.hidden) fn.current(); };
    const onClaim = (e) => { if (e.detail !== id) fn.current(); };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener(EVT, onClaim);
    return () => { io.disconnect(); document.removeEventListener("visibilitychange", onVis); window.removeEventListener(EVT, onClaim); };
  }, [el, id]);
}

/** The shared sound on / mute button. */
export function SoundButton({ muted, onClick, className = "" }) {
  return (
    <button type="button" className={`rv-sound ${className}`} onClick={onClick} aria-pressed={!muted}>
      <span className={`rv-ico${muted ? "" : " on"}`} aria-hidden="true"><i /><i /><i /></span>
      {muted ? "Sound on" : "Mute"}
    </button>
  );
}
