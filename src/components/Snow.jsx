import { useEffect, useRef } from "react";
import { isXmas } from "../season";

/*
  Light snowfall over every page, in season only (see src/season.js). One fixed canvas the size
  of the window, under the header and over the page, that never catches a click. Each flake is a
  white dot with a faint dark halo so it still shows on the cream sections. Drawn at the
  screen's real pixel density, stops while the tab is hidden, and never runs for visitors who've
  asked their device for reduced motion.
*/
export default function Snow() {
  const c = useRef(null);
  useEffect(() => {
    const cv = c.current;
    if (!cv || !isXmas() || matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    cv.hidden = false;
    const ctx = cv.getContext("2d");
    let w = 0, h = 0, raf = 0, on = true, last = 0;
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    const flakes = Array.from({ length: w < 700 ? 36 : 60 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: 0.8 + Math.random() * 2, v: 16 + Math.random() * 34,
      s: Math.random() * Math.PI * 2, a: 0.45 + Math.random() * 0.45,
    }));
    const tick = (t) => {
      const dt = Math.min((t - (last || t)) / 1000, 0.05); last = t;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.v * dt; f.s += dt * 0.8; f.x += Math.sin(f.s) * 12 * dt;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
        ctx.globalAlpha = f.a * 0.22;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r + 1, 0, Math.PI * 2); ctx.fillStyle = "#0e0d0c"; ctx.fill();
        ctx.globalAlpha = f.a;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fillStyle = "#fbfaf6"; ctx.fill();
      }
      if (on) raf = requestAnimationFrame(tick);
    };
    const start = () => { if (!on) { on = true; last = 0; raf = requestAnimationFrame(tick); } };
    const stop = () => { on = false; cancelAnimationFrame(raf); };
    raf = requestAnimationFrame(tick);
    const vis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", vis);
    window.addEventListener("resize", fit);
    return () => { stop(); document.removeEventListener("visibilitychange", vis); window.removeEventListener("resize", fit); };
  }, []);
  return <canvas ref={c} className="snow" hidden aria-hidden="true" />;
}
