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
    <div className="ct-box">
      <div className="ct-row" style={{ justifyContent: "space-between" }}><span className="ct-label">Build fund · {site.fundFor}</span><span className="ct-label">{site.hatsSold}/{site.hatsGoal}</span></div>
      <div className="ct-meter"><i style={{ width: pct + "%" }} /></div>
      <span className="ct-fine">Hats sold toward the next part.</span>
    </div>
  );
}

export function Shop() {
  return (
    <>
      <PageHead crumb="Shop" label="Apparel" title="Shop" lead="Small runs, made to order in San Antonio. Every hat funds the next part on the 350Z." />
      <section className="ct-section"><div className="ct-wrap">
        <div className="ct-pgrid">
          {site.products.map((p) => (
            <Link key={p.id} to={`/shop/${p.id}`} className="ct-pcard">
              <Photo src={p.images[0].src} contain={p.images[0].contain} alt={p.name} />
              <div className="info"><b>{p.name}</b><span className="ct-mono">{money(p.price)}</span><span className="ct-label">{p.tag} · {p.subtitle}</span></div>
            </Link>
          ))}
          <div className="ct-pcard empty"><span className="ct-label">Drop 002</span><p className="ct-muted" style={{ margin: "8px 0 0" }}>Next drop is in the works. Join the list on the home page to hear first.</p></div>
        </div>
        <div style={{ maxWidth: 520 }}><Fund /></div>
      </div></section>
    </>
  );
}

export function Product() {
  const { productId } = useParams();
  const p = site.products.find((x) => x.id === productId);
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const opts = p ? Object.fromEntries(Object.entries(p.options).map(([k, v]) => [k, v[0]])) : {};
  const [opt, setOpt] = useState(opts);
  if (!p) return <NotFound />;
  const cur = p.images[img];
  return (
    <>
      <div className="ct-wrap" style={{ paddingTop: 20 }}><div className="ct-crumb ct-label"><Link to="/">Home</Link><span>/</span><Link to="/shop">Shop</Link><span>/</span>{p.name}</div></div>
      <section className="ct-split">
        <div>
          <Photo className="ct-main" src={cur.src} contain={cur.contain} alt={`${p.name} — ${cur.label}`} eager />
          <div className="ct-thumbs">
            {p.images.map((im, i) => (
              <button key={i} className={i === img ? "on" : ""} onClick={() => setImg(i)} aria-label={im.label}><Photo src={im.src} contain={im.contain} alt="" /></button>
            ))}
          </div>
        </div>
        <div>
          <span className="ct-label red">{p.tag}</span>
          <h1 className="ct-title" style={{ marginTop: 8 }}>{p.name}</h1>
          <div className="ct-price">{money(p.price)}</div>
          <span className="ct-label">{p.subtitle}</span>
          <p className="ct-muted" style={{ marginTop: 18 }}>{p.blurb}</p>
          {Object.entries(p.options).map(([k, vals]) => (
            <div key={k} style={{ marginTop: 18 }}>
              <div className="ct-label" style={{ marginBottom: 8 }}>{k}</div>
              <div className="ct-row">{vals.map((v) => <button key={v} className={`ct-btn sm${opt[k] === v ? " red" : ""}`} onClick={() => setOpt({ ...opt, [k]: v })}>{v}</button>)}</div>
            </div>
          ))}
          <div className="ct-row" style={{ marginTop: 22 }}>
            <div className="ct-qty"><button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Less">−</button><span>{qty}</span><button onClick={() => setQty(Math.min(20, qty + 1))} aria-label="More">+</button></div>
            <button className="ct-btn red" style={{ flex: 1 }} onClick={() => cart.add(p.id, opt, qty)}>Add to cart · {money(p.price * qty)}</button>
          </div>
          <table className="ct-spec"><tbody>{p.specs.map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
          <Fund />
        </div>
      </section>
    </>
  );
}
