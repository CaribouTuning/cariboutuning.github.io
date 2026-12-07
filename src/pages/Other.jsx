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
      <PageHead crumbs={["Meets"]} title="Meets" lead="Car meets and events where you can find the cars and the hats." />
      <section className="section"><div className="wrap">
        {upcoming.length === 0 ? (
          <div style={{ maxWidth: 560 }}>
            <h2 className="t-h2">No upcoming meets posted</h2>
            <p className="t-muted" style={{ marginTop: 10 }}>New dates are announced in the Discord first, then here and on Instagram. Subscribe to get them by email.</p>
            <Join source="meets" cta="Notify me" />
            <p style={{ marginTop: 24 }}><a className="more" href={site.discordUrl} target="_blank" rel="noopener">Join the Discord</a></p>
          </div>
        ) : (
          <table className="dl"><tbody>{upcoming.map((m, i) => (
            <tr key={i}><th>{fmtDay(m.date)}</th><td><div style={{ fontWeight: 600 }}>{m.name}</div><div className="t-small">{m.place}{m.note ? ` · ${m.note}` : ""}</div>{m.url && <a className="link t-small" href={m.url} target="_blank" rel="noopener">Details</a>}</td></tr>
          ))}</tbody></table>
        )}
      </div></section>
    </>
  );
}

export function EcuLab() {
  return (
    <>
      <PageHead crumbs={["ECU Lab"]} title="ECU Lab" lead="A free engine-management simulator that runs in your browser. Choose an engine, tune its fuel, spark, VE and boost tables, then test it on the dyno.">
        <a className="btn" href={site.ecuLabUrl} target="_blank" rel="noopener">Open in a new tab</a>
      </PageHead>
      <section className="section" style={{ paddingTop: 32 }}><div className="wrap">
        <div className="app"><iframe src={site.ecuLabUrl} title="ECU Lab" loading="lazy" /></div>
        <div className="cols2" style={{ marginTop: 40 }}>
          <table className="dl"><tbody>
            <tr><th>Price</th><td>Free, no account</td></tr>
            <tr><th>Runs on</th><td>Your web browser, nothing to install</td></tr>
            <tr><th>Modes</th><td>Career, Sandbox, Tutorial</td></tr>
          </tbody></table>
          <table className="dl"><tbody>
            <tr><th>Nissan engines</th><td>VQ35DE Rev-Up, VQ35HR</td></tr>
            <tr><th>Tools</th><td>Tune tables, live engine, dyno, drag strip</td></tr>
            <tr><th>Approach</th><td>Parts change airflow, pressure, temperature or fuel; power comes from the physics</td></tr>
          </tbody></table>
        </div>
      </div></section>
    </>
  );
}

export const consultMail = `mailto:${site.email}?subject=${encodeURIComponent("Consultation")}&body=${encodeURIComponent("Car (year, model, engine):\nWhat it has now:\nWhat you want from it:\nBudget:\n")}`;

export function Consulting() {
  return (
    <>
      <PageHead crumbs={["Consulting"]} title="Tuning and performance consulting" lead="One-on-one help with your car from Caribou Tuning in San Antonio, TX. Talk it through before you spend the money." />
      <section className="section" style={{ paddingTop: 32 }}><div className="wrap cols2">
        <div>
          <ul className="svc">{site.services.map(([n, d]) => <li key={n}><h2 className="t-h3">{n}</h2><p className="t-muted">{d}</p></li>)}</ul>
        </div>
        <div className="prose">
          <h2 className="t-h2" style={{ marginBottom: 16 }}>How it works</h2>
          <p>Email me with your car, what it has now and what you want from it. I'll reply to say whether I can help and what it would cost before anything is booked.</p>
          <p>My own builds are Nissan VQ cars, a 350Z and a G37, so that's where I know the most. If your car is something else, ask anyway and I'll tell you straight if it's outside what I know.</p>
          <p className="t-muted">Everything I recommend stays within the law. No emissions deletes, no defeat devices.</p>
          <div className="actions" style={{ marginTop: 24 }}><a className="btn primary" href={consultMail}>Email about a consultation</a><Link className="more" to="/story">Who you'd be talking to</Link></div>
          <p className="t-small t-muted" style={{ marginTop: 16 }}>{site.email}</p>
        </div>
      </div></section>
    </>
  );
}

export function Story() {
  const B = site.brand;
  return (
    <>
      <PageHead crumbs={["Story"]} title={<>{B.tagline[0]}<br />{B.tagline[1]}</>} lead={B.intro} />
      <section className="section" style={{ paddingTop: 32 }}><div className="wrap">
        <Photo className="hero-img" src={PHOTOS.zField} pos="50% 66%" alt="The Caribou 350Z, mismatched panels and all, on a dirt lot in Texas" style={{ marginTop: 0 }} />
        <div className="mission wide"><span className="t-label">Our mission</span><p>{B.mission}</p></div>
      </div></section>
      <section className="section why"><div className="wrap cols2">
        <div><p className="t-label">Why “Caribou”</p><h2 className="t-title" style={{ marginTop: 10, fontSize: 32 }}>{B.nameTitle}</h2></div>
        <div className="prose">{B.nameStory.map((p, i) => <p key={i}>{p}</p>)}<p className="sig">— {B.nameBy}</p></div>
      </div></section>
      <section className="section"><div className="wrap">
        <h2 className="t-h2" style={{ marginBottom: 20 }}>What we stand for</h2>
        <ul className="values">{B.values.map(([h, t]) => <li key={h}><h3 className="t-h3">{h}</h3><p className="t-muted">{t}</p></li>)}</ul>
        <p className="oneofus">{B.oneOfUs}</p>
      </div></section>
      <section className="section"><div className="wrap cols2">
        <div className="prose">
          <h2 className="t-h2" style={{ marginBottom: 16 }}>Today</h2>
          <p>Caribou is a one-person operation: me, two cars and a camera. A 2006 350Z that's becoming a drift car one part at a time, and a G37 that gets driven every day. What I learn on them goes into the Garage Log, the ECU Lab and the advice I give.</p>
          <p>The apparel pays for the builds. Every hat sold goes toward the next part on the 350Z, and the install shows up in the Garage Log.</p>
        </div>
        <div>
          <h2 className="t-h2">Work with Caribou</h2>
          <table className="dl" style={{ marginTop: 16 }}><tbody>{site.services.map(([n, d]) => <tr key={n}><th>{n}</th><td>{d}</td></tr>)}</tbody></table>
          <div className="actions" style={{ marginTop: 24 }}><Link className="btn primary" to="/consulting">Book a consultation</Link><Link className="more" to="/shop/rope-hat">Fund the next part</Link></div>
        </div>
      </div></section>
    </>
  );
}

export function Thanks() {
  return (
    <section className="section"><div className="wrap" style={{ maxWidth: 640 }}>
      <h1 className="t-title">You're subscribed.</h1>
      <p className="t-lead" style={{ marginTop: 12 }}>You'll get new drops, build updates and meet dates. Every email has an unsubscribe link.</p>
      <div className="actions" style={{ marginTop: 28 }}><Link className="btn primary" to="/shop">Visit the shop</Link><Link className="more" to="/">Back to home</Link></div>
    </div></section>
  );
}
