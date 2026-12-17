// Screen-records the live site (or the live ECU Lab app) at a true 1080x1920 phone resolution,
// driven by a JSON plan, using the DevTools screencast. Optionally taps the page's own Web Audio
// output (the ECU Lab engine sound) so the clip keeps its real sound.
//
// usage: node record.cjs plan.json outdir
// writes: outdir/00000.jpg ... + outdir/index.json {frames:[[t,file]], marks:{name:t}, audio, audio_offset}
//         outdir/audio.webm when the plan sets "audio": true and the page made sound
// Times in index.json are seconds from the first recorded frame.
//
// Plan format (see references/spec.md):
// { "base": "https://cariboutuning.com", "viewport": "phone" | "desktop" | {width,height,scale,mobile},
//   "evergreen": false, "audio": false,
//   "steps": [ ["goto","/consulting/"], ["wait",1500], ["start"], ["scroll","#request",1500], ... ] }
const { chromium, devices } = require('playwright');
const fs = require('fs');
const path = require('path');

const [planPath, out] = process.argv.slice(2);
if (!planPath || !out) { console.error('usage: node record.cjs plan.json outdir'); process.exit(1); }
const plan = JSON.parse(fs.readFileSync(planPath, 'utf8'));
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const VIEWPORTS = {
  // 432x768 CSS px at 2.5x = exactly 1080x1920 device pixels, the size of the final video.
  phone: { width: 432, height: 768, scale: 2.5, mobile: true },
  // 16:10 desktop at 1.5x = 1920x1200, for a landscape card.
  desktop: { width: 1280, height: 800, scale: 1.5, mobile: false },
};

