import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { cart, useCart, money } from "../cart";
import { site } from "../config";
import Photo from "./Photo";

export const NAV = [
  ["/shop", "Shop", "Hats & merch"],
  ["/builds", "Builds", "350Z · G37"],
  ["/garage-log", "Garage Log", "Videos"],
  ["/ecu-lab", "ECU Lab", "Tuning tool"],
  ["/meets", "Meets", "Events"],
  ["/story", "Story", "Who we are"],
];

const Bag = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>);
const Burger = ({ open }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>);

function Drawer() {
  const { lines, open } = useCart();
  const { sub } = cart.totals();
  useEffect(() => {
    const k = (e) => e.key === "Escape" && cart.close();
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);
  const first = lines[0] && cart.product(lines[0].id);
  return (
    <>
      <div className={`ct-scrim${open ? " on" : ""}`} onClick={cart.close} />
      <aside className={`ct-drawer${open ? " on" : ""}`} aria-hidden={!open} aria-label="Cart">
        <header><span className="ct-label">Cart</span><button className="ct-icon" onClick={cart.close} aria-label="Close cart"><Burger open /></button></header>
        <div className="items">
          {lines.length === 0 ? (
            <div style={{ padding: "40px 0" }}><p className="ct-muted">Your cart is empty.</p><Link className="ct-btn sm ct-arrow" to="/shop" onClick={cart.close}>Shop</Link></div>
          ) : lines.map((l, i) => {
            const p = cart.product(l.id);
            return (
              <div className="ct-item" key={i}>
                <Photo src={p.images[0].src} contain={p.images[0].contain} alt={p.name} />
                <div><b>{p.name}</b><small>{Object.values(l.opt).join(" · ")}</small>
                  <div className="ct-row" style={{ marginTop: 8 }}>
                    <div className="ct-qty" style={{ height: 34 }}><button onClick={() => cart.setQty(i, l.qty - 1)} aria-label="Less">−</button><span>{l.qty}</span><button onClick={() => cart.setQty(i, l.qty + 1)} aria-label="More">+</button></div>
                    <button className="ct-rm" onClick={() => cart.remove(i)}>Remove</button>
                  </div>
                </div>
                <span className="ct-mono">{money(p.price * l.qty)}</span>
              </div>
            );
          })}
        </div>
        {lines.length > 0 && (
          <footer>
            <div className="ct-sum"><span>Subtotal</span><span className="ct-mono">{money(sub)}</span></div>
            <div className="ct-sum"><span>Shipping & tax</span><span>At checkout</span></div>
            <div className="ct-sum total"><span>Total before shipping</span><span className="ct-mono">{money(sub)}</span></div>
            <a className="ct-btn red block ct-arrow" href={first.checkoutUrl} target="_blank" rel="noopener">Checkout</a>
            <p className="ct-note">Checkout opens our maker's secure order page (Stitch Monkeys, San Antonio). Pick the same size and quantity there to finish your order.</p>
          </footer>
        )}
      </aside>
    </>
  );
}

export default function Layout() {
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();
  const { count } = cart.totals();
  useCart();
  useEffect(() => { setMenu(false); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => { document.body.style.overflow = menu ? "hidden" : ""; }, [menu]);
  return (
    <>
      <nav className="ct-nav">
        <div className="ct-wrap">
          <Link to="/" className="ct-logo" aria-label="Caribou Tuning home">CARIBOU<b>.</b></Link>
          <div className="ct-links">{NAV.map(([to, name]) => <NavLink key={to} to={to}>{name}</NavLink>)}</div>
          <div className="ct-navright">
            <button className="ct-icon" onClick={cart.open} aria-label={`Cart, ${count} items`}><Bag />{count > 0 && <span className="ct-badge">{count}</span>}</button>
            <button className="ct-icon ct-burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}><Burger open={menu} /></button>
          </div>
        </div>
      </nav>
      <div className={`ct-menu${menu ? " open" : ""}`}>
        <NavLink to="/" end>Home <small>Start</small></NavLink>
        {NAV.map(([to, name, sub]) => <NavLink key={to} to={to}>{name} <small>{sub}</small></NavLink>)}
      </div>
      <main><Outlet /></main>
      <footer className="ct-foot">
        <div className="ct-wrap">
          <div className="cols">
            <div><Link to="/" className="ct-logo">CARIBOU<b>.</b></Link><p className="ct-muted" style={{ fontSize: 14.5, maxWidth: 320 }}>VQ tuning and apparel out of {site.location}. Built by enthusiasts, for enthusiasts.</p></div>
            <div><h4 className="ct-label">Site</h4>{NAV.slice(0, 3).map(([to, n]) => <Link key={to} to={to}>{n}</Link>)}</div>
            <div><h4 className="ct-label">More</h4>{NAV.slice(3).map(([to, n]) => <Link key={to} to={to}>{n}</Link>)}</div>
            <div><h4 className="ct-label">Follow</h4>{site.socials.map((s) => <a key={s.name} href={s.url} target="_blank" rel="noopener">{s.name}</a>)}</div>
          </div>
          <div className="bottom"><span className="ct-label">© {new Date().getFullYear()} Caribou Tuning</span><span className="ct-label">{site.location}</span></div>
        </div>
      </footer>
      <Drawer />
    </>
  );
}

export function PageHead({ crumb, label, title, lead, children }) {
  return (
    <header className="ct-pagehead">
      <div className="ct-wrap">
        {crumb && <div className="ct-crumb ct-label"><Link to="/">Home</Link><span>/</span>{crumb}</div>}
        <div className="row">
          <div>{label && <div className="ct-label red" style={{ marginBottom: 10 }}>{label}</div>}{title && <h1 className="ct-display">{title}</h1>}{lead && <p className="ct-lead">{lead}</p>}</div>
          {children}
        </div>
      </div>
    </header>
  );
}
