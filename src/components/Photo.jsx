import { useState } from "react";

/** Local photos have a 720px "-sm" copy; phones load that instead of the full file. */
const srcSetFor = (src) => (src && /^\/photos\/[^/]+\.jpg$/.test(src) ? `${src.replace(/\.jpg$/, "-sm.jpg")} 720w, ${src} 1600w` : undefined);

/** A photo box. Shows a labelled placeholder if there is no image or it fails to load. */
export default function Photo({ src, alt = "", label, contain, pos, className = "", style, caption, eager, sizes = "(max-width: 860px) 100vw, 50vw" }) {
  const [bad, setBad] = useState(!src);
  const set = srcSetFor(src);
  return (
    <figure className={`ph${contain ? " contain" : ""} ${className}`} style={{ margin: 0, ...style }}>
      {!bad ? (
        <img src={src} srcSet={set} sizes={set ? sizes : undefined} alt={alt} loading={eager ? "eager" : "lazy"} fetchpriority={eager ? "high" : undefined} decoding="async" style={pos ? { objectPosition: pos } : undefined} onError={() => setBad(true)} />
      ) : (
        <span className="lbl">{label || alt || "Photo coming"}</span>
      )}
      {caption && !bad ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
