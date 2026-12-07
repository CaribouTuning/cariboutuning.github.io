import { Link } from "react-router-dom";
import { PHOTOS, site } from "../config";
import Photo from "../components/Photo";
import Join from "../components/Join";
import { PageHead } from "../components/Layout";
import { Eyebrow, Plate } from "../components/Brand";

const fmtDay = (d) => { try { return new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }); } catch { return d; } };

export function Meets() {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = site.meets.filter((m) => m.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <>
      <PageHead crumbs={["Meets"]} title="Meets" lead="Car meets and events where you can find the cars and the hats." />
      <section className="sec cream tight-top"><div className="wrap">
        {upcoming.length === 0 ? (
          <div className="empty">
            <h2 className="t-h2">No upcoming meets posted</h2>
            <p className="t-body">New dates are announced in the Discord first, then here and on Instagram. Subscribe to get them by email.</p>
            <Join source="meets" cta="Notify me" />
            <p style={{ marginTop: 28 }}><a className="arrow" href={site.discordUrl} target="_blank" rel="noopener">Join the Discord</a></p>
          </div>
        ) : (
          <ol className="meets">{upcoming.map((m, i) => (
            <li key={i}><span className="m-date">{fmtDay(m.date)}</span><div><h2 className="t-h3">{m.name}</h2><p className="t-body">{m.place}{m.note ? ` · ${m.note}` : ""}</p>{m.url && <a className="arrow" href={m.url} target="_blank" rel="noopener">Details</a>}</div></li>
          ))}</ol>
        )}
      </div></section>
    </>
  );
}

export function EcuLab() {
  return (
    <div className="dark-page">
      <header className="lab-head wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>ECU Lab</span></nav>
        <div className="ph-row">
          <div><p className="lab-mark">ECU&nbsp;Lab</p><h1 className="t-hero">Tune an engine <i>without risking one.</i></h1><p className="t-lead">Choose an engine, adjust its fuel, spark, VE and boost tables, and test the result on the dyno.</p></div>
          <div className="ph-side"><a className="btn light" href={site.ecuLabUrl} target="_blank" rel="noopener">Open full screen</a></div>
        </div>
      </header>
      <section className="wrap lab-app-wrap">
        <div className="app"><iframe src={site.ecuLabUrl} title="ECU Lab" loading="lazy" /></div>
      </section>
      <section className="sec dark"><div className="wrap lab-facts">
        <h2 className="t-display">What's in it</h2>
        <Plate rows={[
          ["Price", "Free, no account"],
          ["Runs on", "Your web browser, nothing to install"],
          ["Modes", "Career, Sandbox, Tutorial"],
          ["Nissan engines", "VQ35DE Rev-Up, VQ35HR"],
          ["Tools", "Tune tables, live engine, dyno, drag strip"],
          ["Physics", "Power comes from airflow, pressure, temperature and fuel. No part adds horsepower on its own."],
        ]} />
      </div></section>
    </div>
  );
}

export const consultMail = `mailto:${site.email}?subject=${encodeURIComponent("Consultation")}&body=${encodeURIComponent("Car (year, model, engine):\nWhat it has now:\nWhat you want from it:\nBudget:\n")}`;

export function Consulting() {
  return (
    <>
      <section className="split-hero">
        <div className="sh-tx">
          <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>Consulting</span></nav>
          <h1 className="t-hero">Tuning and performance <i>consulting.</i></h1>
          <p className="t-lead">One-on-one help with your car, from planning a build to sorting out a tune. Based in San Antonio, TX.</p>
          <div className="actions"><a className="btn light" href={consultMail}>Email about a consultation</a></div>
        </div>
        <div className="sh-ph"><Photo src={PHOTOS.zDriver} pos="62% 45%" alt="Matthew Pease, founder, with the 350Z" eager sizes="(max-width: 860px) 100vw, 50vw" /><span className="ph-cap">Matthew Pease, founder, with the 350Z</span></div>
      </section>

      <section className="sec cream"><div className="wrap consult-grid">
        <div className="consult-l" data-reveal><Eyebrow>What I offer</Eyebrow><h2 className="t-display">Three ways <i>I can help.</i></h2></div>
        <ol className="rows" data-reveal>{site.services.map(([n, d], i) => <li key={n}><span className="row-n">{String(i + 1).padStart(2, "0")}</span><div><h3 className="t-h3">{n}</h3><p className="t-body">{d}</p></div></li>)}</ol>
      </div></section>

      <section className="sec bone"><div className="wrap how" data-reveal>
        <div><Eyebrow>How it works</Eyebrow><h2 className="t-display">Straight to the point.</h2></div>
        <div className="how-tx">
          <p className="t-body lg">Email me your car, what's been done to it and what you want from it. I'll reply with whether I can help and what it will cost before anything is booked.</p>
          <p className="t-body lg">My own cars are a VQ35DE 350Z and a VQ37VHR G37, so Nissan VQ platforms are where I know the most. If you drive something else, ask anyway. I'll tell you straight if it's outside what I know.</p>
          <Link className="arrow" to="/story">Who you'd be talking to</Link>
        </div>
      </div></section>

      <section className="sec red cta"><div className="wrap cta-in" data-reveal>
        <h2 className="t-display">Tell me about <i>your car.</i></h2>
        <div><a className="btn light" href={consultMail}>Email about a consultation</a><p className="cta-mail">{site.email}</p></div>
      </div></section>
    </>
  );
}

