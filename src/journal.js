/* The Journal: articles written as Markdown files in /content/articles.
   Each file starts with a short header between --- lines:
     title, description, date (YYYY-MM-DD), category, and optionally draft: true.
   Drafts are built at their address so they can be read before release, but they are
   kept out of the Journal list, the sitemap, the RSS feed and search results. */
const files = import.meta.glob("/content/articles/*.md", { query: "?raw", import: "default", eager: true });

function parse(path, raw) {
  const slug = path.split("/").pop().replace(/\.md$/, "");
  const m = raw.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const meta = {};
  if (m) for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
  }
  const body = m ? m[2] : raw;
  const words = body.split(/\s+/).filter(Boolean).length;
  return {
    slug, title: meta.title || slug, description: meta.description || "", date: meta.date || "",
    category: meta.category || "Tuning", image: meta.image || "", pos: meta.imagePos || "50% 50%", alt: meta.imageAlt || "", updated: meta.updated || "", draft: meta.draft === "true",
    minutes: Math.max(1, Math.round(words / 230)), body,
  };
}

export const ALL_ARTICLES = Object.entries(files).map(([p, raw]) => parse(p, raw)).sort((a, b) => b.date.localeCompare(a.date));
// VITE_DRAFTS=1 shows drafts in the lists too, for previewing the Journal locally. Never set it on the live site.
const SHOW_DRAFTS = import.meta.env.VITE_DRAFTS === "1";
export const ARTICLES = ALL_ARTICLES.filter((a) => SHOW_DRAFTS || !a.draft);
export const findArticle = (slug) => ALL_ARTICLES.find((a) => a.slug === slug);

/* A small Markdown reader: headings, paragraphs, lists, quotes, bold, italics, links and code. */
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
function inline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => {
      if (!/^(https?:|mailto:|\/|#)/.test(u)) return t; // anything else (javascript:, data:) stays plain text
      const ext = /^https?:/.test(u);
      return `<a href="${u.replace(/"/g, "%22")}"${ext ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`;
    });
}
export function toHtml(md) {
  const out = [];
  const blocks = md.trim().split(/\n\s*\n/);
  for (const b of blocks) {
    const lines = b.split("\n");
    const h = b.match(/^(#{2,4})\s+(.*)$/);
    if (h && lines.length === 1) { out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); continue; }
    if (lines.every((l) => /^\s*[-*]\s+/.test(l))) { out.push(`<ul>${lines.map((l) => `<li>${inline(l.replace(/^\s*[-*]\s+/, ""))}</li>`).join("")}</ul>`); continue; }
    if (lines.every((l) => /^\s*\d+\.\s+/.test(l))) { out.push(`<ol>${lines.map((l) => `<li>${inline(l.replace(/^\s*\d+\.\s+/, ""))}</li>`).join("")}</ol>`); continue; }
    if (lines.every((l) => /^>\s?/.test(l))) { out.push(`<blockquote><p>${inline(lines.map((l) => l.replace(/^>\s?/, "")).join(" "))}</p></blockquote>`); continue; }
    out.push(`<p>${inline(lines.join(" "))}</p>`);
  }
  return out.join("\n");
}
