import { Link } from "react-router-dom";
import { PHOTOS, site } from "../config";
import Photo from "../components/Photo";
import Join from "../components/Join";
import { PageHead } from "../components/Layout";
import { Tag, StoryChapter, Principles } from "../components/Brand";

const fmtDay = (d) => { try { return new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }); } catch { return d; } };

export function Meets() {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = site.meets.filter((m) => m.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <>
      <PageHead crumbs={["Meets"]} tag="Events" title="Meets" lead="Car meets and events where you can find the cars and the hats." />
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
      <PageHead crumbs={["ECU Lab"]} tag="Software" title="ECU Lab" lead="Choose an engine, adjust its fuel, spark, VE and boost tables, and test the result on the dyno.">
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
            <tr><th>Physics</th><td>Power comes from airflow, pressure, temperature and fuel. No part adds horsepower on its own.</td></tr>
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
      <PageHead crumbs={["Consulting"]} tag="Consulting" title="Tuning and performance consulting" lead="One-on-one help with your car, from planning a build to sorting out a tune. Based in San Antonio, TX." />
      <section className="section" style={{ paddingTop: 32 }}><div className="wrap cols2">
        <div>
          <ol className="svc">{site.services.map(([n, d], i) => <li key={n}><span className="num">{String(i + 1).padStart(2, "0")}</span><div><h2 className="t-h3">{n}</h2><p className="t-muted">{d}</p></div></li>)}</ol>
          <figure className="founder"><Photo src={PHOTOS.zDriver} pos="50% 45%" alt="Matthew Pease with the 350Z" sizes="(max-width: 860px) 100vw, 40vw" /><figcaption>Matthew Pease, founder, with the 350Z</figcaption></figure>
        </div>
        <div className="prose">
          <h2 className="t-h2" style={{ marginBottom: 16 }}>How it works</h2>
          <p>Email me your car, what's been done to it and what you want from it. I'll reply with whether I can help and what it will cost before anything is booked.</p>
          <p>My own cars are a VQ35DE 350Z and a VQ37VHR G37, so Nissan VQ platforms are where I know the most. If you drive something else, ask anyway. I'll tell you straight if it's outside what I know.</p>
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
      <PageHead crumbs={["Story"]} tag="Story" title={<>{B.tagline[0]}<br />{B.tagline[1]}</>} lead={B.intro} />
      <section className="chapter" style={{ paddingTop: 0 }}><div className="wrap">
        <Photo className="hero-img" src={PHOTOS.zField} pos="50% 58%" alt="The Caribou 350Z, mismatched panels and all, on a dirt lot in Texas" eager sizes="100vw" />
        <div className="mission-block"><Tag>Our mission</Tag><p>{B.mission}</p></div>
      </div></section>
      <StoryChapter n="01" />
      <Principles n="02" />
      <section className="chapter"><div className="wrap split">
        <div>
          <Tag n="03">Today</Tag>
          <div className="prose">
            <p>Caribou is a one-person operation: me, two cars and a camera. The 350Z is becoming a drift car, and the G37 gets driven every day. What I learn on both goes into the Garage Log, ECU Lab and the advice I give.</p>
          </div>
        </div>
        <div>
          <Tag n="04">Work with Caribou</Tag>
          <div className="prose"><p>If you want help with your own car, I offer tuning and performance consultations by email.</p></div>
          <div className="actions" style={{ marginTop: 24 }}><Link className="btn primary" to="/consulting">See consulting</Link><Link className="more" to="/shop/rope-hat">Fund the next part</Link></div>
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
