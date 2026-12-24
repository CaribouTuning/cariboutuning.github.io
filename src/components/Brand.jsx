import { Link } from "react-router-dom";
import { site } from "../config";

/** Small section label: an optional index number and a name. Used sparingly. */
export function Eyebrow({ n, children, className = "", as: Tag = "p" }) {
  return <Tag className={`eyebrow ${className}`}>{n && <span className="n">{n}</span>}{children}</Tag>;
}
export const Tag = Eyebrow;

/** A spec sheet: label and value pairs, like the data box beside a magazine feature.
    An optional third item links the value (e.g. a mod to the Journal article about it). */
export function Plate({ rows, className = "" }) {
  return (
    <dl className={`specs ${className}`}>
      {rows.map(([k, v, href]) => <div key={k}><dt>{k}</dt><dd>{href ? <Link className="link" to={href}>{v}</Link> : v}</dd></div>)}
    </dl>
  );
}

/**
  Aviation-style data plate: the spec sheet engraved on a riveted black plate, the way
  the C-7A carried its own. Same rows as Plate; only the presentation changes.
*/
export function DataPlate({ title, id, rows, className = "" }) {
  return (
    <figure className={`dataplate ${className}`}>
      <figcaption className="dp-head"><span>{title}</span>{id && <span>{id}</span>}</figcaption>
      <Plate rows={rows} />
      <i className="dp-rv" aria-hidden="true" />
    </figure>
  );
}

/** The red cheatline: one band at a fixed height, Caribou's livery stripe. Decorative. */
export const Cheatline = ({ className = "" }) => <div className={`cheatline ${className}`} aria-hidden="true" />;

/** Race-number style index: "No. 01". */
export const No = ({ n }) => <span className="no">No.<b>{String(n).padStart(2, "0")}</b></span>;

export const brand = () => site.brand;
