/*
  One cylinder's closed cycle, from intake valve close to exhaust valve open, for the live
  model on the ECU Lab page. It is a deliberately small, single-zone version of the physics
  ECU Lab runs, so every line here can be checked by hand:

    - Slider-crank volume:   V(θ) = Vc + Vd/2 · (R + 1 − cos θ − √(R² − sin² θ)),  R = rod ÷ crank radius
    - Wiebe heat release:    x_b = 1 − exp(−a · ((θ − θ₀)/Δθ)^(m+1)),  a = 5, m = 2
    - First law, ideal gas:  dp = (γ − 1)/V · dQ − γ · p/V · dV
    - Indicated work:        W = ∮ p dV  (trapezoids),  gross IMEP = W / Vd
    - Wall heat (Woschni):   h = 3.26 · B^−0.2 · p^0.8 · T^−0.55 · w^0.8,  dQ_wall = h · A · (T − T_wall) · dt

  Geometry is the VQ35DE's published 95.5 × 81.4 mm and 10.3:1. The constants that are not
  published (IVC, EVO, flame delay, burn length, the two gammas, the Woschni constants) are the
  same values ECU Lab uses, so the two agree on shape. What this version leaves out, on purpose
  and said so on the page: a separate end-gas zone (so no knock), blowby, crevices, gas exchange
  and friction. It is one well-stirred zone, so it reads a little high on peak pressure.
*/
export const ENGINE = {
  name: "VQ35DE",
  boreM: 0.0955,
  strokeM: 0.0814,
  rodRatio: 3.5,        // connecting rod ÷ crank radius; 1.75 × stroke, typical of production V6s
  ivcDeg: -135,         // intake valve closes 45° after BDC (ECU Lab IVC_BASE_ABDC)
  evoDeg: 130,          // exhaust valve opens 50° before BDC (ECU Lab EVO_ATDC)
  pIvcPa: 100e3,        // wide open throttle, naturally aspirated
  tIvcK: 330,           // fresh charge warmed by the port and residual gas
  afrStoich: 14.7,
  lhvJkg: 43.4e6,       // gasoline lower heating value
  combEff: 0.98,
  flameDelayDeg: 8,     // spark to appreciable heat release (ECU Lab FLAME_DEVELOPMENT_DEG)
  gammaU: 1.35,         // unburned charge
  gammaB: 1.235,        // burned products, dissociated (ECU Lab GAMMA_BURNED)
  wiebeA: 5,
  wiebeM: 2,
  wallK: 450,           // mean chamber wall temperature (ECU Lab WALL_TEMP_K)
  woschni: { k: 3.26, c1: 2.28, c2: 3.24e-3 }, // published constants, p in kPa
};
const R_AIR = 287.05;
const rad = (d) => (d * Math.PI) / 180;

export function geometry(cr, e = ENGINE) {
  const vd = (Math.PI / 4) * e.boreM * e.boreM * e.strokeM;
  return { vd, vc: vd / (cr - 1), r: e.strokeM / 2, L: (e.strokeM / 2) * e.rodRatio };
}

/** Piston travel from TDC as a fraction of the stroke (0 at TDC, 1 at BDC). */
export function pistonFrac(thDeg, e = ENGINE) {
  const t = rad(thDeg); const R = e.rodRatio; const s = Math.sin(t);
  return (R + 1 - Math.cos(t) - Math.sqrt(R * R - s * s)) / 2;
}

export function volume(thDeg, g, e = ENGINE) { return g.vc + g.vd * pistonFrac(thDeg, e); }

export function burned(thDeg, start, dur, e = ENGINE) {
  if (thDeg <= start) return 0;
  const f = (thDeg - start) / dur;
  return 1 - Math.exp(-e.wiebeA * Math.pow(f, e.wiebeM + 1));
}

/**
 * @param {{cr:number, sparkBtdc:number, burnDeg:number, stepDeg?:number}} input
 */
