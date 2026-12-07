// Tells Bing / DuckDuckGo / Yahoo (via IndexNow) which pages exist, right after a deploy.
import { readFileSync, readdirSync } from "node:fs";
const SITE = (readFileSync("src/config.js", "utf8").match(/url: "(https:\/\/[^"]+)"/) || [, "https://cariboutuning.github.io"])[1];
const key = readdirSync("public").find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, -4);
const urls = [...readFileSync("dist/sitemap.xml", "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).hostname, key, keyLocation: `${SITE}/${key}.txt`, urlList: urls }) });
console.log(`IndexNow: ${urls.length} URLs -> HTTP ${r.status}`);
