import { Link } from "react-router-dom";
import { PHOTOS, site } from "../config";
import Photo from "../components/Photo";
import QrWelcome from "../components/QrWelcome";
import RandomVideo from "../components/RandomVideo";
import { useStack } from "../components/useStack";

/*
  The homepage is four full-screen panels that stack: each one slides up over the last as you
  scroll, and the one underneath settles back and dims (see useStack). Matthew's order, Dec 2026:
  opening photo → 01 what we offer → 02 our mission → 03 one random Garage Log episode.
  ECU Lab, the builds and everything else are one tap away in "What we offer" and the menu.
  Every fact on it comes from src/config.js or the video feed. No invented numbers.
*/

const CHAPTERS = [
  ["01", "What we offer", "#offer"],
  ["02", "Our mission", "#mission"],
  ["03", "Garage Log", "#log"],
];

/** Chapter opener: index number, rule, name. The same mark on every panel keeps the rhythm. */
function Chapter({ n, children }) {
  return <p className="chap" data-reveal><span className="chap-n">{n}</span><span className="chap-rule" aria-hidden="true" /><span>{children}</span></p>;
}

export default function Home() {
  const B = site.brand;
  const hat = site.products[0];
  const stack = useStack();

  // What Caribou offers, in the order a visitor is most likely to want it. Status words are true today.
  const offer = [
    { to: "/consulting", name: "Consulting", line: "One-on-one tuning and performance help for your car.", tag: "Free", img: PHOTOS.hatEngine, pos: "50% 60%" },
    { to: "/ecu-lab", name: "ECU Lab", line: "An engine-physics simulator for learning to tune.", tag: "Free", img: PHOTOS.labVe, pos: "50% 50%" },
    { to: "/journal", name: "Journal", line: "Tuning answers with the sources listed under every article.", tag: "Read", img: PHOTOS.g37Shell, pos: "50% 50%" },
    { to: `/shop/${hat.id}`, name: "Apparel", line: "Drop 001 rope hat. Sales fund the next part on the 350Z.", tag: hat.status === "live" ? "Shop" : "Back soon", img: PHOTOS.hatSpoiler, pos: "50% 35%" },
  ];

  return (
    <>
      <QrWelcome />
      <div className="stack" ref={stack}>

        {/* ---- Opening ---- */}
        <section className="panel hero home-hero">
          <div className="panel-in">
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
          </div>
        </section>

        {/* ---- 01 What we offer ---- */}
        <section className="panel bone" id="offer">
          <div className="panel-in"><div className="wrap">
            <Chapter n="01">What we offer</Chapter>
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
          </div></div>
        </section>

        {/* ---- 02 Our mission ---- */}
        <section className="panel cream" id="mission">
          <div className="panel-in"><div className="wrap">
            <Chapter n="02">Our mission</Chapter>
            <div className="ed-grid">
              <h2 className="t-statement" data-reveal>Real cars. Real drivers. <i>Real engineering.</i></h2>
              <div className="ed-side" data-reveal>
                <p className="t-lead ink">{B.mission}</p>
                <p className="t-body">{B.intro}</p>
                <Link className="arrow" to="/story">Why it's called Caribou</Link>
              </div>
            </div>
          </div></div>
        </section>

        {/* ---- 03 Garage Log: one episode, picked at random each visit ---- */}
        <section className="panel dark log" id="log">
          <div className="panel-in"><div className="wrap log-grid">
            <div className="log-tx">
              <Chapter n="03">Garage Log</Chapter>
              <h2 className="t-display" data-reveal>Every install, <i>on camera.</i></h2>
              <p className="t-body">A different episode plays each time you visit. The full list lives on the Garage Log.</p>
              <div className="actions"><Link className="btn" to="/garage-log">All episodes</Link><a className="arrow light" href={`${site.youtubeUrl}?sub_confirmation=1`} target="_blank" rel="noopener">YouTube channel</a></div>
            </div>
            <RandomVideo />
          </div></div>
        </section>
      </div>
    </>
  );
}
