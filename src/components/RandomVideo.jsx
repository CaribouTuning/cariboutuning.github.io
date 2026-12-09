import { useEffect, useRef, useState } from "react";
import { useVideos } from "../pages/GarageLog";

/*
  Plays one of the channel's long-form videos, picked at random on every visit.
  Browsers only allow autoplay with the sound off, so it starts muted with a sound toggle
  (YouTube's own controls work too). The player is only created once the section is near the
  screen, so the homepage doesn't pay for YouTube's scripts up front. No thumbnail is shown.
*/
export default function RandomVideo() {
  const vids = useVideos();
  const [v, setV] = useState(null);
  const [near, setNear] = useState(false);
  const [muted, setMuted] = useState(true);
  const box = useRef(null);
  const frame = useRef(null);

  useEffect(() => {
    if (!vids) return;
    const long = vids.filter((x) => !x.short && x.id);
    if (!long.length) return;
    const pick = long[Math.floor(Math.random() * long.length)];
    setV(pick);
  }, [vids]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "300px 0px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  // YouTube's iframe API accepts commands by postMessage when the embed has enablejsapi=1.
  const toggle = () => {
    const next = !muted;
    frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func: next ? "mute" : "unMute", args: [] }), "*");
    setMuted(next);
  };

  const src = v && `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&mute=1&playsinline=1&rel=0&loop=1&playlist=${v.id}&enablejsapi=1`;
  return (
    <div className="rv">
      <div className="rv-frame" ref={box}>
        {near && src ? (
          <iframe ref={frame} src={src} title={v.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : (
          <span className="rv-wait">Loading the Garage Log…</span>
        )}
      </div>
      <div className="rv-bar">
        <p className="rv-title">{v ? <>Now playing: <b>{v.title}</b></> : "\u00a0"}</p>
        {v && near && (
          <button type="button" className="rv-sound" onClick={toggle} aria-pressed={!muted}>
            <span className={`rv-ico${muted ? "" : " on"}`} aria-hidden="true"><i /><i /><i /></span>
            {muted ? "Sound on" : "Mute"}
          </button>
        )}
      </div>
    </div>
  );
}
