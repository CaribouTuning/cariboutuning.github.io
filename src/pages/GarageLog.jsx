import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { site } from "../config";
import Photo from "../components/Photo";
import { PageHead } from "../components/Layout";
import { Tag } from "../components/Brand";

let cache = null;
/** Used when pages are pre-built so the video list is already in the HTML. */
export function primeVideos(v) { if (Array.isArray(v)) cache = v; }
export function useVideos() {
  const [v, setV] = useState(cache);
  useEffect(() => {
    if (cache) return;
    fetch("/videos.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : [])).catch(() => []).then((d) => { cache = Array.isArray(d) ? d : []; setV(cache); });
  }, []);
  return v;
}
/** Display name: Shorts are captioned by date rather than by their hashtag captions. */
export const vTitle = (v) => (v.short ? `Short · ${fmt(v.published)}` : v.title);
export const fmt = (d) => { try { return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); } catch { return ""; } };

export function GarageLog() {
  const vids = useVideos();
  return (
    <>
      <PageHead crumbs={["Garage Log"]} tag="Video" title="Garage Log" lead="Every video from the Caribou Tuning YouTube channel, newest first.">
        <a className="btn" href={site.youtubeUrl} target="_blank" rel="noopener">Subscribe on YouTube</a>
      </PageHead>
      <section className="section"><div className="wrap">
        {vids === null ? <p className="t-muted">Loading…</p> : vids.length === 0 ? (
          <p className="t-muted">Videos haven't loaded. Watch them on <a className="link" href={site.youtubeUrl} target="_blank" rel="noopener">YouTube</a>.</p>
        ) : (
          <>
            <div className="grid3 v">{vids.filter((v) => !v.short).map((v) => (
              <Link key={v.id} to={`/garage-log/${v.id}`} className="tile"><Photo src={v.thumb} alt="" /><span className="name">{v.title}</span><span className="meta">{fmt(v.published)}</span></Link>
            ))}</div>
            {vids.some((v) => v.short) && <>
              <div className="section-head" style={{ marginTop: 72 }}><Tag>Shorts</Tag></div>
              <div className="grid4">{vids.filter((v) => v.short).map((v) => (
                <Link key={v.id} to={`/garage-log/${v.id}`} className="tile"><Photo src={v.thumb} alt="" /><span className="meta">{fmt(v.published)}</span></Link>
              ))}</div>
            </>}
          </>
        )}
      </div></section>
    </>
  );
}

export function Episode() {
  const { videoId } = useParams();
  const vids = useVideos();
  const v = vids?.find((x) => x.id === videoId);
  const ok = /^[A-Za-z0-9_-]{6,20}$/.test(videoId || "");
  const more = (vids || []).filter((x) => x.id !== videoId && !x.short).slice(0, 3);
  return (
    <>
      <section className="section" style={{ paddingTop: 24 }}><div className="wrap" style={{ maxWidth: 960 }}>
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>/ <Link to="/garage-log">Garage Log</Link></span></nav>
        {ok ? <div className="video"><iframe src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`} title={v?.title || "Video"} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div> : <p className="t-muted">Video not found.</p>}
        {v && <><h1 className="t-h2" style={{ marginTop: 20, fontSize: 26 }}>{v.short ? "Garage Log short" : v.title}</h1><p className="t-small" style={{ marginTop: 6 }}>{fmt(v.published)}</p></>}
        <div className="actions" style={{ marginTop: 20 }}><a className="more" href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener">Watch on YouTube</a></div>
      </div></section>
      {more.length > 0 && <section className="section"><div className="wrap">
        <div className="section-head"><h2 className="t-h2">More videos</h2><Link className="more" to="/garage-log">All videos</Link></div>
        <div className="grid3 v">{more.map((m) => <Link key={m.id} to={`/garage-log/${m.id}`} className="tile"><Photo src={m.thumb} alt="" /><span className="name">{m.title}</span><span className="meta">{fmt(m.published)}</span></Link>)}</div>
      </div></section>}
    </>
  );
}
