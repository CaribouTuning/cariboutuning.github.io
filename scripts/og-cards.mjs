// Makes the share preview images (1200x630) that show when a page link is posted to
// iMessage, Facebook, Discord, X and so on. Run after adding a page or an article:
//   node scripts/og-cards.mjs
// Needs Playwright with Chromium (dev machine only; the deploy just serves the JPEGs in public/og/).
// postbuild.mjs picks public/og/<page>.jpg for each page, falling back to its section's card, then home.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { site } from "../src/config.js";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const root = new URL("..", import.meta.url);
const photo = (f) => pathToFileURL(new URL(`public/photos/${f}`, root).pathname).href;
const crest = readFileSync(new URL("public/crest.svg", root), "utf8");

const b = Object.fromEntries(site.builds.map((x) => [x.id, x]));
const CARDS = [
  ["home", "z-sunset.jpg", "50% 60%", "Nissan VQ tuning · San Antonio, TX", "Built from the garage. <i>Built for legacy.</i>"],
  ["consulting", "g37-wall.jpg", "55% 58%", "Free one-on-one tuning and performance help", "Tuning and performance <i>consulting.</i>"],
  ["builds", "fleet.jpg", "50% 60%", "Two cars, every mod listed", "The <i>builds.</i>"],
  ["builds-350z", "z-field.jpg", "50% 68%", b["350z"].role || "Project car", `${b["350z"].car.replace(/ 350Z$/, "")} <i>350Z.</i>`],
  ["builds-g37", "g37-austin.jpg", "60% 46%", b.g37.role || "Daily driver", `Infiniti <i>G37 coupe.</i>`],
  ["ecu-lab", "ecu-lab.jpg", "50% 50%", "ECU Lab · free tuning simulator", "Learn to tune <i>without risking an engine.</i>"],
  ["garage-log", "z-night.jpg", "50% 55%", "Every episode from the parking lot", "The garage <i>log.</i>"],
  ["shop", "hat-front.jpg", "20% 45%", "Caribou Tuning shop", "Drop 001: <i>the rope hat.</i>"],
  ["story", "z-field.jpg", "50% 68%", "The Caribou story", "Named after <i>a workhorse.</i>"],
  ["meets", "g37-austin.jpg", "50% 55%", "San Antonio car meets", "Where the cars <i>will be.</i>"],
  ["journal", "hat-engine.jpg", "50% 60%", "Tuning answers from the garage", "The <i>journal.</i>"],
];

// Articles: the article's own photo when it has one, else a plain dark card. Drafts too, so a card is ready when one is approved.
const dir = new URL("content/articles/", root);
for (const f of readdirSync(dir).filter((f) => f.endsWith(".md"))) {
  const fm = readFileSync(new URL(f, dir), "utf8").match(/^---\n([\s\S]*?)\n---/)?.[1] || "";
  const get = (k) => (fm.match(new RegExp(`^${k}:\\s*"?(.*?)"?\\s*$`, "m")) || [])[1] || "";
  const img = get("image").replace(/^\/photos\//, "");
  CARDS.push([`journal-${f.replace(/\.md$/, "")}`, img || null, get("imagePos") || null, `Journal · ${get("category") || "Tuning"}`, get("title")]);
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/&lt;(\/?)i>/g, "<$1i>");
const html = ([, img, pos, kick, title]) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&display=block" rel="stylesheet">
<style>
*{box-sizing:border-box}html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body{position:relative;background:#0e0d0c;color:#efe8da;font-family:Archivo,sans-serif}
.ph{position:absolute;inset:0;background:url("${img ? photo(img) : ""}") ${pos || "50% 50%"}/cover no-repeat}
.sc{position:absolute;inset:0;background:${img ? "linear-gradient(90deg,rgba(14,13,12,.86) 0%,rgba(14,13,12,.55) 52%,rgba(14,13,12,.1) 100%),linear-gradient(0deg,rgba(14,13,12,.7) 0%,rgba(14,13,12,0) 45%)" : "none"}}
.bar{position:absolute;left:0;top:0;bottom:0;width:14px;background:#c4261c}
.in{position:absolute;left:72px;right:${img ? 300 : 260}px;top:64px;bottom:64px;display:flex;flex-direction:column;justify-content:space-between}
.kick{font-size:24px;font-weight:600;letter-spacing:.01em;color:rgba(239,232,218,.78)}
h1{margin:0;font-family:Anton,Impact,sans-serif;font-weight:400;text-transform:uppercase;line-height:.98;letter-spacing:.005em;font-size:96px}
h1 i{font-style:normal;color:#e2382c}
.mark{display:flex;align-items:center;gap:16px}
.mark svg{width:58px;height:62px}
.mark b{font-style:italic;font-stretch:125%;font-weight:900;font-size:30px;letter-spacing:-.035em}
.mark span{font-size:20px;color:rgba(239,232,218,.7);margin-left:6px}
.big{position:absolute;right:-40px;bottom:-60px;width:360px;opacity:${img ? 0 : 0.14}}
.big svg{width:100%;height:auto}
</style></head><body>
<div class="ph"></div><div class="sc"></div><div class="bar"></div>
<div class="big">${crest}</div>
<div class="in"><div class="kick">${esc(kick)}</div><h1>${esc(title)}</h1>
<div class="mark">${crest}<b>CARIBOU</b><span>${new URL(site.url).hostname}</span></div></div>
<script>
// shrink the headline until it fits its box
const h=document.querySelector("h1"),box=document.querySelector(".in");
const fit=()=>{let s=96;h.style.fontSize=s+"px";while(s>44&&(h.scrollWidth>h.clientWidth+1||box.scrollHeight>box.clientHeight+1)){s-=2;h.style.fontSize=s+"px"}};
document.fonts.ready.then(()=>{fit();document.body.dataset.ready=1});
</script></body></html>`;

const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
const browser = await chromium.launch(proxy ? { proxy: { server: proxy } } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
const out = new URL("public/og/", root);
mkdirSync(out, { recursive: true });
for (const card of CARDS) {
  const tmp = new URL(`.og-${card[0]}.html`, out);
  writeFileSync(tmp, html(card));
  await page.goto(tmp.href);
  await page.waitForSelector("body[data-ready]", { timeout: 20000 });
  await page.screenshot({ path: new URL(`${card[0]}.jpg`, out).pathname, type: "jpeg", quality: 84 });
  (await import("node:fs")).rmSync(tmp);
  console.log("og/" + card[0] + ".jpg");
}
await browser.close();
