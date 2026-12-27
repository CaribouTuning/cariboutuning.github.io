import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigationType } from "react-router-dom";
import { cart, useCart, money } from "../cart";
import { site } from "../config";
import Photo from "./Photo";
import Join from "./Join";
import { Eyebrow } from "./Brand";
import { ARTICLES } from "../journal";
import Split from "./Split";
import { SoundSwitch } from "./Sound";
import Snow from "./Snow";
import { useCountPageviews } from "../analytics";

export const NAV = [
  ["/consulting/", "Consulting", "Tuning and performance advice, one on one"],
  ["/builds/", "Builds", "The 350Z project and the G37 daily"],
  ["/ecu-lab/", "ECU Lab", "Free engine-tuning simulator"],
  ["/garage-log/", "Garage Log", "Every video, newest first"],
  ["/shop/", "Shop", "Caribou gear"],
  ...(ARTICLES.length > 0 ? [["/journal/", "Journal", "Articles on tuning and the cars"]] : []),
  ["/meets/", "Meets", "Where to find the cars"],
  ["/story/", "Story", "Why Caribou, and the mission"],
];

/* Pages that open on a full-bleed dark image or a dark section: the header sits over them, transparent, until you scroll. */
const OVER = /^\/(?:|story|consulting|builds(?:\/[^/]+)?|garage-log(?:\/[^/]+)?|ecu-lab|journal(?:\/[^/]+)?)\/?$/;
/* ...except where the top of the page is half bright photo: there the header stays solid so the links stay readable. */
const SOLID = /^\/consulting\/?$/;

