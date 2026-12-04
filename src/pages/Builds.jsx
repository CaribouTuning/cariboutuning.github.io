import { Link, useParams } from "react-router-dom";
import { site } from "../config";
import Photo from "../components/Photo";
import { PageHead } from "../components/Layout";
import NotFound from "./NotFound";

export function Builds() {
  return (
    <>
      <PageHead crumb="Builds" kick="The cars" title="Builds" lead="Two VQs. A project drift car and a daily. Every mod listed is on the car." />
      <section className="builds" style={{ paddingTop: 6 }}>
        {site.builds.map((b) => (
          <Link key={b.id} to={`/builds/${b.id}`} className="build">
            <Photo src={b.img} pos={b.pos} alt={b.car} />
            <span className={`status${b.status === "Daily" ? " ok" : ""}`}><i />{b.role} · {b.status}</span>
            <div className="big">{b.name}</div>
            <p>{b.summary}</p>
            <div className="chips">{b.mods.map(([, v]) => <span key={v} className="chip">{v}</span>)}</div>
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
      <PageHead img={b.img} pos={b.pos} crumb={<><Link to="/builds">Builds</Link><span>/</span>{b.name}</>} kick={`${b.role} · ${b.status}`} title={b.name} lead={b.summary} />
      <section className="sec"><div className="wrap split2">
        <div><div className="kick plain lab">Spec sheet</div><table className="spec"><tbody>{b.specs.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table></div>
        <div><div className="kick plain lab">Mod list</div><ul className="mods">{b.mods.map(([k, v]) => <li key={k}><div><b>{v}</b><span>{k}</span></div></li>)}</ul>
          <p className="muted" style={{ fontSize: 15, marginTop: 18 }}>Updated as parts go on. Follow along in the <Link to="/garage-log">Garage Log</Link>.</p></div>
      </div></section>
      <section className="wrap" style={{ paddingBottom: 60 }}>
        <div className="kick" style={{ marginBottom: 18 }}>Gallery</div>
        <div className="gallery">{b.gallery.map((g, i) => <Photo key={i} src={g.src} pos={g.pos} alt={`${b.name} — ${g.label}`} caption={g.label} />)}</div>
        {other && <div className="row" style={{ marginTop: 40 }}><Link className="btn arr" to={`/builds/${other.id}`}>Next build: {other.name}</Link></div>}
      </section>
    </>
  );
}
