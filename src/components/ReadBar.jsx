import { useEffect, useRef } from "react";

/* A 2px red line under the header that fills as the reader moves through an article. */
export default function ReadBar({ target }) {
  const bar = useRef(null);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      const el = target?.current, b = bar.current;
      if (!el || !b) return;
      const r = el.getBoundingClientRect();
      const span = r.height - innerHeight;
      const f = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
      b.style.setProperty("--read", f.toFixed(4));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [target]);
  return <div className="read-bar" ref={bar} aria-hidden="true" />;
}
