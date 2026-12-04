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
      <PageHead crumbs={["Meets"]} title="Meets" lead="Car meets and events where you can find the cars, the crew and the hats." />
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

export function Story() {
  return (
    <>
      <PageHead crumbs={["Story"]} title="Story" />
      <section className="section" style={{ paddingTop: 32 }}><div className="wrap">
        <Photo className="hero-img" src={PHOTOS.crew} pos="50% 45%" alt="The Caribou Tuning crew in the shop" style={{ marginTop: 0 }} />
        <div className="cols2" style={{ marginTop: 48 }}>
          <div className="prose">
            <p><strong>Caribou Tuning is a Nissan VQ tuning and apparel brand from San Antonio, Texas.</strong></p>
            <p>It started with two cars: a 350Z that's becoming a drift car one part at a time, and a G37 that gets driven every day. What we learn on them goes into the videos, the ECU Lab and the parts we choose.</p>
            <p>The apparel pays for the builds. Every hat sold goes toward the next part on the 350Z, and the install shows up in the Garage Log.</p>
          </div>
          <div>
            <h2 className="t-h2">Crew</h2>
            <table className="dl" style={{ marginTop: 16 }}><tbody>{site.crew.map(([n, r]) => <tr key={n}><th>{r}</th><td>{n}</td></tr>)}</tbody></table>
            <p style={{ marginTop: 24 }}><a className="more" href={`mailto:${site.email}`}>Email the crew</a></p>
          </div>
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