(async () => {
  const vp = typeof plan.viewport === 'object' ? plan.viewport : VIEWPORTS[plan.viewport || 'phone'];
  const base = plan.base || 'https://cariboutuning.com';
  // Without --force-device-scale-factor the screencast delivers CSS-pixel frames (432x768), which
  // look soft once scaled up. With it, frames arrive at full device resolution.
  const b = await chromium.launch({ args: [`--force-device-scale-factor=${vp.scale}`, '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({
    viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.scale,
    isMobile: vp.mobile, hasTouch: vp.mobile,
    userAgent: vp.mobile ? devices['iPhone 15 Pro Max'].userAgent : undefined,
  });
  if (plan.evergreen) {
    // Record the site as it looks outside the Christmas season: drop data-season the moment
    // index.html sets it, and hide the snow canvas (the only seasonal piece driven by JS).
    await ctx.addInitScript(() => {
      const de = document.documentElement;
      new MutationObserver(() => { if (de.hasAttribute('data-season')) de.removeAttribute('data-season'); })
        .observe(de, { attributes: true, attributeFilter: ['data-season'] });
      document.addEventListener('DOMContentLoaded', () => {
        const s = document.createElement('style'); s.textContent = 'canvas.snow{display:none!important}'; document.head.appendChild(s);
      });
    });
  }
  if (plan.audio) {
    // Mirror every connection to the speakers into a MediaRecorder. Nothing is synthesised:
    // the file holds exactly what the page played. The recorder starts when the page first
    // makes sound after ["start"]; its offset from the first frame is saved in index.json.
    await ctx.addInitScript(() => {
      const orig = AudioNode.prototype.connect;
      const begin = (c) => {
        if (window.__rec || !window.__want) return;
        window.__chunks = [];
        window.__rec = new MediaRecorder(c.__tap.stream, { mimeType: 'audio/webm;codecs=opus', audioBitsPerSecond: 160000 });
        window.__rec.ondataavailable = (e) => window.__chunks.push(e.data);
        window.__rec.start(250); window.__audioT0 = Date.now() / 1000;
      };
      AudioNode.prototype.connect = function (dst, ...rest) {
        if (dst instanceof AudioDestinationNode) {
          const c = this.context;
          if (!c.__tap) { c.__tap = c.createMediaStreamDestination(); window.__tapCtx = c; }
          orig.call(this, c.__tap); begin(c);
        }
        return orig.call(this, dst, ...rest);
      };
      window.__startTap = () => { window.__want = true; if (window.__tapCtx) begin(window.__tapCtx); };
      window.__stopTap = () => new Promise((res) => {
        if (!window.__rec) return res(null);
        window.__rec.onstop = async () => {
          const buf = new Uint8Array(await new Blob(window.__chunks).arrayBuffer()); let s = '';
          for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
          res({ b64: btoa(s), t0: window.__audioT0 });
        };
        window.__rec.stop();
      });
    });
  }
  const p = await ctx.newPage();
  const cdp = await ctx.newCDPSession(p);
  const frames = []; const marks = {}; let rec = false;
  cdp.on('Page.screencastFrame', (f) => {
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
    if (!rec) return;
    const file = path.join(out, `${String(frames.length).padStart(5, '0')}.jpg`);
    fs.writeFileSync(file, Buffer.from(f.data, 'base64'));
    frames.push([f.metadata.timestamp, path.basename(file)]);
  });
  // Eased scroll in page. `to` is a pixel offset, a selector (lands 90px below the sticky
  // header), or {offsetTop: selector} (exact section top, for sticky slide-over panels).
  const scroll = (to, ms) => p.evaluate(([to, ms]) => new Promise((res) => {
    let target;
    if (typeof to === 'number') target = to;
    else if (to && to.offsetTop) target = document.querySelector(to.offsetTop).offsetTop;
    else if (to && to.by) target = scrollY + to.by;
    else target = document.querySelector(to).getBoundingClientRect().top + scrollY - 90;
    const from = scrollY, s = performance.now();
    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const step = (n) => { const k = Math.min((n - s) / ms, 1); window.scrollTo(0, from + (target - from) * ease(k)); k < 1 ? requestAnimationFrame(step) : res(); };
    requestAnimationFrame(step);
  }), [to, ms]);
  // Scroll inside a scrollable element instead of the window (e.g. an app panel).
  const scrollIn = (sel, by, ms) => p.evaluate(([sel, by, ms]) => new Promise((res) => {
    const el = document.querySelector(sel); const from = el.scrollTop, s = performance.now();
    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const step = (n) => { const k = Math.min((n - s) / ms, 1); el.scrollTop = from + by * ease(k); k < 1 ? requestAnimationFrame(step) : res(); };
    requestAnimationFrame(step);
  }), [sel, by, ms]);
  let wallT0 = 0;

  for (const [op, ...a] of plan.steps) {
    switch (op) {
      case 'goto': await p.goto(a[0].startsWith('http') ? a[0] : base + a[0], { waitUntil: 'networkidle' }); break;
      case 'wait': await sleep(a[0]); break;
      case 'start':
        await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: Math.round(vp.width * vp.scale), maxHeight: Math.round(vp.height * vp.scale), everyNthFrame: 1 });
        await sleep(300);
        // The screencast only sends a frame when the page repaints, so a still page would leave
        // the clip empty until something moves. Seed it with a screenshot at time zero.
        wallT0 = Date.now() / 1000;
        fs.writeFileSync(path.join(out, '00000.jpg'), await p.screenshot({ type: 'jpeg', quality: 92 }));
        frames.push([wallT0, '00000.jpg']); rec = true;
        if (plan.audio) await p.evaluate(() => window.__startTap());
        break;
      case 'mark': marks[a[0]] = +(Date.now() / 1000 - wallT0).toFixed(3); break;
      case 'scroll': await scroll(a[0], a[1] || 1200); break;
      case 'scrollIn': await scrollIn(a[0], a[1], a[2] || 1200); break;
      case 'jump': await p.evaluate((to) => { const el = document.querySelector(to); window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 90); }, a[0]); break;
      case 'click': await p.locator(a[0]).first().click({ timeout: 8000 }); break;
      case 'clickIf': { const l = p.locator(a[0]).first(); if (await l.count()) await l.click({ timeout: 8000 }); break; }
      case 'type': { const l = p.locator(a[0]).first(); await l.focus(); await l.pressSequentially(a[1], { delay: a[2] || 55 }); break; }
      case 'hold': { // press and hold the pointer on an element for a[1] ms (e.g. the rev pad)
        const bb = await p.locator(a[0]).first().boundingBox();
        await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down(); await sleep(a[1]); await p.mouse.up(); break;
      }
      case 'drag': { // drag from an element's centre by (dx, dy) CSS px over a[3] ms (e.g. turn a 3-D view)
        const bb = await p.locator(a[0]).first().boundingBox(); const x = bb.x + bb.width / 2, y = bb.y + bb.height / 2;
        const n = Math.max(2, Math.round((a[3] || 1500) / 16));
        await p.mouse.move(x, y); await p.mouse.down();
        for (let i = 1; i <= n; i++) { const k = i / n, e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; await p.mouse.move(x + a[1] * e, y + a[2] * e); await sleep(16); }
        await p.mouse.up(); break;
      }
      case 'eval': await p.evaluate(a[0]); break;
      case 'stop': rec = false; break;
      default: throw new Error('unknown step ' + op);
    }
  }
  rec = false;
  await cdp.send('Page.stopScreencast').catch(() => {});
  const t0 = wallT0; // every time below is seconds after ["start"]
  const index = { size: [Math.round(vp.width * vp.scale), Math.round(vp.height * vp.scale)],
    frames: frames.map(([t, f]) => [+(t - t0).toFixed(4), f]), marks };
  if (plan.audio) {
    const a = await p.evaluate(() => window.__stopTap());
    if (a) {
      fs.writeFileSync(path.join(out, 'audio.webm'), Buffer.from(a.b64, 'base64'));
      index.audio = 'audio.webm'; index.audio_offset = +(a.t0 - t0).toFixed(4);
    } else console.log('note: the page made no sound');
  }
  fs.writeFileSync(path.join(out, 'index.json'), JSON.stringify(index));
  const dur = index.frames.at(-1)[0];
  console.log(`${frames.length} frames over ${dur.toFixed(2)} s (${(frames.length / dur).toFixed(1)} fps), size ${index.size.join('x')}`, JSON.stringify(marks), index.audio ? `audio offset ${index.audio_offset}s` : '');
  await b.close();
})();
