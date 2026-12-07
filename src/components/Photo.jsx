import { useState } from "react";

/** Local photos have a 720px "-sm" copy; phones load that instead of the full file. */
const srcSetFor = (src) => (src && /^\/photos\/[^/]+\.jpg$/.test(src) ? `${src.replace(/\.jpg$/, "-sm.jpg")} 720w, ${src} 1600w` : undefined);

/** A photo box. Tries `fallback` if the first image fails (or is YouTube's 120px "missing" stand-in), then shows a labelled placeholder. */
export default function Photo({ src, fallback, alt = "", label, contain, pos, className = "", style, caption, eager, sizes = "(max-width: 860px) 100vw, 50vw" }) {
  const [cur, setCur] = useState(src);
  const [bad, setBad] = useState(!src);
  const set = srcSetFor(cur);
  const fail = () => (fallback && cur !== fallback ? setCur(fallback) : setBad(true));
  return (
    <figure className={`ph${contain ? " contain" : ""} ${className}`} style={{ margin: 0, ...style }}>
      {!bad ? (
        <img src={cur} srcSet={set} sizes={set ? sizes : undefined} alt={alt} loading={eager ? "eager" : "lazy"} fetchpriority={eager ? "high" : undefined} decoding="async" style={pos ? { objectPosition: pos } : undefined} onError={fail} onLoad={(e) => fallback && cur !== fallback && e.currentTarget.naturalWidth <= 120 && fail()} />
      ) : (
        <span className="lbl">{label || alt || "Photo coming"}</span>
      )}
      {caption && !bad ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

/** YouTube's larger thumbnail for feature-size video images (falls back to the standard one). */
export const bigThumb = (t) => (t || "").replace("/hqdefault.", "/maxresdefault.");
