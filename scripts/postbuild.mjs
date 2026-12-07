// Pre-builds every page as real HTML (so search engines read the content, titles and structured
// data without running JavaScript), then writes sitemap.xml, robots.txt and 404.html.
import { mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { pathToFileURL } from "node:url";
const { render, metaFor, schemaFor, routesFor, ARTICLES, site } = await import(pathToFileURL("dist-server/entry-server.js").href);
const SITE = site.url.replace(/\/+$/, ""); // the one place the address lives is src/config.js
const videos = existsSync("public/videos.json") ? JSON.parse(readFileSync("public/videos.json", "utf8")) : [];
const shell = readFileSync("dist/index.html", "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function page(path) {
  const m = metaFor(path, videos);
  const canon = SITE + (path === "/" ? "/" : path + "/");
  const head = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<link rel="canonical" href="${canon}" />`,
    m.noindex ? `<meta name="robots" content="noindex" />` : "",
    `<meta property="og:type" content="${m.article ? "article" : "website"}" />`,
    m.article ? `<meta property="article:published_time" content="${m.article.date}" />` : "",
    `<link rel="alternate" type="application/rss+xml" title="Caribou Tuning Journal" href="${SITE}/feed.xml" />`, `<meta property="og:site_name" content="Caribou Tuning" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`, `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${canon}" />`, `<meta property="og:image" content="${SITE}${m.article?.image || "/photos/z-sunset.jpg"}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    m.noindex ? "" : `<meta name="robots" content="max-image-preview:large" />`,
    `<script type="application/ld+json">${JSON.stringify(schemaFor(path, videos)).replace(/</g, "\\u003c")}</script>`,
  ].filter(Boolean).join("\n  ");
  return shell
    .replace(/<title>[\s\S]*?<\/title>\s*/, "")
    .replace(/<meta name="description"[^>]*>\s*/, "")
    .replace(/<meta property="og:(title|description|url|image)"[^>]*>\s*/g, "")
    .replace("</head>", `  ${head}\n</head>`)
    .replace('<div id="root"></div>', `<div id="root">${render(path, videos)}</div>`)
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
const today = new Date().toISOString().slice(0, 10);
const indexable = routes.filter((r) => !metaFor(r, videos).noindex);
writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map((r) => `  <url><loc>${SITE}${r === "/" ? "/" : r + "/"}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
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
