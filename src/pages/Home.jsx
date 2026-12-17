import { Link } from "react-router-dom";
import { PHOTOS, site } from "../config";
import Photo from "../components/Photo";
import QrWelcome from "../components/QrWelcome";
import RandomVideo from "../components/RandomVideo";
import HeroVideo, { HeroStill } from "../components/HeroVideo";
import Snow from "../components/Snow";
import { useStack } from "../components/useStack";
import LabClip from "../components/LabClip";
import { ARTICLES } from "../journal";
import { fmtDate } from "./Journal";
import Split from "../components/Split";

/*
  The homepage is full-screen panels that stack: each one slides up over the last as you
  scroll, and the one underneath settles back and dims (see useStack). Matthew's order, Dec 2026:
  opening photo → 01 what we offer → 02 our mission → 03 ECU Lab → 04 Journal
  → 05 one random Garage Log episode. The builds and everything else are in the menu.
  Every fact on it comes from src/config.js or the video feed. No invented numbers.
*/

const CHAPTERS = [
  ["01", "What we offer", "#offer"],
  ["02", "Our mission", "#mission"],
  ["03", "ECU Lab", "#lab"],
  ["04", "Journal", "#journal"],
  ["05", "Garage Log", "#log"],
];

/** Chapter opener: index number, rule, name. The same mark on every panel keeps the rhythm. */
function Chapter({ n, children }) {
  return <p className="chap" data-reveal><span className="chap-n">{n}</span><span className="chap-rule" aria-hidden="true" /><span>{children}</span></p>;
}

