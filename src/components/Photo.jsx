import { useState } from "react";
import SIZES from "../photo-sizes.json";

/** Intrinsic size for width/height: local photos from photo-sizes.json, YouTube thumbnails by their fixed sizes. */
const sizeOf = (src) => SIZES[src] || (/\/maxresdefault\./.test(src || "") ? [1280, 720] : /ytimg\.com\/.*\/hqdefault\./.test(src || "") ? [480, 360] : null);

/** Local photos come in WebP at 720, 1080 and full width (made by scripts/photos.py); the browser picks
    the one that fits the screen. The original JPEG stays as `src` for anything that can't use them. */
const srcSetFor = (src) => {
  const w = src && /^\/photos\/[^/]+\.jpg$/.test(src) && SIZES[src]?.[0];
  if (!w) return undefined;
  const base = src.slice(0, -4);
  return [...[720, 1080].filter((x) => x < w).map((x) => `${base}-${x}.webp ${x}w`), `${base}.webp ${w}w`].join(", ");
};

/** A photo box. Tries `fallback` if the first image fails (or is YouTube's 120px "missing" stand-in), then shows a labelled placeholder. */
export default function Photo({ src, fallback, alt = "", label, contain, pos, className = "", style, caption, eager, sizes = "(max-width: 860px) 100vw, 50vw" }) {
  const [cur, setCur] = useState(src);
  const [bad, setBad] = useState(!src);
  const set = srcSetFor(cur);
  const fail = () => (fallback && cur !== fallback ? setCur(fallback) : setBad(true));
  return (
    <figure className={`ph${contain ? " contain" : ""} ${className}`} style={{ margin: 0, ...style }}>
      {!bad ? (
        <img src={cur} srcSet={set} sizes={set ? sizes : undefined} alt={alt} width={sizeOf(cur)?.[0]} height={sizeOf(cur)?.[1]} loading={eager ? "eager" : "lazy"} fetchpriority={eager ? "high" : undefined} decoding="async" style={pos ? { objectPosition: pos } : undefined} onError={fail} onLoad={(e) => fallback && cur !== fallback && e.currentTarget.naturalWidth <= 120 && fail()} />
      ) : (
        <span className="lbl">{label || alt || "Photo coming"}</span>
      )}
      {caption && !bad ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

/** YouTube's larger thumbnail for feature-size video images (falls back to the standard one). */
export const bigThumb = (t) => (t || "").replace("/hqdefault.", "/maxresdefault.");