/*
  Where each page should open. A new page opens at the top, or at its #section when the link
  names one (e.g. /consulting#request opens on the form). Back and Forward return to where you
  were on that page. Positions are kept per history entry for this tab, so a reload keeps them too.
*/
const SPOTS = "caribou-scroll";
const USER = ["wheel", "touchstart", "keydown", "pointerdown"];
// The first page of a visit opens fresh unless the browser itself is going back, forward or reloading.
let firstLoad = true;
const browserReturn = () => { try { return ["reload", "back_forward"].includes(performance.getEntriesByType("navigation")[0]?.type); } catch { return false; } };
const spots = (() => { try { return JSON.parse(sessionStorage.getItem(SPOTS)) || {}; } catch { return {}; } })();
function useScrollPlace() {
  const { pathname, hash, key: entry } = useLocation();
  const key = `${entry}${pathname}`; // the first entry of every tab is called "default", so add the page
  const type = useNavigationType();
  useEffect(() => { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; }, []);
  useEffect(() => {
    // Remember the latest position for this entry as you scroll (not on leaving: by then the next page is on screen).
    let t = 0;
    const save = () => { clearTimeout(t); t = setTimeout(() => { spots[key] = Math.round(scrollY); try { sessionStorage.setItem(SPOTS, JSON.stringify(spots)); } catch { /* private mode */ } }, 80); };
    addEventListener("scroll", save, { passive: true });
    return () => { clearTimeout(t); removeEventListener("scroll", save); };
  }, [key]);
  useEffect(() => {
    const instant = (y) => window.scrollTo({ top: y, behavior: "instant" });
    const restore = type === "POP" && spots[key] != null && (!firstLoad || browserReturn());
    firstLoad = false;
    if (restore) {
      // The page is still settling (photos, panels, the browser's own scroll anchoring), so hold
      // the spot for a moment, and let go the instant the visitor scrolls themselves.
      const y = spots[key]; const until = performance.now() + 900; let t = 0, raf = 0;
      const stop = () => { clearTimeout(t); cancelAnimationFrame(raf); USER.forEach((e) => removeEventListener(e, stop)); };
      const go = () => { if (Math.abs(scrollY - y) > 1) instant(y); if (performance.now() < until) t = setTimeout(go, 40); else stop(); };
      USER.forEach((e) => addEventListener(e, stop, { passive: true }));
      raf = requestAnimationFrame(go);
      return stop;
    }
    // A plain #link on the same page has already been scrolled (smoothly) by the browser.
    if (type === "POP" && hash) return;
    const el = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) { requestAnimationFrame(() => el.scrollIntoView({ behavior: "instant", block: "start" })); return; }
    instant(0);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return pathname;
}

/** A pre-filled order email, used when the maker's checkout page gives someone trouble. */
const orderMail = (lines) => `mailto:${site.email}?subject=${encodeURIComponent("Hat order")}&body=${encodeURIComponent(
  "I'd like to order:\n" + lines.map((l) => `${l.qty} x ${cart.product(l.id)?.name} (${Object.values(l.opt).join(", ")})`).join("\n") + "\n\nShip to (name, address):\n")}`;

function Drawer() {
  const { lines, open } = useCart();
  const { sub } = cart.totals();
  useEffect(() => { const k = (e) => e.key === "Escape" && cart.close(); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  const first = lines[0] && cart.product(lines[0].id);
  return (
    <>
      <div className={`scrim${open ? " on" : ""}`} onClick={cart.close} />
      {/* inert while closed: hidden from screen readers and skipped by the Tab key */}
      <aside className={`drawer${open ? " on" : ""}`} aria-hidden={!open} inert={open ? undefined : ""} aria-label="Cart">
        <header><span className="d-title">Your cart</span><button className="close" onClick={cart.close}>Close</button></header>
        <div className="items">
          {lines.length === 0 ? (
            <div style={{ padding: "32px 0" }}><p className="t-muted">Your cart is empty.</p><p style={{ marginTop: 20 }}><Link className="arrow" to="/shop/" onClick={cart.close}>Go to the shop</Link></p></div>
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
            {first.checkoutUrl ? <a className="btn full" href={first.checkoutUrl} target="_blank" rel="noopener">Check out</a> : <a className="btn full" href={orderMail(lines)}>Order by email</a>}
            <p className="note">Trouble checking out? <a className="link" href={orderMail(lines)}>Email us</a> and we'll sort it out.</p>
          </footer>
        )}
      </aside>
    </>
  );
}

/** Fades sections in as they scroll into view. Content is fully visible without JavaScript. */
function useReveal(pathname) {
  useEffect(() => {
    // Uses data attributes rather than classes so React re-renders never undo them. Only watched
    // elements are hidden, so anything that mounts later (e.g. after videos load) is simply visible.
    const show = (e) => e.setAttribute("data-in", "");
    const els = [...document.querySelectorAll("[data-reveal]:not([data-in])")];
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach(show); return; }
    els.forEach((e) => { if (e.getBoundingClientRect().top < innerHeight) show(e); }); // already on screen: no fade
    document.documentElement.classList.add("reveal-on");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((e) => { if (!e.hasAttribute("data-in")) { e.setAttribute("data-watch", ""); io.observe(e); } });
    return () => io.disconnect();
  }, [pathname]);
}

export default function Layout() {
  const { pathname } = useLocation();
  useCart();
  const { count } = cart.totals();
  const [scrolled, setScrolled] = useState(false);
  const [tuck, setTuck] = useState(false);
  const [menu, setMenu] = useState(false);
  const over = OVER.test(pathname);
  const { key } = useLocation();
  // The page fade (.page-in) runs only when moving between pages. On the first load the page
  // paints straight away: a fade there would only delay what Google measures as load speed.
  const firstPath = useRef(pathname), moved = useRef(false);
  if (pathname !== firstPath.current) moved.current = true;
  useScrollPlace();
  useCountPageviews();
  // Any navigation closes the menu, including a tap on the page you're already on.
  useEffect(() => { setMenu(false); setTuck(false); }, [key]);
  useEffect(() => {
    if (!menu) return undefined;
    const k = (e) => { if (e.key === "Escape") { setMenu(false); document.querySelector(".menubtn")?.focus(); } };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [menu]);
  useEffect(() => {
    // The bar slides away while reading down and comes back the moment you scroll up.
    let last = window.scrollY;
    const f = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 160) setTuck(false);
      else if (y > last + 6) setTuck(true);
      else if (y < last - 6) setTuck(false);
      if (Math.abs(y - last) > 6) last = y;
    };
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { document.body.style.overflow = menu ? "hidden" : ""; }, [menu]);
  useReveal(pathname);
  const cls = ["head", over ? "on-dark" : "on-light", over && !scrolled && !menu && !SOLID.test(pathname) ? "clear" : "", menu ? "menu-open" : "", tuck && !menu ? "tuck" : ""].filter(Boolean).join(" ");
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={cls}>
        <div className="bar">
          <Link to="/" className="mark" aria-label="Caribou Tuning, home"><img src="/crest.svg" alt="" width="40" height="43" /><span>Caribou <em>Tuning</em></span></Link>
          <nav className="nav" aria-label="Main">{NAV.map(([to, name]) => <NavLink key={to} to={to}>{name}</NavLink>)}</nav>
          <div className="head-r">
            <SoundSwitch />
            <button className="cartbtn" onClick={cart.open}>Cart{count > 0 && <span className="count">{count}</span>}</button>
            <button className="menubtn" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>{menu ? "Close" : "Menu"}</button>
          </div>
        </div>
      </header>
      <div id="menu" className={`menu${menu ? " on" : ""}`} aria-hidden={!menu} inert={menu ? undefined : ""}>
        <nav aria-label="Menu">{NAV.map(([to, name], i) => <NavLink key={to} to={to} tabIndex={menu ? 0 : -1}><span>{String(i + 1).padStart(2, "0")}</span>{name}</NavLink>)}</nav>
        <div className="menu-foot">
          {site.socials.filter((s) => s.url && !s.url.startsWith("mailto")).map((s) => <a key={s.name} href={s.url} target="_blank" rel="noopener" tabIndex={menu ? 0 : -1}>{s.name}</a>)}
          <a href={`mailto:${site.email}`} tabIndex={menu ? 0 : -1}>{site.email}</a>
        </div>
      </div>
      <Snow />
      {/* key={pathname}: each page fades in on navigation (see .page-in) */}
      <main id="main" key={pathname} className={[moved.current ? "page-in" : "", over ? "" : "pad"].filter(Boolean).join(" ") || undefined}><Outlet /></main>
      {pathname === "/" && <XmasSignoff />}
      {!/^\/meets/.test(pathname) && <NextMeet />}
      <footer className="foot">
        <div className="wrap foot-top">
          <div className="foot-news">
            <Eyebrow>Newsletter</Eyebrow>
            <h2 className="t-serif">New drops, build updates and meet dates.</h2>
            <p className="t-muted-d">A few emails a month at most.</p>
            <Join source="footer" />
          </div>
          <div className="foot-links">
            <div><h3>Caribou</h3><ul><li><Link to="/">Home</Link></li>{NAV.map(([to, n]) => <li key={to}><Link to={to}>{n}</Link></li>)}</ul></div>
            <div><h3>Follow</h3><ul>{site.socials.filter((s) => s.url).map((s) => <li key={s.name}><a href={s.url} target={s.url.startsWith("mailto") ? undefined : "_blank"} rel="noopener">{s.name}</a></li>)}</ul></div>
          </div>
        </div>
        <div className="foot-mark" aria-hidden="true"><span>CARIBOU</span></div>
        <div className="wrap legal"><span>© {new Date().getFullYear()} Caribou Tuning · {site.location}</span><span>{site.brand.tagline.join(" ")}</span><a href={`mailto:${site.email}`}>{site.email}</a><Link to="/how-we-verify/">How we verify</Link><Link to="/privacy/">Privacy</Link></div>
      </footer>
      <Drawer />
    </>
  );
}

/** Standard page opening for the lighter pages: breadcrumb, a large serif title and a lead. */
export function PageHead({ crumbs = [], tag, title, lead, children }) {
  return (
    <header className="pagehead">
      <div className="wrap">
        {crumbs.length > 0 && <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link>{crumbs.map((c, i) => <span key={i}>{c}</span>)}</nav>}
        <div className="ph-row">
          <div>{tag && <Eyebrow>{tag}</Eyebrow>}<h1 className="t-hero split-in"><Split>{title}</Split></h1>{lead && <p className="t-lead">{lead}</p>}</div>
          {children && <div className="ph-side">{children}</div>}
        </div>
      </div>
    </header>
  );
}

/** A slim "next meet" bar above the footer on every page. Chosen in the browser so a past date never shows. */
/* The homepage's seasonal sign-off, just above the footer. Hidden outside Dec 1 - Jan 6 by CSS. */
function XmasSignoff() {
  return (
    <aside className="xmas-strip" aria-labelledby="xs-h">
      <div className="wrap xs-in">
        <div className="xs-copy">
          <p className="xs-eyebrow">Season's greetings</p>
          <h2 id="xs-h" className="t-display xs-k">Merry <i>Christmas</i></h2>
          <p className="xs-t">Reindeer are caribou: the same species, <i>Rangifer tarandus</i>. So this time of year is ours too. Thanks for following along. Happy holidays from all of us at Caribou Tuning.</p>
          <p className="xs-sign">The Caribou crew</p>
        </div>
        <figure className="xs-pic">
          <img src="/video/tree-poster.jpg" alt="The Caribou 350Z drifting with a Christmas tree strapped to the roof" width="1600" height="900" loading="lazy" decoding="async" />
        </figure>
      </div>
    </aside>
  );
}

function NextMeet() {
  const [m, setM] = useState(null);
  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    setM(site.meets.filter((x) => x.date >= today).sort((a, b) => a.date.localeCompare(b.date))[0] || null);
  }, []);
  if (!m) return null;
  const d = new Date(m.date + "T12:00:00");
  return (
    <Link to="/meets/" className="next-meet">
      <span className="wrap nm-in">
        <span className="nm-k">Next meet</span>
        <span className="nm-d">{d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span>
        <span className="nm-t">{m.name}</span>
        <span className="nm-p">{m.venue || m.place}</span>
        <span className="nm-go" aria-hidden="true">→</span>
      </span>
    </Link>
  );
}
