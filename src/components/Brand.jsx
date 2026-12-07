import { site } from "../config";

/** Small section label: an optional index number and a name. Used sparingly. */
export function Eyebrow({ n, children, className = "" }) {
  return <p className={`eyebrow ${className}`}>{n && <span className="n">{n}</span>}{children}</p>;
}
export const Tag = Eyebrow;

/** A spec sheet: label and value pairs, like the data box beside a magazine feature. */
export function Plate({ rows, className = "" }) {
  return (
    <dl className={`specs ${className}`}>
      {rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
    </dl>
  );
}

/** Race-number style index: "No. 01". */
export const No = ({ n }) => <span className="no">No.<b>{String(n).padStart(2, "0")}</b></span>;

export const brand = () => site.brand;
