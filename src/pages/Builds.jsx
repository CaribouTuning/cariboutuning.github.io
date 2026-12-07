import { Link, useParams } from "react-router-dom";
import { site } from "../config";
import Photo from "../components/Photo";
import { PageHead } from "../components/Layout";
import NotFound from "./NotFound";
import { Tag } from "../components/Brand";

/** Desktop gallery: leading photos at half width so every row is full (e.g. 5 = 2 + 3, 4 = 2 + 2). */
const halves = (n) => (n % 3 === 1 ? 4 : n % 3 === 2 ? 2 : 0);
const spec = (b, k) => b.specs.find((s) => s[0] === k)?.[1];

export function Builds() {
  return (
    <>
      <PageHead crumbs={["Builds"]} tag="Builds" title="Builds" lead="A project drift car and a daily driver. Every modification listed is on the car." />
      <section className="section"><div className="wrap">
        {site.builds.map((b) => (
          <article key={b.id} className="buildrow">
            <Link to={`/builds/${b.id}`}><Photo src={b.img} pos={b.pos} alt={b.car} /></Link>
            <div>
              <span className={`status${b.status === "Daily" ? " ok" : ""}`}>{b.role} · {b.status}</span>
              <h2 className="t-title">{b.name}</h2>
              <p className="t-muted">{b.car}</p>
              <table className="dl"><tbody>
                <tr><th>Engine</th><td>{spec(b, "Engine")}</td></tr>
                <tr><th>Modifications</th><td>{b.mods.map((m) => m[1]).join(", ")}</td></tr>
              </tbody></table>
              <Link className="more" to={`/builds/${b.id}`}>View build</Link>
            </div>
          </article>
        ))}
      </div></section>
    </>
  );
}

export function Build() {
  const { buildId } = useParams();
  const b = site.builds.find((x) => x.id === buildId);
  if (!b) return <NotFound />;
  const i = site.builds.indexOf(b);
  const prev = site.builds[i - 1], next = site.builds[i + 1];
  return (
    <>
      <header className="pagehead" style={{ borderBottom: 0, paddingBottom: 0 }}>
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/ <Link to="/builds">Builds</Link></span><span>/ {b.name}</span></nav>
          <span className={`status${b.status === "Daily" ? " ok" : ""}`}>{b.role} · {b.status}</span>
          <h1 className="t-title" style={{ marginTop: 8 }}>{b.name}</h1>
          <p className="t-lead" style={{ marginTop: 10 }}>{b.summary}</p>
          <Photo className="hero-img" src={b.img} pos={b.pos} alt={b.car} eager />
        </div>
      </header>
      <section className="section"><div className="wrap cols2">
        <div><Tag n="01">Specifications</Tag><table className="dl"><tbody>{b.specs.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table></div>
        <div><Tag n="02">Modifications</Tag><table className="dl"><tbody>{b.mods.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
          <p className="t-small" style={{ marginTop: 16 }}>Updated as parts go on. Installs are documented in the <Link className="link" to="/garage-log">Garage Log</Link>.</p></div>
      </div></section>
      <section className="section"><div className="wrap">
        <Tag n="03">Photos</Tag>
        <div className={`gallery${b.gallery.length % 2 ? " odd" : ""}`}>{b.gallery.map((g, k) => <Photo key={k} className={k < halves(b.gallery.length) ? "half" : ""} src={g.src} pos={g.pos} alt={`${b.name}: ${g.label}`} />)}</div>
        <div className="pager" style={{ marginTop: 48 }}>
          {prev ? <Link className="more" to={`/builds/${prev.id}`} style={{ flexDirection: "row-reverse" }}>Previous: {prev.name}</Link> : <span />}
          {next ? <Link className="more" to={`/builds/${next.id}`}>Next: {next.name}</Link> : <Link className="more" to="/builds">All builds</Link>}
        </div>
      </div></section>
    </>
  );
}
