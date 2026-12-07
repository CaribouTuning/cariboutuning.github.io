import { Link } from "react-router-dom";
import Photo from "./Photo";

/** A full-width photo banner: headline, one line, one button. The whole banner is the link. */
export function Banner({ to, img, pos, title, text, cta, alt, eager, className = "" }) {
  return (
    <Link to={to} className={`banner ${className}`}>
      <Photo src={img} pos={pos} alt={alt} eager={eager} sizes="100vw" />
      <span className="banner-tx">
        <span className="t-display">{title}</span>
        {text && <span className="banner-p">{text}</span>}
        <span className="btn">{cta}</span>
      </span>
    </Link>
  );
}

/** A half-width photo tile. */
export function Tile({ to, img, pos, title, text, cta, alt, contain }) {
  return (
    <Link to={to} className={`tile${contain ? " white" : ""}`}>
      <Photo src={img} pos={pos} alt={alt} contain={contain} sizes="(max-width: 860px) 86vw, 50vw" />
      <span className="banner-tx">
        <span className="t-display">{title}</span>
        {text && <span className="banner-p">{text}</span>}
        <span className="btn">{cta}</span>
      </span>
    </Link>
  );
}

