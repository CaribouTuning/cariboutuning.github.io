import { Link } from "react-router-dom";
import { PHOTOS, site } from "../config";
import { cart, money } from "../cart";
import Photo from "../components/Photo";
import { Tag, Plate, StoryChapter, Principles } from "../components/Brand";
import { useVideos, fmt } from "./GarageLog";
import { consultMail } from "./Other";

export default function Home() {
  const hat = site.products[0];
  const vids = useVideos();
  const opt = Object.fromEntries(Object.entries(hat.options).map(([k, v]) => [k, v[0]]));
  const B = site.brand;
  const [z, g] = site.builds;
  return (
    <>
      {/* Mission first: the photo sits above it on phones and beside it on desktop. */}
      <section className="hero">
        <div className="hero-copy">
          <Tag>Our mission</Tag>
          <h1 className="t-display xl">{B.missionHead}</h1>
          <p className="hero-tail">{B.missionTail}</p>
          <p className="hero-intro">{B.intro}</p>
          <div className="actions"><Link className="btn primary" to="/story">Read the story</Link><Link className="btn" to="/ecu-lab">Try ECU Lab, free</Link></div>
        </div>
        <figure className="hero-ph">
          <Photo src={PHOTOS.zField} pos="50% 64%" alt="The Caribou 350Z, mismatched panels and all, on a dirt lot in Texas" eager sizes="(max-width: 860px) 100vw, 45vw" />
          <figcaption>The 350Z project, as it sits.</figcaption>
        </figure>
        <Plate className="hero-plate" rows={[["Est.", "In a parking lot"], ["Based", site.location], ["Named for", "C-7A Caribou"], ["Platform", "Nissan VQ"], ["Motto", B.tagline.join(" ")]]} />
      </section>

      <StoryChapter n="01" />
      <Principles n="02" />

      {/* ECU Lab: the mission in software form. Screenshot bleeds off the left edge. */}
      <section className="chapter dark2 bleed-l">
        <div className="bleed-media"><Photo src={PHOTOS.ecuLab} pos="0% 0%" alt="ECU Lab's fuel table editor" sizes="(max-width: 860px) 100vw, 55vw" /></div>
        <div className="bleed-copy">
          <Tag n="03">ECU Lab</Tag>
          <h2 className="t-display">Learn to tune without paying anyone to keep it secret.</h2>
          <p className="t-lead">A free engine-management simulator that runs in your browser. Tune fuel, spark, VE and boost tables on a VQ35DE, then pull it on the dyno. No account, nothing to install.</p>
          <div className="actions"><Link className="btn primary" to="/ecu-lab">Open ECU Lab</Link></div>
        </div>
      </section>

      <section className="chapter">
        <div className="wrap split">
          <div>
            <Tag n="04">Consulting</Tag>
            <h2 className="t-display">Talk it through before you spend the money.</h2>
            <p className="t-lead">One-on-one tuning and performance advice from the person building the cars.</p>
            <div className="actions"><a className="btn primary" href={consultMail}>Ask about a consultation</a><Link className="more" to="/consulting">How it works</Link></div>
          </div>
          <ol className="svc">{site.services.map(([n, d], i) => <li key={n}><span className="num">{String(i + 1).padStart(2, "0")}</span><div><h3 className="t-h3">{n}</h3><p className="t-muted">{d}</p></div></li>)}</ol>
        </div>
      </section>

      {/* Builds: unequal pair, the project car leads. */}
      <section className="chapter">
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

      {vids && vids.length > 0 && (
        <section className="chapter">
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

      <section className="chapter paper">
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
