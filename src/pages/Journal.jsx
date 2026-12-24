import { useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PHOTOS } from "../config";
import Photo from "../components/Photo";
import { Eyebrow } from "../components/Brand";
import { Banner, Tile } from "../components/Cards";
import Join from "../components/Join";
import { ARTICLES, findArticle, toHtml } from "../journal";
import NotFound from "./NotFound";
import ReadBar from "../components/ReadBar";
import Split from "../components/Split";

export const fmtDate = (d) => {
  const [y, m, day] = (d || "").split("-").map(Number);
  if (!y) return "";
  return new Date(Date.UTC(y, m - 1, day)).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
};

/** Splits a title so its second half can be set in the italic accent, like every headline on the site. */
export function accent(title) {
  const t = title.replace(/[.:]$/, "");
  const cut = t.indexOf(": ");
  if (cut > 0) return <>{t.slice(0, cut)}: <i>{t.slice(cut + 2)}</i></>;
  const w = t.split(" ");
  if (w.length < 3) return <i>{t}</i>;
  const k = Math.ceil(w.length / 2);
  return <>{w.slice(0, k).join(" ")} <i>{w.slice(k).join(" ")}</i></>;
}

export function Journal() {
  const [lead, ...rest] = ARTICLES;
  const cats = [...new Set(ARTICLES.map((a) => a.category))];
  const [cat, setCat] = useState("All");
  const list = (cat === "All" ? rest : ARTICLES.filter((a) => a.category === cat));

  return (
    <>
      <section className="hero short journal-hero">
        <Photo className="hero-ph" src={PHOTOS.fleet} pos="50% 60%" alt="The Caribou 350Z and G37" eager sizes="100vw" />
        <div className="hero-in">
          <div className="hero-bot wrap col">
            <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>Journal</span></nav>
            <h1 className="t-hero split-in"><Split>The <i>Journal.</i></Split></h1>
            <p className="t-lead">How engines make power and how tuning really works, explained straight. No gatekeeping, nothing to sell you.</p>
          </div>
        </div>
      </section>

      {!lead ? (
        <section className="sec cream"><div className="wrap narrow" data-reveal>
          <Eyebrow>Coming soon</Eyebrow>
          <h2 className="t-display split" data-reveal><Split>The first articles <i>are on the way.</i></Split></h2>
          <p className="t-body lg" style={{ marginTop: 20 }}>Subscribe and they'll reach you by email when they go up.</p>
          <Join source="journal" cta="Subscribe" />
        </div></section>
      ) : (
        <>
          <Banner to={`/journal/${lead.slug}/`} img={lead.image || PHOTOS.hero} pos={lead.pos} alt={lead.alt || lead.title}
            className="j-feature" title={accent(lead.title)} text={`${lead.category} · ${lead.minutes} min read. ${lead.description}`} cta="Read the article" />

          {rest.length > 0 && <section className="sec cream"><div className="wrap">
            <div className="sec-head row" data-reveal>
              <div><Eyebrow>{cat === "All" ? "More articles" : cat}</Eyebrow><h2 className="t-display split" data-reveal><Split>Straight answers <i>from the garage.</i></Split></h2></div>
              {cats.length > 1 && (
                <div className="j-filter" role="group" aria-label="Filter by topic">
                  {["All", ...cats].map((c) => <button key={c} type="button" className={c === cat ? "on" : ""} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
                </div>
              )}
            </div>
            <ol className="j-rows">
              {list.map((a, i) => (
                <li key={a.slug} data-reveal>
                  <Link to={`/journal/${a.slug}/`}>
                    <span className="row-n">{String(i + (cat === "All" ? 2 : 1)).padStart(2, "0")}</span>
                    <span className="j-tx">
                      <span className="j-meta">{a.category} · {a.minutes} min read</span>
                      <span className="j-title">{accent(a.title)}</span>
                      <span className="t-body">{a.description}</span>
                      <span className="arrow">Read the article</span>
                    </span>
                    <Photo className="j-ph" src={a.image || PHOTOS.hero} pos={a.pos} alt={a.alt || ""} sizes="(max-width: 860px) 100vw, 30vw" />
                  </Link>
                </li>
              ))}
            </ol>
            <p className="j-rss"><a className="arrow" href="/feed.xml">Follow by RSS</a></p>
          </div></section>}

          <section className="sec red cta"><div className="wrap cta-in" data-reveal>
            <h2 className="t-display split" data-reveal><Split>Got a question <i>about your car?</i></Split></h2>
            <div><Link className="btn light" to="/consulting/#request">Request a consultation</Link></div>
          </div></section>
        </>
      )}
    </>
  );
}

/** Pulls the "## Sources" section off the end of an article so it can be set apart. */
function split(body) {
  const i = body.search(/^## Sources\s*$/m);
  return i < 0 ? [body, ""] : [body.slice(0, i), body.slice(i).replace(/^## Sources\s*$/m, "")];
}

export function Article() {
  const body = useRef(null);
  const { slug } = useParams();
  const a = findArticle(slug);
  if (!a) return <NotFound />;
  const [main, sources] = split(a.body);
  const pool = ARTICLES.filter((x) => x.slug !== a.slug);
  const more = [...pool.filter((x) => x.category === a.category), ...pool.filter((x) => x.category !== a.category)].slice(0, 2);
  return (
    <article className="article" ref={body}>
      <ReadBar target={body} />
      <header className="hero short a-hero">
        <Photo className="hero-ph" src={a.image || PHOTOS.hero} pos={a.pos} alt={a.alt || ""} eager sizes="100vw" />
        <div className="hero-in">
          <div className="hero-bot wrap col">
            <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span><Link to="/journal/">Journal</Link></span></nav>
            <p className="hero-kick">{a.category}</p>
            <h1 className="t-hero split-in"><Split>{accent(a.title)}</Split></h1>
            <p className="a-by">By Matthew Pease · {fmtDate(a.date)} · {a.minutes} min read</p>
          </div>
        </div>
      </header>

      <section className="sec bone a-sec"><div className="wrap">
        {a.draft && <p className="a-draft">Draft · not yet published. This page is hidden from search and from the Journal list.</p>}
        {a.description && <p className="a-dek">{a.description}</p>}
        <div className="a-body" dangerouslySetInnerHTML={{ __html: toHtml(main) }} />
        <aside className="a-author">
          <img src="/crest.svg" alt="" width="64" height="68" loading="lazy" />
          <p><b>Written by Matthew Pease</b>, founder of Caribou Tuning in San Antonio, TX. He drives a <Link className="link" to="/builds/350z/">VQ35DE 350Z drift project</Link> and a <Link className="link" to="/builds/g37/">VQ37VHR G37</Link> daily, and co-built the free ECU Lab tuning simulator. <Link className="link" to="/story/">The story</Link></p>
        </aside>
        {sources.trim() && (
          <details className="a-sources">
            <summary>Sources</summary>
            <div dangerouslySetInnerHTML={{ __html: toHtml(sources) }} />
          </details>
        )}
        <p className="t-small a-verify">Written to Caribou's standard: <Link className="link" to="/how-we-verify/">how we verify</Link>.</p>
      </div></section>

      <section className="sec red cta"><div className="wrap cta-in" data-reveal>
        <h2 className="t-display split" data-reveal><Split>Questions about <i>your car?</i></Split></h2>
        <div><Link className="btn light" to="/consulting/#request">Request a consultation</Link></div>
      </div></section>

      {more.length > 0 && (
        <section className="sec dark"><div className="wrap">
          <div className="sec-head row" data-reveal><div><Eyebrow>Keep reading</Eyebrow><h2 className="t-display split" data-reveal><Split>More from <i>the Journal.</i></Split></h2></div><Link className="arrow" to="/journal/">All articles</Link></div>
          <div className="pair rail">
            {more.map((x) => <Tile key={x.slug} to={`/journal/${x.slug}/`} img={x.image || PHOTOS.hero} pos={x.pos} alt={x.alt || ""} title={accent(x.title)} text={`${x.category} · ${x.minutes} min read`} cta="Read the article" />)}
          </div>
        </div></section>
      )}
    </article>
  );
}
