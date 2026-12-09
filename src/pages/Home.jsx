import { Link } from "react-router-dom";
import { PHOTOS, site } from "../config";
import Photo from "../components/Photo";
import { useVideos, fmt } from "./GarageLog";
import QrWelcome from "../components/QrWelcome";

/*
  The homepage reads top to bottom like a magazine feature:
  hero → 01 philosophy → 02 the cars → 03 what we offer → 04 ECU Lab → 05 Garage Log → 06 join.
  Every fact on it comes from src/config.js or the video feed. No invented numbers.
*/

const CHAPTERS = [
  ["01", "Philosophy", "#philosophy"],
  ["02", "The cars", "#cars"],
  ["03", "What we offer", "#offer"],
  ["04", "ECU Lab", "#lab"],
  ["05", "Garage Log", "#log"],
  ["06", "Join", "#join"],
];

/** Chapter opener: index number, rule, name. The same mark on every section keeps the rhythm. */
function Chapter({ n, children }) {
  return <p className="chap"><span className="chap-n">{n}</span><span className="chap-rule" aria-hidden="true" /><span>{children}</span></p>;
}

const engineOf = (b) => (b.specs.find(([k]) => k === "Engine") || [, ""])[1];

export default function Home() {
  const B = site.brand;
  const [z, g] = site.builds;
  const hat = site.products[0];
  const vids = (useVideos() || []).filter((v) => !v.short).slice(0, 5);

  // What Caribou offers, in the order a visitor is most likely to want it. Status words are true today.
  const offer = [
    { to: "/consulting", name: "Consulting", line: "One-on-one tuning and performance help for your car.", tag: "Free", img: PHOTOS.transSwap, pos: "50% 30%" },
    { to: "/ecu-lab", name: "ECU Lab", line: "An engine-physics simulator for learning to tune.", tag: "Free", img: PHOTOS.labVe, pos: "50% 50%" },
    { to: "/journal", name: "Journal", line: "Tuning answers with the sources listed under every article.", tag: "Read", img: PHOTOS.hatEngine, pos: "50% 50%" },
    { to: `/shop/${hat.id}`, name: "Apparel", line: "Drop 001 rope hat. Sales fund the next part on the 350Z.", tag: hat.status === "live" ? "Shop" : "Back soon", img: PHOTOS.hatSpoiler, pos: "50% 35%" },
  ];

  return (
    <>
      <QrWelcome />

      {/* ---- Opening ---- */}
      <section className="hero home-hero">
        <Photo className="hero-ph kb" src={PHOTOS.hero} pos="42% 64%" alt="The Caribou 350Z at dusk" eager sizes="100vw" />
        <p className="jp" aria-hidden="true">カリブー・チューニング</p>
        <div className="hero-in">
          <div className="hero-bot wrap col">
            <p className="hero-kick rise">Nissan VQ tuning · San Antonio, TX</p>
            <h1 className="t-hero rise d1">{B.tagline[0]} <i>{B.tagline[1]}</i></h1>
            <div className="actions rise d2"><Link className="btn" to="/garage-log">Watch the Garage Log</Link><a className="btn ghost" href={`${site.youtubeUrl}?sub_confirmation=1`} target="_blank" rel="noopener">Subscribe on YouTube</a></div>
          </div>
          <nav className="chapters wrap rise d3" aria-label="On this page">
            {CHAPTERS.map(([n, t, h]) => <a key={n} href={h}><span>{n}</span>{t}</a>)}
          </nav>
        </div>
      </section>

      {/* ---- 01 Philosophy ---- */}
      <section className="sec cream ed" id="philosophy">
        <div className="wrap">
          <Chapter n="01">Philosophy</Chapter>
          <div className="ed-grid">
            <h2 className="t-statement" data-reveal>Real cars. Real drivers. <i>Real engineering.</i></h2>
            <div className="ed-side" data-reveal>
              <p className="t-lead ink">{B.mission}</p>
              <p className="t-body">{B.intro}</p>
              <Link className="arrow" to="/story">Why it's called Caribou</Link>
            </div>
          </div>
          <ol className="tenets">{B.values.map(([h, t], i) => (
            <li key={h} data-reveal><span className="tenet-n">{String(i + 1).padStart(2, "0")}</span><h3 className="t-h3">{h}</h3><p className="t-body">{t}</p></li>
          ))}</ol>
        </div>
      </section>

      {/* ---- 02 The cars ---- */}
      <section className="sec dark cars" id="cars">
        <div className="wrap">
          <div className="cars-head"><Chapter n="02">The cars</Chapter><Link className="arrow light" to="/builds">All builds</Link></div>
          <div className="cars-grid">
            {[[z, PHOTOS.zField, "50% 70%"], [g, g.img, g.pos]].map(([b, img, pos], i) => (
              <Link key={b.id} to={`/builds/${b.id}`} className={`car-feat c${i + 1} zoom`} data-reveal>
                <Photo src={img} pos={pos} alt={b.car} sizes={i === 0 ? "(max-width: 860px) 100vw, 60vw" : "(max-width: 860px) 100vw, 40vw"} />
                <span className="car-cap">
                  <span className="no">No.<b>{String(i + 1).padStart(2, "0")}</b></span>
                  <span className="car-name">{b.name}</span>
                  <span className="car-meta">{b.car} · {engineOf(b)}</span>
                  <span className="car-meta">{b.role} · {b.status}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---- 03 What we offer ---- */}
      <section className="sec bone" id="offer">
        <div className="wrap">
          <Chapter n="03">What we offer</Chapter>
          <ol className="offer">{offer.map((o, i) => (
            <li key={o.name} data-reveal>
              <Link to={o.to}>
                <span className="offer-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="offer-name">{o.name}</span>
                <span className="offer-line">{o.line}</span>
                <span className={`offer-tag${o.tag === "Free" ? " red" : ""}`}>{o.tag}</span>
                <span className="offer-ph" aria-hidden="true"><Photo src={o.img} pos={o.pos} alt="" sizes="240px" /></span>
              </Link>
            </li>
          ))}</ol>
        </div>
      </section>

      {/* ---- 04 ECU Lab ---- */}
      <section className="lab-band" id="lab">
        <div className="wrap lab-band-in">
          <div className="lab-band-tx" data-reveal>
            <Chapter n="04">ECU Lab</Chapter>
            <p className="lab-mark">ECU&nbsp;Lab</p>
            <h2 className="t-display">An engine you can <i>learn on.</i></h2>
            <p className="t-body">An educational engine-physics simulator and ECU emulator. Edit the same fuel, spark and VE tables a tuner works with, run a dyno pull, and see why the engine made what it made.</p>
            <dl className="lab-eq">
              <div><dt>Air charge</dt><dd>ρ = MAP / (R·T)</dd></div>
              <div><dt>Work</dt><dd>W = ∮ p dV</dd></div>
              <div><dt>Torque</dt><dd>BMEP = IMEP − FMEP − PMEP</dd></div>
            </dl>
            <div className="actions"><Link className="btn" to="/ecu-lab">Explore ECU Lab</Link><a className="arrow light" href={site.ecuLabUrl} target="_blank" rel="noopener">Open the app</a></div>
          </div>
          <figure className="lab-shot" data-reveal>
            <Photo src={PHOTOS.labVe} alt="ECU Lab's volumetric efficiency table for a VQ35DE, shown in 3-D" sizes="(max-width: 860px) 100vw, 60vw" />
            <figcaption>TUNE › AIRFLOW · VE table, VQ35DE, 3-D view. Screenshot from the live app.</figcaption>
          </figure>
        </div>
      </section>

      {/* ---- 05 Garage Log ---- */}
      <section className="sec cream" id="log">
        <div className="wrap log-grid">
          <figure className="log-ph" data-reveal>
            <Photo src={PHOTOS.transSwap} pos="50% 30%" alt="Matthew holding a transmission during a swap in a parking lot at night" sizes="(max-width: 860px) 100vw, 40vw" />
            <figcaption>A transmission swap in an apartment parking lot, from the Garage Log.</figcaption>
          </figure>
          <div className="log-tx">
            <Chapter n="05">Garage Log</Chapter>
            <h2 className="t-display" data-reveal>Every install, <i>on camera.</i></h2>
            {vids.length > 0 && (
              <ol className="eplist" data-reveal>{vids.map((v) => (
                <li key={v.id}><Link to={`/garage-log/${v.id}`}>
                  <span className="ep-d">{fmt(v.published)}</span><span className="ep-t">{v.title}</span><span className="ep-go" aria-hidden="true">→</span>
                </Link></li>
              ))}</ol>
            )}
            <div className="actions"><Link className="btn" to="/garage-log">All episodes</Link><a className="arrow" href={`${site.youtubeUrl}?sub_confirmation=1`} target="_blank" rel="noopener">Subscribe on YouTube</a></div>
          </div>
        </div>
      </section>

      {/* ---- 06 Join ---- */}
      <section className="join-close" id="join">
        <Photo className="hero-ph" src={PHOTOS.zHelmet} pos="68% 40%" alt="" sizes="100vw" />
        <div className="wrap join-in" data-reveal>
          <Chapter n="06">Join</Chapter>
          <h2 className="t-hero">Pull up. <i>Ride along.</i></h2>
          <p className="t-lead">{B.oneOfUs}</p>
          <div className="actions">
            <a className="btn" href={site.discordUrl} target="_blank" rel="noopener">Join the Discord</a>
            <a className="btn ghost" href={`${site.youtubeUrl}?sub_confirmation=1`} target="_blank" rel="noopener">Subscribe on YouTube</a>
          </div>
        </div>
      </section>
    </>
  );
}
