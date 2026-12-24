import { useEffect, useRef } from "react";
import { isXmas } from "../season";

/*
  Light snowfall over every page, in season only (see src/season.js). One fixed canvas the size
  of the window, under the header and over the page, that never catches a click. Each flake is a
  white dot with a faint dark halo so it still shows on the cream sections. Drawn at 1x and
  about 30 frames a second (light work for older phones), stops while the tab is hidden, and never runs for visitors who've
  asked their device for reduced motion.
*/
export default function Snow() {
  const c = useRef(null);
  useEffect(() => {
    const cv = c.current;
    if (!cv || !isXmas() || matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    cv.hidden = false;
    const ctx = cv.getContext("2d");
    let w = 0, h = 0, raf = 0, on = true, last = 0, drawn = 0;
    /* Soft 1-3px dots don't need retina pixels: drawing at 1x pushes a quarter of the pixels
       per frame on a 2x phone and looks the same. */
    const fit = () => {
      if (w && cv.clientWidth === w && Math.abs(cv.clientHeight - h) < 100) return; // address bar showing/hiding
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w; cv.height = h;
    };
    fit();
    const lite = navigator.connection?.saveData || (navigator.hardwareConcurrency || 8) <= 4;
    const A = [0.55, 0.72, 0.88]; // three brightness levels, so each frame is a handful of fills
    const flakes = Array.from({ length: lite ? 20 : w < 700 ? 36 : 60 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: 0.8 + Math.random() * 2, v: 16 + Math.random() * 34,
      s: Math.random() * Math.PI * 2, l: Math.floor(Math.random() * 3),
    }));
    const tick = (t) => {
      if (on) raf = requestAnimationFrame(tick);
      if (drawn && t - drawn < 32) return; // ~30 fps: flakes fall 16-50px a second, so it looks the same
      drawn = t;
      const dt = Math.min((t - (last || t)) / 1000, 0.07); last = t;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.v * dt; f.s += dt * 0.8; f.x += Math.sin(f.s) * 12 * dt;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
      }
      for (let l = 0; l < 3; l++) {
        ctx.globalAlpha = A[l] * 0.22; ctx.fillStyle = "#0e0d0c"; ctx.beginPath();
        for (const f of flakes) if (f.l === l) { ctx.moveTo(f.x + f.r + 1, f.y); ctx.arc(f.x, f.y, f.r + 1, 0, Math.PI * 2); }
        ctx.fill();
        ctx.globalAlpha = A[l]; ctx.fillStyle = "#fbfaf6"; ctx.beginPath();
        for (const f of flakes) if (f.l === l) { ctx.moveTo(f.x + f.r, f.y); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); }
        ctx.fill();
      }
    };
    const start = () => { if (!on) { on = true; last = 0; drawn = 0; raf = requestAnimationFrame(tick); } };
    const stop = () => { on = false; cancelAnimationFrame(raf); };
    raf = requestAnimationFrame(tick);
    const vis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", vis);
    window.addEventListener("resize", fit);
    return () => { stop(); document.removeEventListener("visibilitychange", vis); window.removeEventListener("resize", fit); };
  }, []);
  return <canvas ref={c} className="snow" hidden aria-hidden="true" />;
}
