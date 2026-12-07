import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { site } from "../config";
import { cart, money } from "../cart";
import Photo from "../components/Photo";
import { PageHead } from "../components/Layout";
import NotFound from "./NotFound";

function Fund() {
  const pct = Math.min(100, Math.round((site.hatsSold / site.hatsGoal) * 100));
  return (
    <div className="fund">
      <div className="row"><span>Build fund: {site.fundFor.toLowerCase()}</span><span>{site.hatsSold} of {site.hatsGoal} hats</span></div>
      <div className="bar"><i style={{ width: pct + "%" }} /></div>
    </div>
  );
}

export function Shop() {
  return (
    <>
      <PageHead crumbs={["Shop"]} tag="Apparel" title="Shop" lead="Small runs, made to order in San Antonio. Every hat sold goes toward the next part on the 350Z." />
      <section className="section"><div className="wrap">
        <div className="grid3">
          {site.products.map((p) => (
            <Link key={p.id} to={`/shop/${p.id}`} className="tile sq">
              <Photo src={p.images[0].src} contain={p.images[0].contain} alt={p.name} />
              <div className="row"><span className="name">{p.name}</span><span>{money(p.price)}</span></div>
              <span className="meta">{p.tag} · {p.subtitle}</span>
            </Link>
          ))}
        </div>
        <p className="t-small" style={{ marginTop: 40, paddingTop: 20, borderTop: "1px solid var(--line)" }}>Drop 002 is in development. Subscribe at the bottom of the page to hear when it's out.</p>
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
    <div className="wrap">
      <nav className="crumbs" style={{ marginTop: 24, marginBottom: 0 }} aria-label="Breadcrumb"><Link to="/">Home</Link><span>/ <Link to="/shop">Shop</Link></span><span>/ {p.name}</span></nav>
      <div className="pdp">
        <div>
          <Photo className="main" src={cur.src} contain={cur.contain} alt={`${p.name}, ${cur.label}`} eager />
          <div className="thumbs">{p.images.map((im, i) => <button key={i} className={i === img ? "on" : ""} onClick={() => setImg(i)} aria-label={`Show ${im.label}`}><Photo src={im.src} contain={im.contain} alt="" /></button>)}</div>
        </div>
        <div className="info">
          <p className="t-label">{p.tag}</p>
          <h1 className="t-title" style={{ marginTop: 8, fontSize: 32 }}>{p.name}</h1>
          <p className="price">{money(p.price)}</p>
          <p className="t-lead">{p.blurb}</p>
          {Object.entries(p.options).map(([k, vals]) => (
            <div key={k} className="field"><span className="t-label">{k}</span>{vals.map((v) => <span key={v} className="chip">{v}</span>)}</div>
          ))}
          <div className="buy">
            <div className="qty"><button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease">−</button><span>{qty}</span><button onClick={() => setQty(Math.min(20, qty + 1))} aria-label="Increase">+</button></div>
            <button className="btn primary" onClick={() => cart.add(p.id, opt, qty)}>Add to cart — {money(p.price * qty)}</button>
          </div>
          <p className="note">Made to order. Ships in about 7–10 business days.</p>
          <table className="dl" style={{ marginTop: 28 }}><tbody>{p.specs.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
          <Fund />
        </div>
      </div>
    </div>
  );
}
