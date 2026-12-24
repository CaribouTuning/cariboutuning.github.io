// Pre-builds every page as real HTML (so search engines read the content, titles and structured
// data without running JavaScript), then writes sitemap.xml, robots.txt and 404.html.
import { mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { pathToFileURL } from "node:url";
const { render, metaFor, schemaFor, routesFor, ARTICLES, site } = await import(pathToFileURL("dist-server/entry-server.js").href);
const SITE = site.url.replace(/\/+$/, ""); // the one place the address lives is src/config.js
const videos = existsSync("public/videos.json") ? JSON.parse(readFileSync("public/videos.json", "utf8")) : [];
const shell = readFileSync("dist/index.html", "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Share preview cards (1200x630) live in public/og/, made by scripts/og-cards.mjs.
// A page uses its own card when one exists, else its section's, else the default.
function ogImage(path, m) {
  const slug = path === "/" ? "home" : path.slice(1).replace(/\//g, "-");
  const section = path.split("/")[1] || "home";
  for (const name of [slug, section]) if (existsSync(`public/og/${name}.jpg`)) return `/og/${name}.jpg`;
  if (m.article?.image) return m.article.image;
  return existsSync("public/og/home.jpg") ? "/og/home.jpg" : "/photos/z-sunset.jpg";
}

const ITALIC_UP = /^\/(builds|ecu-lab|meets)(\/|$)|^\/404$/;
function page(path) {
  const m = metaFor(path, videos);
  const canon = SITE + (path === "/" ? "/" : path + "/");
  const head = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    path === "/404" ? "" : `<link rel="canonical" href="${canon}" />`, // the 404 page has no address of its own
    m.noindex ? `<meta name="robots" content="noindex" />` : "",
    `<meta property="og:type" content="${m.article ? "article" : "website"}" />`,
    m.article ? `<meta property="article:published_time" content="${m.article.date}" />` : "",
    `<link rel="alternate" type="application/rss+xml" title="Caribou Tuning Journal" href="${SITE}/feed.xml" />`, `<meta property="og:site_name" content="Caribou Tuning" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`, `<meta property="og:description" content="${esc(m.description)}" />`,
    path === "/404" ? "" : `<meta property="og:url" content="${canon}" />`, `<meta property="og:image" content="${SITE}${ogImage(path, m)}" />`,
    `<meta property="og:image:width" content="1200" />`, `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    m.noindex ? "" : `<meta name="robots" content="max-image-preview:large" />`,
    `<script type="application/ld+json">${JSON.stringify(schemaFor(path, videos)).replace(/</g, "\\u003c")}</script>`,
  ].filter(Boolean).join("\n  ");
  return shell
    .replace(/<title>[\s\S]*?<\/title>\s*/, "")
    .replace(/<meta name="description"[^>]*>\s*/, "")
    .replace(/<meta property="og:(title|description|url|image)"[^>]*>\s*/g, "")
    .replace("</head>", `  ${head}\n</head>`)
    // Archivo Italic (the race-number face) is only above the fold on these pages; elsewhere it
    // loads when the footer needs it instead of competing with the hero image.
    .replace(/\s*<link rel="preload" href="\/fonts\/archivo-italic-latin\.woff2"[^>]*>/, ITALIC_UP.test(path) ? "$&" : "")
    // Rendered with the trailing slash every real address has, so the pre-built nav marks the current page.
    .replace('<div id="root"></div>', `<div id="root">${render(path === "/" || path === "/404" ? path : path + "/", videos)}</div>`)
    // The video list goes into the page too, so the browser starts with exactly what was pre-built.
    .replace("</body>", `<script>window.__VIDEOS__=${JSON.stringify(videos).replace(/</g, "\\u003c")}</script>\n</body>`);
}

const routes = routesFor(videos);
for (const r of routes) {
  const dir = r === "/" ? "dist" : `dist${r}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, page(r));
}
writeFileSync("dist/404.html", page("/404"));

// /discord/ — the permanent Discord address. Every link on the site (and anything shared
// elsewhere) points here; this page forwards to whatever invite is in src/config.js.
mkdirSync("dist/discord", { recursive: true });
writeFileSync("dist/discord/index.html", `<!doctype html>
<html lang="en"><head><meta charset="utf-8" />
<title>Caribou Tuning Discord</title>
<meta name="robots" content="noindex" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta http-equiv="refresh" content="0; url=${esc(site.discordInvite)}" />
<link rel="canonical" href="${esc(site.discordInvite)}" />
<script>location.replace(${JSON.stringify(site.discordInvite)});</script>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0e0d0c;color:#efe8da;font:18px/1.5 system-ui,sans-serif;text-align:center;padding:24px}a{color:#e2382c}</style>
</head><body><p>Taking you to the Caribou Tuning Discord.<br /><a href="${esc(site.discordInvite)}">Tap here if nothing happens.</a></p></body></html>
`);
// /meets/<date>.ics: an "Add to calendar" file for each upcoming meet in src/config.js.
// Times in the config are San Antonio local; the file stores them in UTC so every calendar agrees.
const utc = (date, hm) => {
  const [y, mo, d] = date.split("-").map(Number), [h, mi] = hm.split(":").map(Number);
  const guess = Date.UTC(y, mo - 1, d, h, mi);
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(guess)).map((p) => [p.type, p.value]));
  const local = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute);
  return new Date(guess - (local - guess)).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
};
const icsText = (t) => String(t).replace(/[\\;,]/g, (c) => "\\" + c).replace(/\n/g, "\\n");
mkdirSync("dist/meets", { recursive: true });
for (const m of site.meets.filter((x) => x.start)) {
  writeFileSync(`dist/meets/${m.date}.ics`, [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Caribou Tuning//Meets//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${m.date}-${m.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}@${new URL(SITE).hostname}`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`,
    `DTSTART:${utc(m.date, m.start)}`,
    `DTEND:${utc(m.date, m.end || m.start)}`,
    `SUMMARY:${icsText(m.name)}`,
    `LOCATION:${icsText(m.place)}`,
    `DESCRIPTION:${icsText([m.what, m.tickets, m.url].filter(Boolean).join("\n"))}`,
    ...(m.url ? [`URL:${m.url}`] : []),
    "END:VEVENT", "END:VCALENDAR", "",
  ].join("\r\n"));
}

