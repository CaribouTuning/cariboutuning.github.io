// Pulls the latest uploads from the Caribou YouTube channel's public RSS feed into public/videos.json.
import { writeFileSync } from "node:fs";
const HANDLE = "https://www.youtube.com/@cariboutuning";
const out = new URL("../public/videos.json", import.meta.url);
const dec = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
try {
  const page = await (await fetch(HANDLE, { headers: { "Accept-Language": "en" } })).text();
  const id = (page.match(/"channelId":"(UC[\w-]{22})"/) || page.match(/channel\/(UC[\w-]{22})/) || [])[1];
  if (!id) throw new Error("channel id not found");
  const xml = await (await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`)).text();
  const vids = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
    const vid = (e.match(/<yt:videoId>([^<]+)/) || [])[1];
    // Shorts carry hashtags in the title; keep the words, drop the tags, and flag them.
    const raw = dec((e.match(/<title>([^<]*)/) || [])[1] || "");
    const short = /(^|\s)#\w/.test(raw);
    const title = raw.replace(/(^|\s)#\w+/g, " ").replace(/\s{2,}/g, " ").trim();
    return { id: vid, title, short, published: (e.match(/<published>([^<]+)/) || [])[1], thumb: `https://i.ytimg.com/vi/${vid}/hqdefault.jpg` };
  }).filter((v) => v.id);
  writeFileSync(out, JSON.stringify(vids, null, 1));
  console.log(`videos.json: ${vids.length} videos from ${id}`);
} catch (e) {
  console.warn("Could not refresh videos:", e.message);
  process.exitCode = 0;
}
