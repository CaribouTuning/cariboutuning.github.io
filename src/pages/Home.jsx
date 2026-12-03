import { Link } from "react-router-dom";
import { PHOTOS, site } from "../config";
import Photo from "../components/Photo";
import Join from "../components/Join";

const DOORS = [
  { to: "/shop", n: "01", name: "Shop", txt: "Drop 001 — the Caribou rope hat. Made to order in San Antonio.", img: PHOTOS.hatEngine },
  { to: "/builds", n: "02", name: "Builds", txt: "The 350Z project drift car and the G37 daily. Specs, mods, photos.", img: PHOTOS.drift },
  { to: "/garage-log", n: "03", name: "Garage Log", txt: "Every video from the shop and the track, straight from YouTube.", img: PHOTOS.fleet, pos: "50% 40%" },
  { to: "/ecu-lab", n: "04", name: "ECU Lab", txt: "Our free tuning simulator. Change a part, watch the physics.", img: null, label: " " },
  { to: "/meets", n: "05", name: "Meets", txt: "Where to find us and the cars. Dates drop in the Discord first.", img: PHOTOS.zDriver },
  { to: "/story", n: "06", name: "Story", txt: "Four guys, two VQs and a brand built one part at a time.", img: PHOTOS.crew },
];

export default function Home() {
  return (
    <>
      <section className="ct-hubhead">
        <div className="txt">
          <div className="ct-label red" style={{ marginBottom: 14 }}><span className="ct-dot" />San Antonio, TX · VQ platform</div>
          <h1 className="ct-display">Caribou<br />Tuning</h1>
          <p className="ct-lead">Tuning, builds and apparel for the Nissan VQ. Pick a door — start wherever you want.</p>
          <div className="ct-meta">
            <div><span className="ct-label">Builds</span><b>350Z · G37</b></div>
            <div><span className="ct-label">Drop</span><b>001 · Rope hat</b></div>
            <div><span className="ct-label">Tool</span><b>ECU Lab</b></div>
          </div>
        </div>
        <Photo src={PHOTOS.hero} alt="Caribou 350Z at sunset" eager />
      </section>

      <nav className="ct-doors" aria-label="Sections">
        {DOORS.map((d) => (
          <Link key={d.to} to={d.to} className="ct-door">
            <Photo src={d.img} pos={d.pos} label={d.label} alt="" />
            <div className="top"><span className="ct-label">{d.n}</span><span className="ct-label">↗</span></div>
            <div className="name">{d.name}</div>
            <p>{d.txt}</p>
            <span className="go ct-arrow">Enter</span>
          </Link>
        ))}
      </nav>

      <section className="ct-connect">
        <div>
          <div className="ct-label red">Stay in the loop</div>
          <h2 className="ct-title" style={{ marginTop: 10 }}>Get drops and meet dates first.</h2>
          <Join source="home" />
        </div>
        <div>
          <div className="ct-label">Find us</div>
          <div className="ct-socials">
            {site.socials.map((s) => (
              <a key={s.name} className="ct-social" href={s.url} target={s.url.startsWith("mailto") ? undefined : "_blank"} rel="noopener"><b>{s.name}</b><span>{s.handle}</span></a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
