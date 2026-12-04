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
      <PageHead crumb="Meets" kick="Events" title="Meets" img={PHOTOS.zHelmet} pos="50% 30%" lead="Where to find the cars, the crew and the hats. Dates land in the Discord first.">
        <a className="btn red arr" href={site.discordUrl} target="_blank" rel="noopener">Join the Discord</a>
      </PageHead>
      <section className="sec"><div className="wrap">
        {upcoming.length === 0 ? (
          <div className="band" style={{ padding: "clamp(26px,4vw,48px)" }}>
            <div className="kick">Next dates</div>
            <h2 className="h2" style={{ marginTop: 12 }}>No meets posted yet</h2>
            <p className="lead">New dates go up in the Discord and on Instagram first. Join the list and you'll get them by email too.</p>
            <Join source="meets" cta="Notify me" />
          </div>
        ) : (
          <table className="meets"><tbody>{upcoming.map((m, i) => (
            <tr key={i}><td>{fmtDay(m.date)}</td><td><b style={{ fontSize: 19 }}>{m.name}</b><br /><span className="muted">{m.place}{m.note ? ` · ${m.note}` : ""}</span>{m.url && <><br /><a href={m.url} target="_blank" rel="noopener">Details ↗</a></>}</td></tr>
          ))}</tbody></table>
        )}
      </div></section>
      <section className="wrap" style={{ paddingBottom: 70 }}>
        <div className="kick" style={{ marginBottom: 18 }}>From the lot</div>
        <div className="strip">
          <Photo src={PHOTOS.zDriver} alt="The 350Z on a dirt lot" />
          <Photo src={PHOTOS.zHelmet} alt="Strapped in" />
          <Photo src={PHOTOS.zWalk} alt="Walking the 350Z" />
        </div>
      </section>
    </>
  );
}

export function EcuLab() {
  return (
    <>
      <PageHead crumb="ECU Lab" kick="Free tool" title="ECU Lab" lead="An engine-management simulator in your browser. Pick an engine, tune the maps, pull it on the dyno. Parts change airflow, pressure, temperature or fuel — power falls out of the physics.">
        <a className="btn red arr" href={site.ecuLabUrl} target="_blank" rel="noopener">Open full screen</a>
      </PageHead>
      <section className="sec" style={{ paddingTop: 30 }}><div className="wrap">
        <div className="screen window"><div className="bar"><i /><i /><i /></div><div className="frame"><iframe src={site.ecuLabUrl} title="ECU Lab" loading="lazy" /></div></div>
        <div className="specs3" style={{ marginTop: 30 }}>
          <div><span className="lab">01</span><b>Physics first</b><p className="muted" style={{ margin: "8px 0 0", fontSize: 15 }}>No part adds horsepower by itself.</p></div>
          <div><span className="lab">02</span><b>Free</b><p className="muted" style={{ margin: "8px 0 0", fontSize: 15 }}>Nothing to install or sign up for.</p></div>
          <div><span className="lab">03</span><b>VQ inside</b><p className="muted" style={{ margin: "8px 0 0", fontSize: 15 }}>VQ35DE and VQ35HR ready to tune.</p></div>
        </div>
      </div></section>
    </>
  );
}

export function Story() {
  return (
    <>
      <PageHead crumb="Story" kick="Who we are" title="Story" img={PHOTOS.crew} pos="50% 45%" />
      <section className="sec"><div className="wrap split2">
        <div className="prose">
          <p>A Nissan VQ tuning and apparel brand from San Antonio, Texas.</p>
          <p>It started with two cars: a 350Z that's becoming a drift car one part at a time, and a G37 that gets driven every day. What we learn on them goes into the videos, the ECU Lab and the parts we pick.</p>
          <p>The apparel pays for the builds. Every hat sold goes toward the next part on the 350Z — and you can watch it go on in the Garage Log.</p>
        </div>
        <div>
          <div className="kick" style={{ marginBottom: 18 }}>The crew</div>
          <div className="crew">{site.crew.map(([n, r]) => <div key={n}><b>{n}</b><span className="lab">{r}</span></div>)}</div>
          <div className="row" style={{ marginTop: 28 }}><Link className="btn red arr" to="/shop">Support the build</Link><a className="btn" href={`mailto:${site.email}`}>Email us</a></div>
        </div>
      </div></section>
    </>
  );
}

export function Thanks() {
  return (
    <section className="band sec" style={{ minHeight: "70vh" }}><div className="wrap">
      <div className="kick">You're on the list</div>
      <h1 className="disp" style={{ marginTop: 14 }}>Thanks</h1>
      <p className="lead">You'll hear about drops, builds and meet dates. Every email has an unsubscribe link.</p>
      <div className="row" style={{ marginTop: 30 }}><Link className="btn white arr" to="/shop">Shop</Link><a className="btn arr" href={site.discordUrl} target="_blank" rel="noopener">Discord</a><Link className="btn" to="/">Home</Link></div>
    </div></section>
  );
}
