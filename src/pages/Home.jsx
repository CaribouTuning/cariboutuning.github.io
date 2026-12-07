import { Link } from "react-router-dom";
import { PHOTOS, site } from "../config";
import { cart, money } from "../cart";
import Photo from "../components/Photo";
import { NAV } from "../components/Layout";
import { useVideos, fmt } from "./GarageLog";
import { consultMail } from "./Other";

const THUMB = {
  "/shop": [PHOTOS.hatEngine], "/builds": [PHOTOS.zNight, "40% 65%"], "/garage-log": [PHOTOS.fleet, "30% 50%"],
  "/ecu-lab": [PHOTOS.ecuLab, "25% 70%"], "/meets": [PHOTOS.zDriver], "/story": [PHOTOS.zField, "50% 66%"], "/consulting": [PHOTOS.ecuDyno, "50% 50%"],
};

export default function Home() {
  const hat = site.products[0];
  const vids = useVideos();
  const opt = Object.fromEntries(Object.entries(hat.options).map(([k, v]) => [k, v[0]]));
  const B = site.brand;
  return (
    <>
      <section className="wrap intro story-first">
        <Photo src={PHOTOS.zField} pos="50% 66%" alt="The Caribou 350Z, mismatched panels and all, on a dirt lot in Texas" eager />
        <div>
          <p className="t-label">{B.est}</p>
          <h1 className="t-title hero-line" style={{ marginTop: 12 }}>{B.tagline[0]}<br />{B.tagline[1]}</h1>
          <p className="t-lead">{B.intro}</p>
          <div className="mission"><span className="t-label">Our mission</span><p>{B.mission}</p></div>
          <div className="actions"><Link className="btn primary" to="/story">Read our story</Link><Link className="more" to="/consulting">Tuning consultation</Link></div>
        </div>
      </section>

      <section className="section why">
        <div className="wrap cols2">
          <div>
            <p className="t-label">Why “Caribou”</p>
            <h2 className="t-title" style={{ marginTop: 10, fontSize: 32 }}>{B.nameTitle}</h2>
          </div>
          <div className="prose">
            {B.nameStory.map((p, i) => <p key={i}>{p}</p>)}
            <p className="sig">— {B.nameBy}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <ul className="values">{B.values.map(([h, t]) => <li key={h}><h3 className="t-h3">{h}</h3><p className="t-muted">{t}</p></li>)}</ul>
          <p className="oneofus">{B.oneOfUs}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap cols2">
          <div>
            <p className="t-label">Consulting</p>
            <h2 className="t-title" style={{ marginTop: 10, fontSize: 32 }}>Talk it through before you spend the money.</h2>
            <div className="actions" style={{ marginTop: 24 }}><a className="btn primary" href={consultMail}>Ask about a consultation</a><Link className="more" to="/consulting">How it works</Link></div>
          </div>
          <ul className="svc">{site.services.map(([n, d]) => <li key={n}><h3 className="t-h3">{n}</h3><p className="t-muted">{d}</p></li>)}</ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="t-label" style={{ marginBottom: 12 }}>Explore</h2>
          <ul className="index">
            {NAV.map(([to, name, desc]) => (
              <li key={to}><Link to={to}><span className="name">{name}</span><span className="desc">{desc}</span><Photo src={THUMB[to][0]} pos={THUMB[to][1]} alt="" /><span className="go" aria-hidden="true">→</span></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap feature">
          <Link to={`/shop/${hat.id}`}><Photo src={hat.images[0].src} contain alt={hat.name} /></Link>
          <div>
            <p className="t-label">Latest drop · {hat.tag}</p>
            <h2 className="t-title" style={{ marginTop: 10, fontSize: 32 }}>{hat.name}</h2>
            <p className="price">{money(hat.price)}</p>
            <p className="t-lead">{hat.blurb}</p>
            <div className="actions" style={{ marginTop: 24 }}><button className="btn primary" onClick={() => cart.add(hat.id, opt, 1)}>Add to cart</button><Link className="more" to={`/shop/${hat.id}`}>Details</Link></div>
          </div>
        </div>
      </section>

      {vids && vids.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head"><h2 className="t-h2">Latest videos</h2><Link className="more" to="/garage-log">All videos</Link></div>
            <div className="grid3 latest">
              {vids.slice(0, 3).map((v) => (
                <Link key={v.id} to={`/garage-log/${v.id}`} className="tile"><Photo src={v.thumb} alt="" /><span className="name">{v.title}</span><span className="meta">{fmt(v.published)}</span></Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
