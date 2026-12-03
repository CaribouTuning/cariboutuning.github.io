import { Link } from "react-router-dom";
import { PHOTOS, site } from "../config";
import Photo from "../components/Photo";
import Join from "../components/Join";
import { PageHead } from "../components/Layout";

const fmtDay = (d) => { try { return new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }); } catch { return d; } };

export function Meets() {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = site.meets.filter((m) => m.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <>
      <PageHead crumb="Meets" label="Events" title="Meets" lead="Where to find the cars, the crew and the hats. Dates land in the Discord first.">
        <a className="ct-btn red ct-arrow" href={site.discordUrl} target="_blank" rel="noopener">Join the Discord</a>
      </PageHead>
      <section className="ct-section"><div className="ct-wrap">
        {upcoming.length === 0 ? (
          <div className="ct-empty"><span className="ct-label">No meets posted right now</span><p className="ct-muted">Next dates get announced in the Discord and on Instagram. Join the list and you'll get them by email too.</p><Join source="meets" cta="Notify me" /></div>
        ) : (
          <table className="ct-spec"><tbody>{upcoming.map((m, i) => (
            <tr key={i}><th>{fmtDay(m.date)}</th><td><b>{m.name}</b><br /><span className="ct-muted">{m.place}{m.note ? ` · ${m.note}` : ""}</span>{m.url && <><br /><a href={m.url} target="_blank" rel="noopener">Details ↗</a></>}</td></tr>
          ))}</tbody></table>
        )}
      </div></section>
      <div className="ct-wrap"><span className="ct-label" style={{ display: "block", padding: "0 0 14px" }}>From the track</span></div>
      <section className="ct-strip">
        <Photo src={PHOTOS.drift} alt="350Z drifting" />
        <Photo src={PHOTOS.zHelmet} alt="Driver strapped in" />
        <Photo src={PHOTOS.zWalk} alt="Walking the lot" />
      </section>
    </>
  );
}

export function EcuLab() {
  return (
    <>
      <PageHead crumb="ECU Lab" label="Free tool" title="ECU Lab" lead="A tuning simulator that runs in your browser. Swap parts, change the map and let the physics decide the power — no part adds horsepower by itself.">
        <a className="ct-btn ct-arrow" href={site.ecuLabUrl} target="_blank" rel="noopener">Open full screen</a>
      </PageHead>
      <section className="ct-section"><div className="ct-wrap">
        <div className="ct-window">
          <div className="bar"><span className="dot" style={{ background: "#ff5f57" }} /><span className="dot" style={{ background: "#febc2e" }} /><span className="dot" style={{ background: "#28c840" }} /><span className="title">ECU Lab — Caribou Tuning</span></div>
          <div className="frame"><iframe src={site.ecuLabUrl} title="ECU Lab" loading="lazy" /></div>
        </div>
        <div className="ct-feats" style={{ marginTop: 28 }}>
          <div className="ct-feat"><span className="ct-label">01</span><b>Physics first</b><span>Parts change airflow, pressure, temperature or fuel. Power falls out of the math.</span></div>
          <div className="ct-feat"><span className="ct-label">02</span><b>Free, in the browser</b><span>Nothing to install or sign up for.</span></div>
          <div className="ct-feat"><span className="ct-label">03</span><b>Built on the VQ</b><span>Made by the people wrenching on the 350Z and G37.</span></div>
        </div>
      </div></section>
    </>
  );
}

export function Story() {
  return (
    <>
      <PageHead crumb="Story" label="Who we are" title="Story" />
      <Photo className="ct-hero-img" src={PHOTOS.crew} alt="The Caribou crew with the cars" eager />
      <section className="ct-split">
        <div className="ct-prose">
          <p><strong>Caribou Tuning is a Nissan VQ tuning and apparel brand from San Antonio, Texas.</strong></p>
          <p>It started with two cars: a 350Z that's becoming a drift car one part at a time, and a G37 that gets driven every day. Everything we learn on them goes into the videos, the ECU Lab and the parts we pick.</p>
          <p>The apparel pays for the builds. Every hat sold goes toward the next part on the 350Z, and you can watch it go on in the Garage Log.</p>
        </div>
        <div>
          <span className="ct-label">The crew</span>
          <div className="ct-crew" style={{ marginTop: 14 }}>{site.crew.map(([n, r]) => <div key={n}><b>{n}</b><span className="ct-label">{r}</span></div>)}</div>
          <div className="ct-row" style={{ marginTop: 22 }}><Link className="ct-btn red ct-arrow" to="/shop">Support the build</Link><a className="ct-btn" href={`mailto:${site.email}`}>Email us</a></div>
        </div>
      </section>
    </>
  );
}

export function Thanks() {
  return (
    <section className="ct-section"><div className="ct-wrap" style={{ maxWidth: 680 }}>
      <span className="ct-label red">You're on the list</span>
      <h1 className="ct-display" style={{ marginTop: 10 }}>Thanks</h1>
      <p className="ct-lead">You'll hear about drops, builds and meet dates. Every email has an unsubscribe link.</p>
      <div className="ct-row" style={{ marginTop: 24 }}><Link className="ct-btn red ct-arrow" to="/shop">Shop</Link><a className="ct-btn ct-arrow" href={site.discordUrl} target="_blank" rel="noopener">Discord</a><Link className="ct-btn" to="/">Home</Link></div>
    </div></section>
  );
}
