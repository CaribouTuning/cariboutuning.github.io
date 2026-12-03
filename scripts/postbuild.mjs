// GitHub Pages serves static files only. Give each page its own index.html so direct links and
// refreshes work, and use the app shell as 404.html for dynamic routes (product, build, episode).
import { copyFileSync, mkdirSync } from "node:fs";
const routes = ["shop", "shop/rope-hat", "builds", "builds/350z", "builds/g37", "garage-log", "meets", "ecu-lab", "story", "thanks"];
const shell = "dist/index.html";
for (const r of routes) { mkdirSync(`dist/${r}`, { recursive: true }); copyFileSync(shell, `dist/${r}/index.html`); }
copyFileSync(shell, "dist/404.html");
console.log(`postbuild: ${routes.length} routes + 404.html`);
