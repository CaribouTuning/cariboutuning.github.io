import { Link } from "react-router-dom";
import { PHOTOS, site } from "../config";
import { cart, money } from "../cart";
import Photo from "../components/Photo";
import Join from "../components/Join";
import { useVideos, fmt } from "./GarageLog";

const LANES = [
  { to: "/shop", name: "Shop", txt: "Drop 001 — the Caribou rope hat.", img: PHOTOS.hatEngine },
  { to: "/builds", name: "Builds", txt: "The 350Z drift project and the G37 daily.", img: PHOTOS.zNight, pos: "40% 65%" },
  { to: "/garage-log", name: "Garage Log", txt: "Every video from the shop and the lot.", img: PHOTOS.fleet, pos: "30% 50%" },
  { to: "/ecu-lab", name: "ECU Lab", txt: "Our free tuning simulator.", img: PHOTOS.ecuLab, pos: "20% 60%" },
  { to: "/meets", name: "Meets", txt: "Where to find the cars and the crew.", img: PHOTOS.zDriver, pos: "60% 50%" },
  { to: "/story", name: "Story", txt: "Four guys, two VQs, one brand.", img: PHOTOS.crew },
];

export default function Home() {
  const hat = site.products[0];
  const vids = useVideos();
  const pct = Math.min(100, Math.round((site.hatsSold / site.hatsGoal) * 100));
  return (
    <>
      <section className="hero">
        <Photo src={PHOTOS.hero} alt="Caribou Tuning 350Z at sunset" pos="40% 70%" eager />
        <div className="stripes" aria-hidden="true"><i /><i /><i /></div>
        <div className="wrap">
          <div className="kick">San Antonio, TX · Nissan VQ</div>
          <h1 className="disp" style={{ marginTop: 16 }}>Built by <em>enthusiasts.</em></h1>
          <p className="lead">Tuning, builds and apparel for the VQ. Two cars, one crew, and a free ECU simulator — start wherever you want.</p>
          <div className="row">
            <Link to="/shop/rope-hat" className="btn red arr">Shop Drop 001</Link>
            <Link to="/builds" className="btn arr">See the builds</Link>
          </div>
          <div className="meta">
            <div><span className="lab">Builds</span><b>350Z · G37</b></div>
            <div><span className="lab">Drop</span><b>001 · Rope hat</b></div>
            <div><span className="lab">Tool</span><b>ECU Lab</b></div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head"><div><div className="kick">Pick a lane</div><h2 className="h2">Go anywhere</h2></div></div>
          <nav className="lanes" aria-label="Sections">
            {LANES.map((d, i) => (
              <Link key={d.to} to={d.to} className="lane">
                <Photo src={d.img} pos={d.pos} alt="" />
                <span className="n">0{i + 1}</span><span className="go" aria-hidden="true">→</span>
                <div className="name">{d.name}</div>
                <p>{d.txt}</p>
              </Link>
            ))}
          </nav>
          <p className="lab swipe">Swipe →</p>
        </div>
      </section>

      <section className="sec light">
        <div className="wrap drop">
          <div>
            <div className="shot"><span className="tag">{hat.tag}</span><Photo src={hat.images[0].src} contain alt={hat.name} /></div>
            <div className="mini">{hat.images.slice(1).map((im) => <Photo key={im.src} src={im.src} alt={im.label} />)}</div>
          </div>
          <div>
            <div className="kick">Now available</div>
            <h2 className="h2" style={{ marginTop: 12 }}>{hat.name}</h2>
            <div className="price">{money(hat.price)}<small>USD</small></div>
            <p className="muted" style={{ margin: "10px 0 0" }}>{hat.blurb}</p>
            <ul className="facts">{hat.specs.slice(0, 4).map(([k, v]) => <li key={k}><span>{k}</span><span>{v}</span></li>)}</ul>
            <div className="row" style={{ marginTop: 26 }}>
              <button className="btn red arr" onClick={() => cart.add(hat.id, Object.fromEntries(Object.entries(hat.options).map(([k, v]) => [k, v[0]])), 1)}>Add to cart</button>
              <Link className="btn ink" to={`/shop/${hat.id}`}>Details</Link>
            </div>
            <div className="fund">
              <div className="row" style={{ justifyContent: "space-between" }}><span className="lab">Build fund · {site.fundFor}</span><span className="lab">{site.hatsSold}/{site.hatsGoal} hats</span></div>
              <div className="bar"><i style={{ width: pct + "%" }} /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingBottom: 0 }}>
        <div className="wrap sec-head"><div><div className="kick">The cars</div><h2 className="h2">Builds</h2></div><Link className="btn sm arr" to="/builds">All builds</Link></div>
        <div className="builds">
          {site.builds.map((b) => (
            <Link key={b.id} to={`/builds/${b.id}`} className="build">
              <Photo src={b.img} pos={b.pos} alt={b.car} />
              <span className={`status${b.status === "Daily" ? " ok" : ""}`}><i />{b.role}</span>
              <div className="big">{b.name}</div>
              <p>{b.car} · {b.specs.find((s) => s[0] === "Engine")?.[1]}</p>
              <div className="chips">{b.mods.map(([, v]) => <span key={v} className="chip">{v}</span>)}</div>
            </Link>
          ))}
        </div>
      </section>

      {vids && vids.length > 0 && (
        <section className="sec">
          <div className="wrap">
            <div className="sec-head"><div><div className="kick">Garage Log</div><h2 className="h2">Latest videos</h2></div><Link className="btn sm arr" to="/garage-log">All videos</Link></div>
            <div className="rail">
              {vids.slice(0, 8).map((v) => (
                <Link key={v.id} to={`/garage-log/${v.id}`} className="vid"><Photo src={v.thumb} alt="" /><span className="lab">{fmt(v.published)}</span><b>{v.title}</b></Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sec" style={{ background: "var(--bg2)", borderTop: "1px solid var(--line)" }}>
        <div className="wrap ecu">
          <div>
            <div className="kick">Free tool</div>
            <h2 className="h2" style={{ marginTop: 12 }}>ECU Lab</h2>
            <p className="lead">An engine-management simulator that runs in your browser. Pick an engine — the VQ35DE is in there — tune the maps, then pull it on the dyno.</p>
            <div className="specs3"><div><span className="lab">Price</span><b>Free</b></div><div><span className="lab">Install</span><b>None</b></div><div><span className="lab">Modes</span><b>Career · Sandbox</b></div></div>
            <div className="row" style={{ marginTop: 26 }}><Link className="btn red arr" to="/ecu-lab">Open ECU Lab</Link></div>
          </div>
          <div className="screen"><div className="bar"><i /><i /><i /></div><Photo src={PHOTOS.ecuLab} alt="ECU Lab volumetric efficiency table for a Nissan VQ35DE" /></div>
        </div>
      </section>

      <section className="band sec">
        <div className="wrap grid2">
          <div>
            <div className="kick">Stay in the loop</div>
            <h2 className="h2" style={{ marginTop: 12 }}>Get drops & meet dates first</h2>
            <Join source="home" />
          </div>
          <div className="socials">
            {site.socials.map((s) => (
              <a key={s.name} className="social" href={s.url} target={s.url.startsWith("mailto") ? undefined : "_blank"} rel="noopener"><b>{s.name}</b><span>{s.handle}</span></a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
