import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { site } from "../config";
import Photo from "../components/Photo";
import { PageHead } from "../components/Layout";

let cache = null;
function useVideos() {
  const [v, setV] = useState(cache);
  useEffect(() => {
    if (cache) return;
    fetch("/videos.json", { cache: "no-cache" }).then((r) => (r.ok ? r.json() : [])).catch(() => []).then((d) => { cache = Array.isArray(d) ? d : []; setV(cache); });
  }, []);
  return v;
}
const fmt = (d) => { try { return new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); } catch { return ""; } };

export function GarageLog() {
  const vids = useVideos();
  return (
    <>
      <PageHead crumb="Garage Log" label="Videos" title="Garage Log" lead="Every upload from the Caribou YouTube channel, newest first. Updates on its own.">
        <a className="ct-btn ct-arrow" href={site.youtubeUrl} target="_blank" rel="noopener">YouTube channel</a>
      </PageHead>
      <section className="ct-section"><div className="ct-wrap">
        {vids === null ? <p className="ct-muted">Loading…</p> : vids.length === 0 ? (
          <div className="ct-empty"><span className="ct-label">No episodes loaded yet</span><p className="ct-muted">Watch everything on the channel while this page catches up.</p><a className="ct-btn red ct-arrow" href={site.youtubeUrl} target="_blank" rel="noopener">Open YouTube</a></div>
        ) : (
          <div className="ct-vgrid">
            {vids.map((v) => (
              <Link key={v.id} to={`/garage-log/${v.id}`} className="ct-vcard">
                <Photo src={v.thumb} alt="" />
                <div className="info"><span className="ct-label">{fmt(v.published)}</span><b>{v.title}</b></div>
              </Link>
            ))}
          </div>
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
  return (
    <>
      <PageHead crumb={<><Link to="/garage-log">Garage Log</Link><span>/</span>Episode</>} label={v ? fmt(v.published) : "Episode"} title={v ? "" : "Episode"} />
      <section className="ct-section" style={{ paddingTop: 0 }}><div className="ct-wrap" style={{ maxWidth: 1000 }}>
        {v && <h1 className="ct-title" style={{ margin: "0 0 20px" }}>{v.title}</h1>}
        {ok ? <div className="ct-video"><iframe src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`} title={v?.title || "Video"} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div> : <p className="ct-muted">Video not found.</p>}
        <div className="ct-row" style={{ marginTop: 20 }}><Link className="ct-btn" to="/garage-log">← All episodes</Link><a className="ct-btn ct-arrow" href={`https://www.youtube.com/watch?v=${videoId}`} target="_blank" rel="noopener">Watch on YouTube</a></div>
      </div></section>
    </>
  );
}