export default function Home() {
  const B = site.brand;
  const hat = site.products[0];
  const stack = useStack();
  const [lead, ...more] = ARTICLES;

  // What Caribou offers, in the order a visitor is most likely to want it. Status words are true today.
  const offer = [
    { to: "/consulting/", name: "Consulting", line: "One-on-one tuning and performance help for your car.", tag: "Free", img: PHOTOS.hatEngine, pos: "50% 60%" },
    { to: "/ecu-lab/", name: "ECU Lab", line: "An engine-physics simulator for learning to tune.", tag: "Free", img: PHOTOS.labVe, pos: "50% 50%" },
    { to: "/journal/", name: "Journal", line: "Tuning answers with the sources listed under every article.", tag: "Read", img: PHOTOS.g37Shell, pos: "50% 50%" },
    { to: `/shop/${hat.id}/`, name: "Apparel", line: "Drop 001 rope hat. Sales fund the next part on the 350Z.", tag: hat.status === "live" ? "Shop" : "Sold out", img: PHOTOS.hatSpoiler, pos: "50% 35%" },
  ];

  return (
    <>
      <QrWelcome />
      <div className="stack" ref={stack}>

        {/* ---- Opening ---- */}
        <section className="panel hero home-hero">
          <div className="panel-in">
            <HeroStill />
            <HeroVideo />
            <Snow />
            <p className="jp" aria-hidden="true">カリブー・チューニング</p>
            <div className="hero-in">
              <div className="hero-bot wrap col">
                <p className="xmas-tag rise" aria-hidden="true">Merry Christmas from the Caribou crew</p>
                {/* The h1 is the line that says what Caribou is; the tagline below is the big display line. */}
                <h1 className="hero-kick rise"><span className="sr">Caribou Tuning: </span>Nissan VQ tuning · San Antonio, TX</h1>
                <p className="t-hero split-in"><Split>{B.tagline[0]} <i>{B.tagline[1]}</i></Split></p>
                <div className="actions rise d2"><Link className="btn" to="/garage-log/">Watch the Garage Log</Link><a className="btn ghost" href={`${site.youtubeUrl}?sub_confirmation=1`} target="_blank" rel="noopener">Subscribe on YouTube</a></div>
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
              <h2 className="t-statement split" data-reveal><Split>Real cars. Real drivers. <i>Real engineering.</i></Split></h2>
              <div className="ed-side" data-reveal>
                <p className="t-lead ink">{B.mission}</p>
                <p className="t-body">{B.intro}</p>
                <div className="ed-links"><Link className="arrow" to="/how-we-verify/">How we verify</Link><Link className="arrow" to="/story/">Why it's called Caribou</Link></div>
              </div>
            </div>
          </div></div>
        </section>

        {/* ---- 03 ECU Lab: the real app, recorded from the live site (with its own engine sound) ---- */}
        <section className="panel lab-page lab-panel" id="lab">
          <div className="panel-in"><div className="wrap lab-pgrid">
            <div className="lab-ptx">
              <Chapter n="03">ECU Lab</Chapter>
              <h2 className="t-display split" data-reveal><Split>An engine you can <i>learn on.</i></Split></h2>
              <p className="t-body">An engine-physics simulator and ECU emulator, free in your browser. Build an engine, tune the fuel and spark tables, then start it and put it on the dyno. It never connects to a real car.</p>
              <div className="actions">
                <a className="btn" href={site.ecuLabUrl} target="_blank" rel="noopener">Open ECU Lab</a>
                <Link className="arrow light" to="/ecu-lab/">How it works</Link>
              </div>
              <p className="lab-plinks"><a href={site.ecuLabRepo} target="_blank" rel="noopener">Source on GitHub</a><a href={site.discordUrl} target="_blank" rel="noopener">Discord</a></p>
            </div>
            <figure className="lab-fig"><LabClip /><figcaption>LIVE · stock VQ35DE, revved to the limiter. Recorded from the live app.</figcaption></figure>
          </div></div>
        </section>

        {/* ---- 04 Journal: the newest published articles ---- */}
        {lead && (
          <section className="panel bone" id="journal">
            <div className="panel-in"><div className="wrap">
              <Chapter n="04">Journal</Chapter>
              <div className="jr-grid">
                <Link className="jr-lead" to={`/journal/${lead.slug}/`} data-reveal>
                  <span className="jr-ph"><Photo src={lead.image || PHOTOS.hatEngine} pos={lead.pos} alt={lead.alt} sizes="(max-width: 860px) 100vw, 58vw" /></span>
                  <span className="jr-meta">{lead.category} · {fmtDate(lead.date)} · {lead.minutes} min read</span>
                  <span className="jr-title">{lead.title}</span>
                  <span className="jr-desc">{lead.description}</span>
                </Link>
                <div className="jr-side">
                  <h2 className="t-display split" data-reveal><Split>Straight answers, <i>sources listed.</i></Split></h2>
                  {more.length > 0 && <ol className="jr-list">{more.slice(0, 3).map((a) => (
                    <li key={a.slug} data-reveal><Link to={`/journal/${a.slug}/`}><span className="jr-meta">{a.category} · {fmtDate(a.date)}</span><span className="jr-t">{a.title}</span></Link></li>
                  ))}</ol>}
                  <Link className="arrow" to="/journal/">All articles</Link>
                </div>
              </div>
            </div></div>
          </section>
        )}

        {/* ---- 05 Garage Log: one episode, picked at random each visit ---- */}
        <section className="panel dark log" id="log">
          <div className="panel-in"><div className="wrap log-grid">
            <div className="log-tx">
              <Chapter n="05">Garage Log</Chapter>
              <h2 className="t-display split" data-reveal><Split>Every install, <i>on camera.</i></Split></h2>
              <p className="t-body">A different episode plays each time you visit. The full list lives on the Garage Log.</p>
              <div className="actions"><Link className="btn" to="/garage-log/">All episodes</Link><a className="arrow light" href={`${site.youtubeUrl}?sub_confirmation=1`} target="_blank" rel="noopener">YouTube channel</a></div>
            </div>
            <RandomVideo />
          </div></div>
        </section>
      </div>
    </>
  );
}