/** Exposed chamber area: head and piston crown plus the liner the piston has uncovered. */
function wallAreaM2(v, e) {
  const a = (Math.PI / 4) * e.boreM * e.boreM;
  return 2 * a + Math.PI * e.boreM * (v / a);
}

export function runCycle({ cr, sparkBtdc, burnDeg, rpm = 4000, stepDeg = 0.5 }, e = ENGINE) {
  const g = geometry(cr, e);
  const v0 = volume(e.ivcDeg, g, e);
  const mass = (e.pIvcPa * v0) / (R_AIR * e.tIvcK);
  const q = (mass / e.afrStoich) * e.lhvJkg * e.combEff;
  const start = -sparkBtdc + e.flameDelayDeg;
  const sp = 2 * e.strokeM * (rpm / 60);              // mean piston speed, m/s
  const dtPerDeg = 1 / (6 * rpm);                     // seconds per crank degree
  const W = e.woschni;
  // Motored pressure (no burn) for Woschni's combustion term, from the IVC state.
  const motored = (vv) => e.pIvcPa * Math.pow(v0 / vv, e.gammaU);
  const wallLoss = (pp, vv, xbb, dDeg) => {
    const T = pp * vv / (mass * R_AIR);
    const vel = W.c1 * sp + (xbb > 0 ? W.c2 * (g.vd * e.tIvcK) / (e.pIvcPa * v0) * Math.max(0, pp - motored(vv)) : 0);
    const h = W.k * Math.pow(e.boreM, -0.2) * Math.pow(pp / 1000, 0.8) * Math.pow(T, -0.55) * Math.pow(vel, 0.8);
    return h * wallAreaM2(vv, e) * (T - e.wallK) * dtPerDeg * dDeg;
  };
  let p = e.pIvcPa; let v = v0; let xb = 0; let w = 0; let qWall = 0;
  let peak = p; let peakDeg = e.ivcDeg; let mfb50 = null;
  const trace = [{ th: e.ivcDeg, p, v, xb }];
  for (let th = e.ivcDeg; th < e.evoDeg - 1e-9; th += stepDeg) {
    const th2 = Math.min(th + stepDeg, e.evoDeg);
    const v2 = volume(th2, g, e);
    const xb2 = burned(th2, start, burnDeg, e);
    const gam = e.gammaU + (e.gammaB - e.gammaU) * (xb + xb2) / 2;
    const vm = (v + v2) / 2; const dv = v2 - v;
    const lost = wallLoss(p, v, xb, th2 - th);
    const dq = q * (xb2 - xb) - lost;
    // Predictor-corrector on the first law keeps the half-degree step accurate.
    const k1 = (gam - 1) / vm * dq - gam * p / vm * dv;
    const pp = p + k1;
    const k2 = (gam - 1) / vm * dq - gam * pp / vm * dv;
    const p2 = p + (k1 + k2) / 2;
    w += ((p + p2) / 2) * dv;
    if (mfb50 === null && xb2 >= 0.5) mfb50 = th + stepDeg * (0.5 - xb) / Math.max(xb2 - xb, 1e-9);
    p = p2; v = v2; xb = xb2; qWall += lost;
    if (p > peak) { peak = p; peakDeg = th2; }
    trace.push({ th: th2, p, v, xb });
  }
  return { trace, g, q, workJ: w, imepBar: w / g.vd / 1e5, peakBar: peak / 1e5, peakDeg, mfb50, eff: w / q, wallFrac: qWall / q, start, end: start + burnDeg };
}

/** Spark advance that gives the most indicated work, found by sweeping it. */
export function findMbt({ cr, burnDeg, rpm = 4000 }, e = ENGINE) {
  let best = 0; let bestW = -Infinity;
  for (let s = 0; s <= 60; s += 0.5) {
    const w = runCycle({ cr, sparkBtdc: s, burnDeg, rpm, stepDeg: 1 }, e).workJ;
    if (w > bestW) { bestW = w; best = s; }
  }
  return { sparkBtdc: best, workJ: bestW };
}
