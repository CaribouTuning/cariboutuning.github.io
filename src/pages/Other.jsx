import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PHOTOS, site } from "../config";
import Photo from "../components/Photo";
import Join from "../components/Join";
import ConsultForm from "../components/ConsultForm";
import { PageHead } from "../components/Layout";
import { Eyebrow, DataPlate } from "../components/Brand";
import LabClip from "../components/LabClip";
import CylClip from "../components/CylClip";
import Split from "../components/Split";

const fmtDay = (d) => { try { return new Date(d + "T12:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" }); } catch { return d; } };

const clock = (t) => { const [h, mm] = t.split(":").map(Number); return `${h % 12 || 12}${mm ? ":" + String(mm).padStart(2, "0") : ""} ${h < 12 ? "AM" : "PM"}`; };

/** "In 12 days" / "Tomorrow" / "Today". Worked out in the visitor's browser, so it's never stale. */
function Countdown({ date }) {
  const [txt, setTxt] = useState("");
  useEffect(() => {
    const now = new Date(); now.setHours(0, 0, 0, 0);
    const days = Math.round((new Date(date + "T00:00:00") - now) / 86400000);
    setTxt(days === 0 ? "Today" : days === 1 ? "Tomorrow" : days > 1 ? `In ${days} days` : "");
  }, [date]);
  return txt ? <span className="md-c">{txt}</span> : null;
}

