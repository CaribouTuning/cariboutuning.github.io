import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { site } from "../config";
import { cart, money } from "../cart";
import Photo from "../components/Photo";
import NotFound from "./NotFound";
import Join from "../components/Join";
import { Eyebrow, Plate } from "../components/Brand";
import Split from "../components/Split";

function Fund() {
  const pct = Math.min(100, Math.round((site.hatsSold / site.hatsGoal) * 100));
  return (
    <div className="fund">
      <div className="fund-row"><span>Build fund: {site.fundFor}</span><span>{site.hatsSold} of {site.hatsGoal} hats</span></div>
      <div className="fund-bar"><i style={{ width: pct + "%" }} /></div>
    </div>
  );
}

export function Shop() {
  return (
    <div className="bone-page">
      <header className="pagehead">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>Shop</span></nav>
          <div className="ph-row"><div><h1 className="t-hero split-in"><Split>Shop.</Split></h1><p className="t-lead">Small runs of Caribou gear. Every sale goes toward the next part on the 350Z.</p></div></div>
        </div>
      </header>
      {site.products.map((p) => (
        <section key={p.id} className="sec bone tight-top"><div className="wrap feature">
          <Link to={`/shop/${p.id}/`} className="feature-main" data-reveal><Photo src={p.images[0].src} contain alt={p.name} eager sizes="(max-width: 860px) 100vw, 55vw" /></Link>
          <div className="feature-tx" data-reveal>
            <Eyebrow>{p.tag}</Eyebrow>
            <h2 className="t-display split" data-reveal><Split>{p.name}</Split></h2>
            {p.status === "live" ? <p className="goods-price">{money(p.price)}</p> : <p className="goods-price soon">Sold out</p>}
            <p className="t-body">{p.subtitle}</p>
            {p.status !== "live" && <p className="t-body">Drop 001 is sold out. Subscribe and you'll hear first when the next run drops.</p>}
            <div className="actions"><Link className="btn" to={`/shop/${p.id}/`}>View the hat</Link></div>
            <div className="feature-pair">{p.images.slice(1, 3).map((im) => <Link key={im.src} to={`/shop/${p.id}/`} className="zoom"><Photo src={im.src} alt={`${p.name}, ${im.label}`} sizes="(max-width: 860px) 50vw, 20vw" /></Link>)}</div>
          </div>
        </div></section>
      ))}
      <section className="sec ink-strip"><div className="wrap"><p className="t-serif strip-line">Stickers and new drops <i>are on the way.</i> Subscribe below to hear first.</p></div></section>
    </div>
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
    <div className="bone-page">
      <div className="wrap pdp">
        <div className="pdp-media">
          <Photo className="pdp-main" src={cur.src} contain={cur.contain} alt={`${p.name}, ${cur.label}`} eager sizes="(max-width: 860px) 100vw, 58vw" />
          <div className="thumbs">{p.images.map((im, i) => <button key={i} className={i === img ? "on" : ""} onClick={() => setImg(i)} aria-label={`Show ${im.label}`}><Photo src={im.src} contain={im.contain} alt="" sizes="120px" /></button>)}</div>
        </div>
        <div className="pdp-info">
          <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span><Link to="/shop/">Shop</Link></span><span>{p.name}</span></nav>
          <Eyebrow>{p.tag}</Eyebrow>
          <h1 className="t-display split-in"><Split>{p.name}</Split></h1>
          <p className={`goods-price${p.status === "live" ? "" : " soon"}`}>{p.status === "live" ? money(p.price) : "Sold out"}</p>
          <p className="t-body lg">{p.blurb}</p>
          {Object.entries(p.options).map(([k, vals]) => (
            <div key={k} className="field"><span className="f-k">{k}</span>{vals.map((v) => <span key={v} className="chip">{v}</span>)}</div>
          ))}
          {p.status === "live" ? (
            <>
              <div className="buy">
                <div className="qty"><button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease">−</button><span>{qty}</span><button onClick={() => setQty(Math.min(20, qty + 1))} aria-label="Increase">+</button></div>
                <button className="btn grow" onClick={() => cart.add(p.id, opt, qty)}>Add to cart · {money(p.price * qty)}</button>
              </div>
              <p className="note">Made to order. Ships in about 7–10 business days.</p>
              <Plate rows={p.specs} />
              <Fund />
            </>
          ) : (
            <>
              <div className="paused">
                <p className="t-body"><b>Sold out.</b> Subscribe and you'll get one email the day the next run drops.</p>
                <Join source="hat-waitlist" cta="Notify me" />
              </div>
              <Plate rows={p.specs} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
