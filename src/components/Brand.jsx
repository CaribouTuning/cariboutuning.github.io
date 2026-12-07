import { site } from "../config";

/** Section marker: a short red tag (the "remove before flight" streamer) plus a chapter number and name. */
export function Tag({ n, children, className = "" }) {
  return <p className={`tag ${className}`}>{n && <span className="n">{n}</span>}<span className="l">{children}</span></p>;
}

/** A small engraved-plate table, used for specs and facts. */
export function Plate({ rows, className = "" }) {
  return (
    <dl className={`plate ${className}`}>
      {rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
    </dl>
  );
}

/** Why "Caribou": the founder's story, on the light paper section. */
export function StoryChapter({ n = "01" }) {
  const B = site.brand;
  return (
    <section className="chapter" id="story">
      <div className="wrap story">
        <div className="story-side">
          <Tag n={n}>Why “Caribou”</Tag>
          <h2 className="t-display">{B.nameTitle}</h2>
          <img className="story-crest" src="/crest.svg" alt="The Caribou crest: a caribou skeleton and a C-7A on approach" width="220" height="234" loading="lazy" />
          <Plate rows={B.plane} className="box" />
        </div>
        <div className="story-body">
          {B.nameStory.map((p, i) => <p key={i}>{p}</p>)}
          <p className="sig">{B.nameBy}</p>
        </div>
      </div>
      <div className="wrap"><p className="pull">{B.oneOfUs}</p></div>
    </section>
  );
}

/** The three principles, stacked as numbered statements. */
export function Principles({ n = "02" }) {
  const B = site.brand;
  return (
    <section className="chapter" id="principles">
      <div className="wrap">
        <Tag n={n}>Principles</Tag>
        <ol className="principles">
          {B.values.map(([h, t], i) => (
            <li key={h}><span className="num">{String(i + 1).padStart(2, "0")}</span><h3>{h}</h3><p>{t}</p></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