// /contact.vcf — the "Save contact" card offered to people who scan the Caribou QR code
// (homepage with ?ref=qr). Built from src/config.js so it never drifts from the site.
const vEsc = (s) => String(s).replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\;");
const links = [["Website", SITE + "/"], ...site.socials.filter((s) => s.url.startsWith("http")).map((s) => [s.name, s.url]), ["Discord", SITE + site.discordUrl]];
writeFileSync("dist/contact.vcf", [
  "BEGIN:VCARD", "VERSION:3.0",
  "N:Pease;Matthew;;;", "FN:Matthew Pease", `ORG:${vEsc("Caribou Tuning")}`, "TITLE:Founder",
  `EMAIL;TYPE=INTERNET,WORK:${site.email}`,
  "ADR;TYPE=WORK:;;;San Antonio;TX;;USA",
  ...links.flatMap(([label, url], i) => [`item${i + 1}.URL:${url}`, `item${i + 1}.X-ABLabel:${vEsc(label)}`]),
  `NOTE:${vEsc("Nissan VQ tuning and performance consulting, San Antonio TX.")}`,
  // the crest as the contact photo; vCard 3.0 wants base64 folded at 75 characters
  ("PHOTO;ENCODING=b;TYPE=JPEG:" + readFileSync("public/contact-photo.jpg").toString("base64")).match(/.{1,74}/g).join("\r\n "),
  "END:VCARD", "",
].join("\r\n"));
const indexable = routes.filter((r) => !metaFor(r, videos).noindex);
// <lastmod> only where we know a real date (an article's last update, a video's upload date).
// Stamping every page with the build date tells Google nothing, so it learns to ignore it.
const lastmod = (r) => {
  const [, sec, id] = r.split("/");
  if (sec === "journal" && id) { const a = ARTICLES.find((x) => x.slug === id); return a && (a.updated || a.date); }
  if (sec === "garage-log" && id) { const v = videos.find((x) => x.id === id); return v && v.published.slice(0, 10); }
  if (sec === "journal") return ARTICLES.map((a) => a.updated || a.date).sort().pop();
  if (sec === "garage-log") return videos.map((v) => v.published.slice(0, 10)).sort().pop();
  return null;
};
writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map((r) => { const d = lastmod(r); return `  <url><loc>${SITE}${r === "/" ? "/" : r + "/"}</loc>${d ? `<lastmod>${d}</lastmod>` : ""}</url>`; }).join("\n")}\n</urlset>\n`);
const rssDate = (d) => new Date(d + "T12:00:00Z").toUTCString();
writeFileSync("dist/feed.xml", `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Caribou Tuning Journal</title>
  <link>${SITE}/journal/</link>
  <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />
  <description>Articles on tuning, engine management and the cars from Caribou Tuning, San Antonio, TX.</description>
  <language>en-us</language>
${ARTICLES.map((a) => `  <item>
    <title>${esc(a.title)}</title>
    <link>${SITE}/journal/${a.slug}/</link>
    <guid>${SITE}/journal/${a.slug}/</guid>
    <pubDate>${rssDate(a.date)}</pubDate>
    <description>${esc(a.description)}</description>
  </item>`).join("\n")}
</channel>
</rss>
`);
if (!/\.github\.io$/.test(new URL(SITE).hostname)) writeFileSync("dist/CNAME", new URL(SITE).hostname + "\n"); // custom domain
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
rmSync("dist-server", { recursive: true, force: true });
console.log(`postbuild: pre-built ${routes.length} pages + 404, sitemap (${indexable.length} URLs), robots.txt`);
