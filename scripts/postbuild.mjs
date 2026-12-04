// Pre-builds every page as real HTML (so search engines read the content, titles and structured
// data without running JavaScript), then writes sitemap.xml, robots.txt and 404.html.
import { mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { pathToFileURL } from "node:url";
const SITE = "https://cariboutuning.github.io";
const { render, metaFor, schemaFor, routesFor } = await import(pathToFileURL("dist-server/entry-server.js").href);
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
    `<meta property="og:type" content="website" />`, `<meta property="og:site_name" content="Caribou Tuning" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`, `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${canon}" />`, `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(schemaFor(path, videos)).replace(/</g, "\\u003c")}</script>`,
  ].filter(Boolean).join("\n  ");
  return shell
    .replace(/<title>[\s\S]*?<\/title>\s*/, "")
    .replace(/<meta name="description"[^>]*>\s*/, "")
    .replace(/<meta property="og:(title|description|url)"[^>]*>\s*/g, "")
    .replace("</head>", `  ${head}\n</head>`)
    .replace('<div id="root"></div>', `<div id="root">${render(path, videos)}</div>`);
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
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
rmSync("dist-server", { recursive: true, force: true });
console.log(`postbuild: pre-built ${routes.length} pages + 404, sitemap (${indexable.length} URLs), robots.txt`);
