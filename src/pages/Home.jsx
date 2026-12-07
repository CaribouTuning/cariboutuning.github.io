import { Link } from "react-router-dom";
import { PHOTOS, site } from "../config";
import { cart, money } from "../cart";
import Photo from "../components/Photo";
import { Tag, StoryChapter, Principles } from "../components/Brand";
import { useVideos, fmt } from "./GarageLog";
import { consultMail } from "./Other";

const CONTENTS = [
  ["story", "01", "Why Caribou", ""],
  ["principles", "02", "Principles", ""],
  ["ecu-lab", "03", "ECU Lab", "Free tuning simulator"],
  ["consulting", "04", "Consulting", "Before you spend"],
  ["builds", "05", "Builds", "350Z and G37"],
  ["garage-log", "06", "Garage Log", "Latest videos"],
  ["apparel", "07", "Apparel", "Drop 001"],
];

export default function Home() {
  const hat = site.products[0];
  const vids = (useVideos() || []).filter((v) => !v.short);
  const opt = Object.fromEntries(Object.entries(hat.options).map(([k, v]) => [k, v[0]]));
  const B = site.brand;
  const [z, g] = site.builds;
  return (
    <>
      {/* The cover: photo with masthead, then the mission beside it (below it on phones). */}
      <section className="cover-sec">
        <div className="wrap cover-grid">
          <Link to={`/builds/${z.id}`} className="cover" aria-label="The 350Z project">
            <Photo src={PHOTOS.zField} pos="50% 62%" alt="The Caribou 350Z, mismatched panels and all, on a dirt lot in Texas" eager sizes="(max-width: 860px) 100vw, 40vw" />
            <div className="cover-top">
              <span className="cover-mast">CARIBOU</span>
            </div>
            <span className="cover-sub">{B.tagline.join(" ")}</span>
            <span className="cover-line"><b>The 350Z project</b><b>as it sits</b></span>
            <img className="cover-crest" src="/crest.svg" alt="" width="64" height="68" />
          </Link>
          <div className="cover-copy">
            <Tag>Our mission</Tag>
            <h1 className="t-display xl">{B.missionHead}</h1>
            <p className="hero-tail">{B.missionTail}</p>
            <p className="hero-intro">{B.intro}</p>
            <div className="actions"><Link className="btn primary" to="/story">Read the story</Link><Link className="btn" to="/ecu-lab">Try ECU Lab, free</Link></div>
          </div>
        </div>
      </section>

      <nav className="contents" aria-label="On this page">
        <div className="wrap">
          <p className="contents-h">In this issue</p>
          <ol>{CONTENTS.map(([id, n, t, d]) => <li key={id}><a href={`#${id}`}><span className="pg">{n}</span><b>{t}</b></a></li>)}</ol>
        </div>
      </nav>

      <StoryChapter n="01" />
      <Principles n="02" />

      {/* ECU Lab: the mission in software form. Screenshot bleeds off the left edge. */}
      <section className="chapter dark2 bleed-l" id="ecu-lab">
        <div className="bleed-media"><Photo src={PHOTOS.ecuLab} pos="0% 0%" alt="ECU Lab's fuel table editor" sizes="(max-width: 860px) 100vw, 55vw" /></div>
        <div className="bleed-copy">
          <Tag n="03">ECU Lab</Tag>
          <h2 className="t-display">See what a tune actually does.</h2>
          <p className="t-lead">ECU Lab is a free engine-management simulator that runs in your browser. Adjust the fuel, spark, VE and boost tables on a VQ35DE, make a pull on the dyno and see the result. No account and nothing to install.</p>
          <div className="actions"><Link className="btn primary" to="/ecu-lab">Open ECU Lab</Link></div>
        </div>
      </section>

      <section className="chapter" id="consulting">
        <div className="wrap split">
          <div>
            <Tag n="04">Consulting</Tag>
            <h2 className="t-display">Talk it through before you spend the money.</h2>
            <p className="t-lead">One-on-one tuning and performance advice from the person who builds and tunes the cars on this site.</p>
            <div className="actions"><a className="btn primary" href={consultMail}>Ask about a consultation</a><Link className="more" to="/consulting">How it works</Link></div>
          </div>
          <ol className="svc">{site.services.map(([n, d], i) => <li key={n}><span className="num">{String(i + 1).padStart(2, "0")}</span><div><h3 className="t-h3">{n}</h3><p className="t-muted">{d}</p></div></li>)}</ol>
        </div>
      </section>

      {/* Builds: unequal pair, the project car leads. */}
      <section className="chapter" id="builds">
        <div className="wrap">
          <div className="chapter-head"><Tag n="05">Builds</Tag><Link className="more" to="/builds">All builds</Link></div>
          <div className="duo">
            <Link to={`/builds/${z.id}`} className="duo-a">
              <Photo src={PHOTOS.hero} pos="50% 62%" alt={z.car} sizes="(max-width: 860px) 100vw, 66vw" />
              <div className="cap"><span className="t-h2">{z.name}</span><span className="t-small">{z.role} · {z.car}</span></div>
              <p className="sum-z">{z.summary}</p>
            </Link>
            <Link to={`/builds/${g.id}`} className="duo-b">
              <Photo src={g.img} pos={g.pos} alt={g.car} sizes="(max-width: 860px) 100vw, 33vw" />
              <div className="cap"><span className="t-h2">{g.name}</span><span className="t-small">{g.role} · {g.car}</span></div>
            </Link>
          </div>
        </div>
      </section>

      {vids.length > 0 && (
        <section className="chapter" id="garage-log">
          <div className="wrap">
            <div className="chapter-head"><Tag n="06">Garage Log</Tag><Link className="more" to="/garage-log">All videos</Link></div>
            <div className="log">
              <Link to={`/garage-log/${vids[0].id}`} className="log-lead">
                <Photo src={vids[0].thumb} alt="" />
                <span className="t-small">Latest · {fmt(vids[0].published)}</span>
                <span className="t-h2">{vids[0].title}</span>
              </Link>
              <ol className="log-list">
                {vids.slice(1, 5).map((v) => (
                  <li key={v.id}><Link to={`/garage-log/${v.id}`}><Photo src={v.thumb} alt="" /><span><span className="name">{v.title}</span><span className="t-small">{fmt(v.published)}</span></span></Link></li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      <section className="chapter tint" id="apparel">
        <div className="wrap goods">
          <Link to={`/shop/${hat.id}`} className="goods-ph"><Photo src={hat.images[0].src} contain alt={hat.name} sizes="(max-width: 860px) 100vw, 40vw" /></Link>
          <div>
            <Tag n="07">Apparel · {hat.tag}</Tag>
            <h2 className="t-display">{hat.name}</h2>
            <p className="price">{money(hat.price)}</p>
            <p className="t-lead">{hat.blurb}</p>
            <div className="actions"><button className="btn primary" onClick={() => cart.add(hat.id, opt, 1)}>Add to cart</button><Link className="more" to={`/shop/${hat.id}`}>Details</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