/** One event: a big date block, the facts, and the three things people want (tickets, directions, calendar). */
function Meet({ m }) {
  const d = new Date(m.date + "T12:00:00");
  const part = (o) => d.toLocaleDateString("en-US", o);
  const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(m.place)}`;
  return (
    <li className="meet">
      <div className="meet-date" aria-label={fmtDay(m.date)}>
        <span className="md-m">{part({ month: "short" })}</span>
        <span className="md-d">{String(d.getDate()).padStart(2, "0")}</span>
        <span className="md-w">{part({ weekday: "short" })} · {d.getFullYear()}</span>
        <Countdown date={m.date} />
      </div>
      <div className="meet-body">
        {m.host && <p className="meet-host">{m.host}</p>}
        <h2 className="meet-title">{m.title || m.name}</h2>
        <dl className="meet-facts">
          {m.start && <><dt>When</dt><dd>{fmtDay(m.date)}, {clock(m.start)}{m.end ? ` to ${clock(m.end)}` : ""}</dd></>}
          <dt>Where</dt><dd>{m.place}</dd>
          {m.what && <><dt>What</dt><dd>{m.what}</dd></>}
          {m.tickets && <><dt>Tickets</dt><dd>{m.tickets}</dd></>}
          {m.note && <><dt>Notes</dt><dd>{m.note}</dd></>}
        </dl>
        <div className="actions meet-actions">
          {m.url && <a className="btn" href={m.url} target="_blank" rel="noopener">Tickets and details</a>}
          <a className="arrow" href={maps} target="_blank" rel="noopener">Directions</a>
          {m.start && <a className="arrow" href={`/meets/${m.date}.ics`} download>Add to calendar</a>}
        </div>
      </div>
    </li>
  );
}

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
          <ol className="meets">{upcoming.map((m) => <Meet key={m.date + m.name} m={m} />)}</ol>
        )}
      </div></section>
    </>
  );
}

/* ---------------------------------------------------------------------------------------------
   ECU Lab. Every claim on this page comes from ECU Lab's README and source, or from the live app
   (v1.13, checked Dec 2026). It is an educational simulator: it never connects to a car.
   --------------------------------------------------------------------------------------------- */
const LAB_LOOP = [
  ["Build", "Design the engine.", "Start from a real engine or enter your own specs. Bore, stroke, compression, cam duration, valve springs, valvetrain and bottom end all change the physics somewhere else, the same way they would in metal.", PHOTOS.labBuild, "BUILD · Garage, VQ35DE Rev-Up preset"],
  ["Tune", "Edit the tables.", "Fuel, spark and VE on 16 × 16 RPM and load maps, plus boost, VVT, idle, protection and torque management. Work in the table or in 3-D, and the advisor tells you when a map asks for more than the hardware can give.", PHOTOS.labSpark, "TUNE › SPARK · ignition map in 3-D, advisor: within the knock limit"],
  ["Live", "Start it up.", "A running engine with real crankshaft dynamics. It warms up, idles, revs, stalls, hits the limiter and cuts fuel on overrun, while the sensors and fuel trims respond like a real ECU's would. Logs export to CSV.", PHOTOS.labLive, "LIVE · engine warming up on the stock calibration"],
  ["Dyno", "Make a pull.", "Wide-open throttle, start to redline. You get power and torque curves, a pull log that explains what happened, the datalog and a score, and every pull is kept in your history.", PHOTOS.labDyno, "DYNO · stock VQ35DE preset on 91 octane: 233 whp and 212 lb-ft, as the app worked it out"],
];

const LAB_PHYSICS = [
  ["Air charge", "ρ = MAP / (R·T)\nm = VE × V_cyl × ρ", "The ideal gas law sets how much air each cylinder traps. Volumetric efficiency is the table you tune."],
  ["Fuel", "m_fuel = m_air / (λ × AFR_stoich)", "Fuel mass from lambda and each fuel's real stoichiometric ratio, density and heating value, so E85 needs about 1.5× the injector."],
  ["Combustion", "Wiebe heat release\n2° crank steps, IVC → EVO", "The closed cycle is integrated two crank degrees at a time on a real slider-crank volume."],
  ["Work", "W = ∮ p dV", "Indicated work is the area of the pressure-volume loop. Peak pressure, where it happens and MBT timing all come off that trace."],
  ["Knock", "∫ dt / τ(p, T) ≥ 1", "An autoignition integral over the unburned end gas. Octane, compression, charge temperature and mixture reach it through the pressure history."],
  ["Losses", "BMEP = IMEP − FMEP − PMEP", "Friction and pumping work come off the top. Pumping keeps its real sign, so turbine backpressure is a cost."],
  ["Torque", "T = BMEP × V_d / 4π", "Brake torque from mean effective pressure. Units are real throughout: kPa, K, grams, ms, joules, newton-metres."],
];

const LAB_ENGINES = [
  ["Nissan VQ35DE Rev-Up", "3.5 L V6", "300 hp"], ["Nissan VQ35HR", "3.5 L V6", "306 hp"],
  ["BMW N54", "3.0 L I6 turbo", "302 hp"], ["BMW B58B30M0", "3.0 L I6 turbo", "320 hp"], ["BMW B58B30M1", "3.0 L I6 turbo", "382 hp"],
  ["VW EA888.3 (GTI)", "2.0 L I4 turbo", "220 hp"], ["VW EA888.3 (Golf R)", "2.0 L I4 turbo", "292 hp"],
  ["GM LS1 (C5 Corvette)", "5.7 L V8", "350 hp"], ["GM LS6 (Cadillac CTS-V)", "5.7 L V8", "400 hp"], ["GM LQ4 Vortec 6000", "6.0 L V8", "325 hp"],
  ["GM LM7 Vortec 5300", "5.3 L V8", "295 hp"], ["GM LR4 Vortec 4800", "4.8 L V8", "285 hp"], ["Chrysler 6.4 HEMI (392)", "6.4 L V8", "475 hp"],
];

function LabLinks({ lead = "btn" }) {
  return (
    <div className="actions">
      <a className={lead} href={site.ecuLabUrl} target="_blank" rel="noopener">Open ECU Lab</a>
      <a className="arrow light" href={site.ecuLabRepo} target="_blank" rel="noopener">Source on GitHub</a>
      <a className="arrow light" href={site.discordUrl} target="_blank" rel="noopener">Discord</a>
    </div>
  );
}

export function EcuLab() {
  return (
    <div className="lab-page">
      <header className="lab-hero wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>ECU Lab</span></nav>
        <div className="lab-hero-grid">
          <div>
            <p className="lab-mark">ECU&nbsp;Lab</p>
            <h1 className="t-hero split-in"><Split>An engine you can <i>learn on.</i></Split></h1>
            <p className="t-lead">An educational engine-physics simulator and ECU emulator. It models what the engine does and what the ECU decides, so you can learn how a calibration works before you touch a real car. Free, in your browser, no account.</p>
            <LabLinks />
          </div>
          <figure className="lab-fig hero-fig">
            <Photo src={PHOTOS.labDyno} alt="ECU Lab dyno screen showing a power and torque pull" eager sizes="(max-width: 860px) 100vw, 58vw" />
            <figcaption>DYNO · stock VQ35DE preset on 91 octane. Screenshot from the live app.</figcaption>
          </figure>
        </div>
      </header>

      <section className="wrap lab-is">
        <div><p className="lab-k">What it is</p><p>A teaching tool with real physics. Every number comes out of the gas law, the combustion cycle and the losses, never out of a horsepower slider.</p></div>
        <div><p className="lab-k">What it isn't</p><p>A flashing tool. ECU Lab doesn't connect to a car or write to a real ECU, and a calibration from it shouldn't go on one.</p></div>
      </section>

      <section className="lab-sec">
        <div className="wrap">
          <p className="lab-k">The loop</p>
          <h2 className="t-display split" data-reveal><Split>Build it. Tune it. <i>Run it.</i></Split></h2>
          <ol className="loop">{LAB_LOOP.map(([k, h, t, img, cap], i) => (
            <li key={k} className={i % 2 ? "flip" : ""} data-reveal>
              <div className="loop-tx">
                <p className="loop-k"><span>{String(i + 1).padStart(2, "0")}</span>{k}</p>
                <h3 className="t-h1">{h}</h3>
                <p className="t-body">{t}</p>
              </div>
              <figure className="lab-fig">{k === "Live" ? <LabClip /> : <Photo src={img} alt={cap} sizes="(max-width: 860px) 100vw, 56vw" />}<figcaption>{k === "Live" ? "LIVE · stock VQ35DE preset, revved to the limiter and back. Screen recording from the live app." : cap}</figcaption></figure>
            </li>
          ))}</ol>
        </div>
      </section>

      <section className="lab-sec alt" id="physics-app">
        <div className="wrap">
          <div className="cyl-head">
            <div>
              <p className="lab-k">Coming next · in review</p>
              <h2 className="t-display split" data-reveal><Split>One cylinder, <i>firing.</i></Split></h2>
            </div>
            <p className="t-lead">The next ECU Lab adds a Physics app: the engine you built, opened up. One cylinder runs through intake, compression, power and exhaust while its pressure-volume loop draws beside it, with the crank angle, piston position, volume and spark worked out on screen. Move the RPM and throttle and every number follows. Cutaways of the intake manifold, the exhaust header and the exhaust run live on the same gas exchange.</p>
          </div>
          <figure className="lab-fig cyl-fig" data-reveal>
            <CylClip />
            <figcaption>PHYSICS › ONE CYLINDER · stock VQ35DE at 4600 rpm, wide open, stepped through one cycle 6° at a time. Captured from the build of an open pull request, not yet in the released app.</figcaption>
          </figure>
          <p className="cyl-note">In review as <a href="https://github.com/DNiev/ecu-lab/pull/176" target="_blank" rel="noopener">pull request #176</a> on DNiev/ecu-lab. It reaches the app at Open ECU Lab once it's merged and released.</p>
        </div>
      </section>

      <section className="lab-sec">
        <div className="wrap">
          <p className="lab-k">Under the hood</p>
          <h2 className="t-display split" data-reveal><Split>Nothing adds <i>horsepower.</i></Split></h2>
          <p className="t-lead">Every part changes airflow, pressure, temperature or fuel delivery. Power is whatever falls out of the physics, which is why the numbers mean something.</p>
          <dl className="physics">{LAB_PHYSICS.map(([k, eq, t]) => (
            <div key={k} data-reveal><dt>{k}</dt><dd className="eq">{eq}</dd><dd>{t}</dd></div>
          ))}</dl>
        </div>
      </section>

      <section className="lab-sec alt">
        <div className="wrap lab-split">
          <div>
            <p className="lab-k">Engines</p>
            <h2 className="t-display split" data-reveal><Split>Thirteen real engines. <i>Or your own.</i></Split></h2>
            <p className="t-body">Each preset starts from the factory hardware and rating. Or pick a layout (I4, I6, V6 or V8) and enter your own engine's specs. Fuels: 91, 93, 100 octane and E85.</p>
          </div>
          <table className="engines">
            <thead><tr><th>Engine</th><th>Layout</th><th>Factory rating</th></tr></thead>
            <tbody>{LAB_ENGINES.map(([n, l, hp]) => <tr key={n}><td>{n}</td><td>{l}</td><td>{hp}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="lab-sec">
        <div className="wrap">
          <div className="lab-try-head">
            <div><p className="lab-k">Try it here</p><h2 className="t-display split" data-reveal><Split>Pick an engine. <i>Make a pull.</i></Split></h2></div>
            <a className="btn" href={site.ecuLabUrl} target="_blank" rel="noopener">Open full screen</a>
          </div>
          <div className="app"><iframe src={site.ecuLabUrl} title="ECU Lab" loading="lazy" /></div>
        </div>
      </section>

      <section className="lab-sec alt">
        <div className="wrap lab-split">
          <div>
            <p className="lab-k">Open source</p>
            <h2 className="t-display split" data-reveal><Split>Built in <i>the open.</i></Split></h2>
          </div>
          <div>
            <p className="t-body">ECU Lab is built by Caribou Tuning and Turtle.GTI and published under the MIT licence. Caribou started it: the concept, the engine model, the calibration tables and the teaching material. Turtle.GTI develops and maintains it, including the physics added since, the test suite and the tooling. Questions, bugs and ideas go in the Discord.</p>
            <LabLinks />
            <p className="lab-note-d">Tuning a real car? <Link className="link" to="/consulting/">Consultations are free.</Link></p>
          </div>
        </div>
      </section>
    </div>
  );
}

export function Consulting() {
  return (
    <>
      <section className="split-hero">
        <div className="sh-tx">
          <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>Consulting</span></nav>
          <h1 className="t-hero split-in"><Split>Tuning and performance <i>consulting.</i></Split></h1>
          <p className="t-lead">Get one-on-one help for all your performance questions. <b>All consultations are free.</b> Just email <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <div className="actions"><a className="btn light" href="#request">Request a consultation</a></div>
        </div>
        <div className="sh-ph"><Photo src={PHOTOS.g37Wall} pos="55% 58%" alt="The Caribou G37 coupe parked under a blue sky" eager sizes="(max-width: 860px) 100vw, 50vw" /><span className="ph-cap">The G37, project No. 02</span></div>
      </section>

      <section className="sec cream"><div className="wrap consult-grid">
        <div className="consult-l" data-reveal><Eyebrow>What I offer</Eyebrow><h2 className="t-display split" data-reveal><Split>Three ways <i>I can help.</i></Split></h2></div>
        <ol className="rows" data-reveal>{site.services.map(([n, d], i) => <li key={n}><span className="row-n">{String(i + 1).padStart(2, "0")}</span><div><h3 className="t-h3">{n}</h3><p className="t-body">{d}</p></div></li>)}</ol>
      </div></section>

      <section className="sec bone"><div className="wrap how" data-reveal>
        <div><Eyebrow>How it works</Eyebrow><h2 className="t-display split" data-reveal><Split>Straight to the point.</Split></h2></div>
        <div className="how-tx">
          <p className="t-body lg">Send the form below or email me with your car, what's been done to it and what you want from it. I'll reply with whether I can help and what comes next. It's free.</p>
          <p className="t-body lg">My own cars are a VQ35DE 350Z and a VQ37VHR G37, so Nissan VQ platforms are where I know the most. If you drive something else, ask anyway. I'll tell you straight if it's outside what I know.</p>
          <Link className="arrow" to="/story/">Who you'd be talking to</Link>
        </div>
      </div></section>

<section className="sec dark request" id="request"><div className="wrap req" data-reveal>
        <div className="req-l"><Eyebrow>Request a consultation</Eyebrow><h2 className="t-display split" data-reveal><Split>Tell me about <i>your car.</i></Split></h2><p className="t-body">It goes straight to my inbox. Consultations are free. You'll get a reply with whether I can help, or email <a className="link" href={`mailto:${site.email}`}>{site.email}</a> directly.</p></div>
        <ConsultForm />
      </div></section>

      <section className="sec cream"><div className="wrap faq">
        <div className="faq-l" data-reveal><Eyebrow>Questions</Eyebrow><h2 className="t-display split" data-reveal><Split>Before you <i>ask.</i></Split></h2></div>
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
            <h1 className="t-hero split-in"><Split>{B.tagline[0]} <i>{B.tagline[1]}</i></Split></h1>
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
          <DataPlate title="Namesake" id="C-7A" rows={B.plane} />
        </div>
        <div className="why-tx" data-reveal>
          <Eyebrow>Why “Caribou”</Eyebrow>
          <h2 className="t-display split" data-reveal><Split>{B.nameTitle}</Split></h2>
          {B.nameStory.map((p, i) => <p key={i} className="t-body lg">{p}</p>)}
          <p className="sig t-serif"><i>{B.nameBy}</i></p>
        </div>
      </div></section>

      <section className="sec red quote"><div className="wrap" data-reveal><p className="t-serif quote-q">{B.oneOfUs}</p></div></section>

      <section className="sec dark"><div className="wrap">
        <div className="sec-head row" data-reveal><div><Eyebrow>Principles</Eyebrow><h2 className="t-display split" data-reveal><Split>How Caribou <i>works.</i></Split></h2></div><Link className="arrow" to="/how-we-verify/">How we verify</Link></div>
        <ol className="rows dark-rows" data-reveal>{B.values.map(([h, t], i) => <li key={h}><span className="row-n">{String(i + 1).padStart(2, "0")}</span><div><h3 className="t-h3">{h}</h3><p className="t-body">{t}</p></div></li>)}</ol>
      </div></section>

      <section className="sec cream"><div className="wrap today">
        <div className="today-ph zoom unveil" data-reveal><Photo src={PHOTOS.g37Rock} pos="50% 60%" alt="The G37 and the 350Z parked together outside the apartments" sizes="(max-width: 860px) 100vw, 45vw" /></div>
        <div className="today-tx" data-reveal>
          <Eyebrow>Today</Eyebrow>
          <h2 className="t-display split" data-reveal><Split>A small crew, two cars <i>and a camera.</i></Split></h2>
          <p className="t-body lg">Caribou is me and a small crew of friends who wrench, film and drive. The 350Z is becoming a drift car, and the G37 gets driven every day. What we learn on both goes into the Garage Log, ECU Lab and the advice I give.</p>
          <p className="t-body lg">If you want help with your own car, consultations are free. Just email <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <div className="actions"><Link className="btn" to="/consulting/">See consulting</Link><Link className="arrow" to="/garage-log/">Watch the Garage Log</Link></div>
        </div>
      </div></section>
    </>
  );
}

/*
  How we verify. "Verified" is the brand's central word, so this page defines it (a claim needs
  a stated basis: FTC substantiation policy). Keep every line true: it describes how the site
  already labels numbers and cites sources, plus the rules Caribou holds itself to.
*/
const VERIFY = [
  ["Every number says where it came from.", [
    "A figure on this site carries one of three labels. Factory: the manufacturer's published rating, like the 350Z's 300 hp on its build page. Measured: something we recorded ourselves on a dyno or in a datalog. Simulated: an estimate from ECU Lab's engine model.",
    "The three are never blended. A simulated number is never called a result, a gain or a guarantee.",
  ]],
  ["Every article shows its sources.", [
    "Each Journal article lists the sources it relies on at the end, with its publish date at the top. If something can't be traced to a source we name, it doesn't go in the article.",
  ]],
  ["Dyno numbers come with the whole sheet.", [
    "When we publish a dyno result, it will come with the dyno type, the correction factor, the date and conditions, the fuel, the mod list, and a before run from the same day on the same dyno. A peak number on its own proves very little.",
    "We haven't published a dyno sheet yet, so there are no measured power figures on this site.",
  ]],
  ["ECU Lab can't add horsepower.", [
    "ECU Lab's first rule is that nothing adds horsepower. Every part has to change airflow, pressure, temperature or fuel delivery, and the power has to come out of the physics. The code is open on GitHub and checked by automated tests, so anyone can see how a number was produced.",
    "It is a teaching model, not a car. Its numbers are estimates, and it never connects to or writes to a real ECU.",
  ]],
  ["The misses stay in.", [
    "Parts that didn't help and experiments that went wrong stay in the Garage Log. If an article gets something wrong, we fix it and say on the page what changed and when.",
  ]],
  ["Connections get disclosed.", [
    "Caribou has no sponsors. If that changes, or if a part was given to us, or a builder we feature is a friend, we'll say so wherever it's relevant. We never trade stickers, discounts or anything else for a good review.",
  ]],
  ["Car names are used for fitment only.", [
    "Nissan, Infiniti, NISMO and the model names are trademarks of their owners. We use them only to say which cars something applies to. Caribou isn't affiliated with or endorsed by any manufacturer.",
  ]],
];

export function Verify() {
  return (
    <>
      <PageHead crumbs={["How we verify"]} title="How we verify." lead={`${site.brand.mission} This page says exactly what "verified" means here, so you can hold us to it.`} />
      <section className="sec bone"><div className="wrap">
        <ol className="rows" data-reveal>{VERIFY.map(([h, ps], i) => (
          <li key={h}><span className="row-n">{String(i + 1).padStart(2, "0")}</span><div><h2 className="t-h3">{h}</h2>{ps.map((p) => <p key={p} className="t-body">{p}</p>)}</div></li>
        ))}</ol>
        <p className="t-body verify-foot" data-reveal>Spot something on the site that doesn't meet this? Email <a className="link" href={`mailto:${site.email}`}>{site.email}</a> and we'll fix it or explain it.</p>
        <div className="actions" data-reveal><Link className="btn" to="/journal/">Read the Journal</Link><Link className="arrow" to="/ecu-lab/">How ECU Lab works</Link></div>
      </div></section>
    </>
  );
}

/** Privacy policy. Keep this true: update it whenever the site starts collecting something new. */
export function Privacy() {
  return (
    <>
      <PageHead crumbs={["Privacy"]} title="Privacy policy" lead="What this site collects, where it goes and how to have it removed. Last updated 27 December 2026." />
      <section className="sec bone"><div className="wrap"><div className="a-body privacy">
        <h2>The short version</h2>
        <p>This site has no ads and no cookies of its own. It counts visits with GoatCounter, which records which pages are viewed but not who you are. The only personal information it receives is what you choose to type into a form, and that goes to Caribou Tuning's inbox. It is never sold or shared for marketing.</p>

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
          <li><strong>GoatCounter</strong> (goatcounter.com) counts visits. For each page view it records the page, the site you came from, your browser, screen width, language and country (worked out from your IP address). It sets no cookies, stores nothing in your browser and doesn't keep your IP address.</li>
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
      <h1 className="t-hero split-in"><Split>You're subscribed.</Split></h1>
      <p className="t-lead">You'll get new drops, build updates and meet dates. Every email has an unsubscribe link.</p>
      <div className="actions"><a className="btn" href={site.discordUrl} target="_blank" rel="noopener">Join the Discord</a><Link className="arrow" to="/garage-log/">Watch the Garage Log</Link></div>
    </div></section>
  );
}
