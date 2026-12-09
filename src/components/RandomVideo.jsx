import { useEffect, useRef, useState } from "react";
import { useVideos } from "../pages/GarageLog";
import { SoundButton, claimActive, refused, soundOnFor, toggleSound, useSoundClip } from "./Sound";

/*
  Plays one of the channel's long-form videos, picked at random on every visit. It starts
  playing silently (browsers only autoplay without sound); the site-wide sound rules in Sound.jsx
  turn its sound on while it's the clip you're looking at and off when you scroll away.

  YouTube runs in its own frame, so it is driven through YouTube's iframe API by postMessage
  (the embed has enablejsapi=1), and it reports back its state ("infoDelivery": muted, playing).
  That report is how a refused unmute is caught: some phones only let YouTube make sound after a
  tap inside the player itself, and then the button says so instead of claiming sound is on.
  The player is only created once the section is near the screen, so the homepage doesn't pay
  for YouTube's scripts up front.
*/
const ID = "garage-log";

export default function RandomVideo() {
  const vids = useVideos();
  const [v, setV] = useState(null);
  const [near, setNear] = useState(false);
  const [audible, setA] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const box = useRef(null);
  const frame = useRef(null);
  const info = useRef({ muted: true, state: -1 });
  const check = useRef(0);

  useEffect(() => {
    if (!vids) return;
    const long = vids.filter((x) => !x.short && x.id);
    if (!long.length) return;
    setV(long[Math.floor(Math.random() * long.length)]);
  }, [vids]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "300px 0px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const send = (func, args = []) => frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), "*");

  // YouTube's state reports.
  useEffect(() => {
    const on = (e) => {
      if (!/youtube(-nocookie)?\.com$/.test(new URL(e.origin).hostname)) return;
      let d; try { d = JSON.parse(e.data); } catch { return; }
      if (d?.event === "infoDelivery" && d.info) {
        if (typeof d.info.muted === "boolean") {
          info.current.muted = d.info.muted;
          // Unmuted from inside the player (its own speaker button, or the tap a phone asked for):
          // that is the visitor choosing sound, so this becomes the clip with sound.
          if (!d.info.muted) { setBlocked(false); setA(true); claimActive(ID); }
        }
        if (typeof d.info.playerState === "number") info.current.state = d.info.playerState;
      }
    };
    addEventListener("message", on);
    return () => removeEventListener("message", on);
  }, []);
  const listen = () => frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: ID, channel: "widget" }), "*");

  const setAudible = (want) => {
    clearTimeout(check.current);
    if (want) {
      send("unMute"); send("setVolume", [100]); send("playVideo");
      setA(true); setBlocked(false);
      // If YouTube is still muted (or stopped) a moment later, the phone refused: say so.
      check.current = setTimeout(() => {
        if (info.current.muted || info.current.state === 2) { setA(false); setBlocked(true); send("mute"); send("playVideo"); refused(); }
      }, 1200);
    } else {
      send("mute"); setA(false);
    }
  };
  const { unlocked } = useSoundClip(ID, box, setAudible, () => { send("unMute"); send("playVideo"); });

  const src = v && `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&mute=1&playsinline=1&rel=0&loop=1&playlist=${v.id}&enablejsapi=1`;
  return (
    <div className="rv">
      <div className="rv-frame" ref={box}>
        {near && src ? (
          <iframe ref={frame} src={src} title={v.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen onLoad={listen} />
        ) : (
          <span className="rv-wait">Loading the Garage Log…</span>
        )}
      </div>
      <div className="rv-bar">
        <p className="rv-title">{v ? <>Now playing: <b>{v.title}</b></> : " "}</p>
        {v && near && <SoundButton audible={audible} blocked={blocked} onClick={() => (audible ? toggleSound() : soundOnFor(ID))} />}
      </div>
      {blocked && unlocked && <p className="rv-hint">Your phone only lets YouTube play sound after a tap on the video itself: tap the player once.</p>}
    </div>
  );
}
