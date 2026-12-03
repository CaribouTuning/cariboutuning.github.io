import { Link, useParams } from "react-router-dom";
import { site } from "../config";
import Photo from "../components/Photo";
import { PageHead } from "../components/Layout";
import NotFound from "./NotFound";

export function Builds() {
  return (
    <>
      <PageHead crumb="Builds" label="The cars" title="Builds" lead="Two VQs. One project drift car, one daily. Everything on them is listed — nothing made up." />
      <section className="ct-builds">
        {site.builds.map((b) => (
          <Link key={b.id} to={`/builds/${b.id}`} className="ct-build">
            <Photo src={b.img} alt={b.car} />
            <div className="info">
              <span className="ct-label red"><span className={`ct-dot${b.status === "Daily" ? " ok" : ""}`} />{b.role} · {b.status}</span>
              <div className="name">{b.name}</div>
              <p className="ct-muted" style={{ margin: 0 }}>{b.summary}</p>
              <span className="ct-label ct-arrow" style={{ display: "block", marginTop: 16, color: "var(--c-text)" }}>{b.mods.length} mods · view build</span>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}

export function Build() {
  const { buildId } = useParams();
  const b = site.builds.find((x) => x.id === buildId);
  if (!b) return <NotFound />;
  const other = site.builds.find((x) => x.id !== b.id);
  return (
    <>
      <PageHead crumb={<><Link to="/builds">Builds</Link><span>/</span>{b.name}</>} label={`${b.role} · ${b.status}`} title={b.name} lead={b.summary} />
      <Photo className="ct-hero-img" src={b.img} alt={b.car} eager />
      <section className="ct-split">
        <div><span className="ct-label">Spec sheet</span><table className="ct-spec"><tbody>{b.specs.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table></div>
        <div><span className="ct-label">Mod list</span><ul className="ct-mods">{b.mods.map(([k, v]) => <li key={k}><span className="ct-label">{k}</span>{v}</li>)}</ul>
          <p className="ct-fine" style={{ marginTop: 16 }}>Updated as parts go on. Follow along in the <Link to="/garage-log">Garage Log</Link>.</p></div>
      </section>
      <section className="ct-gallery">{b.gallery.map((g, i) => <Photo key={i} src={g.src} pos={g.pos} alt={`${b.name} — ${g.label}`} caption={g.label} />)}</section>
      {other && <div className="ct-wrap ct-section"><Link className="ct-btn ct-arrow" to={`/builds/${other.id}`}>Next build: {other.name}</Link></div>}
    </>
  );
}
