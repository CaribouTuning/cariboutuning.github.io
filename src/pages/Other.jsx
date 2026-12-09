import { Link } from "react-router-dom";
import { PHOTOS, site } from "../config";
import Photo from "../components/Photo";
import Join from "../components/Join";
import ConsultForm from "../components/ConsultForm";
import { PageHead } from "../components/Layout";
import { Eyebrow, Plate } from "../components/Brand";

const fmtDay = (d) => { try { return new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }); } catch { return d; } };

export function Meets() {
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = site.meets.filter((m) => m.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  return (
    <>
      <PageHead crumbs={["Meets"]} title="Meets" lead="Car meets and events where you can find the cars." />
      <section className="sec cream tight-top"><div className="wrap">
        {upcoming.length === 0 ? (
          <div className="empty">
            <h2 className="t-h2">No upcoming meets posted</h2>
            <p className="t-body">{site.discordUrl ? "New dates are announced in the Discord first, then here and on Instagram." : "New dates are announced here and on Instagram."} Subscribe to get them by email.</p>
            <Join source="meets" cta="Notify me" />
            {site.discordUrl && <p style={{ marginTop: 28 }}><a className="arrow" href={site.discordUrl} target="_blank" rel="noopener">Join the Discord</a></p>}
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

/* Every claim here is taken from ECU Lab's own README and source (engine presets, fuels, modes). */
const LAB_WHY = [
  ["Nothing adds horsepower", "Every part changes airflow, pressure, temperature or fuel delivery, and the power is whatever the physics works out to. A stock VQ35DE on 91 octane makes about 250 whp because the math says so, not because someone typed in 250."],
  ["The tables a real tuner edits", "Fuel, spark and VE, laid out on the RPM and load axes a real ECU uses. What you learn here is how a real calibration works."],
  ["Every pull explains itself", "After each dyno pull, the log tells you where it ran lean, where it knocked and why. The advisor compares what your hardware needs with what your tables are asking for."],
  ["Knock you can't cheat", "Knock is worked out from the pressure inside the cylinder, so octane, compression, intake temperature and mixture all matter, the same way they do on a real engine."],
  ["From the dyno to the drag strip", "Fire up the live engine and rev it, then put your tune in a car and run a quarter mile with real grip, weight transfer, gearing and drag."],
];

export function EcuLab() {
  return (
    <div className="dark-page">
      <header className="lab-head wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>ECU Lab</span></nav>
        <div className="ph-row">
          <div>
            <p className="lab-mark">ECU&nbsp;Lab</p>
            <h1 className="t-hero">Learn to tune <i>without risking an engine.</i></h1>
            <p className="t-lead">ECU Lab is a free engine-tuning simulator that runs in your browser. Build an engine, tune its fuel, spark and VE tables, make a pull on the dyno and see exactly what your changes did. It's the way to learn what a tune really does before you touch a real car.</p>
          </div>
          <div className="ph-side"><a className="btn" href={site.ecuLabUrl} target="_blank" rel="noopener">Open ECU Lab full screen</a></div>
        </div>
      </header>
      <section className="wrap lab-app-wrap">
        <div className="app"><iframe src={site.ecuLabUrl} title="ECU Lab" loading="lazy" /></div>
      </section>
      <section className="sec dark"><div className="wrap">
        <div className="sec-head"><Eyebrow>Why ECU Lab</Eyebrow><h2 className="t-display">Built to teach, <i>not to flatter.</i></h2></div>
        <ol className="rows dark-rows">{LAB_WHY.map(([h, t], i) => <li key={h}><span className="row-n">{String(i + 1).padStart(2, "0")}</span><div><h3 className="t-h3">{h}</h3><p className="t-body">{t}</p></div></li>)}</ol>
      </div></section>
      <section className="sec dark tight-top"><div className="wrap lab-facts">
        <h2 className="t-display">What's in it</h2>
        <div>
          <Plate rows={[
            ["Price", "Free. No account, nothing to install"],
            ["Modes", "Career, Sandbox and Tutorial"],
            ["Engines", "Nissan VQ35DE Rev-Up and VQ35HR, BMW N54 and B58, VW EA888.3 (GTI and Golf R)"],
            ["Fuels", "91, 93, 100 octane and E85"],
            ["Tools", "Tune tables, advisor, live engine, dyno with pull log, quarter-mile drag strip"],
            ["Built by", "Caribou Tuning and Turtle.GTI. Open source under the MIT licence"],
          ]} />
          <p className="lab-note-d">ECU Lab is a teaching tool. The physics is real enough to learn from, but don't take a calibration from it to a real car.</p>
          <div className="actions"><a className="btn" href={site.ecuLabUrl} target="_blank" rel="noopener">Open ECU Lab</a><Link className="arrow light" to="/consulting">Tuning a real car? Book a consultation</Link></div>
        </div>
      </div></section>
    </div>
  );
}

export function Consulting() {
  return (
    <>
      <section className="split-hero">
        <div className="sh-tx">
          <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>Consulting</span></nav>
          <h1 className="t-hero">Tuning and performance <i>consulting.</i></h1>
          <p className="t-lead">Get one-on-one help for all your performance questions. <b>All consultations are free.</b> Just email <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <div className="actions"><a className="btn light" href="#request">Request a consultation</a></div>
        </div>
        <div className="sh-ph"><Photo src={PHOTOS.transSwap} pos="50% 30%" alt="Matthew Pease holding a transmission during a swap in a parking lot at night" eager sizes="(max-width: 860px) 100vw, 50vw" /><span className="ph-cap">Matthew Pease, founder, mid transmission swap</span></div>
      </section>

      <section className="sec cream"><div className="wrap consult-grid">
        <div className="consult-l" data-reveal><Eyebrow>What I offer</Eyebrow><h2 className="t-display">Three ways <i>I can help.</i></h2></div>
        <ol className="rows" data-reveal>{site.services.map(([n, d], i) => <li key={n}><span className="row-n">{String(i + 1).padStart(2, "0")}</span><div><h3 className="t-h3">{n}</h3><p className="t-body">{d}</p></div></li>)}</ol>
      </div></section>

      <section className="sec bone"><div className="wrap how" data-reveal>
        <div><Eyebrow>How it works</Eyebrow><h2 className="t-display">Straight to the point.</h2></div>
        <div className="how-tx">
          <p className="t-body lg">Send the form below or email me with your car, what's been done to it and what you want from it. I'll reply with whether I can help and what comes next. It's free.</p>
          <p className="t-body lg">My own cars are a VQ35DE 350Z and a VQ37VHR G37, so Nissan VQ platforms are where I know the most. If you drive something else, ask anyway. I'll tell you straight if it's outside what I know.</p>
          <Link className="arrow" to="/story">Who you'd be talking to</Link>
        </div>
      </div></section>

<section className="sec dark request" id="request"><div className="wrap req" data-reveal>
        <div className="req-l"><Eyebrow>Request a consultation</Eyebrow><h2 className="t-display">Tell me about <i>your car.</i></h2><p className="t-body">It goes straight to my inbox. Consultations are free. You'll get a reply with whether I can help, or email <a className="link" href={`mailto:${site.email}`}>{site.email}</a> directly.</p></div>
        <ConsultForm />
      </div></section>

      <section className="sec cream"><div className="wrap faq">
        <div className="faq-l" data-reveal><Eyebrow>Questions</Eyebrow><h2 className="t-display">Before you <i>ask.</i></h2></div>
        <div className="faq-list" data-reveal>{site.consultFaq.map(([q, a]) => <details key={q}><summary><span className="t-h3">{q}</span></summary><p className="t-body">{a}</p></details>)}</div>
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
          <p className="t-body lg">Caribou is me and a small crew of friends who wrench, film and drive. The 350Z is becoming a drift car, and the G37 gets driven every day. What we learn on both goes into the Garage Log, ECU Lab and the advice I give.</p>
          <p className="t-body lg">If you want help with your own car, I offer tuning and performance consultations by email.</p>
          <div className="actions"><Link className="btn" to="/consulting">See consulting</Link><Link className="arrow" to="/garage-log">Watch the Garage Log</Link></div>
        </div>
      </div></section>
    </>
  );
}

/** Privacy policy. Keep this true: update it whenever the site starts collecting something new. */
export function Privacy() {
  return (
    <>
      <PageHead crumbs={["Privacy"]} title="Privacy policy" lead="What this site collects, where it goes and how to have it removed. Last updated 8 December 2026." />
      <section className="sec bone"><div className="wrap"><div className="a-body privacy">
        <h2>The short version</h2>
        <p>This site has no ads, no analytics trackers and no cookies of its own. The only personal information it receives is what you choose to type into a form, and that goes to Caribou Tuning's inbox. It is never sold or shared for marketing.</p>

        <h2>What you send us</h2>
        <h3>Email sign-up</h3>
        <p>If you subscribe, your email address is emailed to Caribou Tuning and added to our mailing list. We use it only to send Caribou news: new drops, build updates and meet dates. Every email has an unsubscribe link, and unsubscribing takes you off the list for good.</p>
        <h3>Consultation requests</h3>
        <p>If you send a consultation request, what you type (your name, email, car details and message) is emailed to Caribou Tuning so we can reply. It is used only to answer your request.</p>
        <h3>Email</h3>
        <p>If you email us directly, we keep the conversation in our inbox like any other email.</p>
        <p>Both forms are delivered by a small mail relay hosted on Floot (floot.com). The relay passes your message on as an email; it does not keep its own database of what you sent.</p>

        <h2>What your browser stores</h2>
        <p>The shop is between makers right now, so nothing is sold through this site. When it reopens, this page will name the payment provider before anything goes on sale.</p>
        <p>Your shop cart is saved in your own browser (local storage) so it is still there when you come back. It never leaves your device, and clearing your browser data removes it.</p>

        <h2>Services this site uses</h2>
        <p>Like any website, these services receive your IP address and basic browser details when your browser loads something from them. Their own privacy policies apply.</p>
        <ul>
          <li><strong>GitHub Pages</strong> hosts the site.</li>
          <li><strong>Google Fonts</strong> serves the typefaces.</li>
          <li><strong>YouTube</strong> serves video thumbnails, and plays Garage Log videos through its privacy-enhanced (youtube-nocookie.com) player.</li>
          <li><strong>Discord, Instagram, TikTok and YouTube</strong> links take you to those platforms, where their policies apply.</li>
        </ul>
        <p>We use Google Search Console to see which searches bring people to the site. It reports totals from Google Search, not information about individual visitors, and it adds nothing to this site.</p>

        <h2>Your choices</h2>
        <p>To unsubscribe, use the link in any of our emails. To have anything you've sent us deleted, or to ask what we hold about you, email <a href={`mailto:${site.email}`}>{site.email}</a> and we'll take care of it.</p>
        <p>This site is not aimed at children under 13, and we don't knowingly collect their information.</p>

        <h2>Changes</h2>
        <p>If what we collect changes, this page changes with it, and the date at the top will say when.</p>
      </div></div></section>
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
