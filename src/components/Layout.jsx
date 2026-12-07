import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { cart, useCart, money } from "../cart";
import { site } from "../config";
import Photo from "./Photo";
import Join from "./Join";
import { Tag } from "./Brand";
import { ARTICLES } from "../journal";

export const NAV = [
  ["/consulting", "Consulting", "Tuning and performance advice, one on one"],
  ["/shop", "Shop", "Drop 001, the Caribou rope hat"],
  ["/builds", "Builds", "The 350Z project and the G37 daily"],
  ["/garage-log", "Garage Log", "Every video, newest first"],
  ["/ecu-lab", "ECU Lab", "Free engine-tuning simulator"],
  ["/meets", "Meets", "Where to find the cars"],
  ["/story", "Story", "Why Caribou, and the mission"],
].map((n) => (n[0] === "/meets" && ARTICLES.length > 0 ? ["/journal", "Journal", "Articles on tuning and the cars"] : n));
// Once the first article is published, Journal takes Meets' place in the menus (Meets stays in the footer).

function Drawer() {
  const { lines, open } = useCart();
  const { sub } = cart.totals();
  useEffect(() => { const k = (e) => e.key === "Escape" && cart.close(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  const first = lines[0] && cart.product(lines[0].id);
  return (
    <>
      <div className={`scrim${open ? " on" : ""}`} onClick={cart.close} />
      <aside className={`drawer${open ? " on" : ""}`} aria-hidden={!open} aria-label="Cart">
        <header><span className="t-h3">Cart</span><button className="close" onClick={cart.close}>Close</button></header>
        <div className="items">
          {lines.length === 0 ? (
            <div style={{ padding: "32px 0" }}><p className="t-muted">Your cart is empty.</p><p style={{ marginTop: 16 }}><Link className="more" to="/shop" onClick={cart.close}>Go to the shop</Link></p></div>
          ) : lines.map((l, i) => {
            const p = cart.product(l.id);
            return (
              <div className="item" key={i}>
                <Photo src={p.images[0].src} contain={p.images[0].contain} alt={p.name} />
                <div>
                  <div style={{ fontWeight: 600 }}>{p.name}</div>
                  <div className="t-small">{Object.values(l.opt).join(" · ")}</div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <div className="qty"><button onClick={() => cart.setQty(i, l.qty - 1)} aria-label="Decrease">−</button><span>{l.qty}</span><button onClick={() => cart.setQty(i, l.qty + 1)} aria-label="Increase">+</button></div>
                    <button className="rm" onClick={() => cart.remove(i)}>Remove</button>
                  </div>
                </div>
                <div>{money(p.price * l.qty)}</div>
              </div>
            );
          })}
        </div>
        {lines.length > 0 && (
          <footer>
            <div className="sum"><span>Subtotal</span><span>{money(sub)}</span></div>
            <div className="sum"><span>Shipping and tax</span><span>Calculated at checkout</span></div>
            <div className="sum total"><span>Total</span><span>{money(sub)}</span></div>
            <a className="btn primary full" href={first.checkoutUrl} target="_blank" rel="noopener">Check out</a>
            <p className="note">Checkout opens our maker's secure order page (Stitch Monkeys, San Antonio). Choose the same quantity there to complete your order.</p>
          </footer>
        )}
      </aside>
    </>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useCart();
  const { count } = cart.totals();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <header className="head">
        <div className="wrap bar">
          <Link to="/" className="mark" aria-label="Caribou Tuning, home"><img src="/crest.svg" alt="" width="48" height="51" /><span>TUNING</span></Link>
          <nav className="nav" aria-label="Main">{NAV.map(([to, name]) => <NavLink key={to} to={to}>{name}</NavLink>)}</nav>
          <button className="cartbtn" onClick={cart.open}>Cart{count > 0 ? <> (<b>{count}</b>)</> : ""}</button>
        </div>
        <nav className="subnav" aria-label="Sections">{NAV.map(([to, name]) => <NavLink key={to} to={to}>{name}</NavLink>)}</nav>
      </header>
      <main><Outlet /></main>
      <footer className="foot">
        <div className="wrap">
          <div className="cols">
            <div className="foot-brand">
              <img src="/crest.svg" alt="Caribou Tuning" width="88" height="94" loading="lazy" />
              <h4>Newsletter</h4>
              <p className="t-small" style={{ maxWidth: 380 }}>New drops, build updates and meet dates. A few emails a month at most.</p>
              <Join source="footer" />
            </div>
            <div><h4>Site</h4><ul><li><Link to="/">Home</Link></li>{NAV.slice(0, 3).map(([to, n]) => <li key={to}><Link to={to}>{n}</Link></li>)}</ul></div>
            <div><h4>More</h4><ul>{NAV.slice(3).map(([to, n]) => <li key={to}><Link to={to}>{n}</Link></li>)}{!NAV.some((n) => n[0] === "/meets") && <li><Link to="/meets">Meets</Link></li>}</ul></div>
            <div><h4>Follow</h4><ul>{site.socials.map((s) => <li key={s.name}><a href={s.url} target={s.url.startsWith("mailto") ? undefined : "_blank"} rel="noopener">{s.name}</a></li>)}</ul></div>
          </div>
          <p className="wordmark" aria-hidden="true">CARIBOU</p>
          <div className="legal"><span>© {new Date().getFullYear()} Caribou Tuning · {site.location} · {site.brand.tagline.join(" ")}</span><a href={`mailto:${site.email}`}>{site.email}</a></div>
        </div>
      </footer>
      <Drawer />
    </>
  );
}

export function PageHead({ crumbs = [], tag, title, lead, children }) {
  return (
    <header className="pagehead">
      <div className="wrap">
        {crumbs.length > 0 && <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link>{crumbs.map((c, i) => <span key={i}>/ {c}</span>)}</nav>}
        <div className="row">
          <div>{tag && <Tag>{tag}</Tag>}<h1 className="t-display">{title}</h1>{lead && <p className="t-lead">{lead}</p>}</div>
          {children}
        </div>
      </div>
    </header>
  );
}
