import { useEffect, useMemo, useRef, useState } from "react";
import { ENGINE, findMbt, geometry, runCycle } from "../lib/cycle";

/*
  One VQ35DE cylinder, live. The physics is src/lib/cycle.js (slider-crank, Wiebe, first law,
  Woschni). This component only draws it: the piston, rod and crank move with real kinematics,
  the flame grows with the Wiebe burn fraction, and the plots are the integrated trace. MBT is
  found by sweeping spark, never assumed. It is a Caribou explainer of the same physics ECU Lab
  runs, not a screenshot of ECU Lab, and the page says so.
*/

const DEF = { sparkBtdc: 25, cr: 10.3, burnDeg: 42, rpm: 4000 };
const P_MAX = 110;   // bar, fixed so traces stay comparable as you move the sliders
const TH0 = ENGINE.ivcDeg; const TH1 = ENGINE.evoDeg;
const CYCLE_MS = 7200;  // one 720° cycle on screen

const r = (ENGINE.strokeM * 1000) / 2;          // crank radius, mm
const L = r * ENGINE.rodRatio;                  // rod, mm
const B = ENGINE.boreM * 1000;                  // bore, mm
const CH = 30;                                  // pin to crown, mm (drawing only)

/** Cycle phase name for a 720° angle where 0 = TDC firing, −360..−180 intake. */
function stroke(phi) {
  if (phi < -180) return "Intake";
  if (phi < 0) return "Compression";
  if (phi < 180) return "Power";
  return "Exhaust";
}
const wrap = (a) => ((((a + 360) % 720) + 720) % 720) - 360;
const lift = (phi, open, close) => (phi > open && phi < close ? Math.sin(((phi - open) / (close - open)) * Math.PI) : 0);

function Slider({ label, unit, value, min, max, step, onChange, hint }) {
  return (
    <label className="lc-sl">
      <span className="lc-sl-top"><span>{label}</span><b>{value}{unit}</b></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} />
      {hint && <span className="lc-sl-hint">{hint}</span>}
    </label>
  );
}

