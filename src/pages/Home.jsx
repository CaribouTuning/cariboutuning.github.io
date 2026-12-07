import { Link } from "react-router-dom";
import { PHOTOS, site } from "../config";
import { cart, money } from "../cart";
import Photo, { bigThumb } from "../components/Photo";
import { Eyebrow, Plate, No } from "../components/Brand";
import { useVideos, fmt } from "./GarageLog";
import { consultMail } from "./Other";

const spec = (b, k) => b.specs.find((s) => s[0] === k)?.[1];

export default function Home() {
  const hat = site.products[0];
  const vids = (useVideos() || []).filter((v) => !v.short);
  const opt = Object.fromEntries(Object.entries(hat.options).map(([k, v]) => [k, v[0]]));
  const B = site.brand;
  const [z, g] = site.builds;
  return (
    <>
      {/* 1. Opening: the car, full screen, under the masthead. */}
      <section className="hero">
        <Photo className="hero-ph" src={PHOTOS.hero} pos="40% 64%" alt="The Caribou 350Z at dusk" eager sizes="100vw" />
        <div className="hero-in">
          <div className="hero-top wrap">
            <p className="hero-kick">Nissan VQ tuning and performance consulting<br />San Antonio, Texas</p>
          </div>
          <div className="hero-bot wrap">
            <p className="hero-tag t-serif"><i>{B.tagline[0]}</i> {B.tagline[1]}</p>
            <div className="hero-cta"><Link className="btn light" to="/consulting">Book a consultation</Link><Link className="arrow light" to="/builds/350z">See the 350Z</Link></div>
          </div>
          <h1 className="hero-mast"><span className="sr">Caribou Tuning</span><span aria-hidden="true">CARIBOU</span></h1>
        </div>
      </section>

      {/* 2. The mission, given the whole width and room to breathe. */}
      <section className="sec cream mission" data-reveal>
        <div className="wrap">
          <Eyebrow>Our mission</Eyebrow>
          <p className="mission-line t-serif">{B.missionHead} <i>{B.missionTail}</i></p>
          <div className="mission-foot">
            <p className="t-body">{B.intro}</p>
            <Link className="arrow" to="/story">Read the story</Link>
          </div>
        </div>
      </section>

      {/* 3. The cars: dark, cinematic, asymmetric. */}
      <section className="sec dark cars" id="builds">
        <div className="wrap">
          <div className="sec-head" data-reveal><Eyebrow>The cars</Eyebrow><h2 className="t-display">Two VQs. <i>One garage.</i></h2></div>
          <article className="car car-a" data-reveal>
            <Link to={`/builds/${z.id}`} className="car-ph zoom"><Photo src={PHOTOS.zField} pos="50% 70%" alt={`${z.car}, ${z.role.toLowerCase()}`} sizes="(max-width: 860px) 100vw, 58vw" /></Link>
            <div className="car-tx">
              <No n={1} />
              <h3 className="t-display">{z.name}</h3>
              <p className="t-body">{z.summary}</p>
              <Plate rows={[["Car", z.car], ["Engine", spec(z, "Engine")], ["Status", z.status]]} />
              <Link className="arrow light" to={`/builds/${z.id}`}>The full build</Link>
            </div>
          </article>
          <article className="car car-b" data-reveal>
            <Link to={`/builds/${g.id}`} className="car-ph zoom"><Photo src={g.img} pos="50% 66%" alt={`${g.car}, ${g.role.toLowerCase()}`} sizes="(max-width: 860px) 100vw, 46vw" /></Link>
            <div className="car-tx">
              <No n={2} />
              <h3 className="t-display">{g.name}</h3>
              <p className="t-body">{g.summary}</p>
              <Plate rows={[["Car", g.car], ["Engine", spec(g, "Engine")], ["Status", g.status]]} />
              <Link className="arrow light" to={`/builds/${g.id}`}>The full build</Link>
            </div>
          </article>
        </div>
      </section>

      {/* 4. Full-bleed band with the line that sums up who this is for. */}
      <section className="band">
        <Photo src={PHOTOS.zWalk} pos="50% 74%" alt="Matthew walking past the 350Z on a dirt lot" sizes="100vw" />
        <div className="band-in wrap" data-reveal><p className="t-serif band-q">{B.oneOfUs}</p></div>
      </section>

      {/* 5. Consulting: what's on offer, as big numbered rows. */}
      <section className="sec cream consult" id="consulting">
        <div className="wrap consult-grid">
          <div className="consult-l" data-reveal>
            <Eyebrow>Consulting</Eyebrow>
            <h2 className="t-display">Talk it through <i>before you spend the money.</i></h2>
            <p className="t-body">One-on-one tuning and performance advice from the person who builds and tunes the cars on this site.</p>
            <div className="actions"><a className="btn" href={consultMail}>Ask about a consultation</a><Link className="arrow" to="/consulting">How it works</Link></div>
          </div>
          <ol className="rows" data-reveal>{site.services.map(([n, d], i) => (
            <li key={n}><span className="row-n">{String(i + 1).padStart(2, "0")}</span><div><h3 className="t-h3">{n}</h3><p className="t-body">{d}</p></div></li>
          ))}</ol>
        </div>
      </section>

      {/* 6. ECU Lab: the one red section on the page. */}
      <section className="sec red lab" id="ecu-lab">
        <div className="wrap lab-grid">
          <div className="lab-tx" data-reveal>
            <p className="lab-mark">ECU&nbsp;Lab</p>
            <h2 className="t-display">See what a tune <i>actually does.</i></h2>
            <p className="t-body">A free engine-management simulator that runs in your browser. Adjust the fuel, spark, VE and boost tables on a VQ35DE, make a pull on the dyno and see the result. No account and nothing to install.</p>
            <div className="actions"><Link className="btn light" to="/ecu-lab">Open ECU Lab</Link><span className="lab-note">Free · Runs in the browser</span></div>
          </div>
          <Link to="/ecu-lab" className="lab-ph zoom" data-reveal><Photo src={PHOTOS.ecuLab} pos="0% 0%" alt="ECU Lab's fuel table editor" sizes="(max-width: 860px) 100vw, 60vw" /></Link>
        </div>
      </section>

      {/* 7. Garage Log: one big feature and a strip of recent episodes. */}
      {vids.length > 0 && (
        <section className="sec dark log" id="garage-log">
          <div className="wrap">
            <div className="sec-head row" data-reveal><div><Eyebrow>Garage Log</Eyebrow><h2 className="t-display">Every install, <i>on camera.</i></h2></div><Link className="arrow light" to="/garage-log">All videos</Link></div>
            <Link to={`/garage-log/${vids[0].id}`} className="log-feat zoom" data-reveal>
              <span className="log-media"><Photo src={bigThumb(vids[0].thumb)} fallback={vids[0].thumb} alt="" sizes="(max-width: 860px) 100vw, 1200px" /><span className="log-play" aria-hidden="true" /></span>
              <span className="log-cap"><span className="t-small-d">Latest · {fmt(vids[0].published)}</span><span className="log-title">{vids[0].title}</span></span>
            </Link>
            <ol className="strip" data-reveal>
              {vids.slice(1, 5).map((v) => (
                <li key={v.id}><Link to={`/garage-log/${v.id}`} className="zoom"><Photo src={v.thumb} alt="" sizes="(max-width: 860px) 70vw, 300px" /><span className="strip-t">{v.title}</span><span className="t-small-d">{fmt(v.published)}</span></Link></li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* 8. Why Caribou: heritage, told short, with the crest. */}
      <section className="sec cream heritage">
        <div className="wrap heritage-grid" data-reveal>
          <img className="heritage-crest" src="/crest.svg" alt="The Caribou crest: a caribou skeleton and a C-7A on approach" width="320" height="340" loading="lazy" />
          <div>
            <Eyebrow>Why “Caribou”</Eyebrow>
            <h2 className="t-display">{B.nameTitle}</h2>
            <p className="t-body lg">{B.nameStory[0]}</p>
            <Plate rows={B.plane} className="inline" />
            <Link className="arrow" to="/story">The rest of the story</Link>
          </div>
        </div>
      </section>

      {/* 9. Apparel: product presented big on white. */}
      <section className="sec bone goods" id="apparel">
        <div className="wrap goods-grid">
          <Link to={`/shop/${hat.id}`} className="goods-main" data-reveal><Photo src={hat.images[0].src} contain alt={hat.name} sizes="(max-width: 860px) 100vw, 50vw" /></Link>
          <div className="goods-tx" data-reveal>
            <Eyebrow>{hat.tag}</Eyebrow>
            <h2 className="t-display">{hat.name}</h2>
            <p className="goods-price">{money(hat.price)}</p>
            <p className="t-body">{hat.blurb}</p>
            <div className="actions"><button className="btn" onClick={() => cart.add(hat.id, opt, 1)}>Add to cart</button><Link className="arrow" to={`/shop/${hat.id}`}>Details</Link></div>
            <Link to={`/shop/${hat.id}`} className="goods-alt zoom"><Photo src={PHOTOS.hatSpoiler} pos="50% 30%" alt="The rope hat on the 350Z's spoiler" sizes="(max-width: 860px) 100vw, 30vw" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
