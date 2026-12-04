import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PHOTOS, site } from "../config";
import Photo from "../components/Photo";
import { PageHead } from "../components/Layout";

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
export const fmt = (d) => { try { return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); } catch { return ""; } };

export function GarageLog() {
  const vids = useVideos();
  return (
    <>
      <PageHead crumb="Garage Log" kick="Videos" title="Garage Log" img={PHOTOS.fleet} pos="30% 50%" lead="Every upload from the Caribou YouTube channel, newest first.">
        <a className="btn red arr" href={site.youtubeUrl} target="_blank" rel="noopener">Subscribe</a>
      </PageHead>
      <section className="sec"><div className="wrap">
        {vids === null ? <p className="muted">Loading…</p> : vids.length === 0 ? (
          <div className="empty"><h2 className="h3">No episodes loaded yet</h2><p className="muted">Watch everything on the channel while this page catches up.</p><a className="btn red arr" href={site.youtubeUrl} target="_blank" rel="noopener">Open YouTube</a></div>
        ) : (
          <div className="vgrid">{vids.map((v) => (
            <Link key={v.id} to={`/garage-log/${v.id}`} className="vid"><Photo src={v.thumb} alt="" /><span className="lab">{fmt(v.published)}</span><b>{v.title}</b></Link>
          ))}</div>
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
  const more = (vids || []).filter((x) => x.id !== videoId).slice(0, 6);
  return (
    <>
      <section className="sec" style={{ paddingTop: 28 }}><div className="wrap" style={{ maxWidth: 1080 }}>
        <div className="crumb"><Link to="/">Home</Link><span>/</span><Link to="/garage-log">Garage Log</Link><span>/</span>Episode</div>
        {ok ? <div className="video"><iframe src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`} title={v?.title || "Video"} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div> : <p className="muted">Video not found.</p>}
        {v && <><div className="lab" style={{ marginTop: 22 }}>{fmt(v.published)}</div><h1 className="h3" style={{ margin: "8px 0 0", fontSize: "clamp(30px,4vw,48px)" }}>{v.title}</h1></>}
        <div className="row" style={{ marginTop: 24 }}><Link className="btn sm" to="/garage-log">← All videos</Link><a className="btn sm red arr" href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener">Watch on YouTube</a></div>
      </div></section>
      {more.length > 0 && <section className="sec" style={{ paddingTop: 0 }}><div className="wrap"><div className="kick" style={{ marginBottom: 20 }}>More from the Garage Log</div>
        <div className="rail">{more.map((m) => <Link key={m.id} to={`/garage-log/${m.id}`} className="vid"><Photo src={m.thumb} alt="" /><span className="lab">{fmt(m.published)}</span><b>{m.title}</b></Link>)}</div>
      </div></section>}
    </>
  );
}
