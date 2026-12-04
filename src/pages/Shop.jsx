import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PHOTOS, site } from "../config";
import { cart, money } from "../cart";
import Photo from "../components/Photo";
import { PageHead } from "../components/Layout";
import NotFound from "./NotFound";

function Fund() {
  const pct = Math.min(100, Math.round((site.hatsSold / site.hatsGoal) * 100));
  return (
    <div className="fund">
      <div className="row" style={{ justifyContent: "space-between" }}><span className="lab">Build fund · {site.fundFor}</span><span className="lab">{site.hatsSold}/{site.hatsGoal} hats</span></div>
      <div className="bar"><i style={{ width: pct + "%" }} /></div>
    </div>
  );
}

export function Shop() {
  return (
    <>
      <PageHead crumb="Shop" kick="Apparel" title="Shop" img={PHOTOS.hatSpoiler} pos="50% 35%" lead="Small runs, made to order in San Antonio. Every hat funds the next part on the 350Z." />
      <section className="sec light"><div className="wrap">
        <div className="pgrid">
          {site.products.map((p) => (
            <Link key={p.id} to={`/shop/${p.id}`} className="pcard">
              <Photo src={p.images[0].src} contain={p.images[0].contain} alt={p.name} />
              <div className="info"><b>{p.name}</b><span>{money(p.price)}</span></div>
              <span className="lab" style={{ marginTop: 6 }}>{p.tag} · {p.subtitle}</span>
            </Link>
          ))}
          <div className="pcard soon"><span className="kick">Drop 002</span><p className="h3" style={{ margin: "14px 0 8px" }}>In the works</p><p className="muted" style={{ margin: 0 }}>Join the list on the home page to hear first.</p></div>
        </div>
        <div style={{ maxWidth: 520, marginTop: 40 }}><Fund /></div>
      </div></section>
    </>
  );
}

export function Product() {
  const { productId } = useParams();
  const p = site.products.find((x) => x.id === productId);
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  if (!p) return <NotFound />;
  const opt = Object.fromEntries(Object.entries(p.options).map(([k, v]) => [k, v[0]]));
  const cur = p.images[img];
  return (
    <section className="sec light" style={{ paddingTop: 28 }}><div className="wrap">
      <div className="crumb" style={{ color: "var(--ink2)" }}><Link to="/">Home</Link><span>/</span><Link to="/shop">Shop</Link><span>/</span>{p.name}</div>
      <div className="pdp">
        <div>
          <Photo className="main" src={cur.src} contain={cur.contain} alt={`${p.name} — ${cur.label}`} eager />
          <div className="thumbs">{p.images.map((im, i) => <button key={i} className={i === img ? "on" : ""} onClick={() => setImg(i)} aria-label={im.label}><Photo src={im.src} contain={im.contain} alt="" /></button>)}</div>
        </div>
        <div>
          <div className="kick">{p.tag}</div>
          <h1 className="h2" style={{ marginTop: 12 }}>{p.name}</h1>
          <div className="price">{money(p.price)}<small>USD</small></div>
          <p className="muted">{p.blurb}</p>
          {Object.entries(p.options).map(([k, vals]) => (
            <div key={k} style={{ marginTop: 20 }}><div className="lab" style={{ marginBottom: 8 }}>{k}</div><div className="row">{vals.map((v) => <span key={v} className="opt">{v}</span>)}</div></div>
          ))}
          <div className="row" style={{ marginTop: 24 }}>
            <div className="qty"><button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Less">−</button><span>{qty}</span><button onClick={() => setQty(Math.min(20, qty + 1))} aria-label="More">+</button></div>
            <button className="btn red" style={{ flex: 1 }} onClick={() => cart.add(p.id, opt, qty)}>Add to cart · {money(p.price * qty)}</button>
          </div>
          <ul className="facts">{p.specs.map(([k, v]) => <li key={k}><span>{k}</span><span>{v}</span></li>)}</ul>
          <Fund />
        </div>
      </div>
    </div></section>
  );
}
