import { Link } from "react-router-dom";
import { PHOTOS, site } from "../config";
import { cart, money } from "../cart";
import Photo from "../components/Photo";
import { NAV } from "../components/Layout";
import { useVideos, fmt } from "./GarageLog";

const THUMB = {
  "/shop": [PHOTOS.hatEngine], "/builds": [PHOTOS.zNight, "40% 65%"], "/garage-log": [PHOTOS.fleet, "30% 50%"],
  "/ecu-lab": [PHOTOS.ecuLab, "25% 70%"], "/meets": [PHOTOS.zDriver], "/story": [PHOTOS.crew],
};

export default function Home() {
  const hat = site.products[0];
  const vids = useVideos();
  const opt = Object.fromEntries(Object.entries(hat.options).map(([k, v]) => [k, v[0]]));
  return (
    <>
      <section className="wrap intro">
        <div>
          <p className="t-label">San Antonio, Texas</p>
          <h1 className="t-title" style={{ marginTop: 10 }}>Nissan VQ tuning, builds and apparel.</h1>
          <p className="t-lead">Caribou Tuning is two cars, a four-person crew and a free ECU tuning simulator. Built by enthusiasts, for enthusiasts.</p>
          <div className="actions"><Link className="btn primary" to="/shop/rope-hat">Shop Drop 001</Link><Link className="more" to="/builds">See the builds</Link></div>
        </div>
        <Photo src={PHOTOS.hero} pos="40% 72%" alt="The Caribou Tuning 350Z at sunset" eager />
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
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
