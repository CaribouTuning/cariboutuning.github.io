import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { cart, useCart, money } from "../cart";
import { site } from "../config";
import Photo from "./Photo";

export const NAV = [
  ["/shop", "Shop", "Drop 001"],
  ["/builds", "Builds", "350Z · G37"],
  ["/garage-log", "Garage Log", "Videos"],
  ["/ecu-lab", "ECU Lab", "Free tool"],
  ["/meets", "Meets", "Events"],
  ["/story", "Story", "The crew"],
];
const TICK = ["Drop 001 — Caribou rope hat — $35", "Made to order in San Antonio, TX", "Every hat funds the next part on the 350Z", "Watch the Garage Log on YouTube", "Free ECU Lab tuning simulator"];

const Bag = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>);
const Burger = ({ open }) => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}</svg>);
export const Logo = () => <><b>CARIBOU</b><i>TUNING</i></>;

function Drawer() {
  const { lines, open } = useCart();
  const { sub } = cart.totals();
  useEffect(() => { const k = (e) => e.key === "Escape" && cart.close(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  const first = lines[0] && cart.product(lines[0].id);
  return (
    <>
      <div className={`scrim${open ? " on" : ""}`} onClick={cart.close} />
      <aside className={`drawer${open ? " on" : ""}`} aria-hidden={!open} aria-label="Cart">
        <header><b>Your cart</b><button className="icon" onClick={cart.close} aria-label="Close cart"><Burger open /></button></header>
        <div className="items">
          {lines.length === 0 ? (
            <div style={{ padding: "40px 0" }}><p>Nothing in here yet.</p><Link className="btn ink sm arr" to="/shop" onClick={cart.close}>Shop the drop</Link></div>
          ) : lines.map((l, i) => {
            const p = cart.product(l.id);
            return (
              <div className="item" key={i}>
                <Photo src={p.images[0].src} contain={p.images[0].contain} alt={p.name} />
                <div><b>{p.name}</b><small>{Object.values(l.opt).join(" · ")}</small>
                  <div className="row" style={{ marginTop: 8, gap: 12 }}>
                    <div className="qty"><button onClick={() => cart.setQty(i, l.qty - 1)} aria-label="Less">−</button><span>{l.qty}</span><button onClick={() => cart.setQty(i, l.qty + 1)} aria-label="More">+</button></div>
                    <button className="rm" onClick={() => cart.remove(i)}>Remove</button>
                  </div>
                </div>
                <b>{money(p.price * l.qty)}</b>
              </div>
            );
          })}
        </div>
        {lines.length > 0 && (
          <footer>
            <div className="sum"><span>Subtotal</span><span>{money(sub)}</span></div>
            <div className="sum"><span>Shipping & tax</span><span>At checkout</span></div>
            <div className="sum total"><span>Total</span><span>{money(sub)}</span></div>
            <a className="btn red block arr" href={first.checkoutUrl} target="_blank" rel="noopener">Checkout</a>
            <p className="note">Checkout opens our maker's secure order page (Stitch Monkeys, San Antonio). Pick the same quantity there to finish your order.</p>
          </footer>
        )}
      </aside>
    </>
  );
}

export default function Layout() {
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();
  useCart();
  const { count } = cart.totals();
  useEffect(() => { setMenu(false); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => { document.body.style.overflow = menu ? "hidden" : ""; }, [menu]);
  const items = [...TICK, ...TICK];
  return (
    <>
      <div className="tick" aria-label="Announcements"><Link to="/shop" className="track">{items.map((t, i) => <span key={i}>{t}</span>)}</Link></div>
      <nav className="nav">
        <div className="wrap">
          <Link to="/" className="logo" aria-label="Caribou Tuning home"><Logo /></Link>
          <div className="links">{NAV.map(([to, name]) => <NavLink key={to} to={to}>{name}</NavLink>)}</div>
          <div className="navr">
            <button className="icon" onClick={cart.open} aria-label={`Cart, ${count} items`}><Bag />{count > 0 && <span className="badge">{count}</span>}</button>
            <button className="icon burger" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}><Burger open={menu} /></button>
          </div>
        </div>
      </nav>
      <div className={`menu${menu ? " open" : ""}`}>
        <NavLink to="/" end>Home <small>Start</small></NavLink>
        {NAV.map(([to, name, sub]) => <NavLink key={to} to={to}>{name} <small>{sub}</small></NavLink>)}
      </div>
      <main><Outlet /></main>
      <footer className="foot">
        <div className="wrap">
          <div className="cols">
            <div><Link to="/" className="logo"><Logo /></Link><p className="muted" style={{ maxWidth: 340, fontSize: 15.5 }}>Nissan VQ tuning, builds and apparel out of {site.location}. Built by enthusiasts, for enthusiasts.</p></div>
            <div><h4 className="lab">Explore</h4>{NAV.slice(0, 3).map(([to, n]) => <Link key={to} to={to}>{n}</Link>)}</div>
            <div><h4 className="lab">More</h4>{NAV.slice(3).map(([to, n]) => <Link key={to} to={to}>{n}</Link>)}</div>
            <div><h4 className="lab">Follow</h4>{site.socials.map((s) => <a key={s.name} href={s.url} target={s.url.startsWith("mailto") ? undefined : "_blank"} rel="noopener">{s.name}</a>)}</div>
          </div>
          <div className="huge" aria-hidden="true">Caribou</div>
          <div className="bottom"><span className="lab">© {new Date().getFullYear()} Caribou Tuning</span><span className="lab">{site.location}</span></div>
        </div>
      </footer>
      <Drawer />
    </>
  );
}

/** Page header. With `img` it becomes a full-width photo banner. */
export function PageHead({ crumb, kick, title, lead, img, pos, children }) {
  return (
    <header className={`banner${img ? "" : " plain"}`}>
      {img && <Photo src={img} pos={pos} alt="" eager />}
      <div className="wrap">
        {crumb && <div className="crumb"><Link to="/">Home</Link><span>/</span>{crumb}</div>}
        <div className="row">
          <div>{kick && <div className="kick" style={{ marginBottom: 14 }}>{kick}</div>}{title && <h1 className="disp">{title}</h1>}{lead && <p className="lead">{lead}</p>}</div>
          {children}
        </div>
      </div>
    </header>
  );
}
