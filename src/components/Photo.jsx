import { useState } from "react";

/** A photo box. Shows a labelled grid placeholder if there is no image or it fails to load. */
export default function Photo({ src, alt = "", label, contain, pos, className = "", style, caption, eager }) {
  const [bad, setBad] = useState(!src);
  return (
    <figure className={`ct-ph${contain ? " contain" : ""} ${className}`} style={{ margin: 0, ...style }}>
      {!bad ? (
        <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" style={pos ? { objectPosition: pos } : undefined} onError={() => setBad(true)} />
      ) : (
        <span className="lbl">{label || alt || "Photo coming"}</span>
      )}
      {caption && !bad ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
