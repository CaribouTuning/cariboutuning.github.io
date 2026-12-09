import { useEffect, useRef } from "react";

/*
  Stacked full-screen panels. Every `.panel` inside the returned ref is sticky, so the next one
  slides up over it; while it is being covered, the panel underneath gets `--p` from 0 to 1,
  which the CSS turns into a slight scale-back and dim. A panel taller than the screen sticks
  only once its bottom is reached, so nothing is ever cut off. People who prefer reduced motion
  get a normal scrolling page (the CSS drops the sticky behaviour too).
*/
export function useStack() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const panels = [...root.querySelectorAll(":scope > .panel")];
    let raf = 0;

    const layout = () => {
      const vh = window.innerHeight;
      for (const p of panels) p.style.top = `${Math.min(0, vh - p.offsetHeight)}px`;
      frame();
    };
    const frame = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (let i = 0; i < panels.length - 1; i++) {
        const nextTop = panels[i + 1].getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, 1 - nextTop / vh));
        panels[i].style.setProperty("--p", p.toFixed(3));
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(frame); };

    layout();
    const ro = new ResizeObserver(layout);
    panels.forEach((p) => ro.observe(p));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      cancelAnimationFrame(raf);
    };
  }, []);
  return ref;
}
