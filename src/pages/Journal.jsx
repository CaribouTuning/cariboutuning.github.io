import { Link, useParams } from "react-router-dom";
import { PageHead } from "../components/Layout";
import { Eyebrow } from "../components/Brand";
import Join from "../components/Join";
import { ARTICLES, findArticle, toHtml } from "../journal";
import NotFound from "./NotFound";

export const fmtDate = (d) => {
  const [y, m, day] = (d || "").split("-").map(Number);
  if (!y) return "";
  return new Date(Date.UTC(y, m - 1, day)).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
};

export function Journal() {
  const [lead, ...rest] = ARTICLES;
  return (
    <>
      <PageHead crumbs={["Journal"]} title={<>The <i>Journal.</i></>} lead="Articles on tuning, engine management and the cars, written to explain how things work rather than to sell you something." />
      <section className="sec cream tight-top journal"><div className="wrap">
        {!lead ? (
          <div style={{ maxWidth: 560 }}>
            <h2 className="t-h2">The first articles are on the way</h2>
            <p className="t-muted" style={{ marginTop: 10 }}>Subscribe and they'll reach you by email when they go up.</p>
            <Join source="journal" cta="Subscribe" />
          </div>
        ) : (
          <>
            <Link to={`/journal/${lead.slug}`} className="j-lead">
              <p className="j-meta">{lead.category} · {fmtDate(lead.date)} · {lead.minutes} min read</p>
              <h2 className="t-hero">{lead.title}</h2>
              <p className="t-lead">{lead.description}</p>
              <span className="arrow">Read the article</span>
            </Link>
            {rest.length > 0 && (
              <ol className="j-list">{rest.map((a) => (
                <li key={a.slug}><Link to={`/journal/${a.slug}`}>
                  <p className="j-meta">{a.category} · {fmtDate(a.date)}</p>
                  <h3 className="t-h2">{a.title}</h3>
                  <p className="t-muted">{a.description}</p>
                </Link></li>
              ))}</ol>
            )}
            <p className="j-rss"><a className="arrow" href="/feed.xml">RSS feed</a></p>
          </>
        )}
      </div></section>
    </>
  );
}

export function Article() {
  const { slug } = useParams();
  const a = findArticle(slug);
  if (!a) return <NotFound />;
  const more = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <article className="article cream-page">
      <header className="wrap a-head">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span><Link to="/journal">Journal</Link></span></nav>
        {a.draft && <p className="a-draft">Draft · not yet published. This page is hidden from search and from the Journal list.</p>}
        <Eyebrow>{a.category}</Eyebrow>
        <h1 className="t-hero">{a.title}</h1>
        {a.description && <p className="t-lead">{a.description}</p>}
        <p className="a-by">By Matthew Pease · {fmtDate(a.date)} · {a.minutes} min read</p>
      </header>
      <div className="wrap"><div className="a-body" dangerouslySetInnerHTML={{ __html: toHtml(a.body) }} /></div>
      <footer className="wrap a-foot">
        <p className="t-muted">Questions about your own car? <Link className="link" to="/consulting">Ask about a consultation</Link>.</p>
        {more.length > 0 && (
          <>
            <Eyebrow>More from the Journal</Eyebrow>
            <ul className="a-more">{more.map((x) => <li key={x.slug}><Link to={`/journal/${x.slug}`}><span className="t-h3">{x.title}</span><span className="t-small">{fmtDate(x.date)}</span></Link></li>)}</ul>
          </>
        )}
      </footer>
    </article>
  );
}
