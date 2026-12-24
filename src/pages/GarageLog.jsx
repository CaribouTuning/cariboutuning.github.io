import { TZ } from "../season";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { site } from "../config";
import Photo, { bigThumb } from "../components/Photo";
import { Eyebrow } from "../components/Brand";
import Split from "../components/Split";

let cache = typeof window !== "undefined" && Array.isArray(window.__VIDEOS__) ? window.__VIDEOS__ : null;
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
export const fmt = (d) => { try { return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: TZ }); } catch { return ""; } };

const Tile = ({ v }) => (
  <Link to={`/garage-log/${v.id}/`} className="vtile zoom"><Photo src={bigThumb(v.thumb)} fallback={v.thumb} alt="" sizes="(max-width: 860px) 100vw, 45vw" /><span className="vt-t">{v.title}</span><span className="t-small-d">{fmt(v.published)}</span></Link>
);

export function GarageLog() {
  const vids = useVideos();
  const long = (vids || []).filter((v) => !v.short);
  const shorts = (vids || []).filter((v) => v.short);
  return (
    <div className="dark-page">
      <header className="lab-head wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span>Garage Log</span></nav>
        <div className="ph-row">
          <div><h1 className="t-hero split-in"><Split>Garage <i>Log.</i></Split></h1><p className="t-lead">Every video from the Caribou Tuning YouTube channel, newest first.</p></div>
          <div className="ph-side"><a className="btn light" href={site.youtubeUrl} target="_blank" rel="noopener">Subscribe on YouTube</a></div>
        </div>
      </header>
      <section className="sec dark tight-top"><div className="wrap">
        {vids === null ? <p className="t-muted-d">Loading…</p> : long.length === 0 && shorts.length === 0 ? (
          <p className="t-muted-d">Videos haven't loaded. Watch them on <a className="link" href={site.youtubeUrl} target="_blank" rel="noopener">YouTube</a>.</p>
        ) : (
          <>
            {long[0] && (
              <Link to={`/garage-log/${long[0].id}/`} className="log-feat zoom">
                <span className="log-media"><Photo src={bigThumb(long[0].thumb)} fallback={long[0].thumb} alt="" eager sizes="(max-width: 860px) 100vw, 1200px" /><span className="log-play" aria-hidden="true" /></span>
                <span className="log-cap"><span className="t-small-d">Latest · {fmt(long[0].published)}</span><span className="log-title">{long[0].title}</span></span>
              </Link>
            )}
            {long.length > 1 && <div className="vgrid">{long.slice(1).map((v) => <Tile key={v.id} v={v} />)}</div>}
            {shorts.length > 0 && <>
              <div className="sec-head" style={{ marginTop: 96 }}><Eyebrow>Shorts</Eyebrow></div>
              <div className="sgrid">{shorts.map((v) => (
                <Link key={v.id} to={`/garage-log/${v.id}/`} className="stile zoom"><Photo src={v.thumb} alt="" sizes="(max-width: 860px) 50vw, 22vw" /><span className="t-small-d">{fmt(v.published)}</span></Link>
              ))}</div>
            </>}
          </>
        )}
      </div></section>
    </div>
  );
}

export function Episode() {
  const { videoId } = useParams();
  const vids = useVideos();
  const v = vids?.find((x) => x.id === videoId);
  const ok = /^[A-Za-z0-9_-]{6,20}$/.test(videoId || "");
  const more = (vids || []).filter((x) => x.id !== videoId && !x.short).slice(0, 2);
  return (
    <div className="dark-page">
      <section className="ep wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><span><Link to="/garage-log/">Garage Log</Link></span></nav>
        {ok ? <div className="video"><iframe src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`} title={v?.title || "Video"} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div> : <p className="t-muted-d">Video not found.</p>}
        <div className="ep-meta">
          {v && <div><h1 className="t-h1">{v.title}</h1><p className="t-small-d">{fmt(v.published)}</p></div>}
          <a className="arrow light" href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener">Watch on YouTube</a>
        </div>
      </section>
      {more.length > 0 && <section className="sec dark"><div className="wrap">
        <div className="sec-head row"><Eyebrow>More videos</Eyebrow><Link className="arrow light" to="/garage-log/">All videos</Link></div>
        <div className="vgrid">{more.map((m) => <Tile key={m.id} v={m} />)}</div>
      </div></section>}
    </div>
  );
}