export function Story() {
  const B = site.brand;
  return (
    <>
      <section className="hero short">
        <Photo className="hero-ph" src={PHOTOS.zField} pos="50% 66%" alt="The Caribou 350Z, mismatched panels and all, on a dirt lot in Texas" eager sizes="100vw" />
        <div className="hero-in">
          <div className="hero-bot wrap col">
            <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>Story</span></nav>
            <h1 className="t-hero">{B.tagline[0]} <i>{B.tagline[1]}</i></h1>
          </div>
        </div>
      </section>

      <section className="sec cream mission" data-reveal><div className="wrap">
        <Eyebrow>Our mission</Eyebrow>
        <p className="mission-line t-serif">{B.missionHead} <i>{B.missionTail}</i></p>
        <div className="mission-foot"><p className="t-body">{B.intro}</p></div>
      </div></section>

      <section className="sec bone"><div className="wrap why">
        <div className="why-side" data-reveal>
          <img src="/crest.svg" alt="The Caribou crest: a caribou skeleton and a C-7A on approach" width="260" height="276" loading="lazy" />
          <Plate rows={B.plane} />
        </div>
        <div className="why-tx" data-reveal>
          <Eyebrow>Why “Caribou”</Eyebrow>
          <h2 className="t-display">{B.nameTitle}</h2>
          {B.nameStory.map((p, i) => <p key={i} className="t-body lg">{p}</p>)}
          <p className="sig t-serif"><i>{B.nameBy}</i></p>
        </div>
      </div></section>

      <section className="sec red quote"><div className="wrap" data-reveal><p className="t-serif quote-q">{B.oneOfUs}</p></div></section>

      <section className="sec dark"><div className="wrap">
        <div className="sec-head" data-reveal><Eyebrow>Principles</Eyebrow><h2 className="t-display">How Caribou <i>works.</i></h2></div>
        <ol className="rows dark-rows" data-reveal>{B.values.map(([h, t], i) => <li key={h}><span className="row-n">{String(i + 1).padStart(2, "0")}</span><div><h3 className="t-h3">{h}</h3><p className="t-body">{t}</p></div></li>)}</ol>
      </div></section>

      <section className="sec cream"><div className="wrap today">
        <div className="today-ph zoom" data-reveal><Photo src={PHOTOS.zHelmet} pos="50% 40%" alt="Matthew strapped into the 350Z" sizes="(max-width: 860px) 100vw, 45vw" /></div>
        <div className="today-tx" data-reveal>
          <Eyebrow>Today</Eyebrow>
          <h2 className="t-display">Me, two cars <i>and a camera.</i></h2>
          <p className="t-body lg">Caribou is a one-person operation. The 350Z is becoming a drift car, and the G37 gets driven every day. What I learn on both goes into the Garage Log, ECU Lab and the advice I give.</p>
          <p className="t-body lg">If you want help with your own car, I offer tuning and performance consultations by email.</p>
          <div className="actions"><Link className="btn" to="/consulting">See consulting</Link><Link className="arrow" to="/shop/rope-hat">Fund the next part</Link></div>
        </div>
      </div></section>
    </>
  );
}

export function Thanks() {
  return (
    <section className="sec cream"><div className="wrap narrow">
      <h1 className="t-hero">You're subscribed.</h1>
      <p className="t-lead">You'll get new drops, build updates and meet dates. Every email has an unsubscribe link.</p>
      <div className="actions"><Link className="btn" to="/shop">Visit the shop</Link><Link className="arrow" to="/">Back to home</Link></div>
    </div></section>
  );
}
