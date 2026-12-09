import { Link } from "react-router-dom";
import { PHOTOS, site } from "../config";
import { money } from "../cart";
import Photo, { bigThumb } from "../components/Photo";
import { useVideos, fmt } from "./GarageLog";
import { Banner, Tile } from "../components/Cards";
import QrWelcome from "../components/QrWelcome";

export default function Home() {
  const hat = site.products[0];
  const vids = (useVideos() || []).filter((v) => !v.short).slice(0, 8);
  const B = site.brand;
  const [z, g] = site.builds;
  return (
    <>
      <QrWelcome />
      <section className="hero home-hero">
        <Photo className="hero-ph" src={PHOTOS.hero} pos="42% 64%" alt="The Caribou 350Z at dusk" eager sizes="100vw" />
        <p className="jp" aria-hidden="true">カリブー・チューニング</p>
        <div className="hero-in">
          <div className="hero-bot wrap col">
            <p className="hero-kick">Nissan VQ tuning · San Antonio, TX</p>
            <h1 className="t-hero">{B.tagline[0]} <i>{B.tagline[1]}</i></h1>
            <p className="hero-sub">{B.mission}</p>
            <div className="actions"><Link className="btn" to="/garage-log">Watch the Garage Log</Link><a className="btn ghost" href={`${site.youtubeUrl}?sub_confirmation=1`} target="_blank" rel="noopener">Subscribe on YouTube</a></div>
          </div>
        </div>
      </section>

      <div className="home">
        {vids.length > 0 && (
          <section className="block">
            <div className="block-head"><h2 className="t-h2">Garage Log</h2><div className="block-links"><a className="arrow" href={`${site.youtubeUrl}?sub_confirmation=1`} target="_blank" rel="noopener">Subscribe</a><Link className="arrow" to="/garage-log">All videos</Link></div></div>
            <ol className="vrail">{vids.map((v, i) => (
              <li key={v.id}><Link to={`/garage-log/${v.id}`} className="zoom">
                <Photo src={i === 0 ? bigThumb(v.thumb) : v.thumb} fallback={v.thumb} alt="" sizes="(max-width: 860px) 80vw, 30vw" />
                <span className="vr-t">{v.title}</span><span className="t-small">{fmt(v.published)}</span>
              </Link></li>
            ))}</ol>
          </section>
        )}

        <Banner to="/consulting" img={PHOTOS.transSwap} pos="50% 30%" alt="Matthew Pease holding a transmission during a swap"
          title={<>Talk it through <i>before you spend.</i></>}
          text="Get one-on-one help for all your performance questions. All consultations are free."
          cta="Book a free consultation" />

        <section className="block">
          <div className="block-head"><h2 className="t-h2">The cars</h2><Link className="arrow" to="/builds">All builds</Link></div>
          <div className="pair rail">
            <Tile to={`/builds/${z.id}`} img={PHOTOS.zField} pos="50% 72%" alt={z.car} title={z.name} text={`${z.role} · VQ35DE`} cta="View the build" />
            <Tile to={`/builds/${g.id}`} img={g.img} pos="50% 66%" alt={g.car} title={g.name} text={`${g.role} · VQ37VHR`} cta="View the build" />
          </div>
        </section>

        <section className="block">
          <Link to="/ecu-lab" className="lab-card">
            <span className="lab-card-tx">
              <span className="lab-mark">ECU&nbsp;Lab</span>
              <span className="t-display">Learn to tune <i>without risking an engine.</i></span>
              <span className="banner-p">ECU Lab is a free tuning simulator. Build an engine, edit the same fuel, spark and VE tables a real tuner works with, make a dyno pull, and read a log that tells you exactly what went right and what went wrong.</span>
              <span className="lab-points">
                <span>Real physics. No horsepower sliders.</span>
                <span>Seven engines, from the VQ35DE to the BMW B58</span>
                <span>Free, no account, runs in your browser</span>
              </span>
              <span className="btn">Try ECU Lab free</span>
            </span>
            <span className="lab-card-ph"><Photo src={PHOTOS.ecuLab} pos="0% 0%" alt="ECU Lab's VE table editor" sizes="(max-width: 860px) 100vw, 55vw" /></span>
          </Link>
        </section>


        <section className="block">
          <div className="pair rail">
            <Tile to={`/shop/${hat.id}`} img={PHOTOS.hatSpoiler} pos="50% 35%" alt="The Caribou rope hat on the 350Z" title={<>Drop 001 <i>rope hat</i></>} text={hat.status === "live" ? `${money(hat.price)} · Every hat funds the next part on the 350Z.` : "Back soon with a new maker. Get notified when it returns."} cta={hat.status === "live" ? "Shop now" : "See the hat"} />
            <Tile to="/story" img={PHOTOS.zHelmet} pos="50% 40%" alt="Matthew strapped into the 350Z" title={<>Named after <i>a workhorse.</i></>} text="Why it's called Caribou, and what it stands for." cta="Read the story" />
          </div>
        </section>
      </div>
    </>
  );
}
