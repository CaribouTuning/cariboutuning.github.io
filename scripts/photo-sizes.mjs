// Writes src/photo-sizes.json: the pixel size of every photo in public/photos, read from the
// JPEG headers. Photo.jsx puts these on each <img> as width/height, so browsers (and Google's
// page-experience checks) know every image's shape before it loads. Runs before every build.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

function jpegSize(buf) {
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const m = buf[i + 1], len = buf.readUInt16BE(i + 2);
    // SOF0-SOF15 carry the frame size (C4, C8 and CC are other markers)
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
    i += 2 + len;
  }
  return null;
}
const out = {};
for (const f of readdirSync("public/photos").filter((n) => /\.jpe?g$/i.test(n)).sort()) {
  const s = jpegSize(readFileSync(`public/photos/${f}`));
  if (s) out[`/photos/${f}`] = s;
}
writeFileSync("src/photo-sizes.json", JSON.stringify(out, null, 0) + "\n");
console.log(`photo-sizes: ${Object.keys(out).length} photos`);
