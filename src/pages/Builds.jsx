import { Link, useParams } from "react-router-dom";
import { PHOTOS, site } from "../config";
import Photo from "../components/Photo";
import NotFound from "./NotFound";
import { Eyebrow, Plate, No, DataPlate, Cheatline } from "../components/Brand";

const spec = (b, k) => b.specs.find((s) => s[0] === k)?.[1];
/* Wide, full-screen crops for the build openers. */
const COVER = { "350z": [PHOTOS.zField, "50% 68%"], g37: [PHOTOS.g37Austin, "60% 46%"] };

export function Builds() {
  return (
    <>
      <h1 className="sr">Builds: the Caribou Tuning 350Z and G37</h1>
      {site.builds.map((b, i) => {
        const [src, pos] = COVER[b.id] || [b.img, b.pos];
        return (
          <section key={b.id} className={`hero ${i ? "tall" : ""}`}>
            <Photo className="hero-ph" src={src} pos={pos} alt={`${b.car}, ${b.role.toLowerCase()}`} eager={i === 0} sizes="100vw" />
            <div className="hero-in">
              {i === 0 && <div className="hero-top wrap"><nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>Builds</span></nav></div>}
              <div className="hero-bot wrap build-open">
                <div>
                  <No n={i + 1} />
                  <h2 className="build-name">{b.name}</h2>
                  <p className="t-lead">{b.summary}</p>
                </div>
                <div className="build-side">
                  <Plate rows={[["Car", b.car], ["Engine", spec(b, "Engine")], ["Role", b.role], ["Status", b.status]]} />
                  <Link className="btn light" to={`/builds/${b.id}/`}>View the build</Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}

export function Build() {
  const { buildId } = useParams();
  const b = site.builds.find((x) => x.id === buildId);
  if (!b) return <NotFound />;
  const i = site.builds.indexOf(b);
  const next = site.builds[(i + 1) % site.builds.length];
  const [src, pos] = COVER[b.id] || [b.img, b.pos];
  return (
    <>
      <section className="hero">
        <Photo className="hero-ph" src={src} pos={pos} alt={b.car} eager sizes="100vw" />
        <div className="hero-in">
          <div className="hero-top wrap"><nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span><Link to="/builds/">Builds</Link></span><span>{b.name}</span></nav></div>
          <div className="hero-bot wrap build-open">
            <div><No n={i + 1} /><h1 className="build-h1"><span className="build-name">{b.name}</span>{" "}<span className="t-lead">{b.car} · {b.role}</span></h1></div>
          </div>
        </div>
        <Cheatline />
      </section>

      {b.factory && (
        <section className="sec dark factory"><div className="wrap">
          <ul className="fig-row" data-reveal>
            {b.factory.rows.map(([v, u, k]) => (
              <li key={k}><span className="fig"><b>{v}</b><small>{u}</small></span><span className="fig-k">{k}</span></li>
            ))}
          </ul>
          <p className="fig-src">Factory ratings published by {b.factory.by}. Not measured on this car. <Link className="link" to="/how-we-verify/">How we label numbers</Link></p>
        </div></section>
      )}

      <section className="sec cream"><div className="wrap sheet" data-reveal>
        <div className="sheet-l">
          <h2 className="sr">About the {b.name}</h2><p className="t-serif sheet-sum">{b.summary}</p>
          <p className="t-body">Updated as parts go on. Installs are documented in the <Link className="link" to="/garage-log/">Garage Log</Link>.</p>
        </div>
        <div className="sheet-r">
          <DataPlate title="Caribou Tuning · Data plate" id={`Build No.${String(i + 1).padStart(2, "0")}`} rows={b.specs} />
          <div><Eyebrow as="h2">Modifications</Eyebrow><Plate rows={b.mods} /><p className="t-small build-help">Got a Z or a G of your own? <Link className="link" to="/consulting/">Consults are free.</Link></p></div>
        </div>
      </div></section>

      <section className="sec dark"><div className="wrap">
        <div className="sec-head" data-reveal><Eyebrow as="h2">{b.name} photos</Eyebrow></div>
        <div className={`mosaic n${b.gallery.length}`}>{b.gallery.map((g, k) => {
          // Every third tile, and the last of four, spans the full row, so it needs the full-size file.
          // The last of four or five spans the row on phones.
          const wide = (k + 1) % 3 === 0 || (b.gallery.length === 4 && k === 3);
          const lastWideOnPhone = b.gallery.length === 5 && k === 4;
          const sizes = wide ? "100vw" : lastWideOnPhone ? "(max-width: 860px) 100vw, 50vw" : "50vw";
          return <figure key={k} className="m-item zoom unveil" data-reveal><Photo src={g.src} pos={g.pos} alt={`${b.name}: ${g.label}`} sizes={sizes} /><figcaption>{g.label}</figcaption></figure>;
        })}</div>
      </div></section>

      {next && next.id !== b.id && (
        <Link to={`/builds/${next.id}/`} className="next-build">
          <Photo src={(COVER[next.id] || [next.img])[0]} pos={(COVER[next.id] || [, next.pos])[1]} alt="" sizes="100vw" />
          <span className="wrap nb-in"><span className="eyebrow">Next build</span><span className="build-name sm">{next.name}</span></span>
        </Link>
      )}
    </>
  );
}
