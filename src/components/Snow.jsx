import { useEffect, useRef } from "react";
import { isXmas } from "../season";

/*
  Light snowfall over the homepage's opening loop, in season only. One small canvas, about 70
  flakes, drawn at the screen's real pixel density. Stops while the hero is off screen or the tab
  is hidden, and never runs for visitors who've asked their device for reduced motion.
*/
export default function Snow() {
  const c = useRef(null);
  useEffect(() => {
    const cv = c.current;
    if (!cv || !isXmas() || matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    cv.hidden = false;
    const ctx = cv.getContext("2d");
    let w = 0, h = 0, dpr = 1, raf = 0, on = true, last = 0;
    const fit = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    const n = w < 700 ? 45 : 75;
    const flakes = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: 0.8 + Math.random() * 2.2, v: 18 + Math.random() * 38,
      s: Math.random() * Math.PI * 2, a: 0.35 + Math.random() * 0.5,
    }));
    const tick = (t) => {
      const dt = Math.min((t - (last || t)) / 1000, 0.05); last = t;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.v * dt; f.s += dt * 0.8; f.x += Math.sin(f.s) * 12 * dt;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
        ctx.globalAlpha = f.a;
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fillStyle = "#f8f6f1"; ctx.fill();
      }
      if (on) raf = requestAnimationFrame(tick);
    };
    const start = () => { if (!on) { on = true; last = 0; raf = requestAnimationFrame(tick); } };
    const stop = () => { on = false; cancelAnimationFrame(raf); };
    raf = requestAnimationFrame(tick);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop()));
    io.observe(cv);
    const vis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", vis);
    window.addEventListener("resize", fit);
    return () => { stop(); io.disconnect(); document.removeEventListener("visibilitychange", vis); window.removeEventListener("resize", fit); };
  }, []);
  return <canvas ref={c} className="snow" hidden aria-hidden="true" />;
}