export default function LiveCylinder() {
  const [s, setS] = useState(DEF);
  const [logPV, setLogPV] = useState(false);
  const set = (k) => (v) => setS((o) => ({ ...o, [k]: v }));

  const mbt = useMemo(() => findMbt({ cr: s.cr, burnDeg: s.burnDeg, rpm: s.rpm }), [s.cr, s.burnDeg, s.rpm]);
  const res = useMemo(() => runCycle(s), [s]);
  const best = useMemo(() => runCycle({ ...s, sparkBtdc: mbt.sparkBtdc }), [s, mbt.sparkBtdc]);
  const g = useMemo(() => geometry(s.cr), [s.cr]);
  const clearMm = (g.vc / ((Math.PI / 4) * ENGINE.boreM * ENGINE.boreM)) * 1000;

  // ---- plot geometry (SVG units) ----
  const PW = 560; const PH = 220; const PAD = { l: 44, r: 12, t: 12, b: 28 };
  const xTh = (th) => PAD.l + ((th - TH0) / (TH1 - TH0)) * (PW - PAD.l - PAD.r);
  const yP = (bar) => PH - PAD.b - (Math.min(bar, P_MAX) / P_MAX) * (PH - PAD.t - PAD.b);
  const vMin = g.vc / g.vd; const vMax = (g.vc + g.vd) / g.vd;
  const lv0 = Math.log(vMin * 0.9); const lv1 = Math.log(vMax * 1.05); const lp0 = Math.log(0.8); const lp1 = Math.log(P_MAX);
  const xV = (v) => (logPV ? PAD.l + ((Math.log(v / g.vd) - lv0) / (lv1 - lv0)) * (PW - PAD.l - PAD.r) : PAD.l + ((v / g.vd) / (vMax * 1.05)) * (PW - PAD.l - PAD.r));
  const yPV = (bar) => (logPV ? PH - PAD.b - ((Math.log(Math.max(bar, 0.8)) - lp0) / (lp1 - lp0)) * (PH - PAD.t - PAD.b) : yP(bar));
  const path = (tr, fx, fy) => tr.map((q, i) => `${i ? "L" : "M"}${fx(q).toFixed(1)},${fy(q).toFixed(1)}`).join("");
  const pTh = path(res.trace, (q) => xTh(q.th), (q) => yP(q.p / 1e5));
  const pThBest = path(best.trace, (q) => xTh(q.th), (q) => yP(q.p / 1e5));
  const pPVOpen = path(res.trace, (q) => xV(q.v), (q) => yPV(q.p / 1e5));
  const pPV = pPVOpen + "Z";
  const pPVBest = path(best.trace, (q) => xV(q.v), (q) => yPV(q.p / 1e5)) + "Z";

  // ---- animation: everything per frame goes through refs, React only re-renders on input ----
  const root = useRef(null);
  const el = useRef({});
  const reg = (k) => (n) => { el.current[k] = n; };
  const live = useRef({ res, s, xTh, yP, xV, yPV, clearMm });
  live.current = { res, s, xTh, yP, xV, yPV, clearMm };
  const [playing, setPlaying] = useState(true);
  const phiRef = useRef(-200);
  const playingRef = useRef(true); playingRef.current = playing;
  const ctl = useRef({ start() {}, stop() {} });

  const draw = (phi) => {
    const E = el.current; const { res: R, s: S, xTh: fx, yP: fy, xV: fv, yPV: fpv, clearMm: cm } = live.current;
    const th = phi * Math.PI / 180;
    const pin = r * Math.cos(th) + Math.sqrt(L * L - (r * Math.sin(th)) ** 2);
    const crown = pin + CH; const deck = r + L + CH + cm;
    const cx = r * Math.sin(th); const cy = r * Math.cos(th);
    E.piston?.setAttribute("y", (-crown).toFixed(2));
    E.rod?.setAttribute("x1", cx.toFixed(2)); E.rod?.setAttribute("y1", (-cy).toFixed(2)); E.rod?.setAttribute("y2", (-pin).toFixed(2));
    E.pinDot?.setAttribute("cy", (-pin).toFixed(2));
    E.crankArm?.setAttribute("x2", cx.toFixed(2)); E.crankArm?.setAttribute("y2", (-cy).toFixed(2));
    E.crankPin?.setAttribute("cx", cx.toFixed(2)); E.crankPin?.setAttribute("cy", (-cy).toFixed(2));
    E.gas?.setAttribute("y", (-deck).toFixed(2)); E.gas?.setAttribute("height", Math.max(0, deck - crown).toFixed(2));
    // Valves: intake opens around TDC overlap and closes at IVC; exhaust opens at EVO.
    const li = lift(phi > 180 ? phi - 720 : phi, -372, TH0); const le = lift(phi < -180 ? phi + 720 : phi, TH1, 372);
    E.vIn?.setAttribute("transform", `translate(0 ${(li * 9).toFixed(2)})`);
    E.vEx?.setAttribute("transform", `translate(0 ${(le * 9).toFixed(2)})`);
    // Charge state
    const closed = phi >= TH0 && phi <= TH1;
    let xb = 0; let pBar = 1;
    if (closed) {
      const i = Math.min(R.trace.length - 1, Math.max(0, Math.round((phi - TH0) / 0.5)));
      const q = R.trace[i]; xb = q.xb; pBar = q.p / 1e5;
    } else if (phi > TH1) { xb = 1; }
    const flameR = closed && phi > R.start ? Math.sqrt(xb) * (B * 0.9) : 0;
    E.flame?.setAttribute("r", flameR.toFixed(2));
    E.flame?.setAttribute("cy", (-deck).toFixed(2));
    E.flame?.setAttribute("opacity", closed ? 1 : 0);
    const exh = phi > TH1 ? Math.min(1, (phi - TH1) / 120) : 0;
    E.gas?.setAttribute("fill", phi > TH1 ? `rgba(120,110,100,${(0.55 - exh * 0.4).toFixed(2)})` : phi < TH0 ? "rgba(75,157,255,.16)" : "rgba(75,157,255,.24)");
    const sparkOn = phi >= -S.sparkBtdc && phi < -S.sparkBtdc + 10;
    E.spark?.setAttribute("opacity", sparkOn ? 1 : 0);
    // Plot cursors
    if (closed) {
      E.curTh?.setAttribute("cx", fx(phi).toFixed(1)); E.curTh?.setAttribute("cy", fy(pBar).toFixed(1));
      const i = Math.min(R.trace.length - 1, Math.max(0, Math.round((phi - TH0) / 0.5)));
      E.curPV?.setAttribute("cx", fv(R.trace[i].v).toFixed(1)); E.curPV?.setAttribute("cy", fpv(pBar).toFixed(1));
    }
    E.curTh?.setAttribute("opacity", closed ? 1 : 0); E.curPV?.setAttribute("opacity", closed ? 1 : 0);
    if (E.phase) E.phase.textContent = stroke(phi);
    if (E.angle) E.angle.textContent = `${Math.round(phi) > 0 ? "+" : ""}${Math.round(phi)}° ATDC`;
    if (E.pNow) E.pNow.textContent = closed ? `${pBar.toFixed(1)} bar` : "—";
    if (E.bNow) E.bNow.textContent = closed ? `${Math.round(xb * 100)}%` : phi > TH1 ? "100%" : "0%";
  };

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setPlaying(false); phiRef.current = 12; }
    draw(phiRef.current);
    let raf = 0; let last = 0; let visible = false;
    const tick = (t) => {
      if (last) phiRef.current = wrap(phiRef.current + ((t - last) / CYCLE_MS) * 720);
      last = t; draw(phiRef.current); raf = requestAnimationFrame(tick);
    };
    const start = () => { if (!raf && visible && playingRef.current) { last = 0; raf = requestAnimationFrame(tick); } };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); else stop(); }, { threshold: 0.1 });
    io.observe(root.current);
    ctl.current = { start, stop };
    return () => { stop(); io.disconnect(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (playing) ctl.current.start(); else ctl.current.stop(); }, [playing]);
  useEffect(() => { draw(phiRef.current); }); // redraw static frame after any input change

  const dWork = ((res.workJ - best.workJ) / best.workJ) * 100;
  const off = s.sparkBtdc - mbt.sparkBtdc;
  const cycleMs = (120000 / s.rpm).toFixed(0);
  const deckTop = -(r + L + CH + clearMm);

  return (
    <div className="lc" ref={root}>
      <div className="lc-grid">
        <figure className="lc-eng">
          <svg viewBox={`-78 ${(deckTop - 34).toFixed(1)} 156 ${(-(deckTop - 34) + 58).toFixed(1)}`} role="img" aria-label="Animated cross-section of one cylinder: piston, connecting rod and crank moving through the four strokes, with the flame spreading from the spark plug">
            <defs>
              <clipPath id="lc-bore"><rect x={-B / 2} y={deckTop} width={B} height={L + r + CH + 30} /></clipPath>
              <radialGradient id="lc-flame"><stop offset="0" stopColor="#ffd27a" /><stop offset=".45" stopColor="#ff7a2e" /><stop offset="1" stopColor="#c2271d" stopOpacity=".85" /></radialGradient>
            </defs>
            {/* block and head */}
            <rect x={-B / 2 - 9} y={deckTop - 20} width={B + 18} height={L + r + CH + 30} className="lc-block" />
            <rect x={-B / 2} y={deckTop} width={B} height={L + r + CH + 30} className="lc-bore" />
            <g clipPath="url(#lc-bore)">
              <rect ref={reg("gas")} x={-B / 2} width={B} />
              <circle ref={reg("flame")} cx="0" r="0" fill="url(#lc-flame)" />
            </g>
            <rect x={-B / 2 - 9} y={deckTop - 22} width={B + 18} height="22" className="lc-chead" />
            <g ref={reg("vIn")}><rect x={-B / 2 + 9} y={deckTop - 22} width="3" height="22" className="lc-stem" /><rect x={-B / 2 + 2} y={deckTop - 3} width="17" height="3" className="lc-valve in" /></g>
            <g ref={reg("vEx")}><rect x={B / 2 - 12} y={deckTop - 22} width="3" height="22" className="lc-stem" /><rect x={B / 2 - 19} y={deckTop - 3} width="17" height="3" className="lc-valve ex" /></g>
            <rect x="-2" y={deckTop - 24} width="4" height="22" className="lc-plug" />
            <circle ref={reg("spark")} cx="0" cy={deckTop + 1} r="5" className="lc-spark" opacity="0" />
            {/* moving parts */}
            <line ref={reg("rod")} x1="0" y1={-r} x2="0" y2={-(L + r)} className="lc-rod" />
            <rect ref={reg("piston")} x={-B / 2 + 1} y={-(r + L + CH)} width={B - 2} height={CH + 14} rx="2" className="lc-piston" />
            <circle ref={reg("pinDot")} cx="0" cy={-(L + r)} r="4" className="lc-pin" />
            <circle cx="0" cy="0" r={r + 9} className="lc-crankcase" />
            <line ref={reg("crankArm")} x1="0" y1="0" x2="0" y2={-r} className="lc-arm" />
            <circle cx="0" cy="0" r="7" className="lc-main" />
            <circle ref={reg("crankPin")} cx="0" cy={-r} r="6" className="lc-pin" />
          </svg>
          <figcaption className="lc-now">
            <span><i>Stroke</i><b ref={reg("phase")}>—</b></span>
            <span><i>Crank</i><b ref={reg("angle")}>—</b></span>
            <span><i>Cylinder</i><b ref={reg("pNow")}>—</b></span>
            <span><i>Burned</i><b ref={reg("bNow")}>—</b></span>
          </figcaption>
          <button type="button" className="lc-play" onClick={() => setPlaying((p) => !p)} aria-pressed={!playing}>{playing ? "Pause" : "Play"}</button>
        </figure>

        <div className="lc-side">
          <div className="lc-plot">
            <p className="lc-pt">Cylinder pressure vs crank angle <span>bar · ° ATDC · IVC → EVO</span></p>
            <svg viewBox={`0 0 ${PW} ${PH}`} role="img" aria-label={`Pressure trace. Peak ${res.peakBar.toFixed(0)} bar at ${res.peakDeg.toFixed(0)} degrees after top dead centre.`}>
              {[0, 25, 50, 75, 100].map((b) => <g key={b}><line x1={PAD.l} x2={PW - PAD.r} y1={yP(b)} y2={yP(b)} className="lc-grid-l" /><text x={PAD.l - 8} y={yP(b) + 4} className="lc-ax" textAnchor="end">{b}</text></g>)}
              {[-120, -60, 0, 60, 120].map((d) => <g key={d}><line x1={xTh(d)} x2={xTh(d)} y1={PAD.t} y2={PH - PAD.b} className={d === 0 ? "lc-tdc" : "lc-grid-l"} /><text x={xTh(d)} y={PH - 8} className="lc-ax" textAnchor="middle">{d === 0 ? "TDC" : d}</text></g>)}
              <rect x={xTh(res.start)} y={PAD.t} width={Math.max(0, xTh(Math.min(res.end, TH1)) - xTh(res.start))} height={PH - PAD.t - PAD.b} className="lc-burn" />
              <path d={pThBest} className="lc-ghost" />
              <path d={pTh} className="lc-line" />
              <line x1={xTh(-s.sparkBtdc)} x2={xTh(-s.sparkBtdc)} y1={PAD.t} y2={PH - PAD.b} className="lc-sparkline" />
              <circle ref={reg("curTh")} r="5" className="lc-cur" />
            </svg>
          </div>
          <div className="lc-plot">
            <p className="lc-pt">Pressure–volume loop <span>{logPV ? "log p · log V" : "bar · V / Vd"}</span>
              <button type="button" className="lc-tog" onClick={() => setLogPV((v) => !v)}>{logPV ? "Linear" : "Log–log"}</button></p>
            <svg viewBox={`0 0 ${PW} ${PH}`} role="img" aria-label={`Pressure-volume loop. Gross indicated work ${res.workJ.toFixed(0)} joules.`}>
              <path d={pPVBest} className="lc-ghost" />
              <path d={pPV} className="lc-loop" />
              <path d={pPVOpen} className="lc-line" />
              <line x1={PAD.l} x2={PW - PAD.r} y1={PH - PAD.b} y2={PH - PAD.b} className="lc-grid-l" />
              <text x={xV(g.vc)} y={PH - 8} className="lc-ax" textAnchor="middle">TDC</text>
              <text x={xV(g.vc + g.vd)} y={PH - 8} className="lc-ax" textAnchor="middle">BDC</text>
              <circle ref={reg("curPV")} r="5" className="lc-cur" />
            </svg>
          </div>
          <p className="lc-key"><span className="k-line" />This setting <span className="k-ghost" />Same engine at MBT <span className="k-burn" />Burn window <span className="k-spark" />Spark</p>
        </div>
      </div>

      <div className="lc-ctl">
        <div className="lc-sliders">
          <Slider label="Spark advance" unit="° BTDC" value={s.sparkBtdc} min={0} max={50} step={0.5} onChange={set("sparkBtdc")} hint={Math.abs(off) < 0.75 ? "At MBT" : off > 0 ? `${off.toFixed(1)}° past MBT` : `${(-off).toFixed(1)}° short of MBT`} />
          <Slider label="Compression ratio" unit=":1" value={s.cr} min={8} max={13.5} step={0.1} onChange={set("cr")} hint="VQ35DE: 10.3" />
          <Slider label="Burn duration" unit="°" value={s.burnDeg} min={24} max={72} step={1} onChange={set("burnDeg")} hint="Total Wiebe span; 10–90% is about half" />
          <Slider label="Engine speed" unit=" rpm" value={s.rpm} min={1500} max={7000} step={100} onChange={set("rpm")} hint={`One cycle takes ${cycleMs} ms; shown slowed down`} />
          <div className="lc-btns">
            <button type="button" className="btn" onClick={() => set("sparkBtdc")(mbt.sparkBtdc)}>Set spark to MBT</button>
            <button type="button" className="arrow light lc-reset" onClick={() => setS(DEF)}>Reset</button>
          </div>
        </div>
        <dl className="lc-read">
          <div><dt>Gross IMEP</dt><dd>{res.imepBar.toFixed(2)}<small> bar</small></dd></div>
          <div><dt>vs MBT</dt><dd className={dWork < -0.05 ? "neg" : ""}>{dWork > -0.05 ? "best" : `${dWork.toFixed(1)}%`}</dd></div>
          <div><dt>MBT here</dt><dd>{mbt.sparkBtdc.toFixed(1)}<small>° BTDC</small></dd></div>
          <div><dt>Peak pressure</dt><dd>{res.peakBar.toFixed(0)}<small> bar @ {res.peakDeg.toFixed(0)}° ATDC</small></dd></div>
          <div><dt>50% burned</dt><dd>{res.mfb50 == null ? "—" : res.mfb50.toFixed(1)}<small>° ATDC</small></dd></div>
          <div><dt>Indicated eff.</dt><dd>{(res.eff * 100).toFixed(1)}<small>%</small></dd></div>
          <div><dt>Lost to walls</dt><dd>{(res.wallFrac * 100).toFixed(1)}<small>%</small></dd></div>
          <div><dt>Heat released</dt><dd>{res.q.toFixed(0)}<small> J</small></dd></div>
        </dl>
      </div>
    </div>
  );
}

