import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { isXmas } from "./src/season.js";

/* Which homepage loop to use is decided when the site is built, by today's date in San Antonio,
   so the pre-built HTML and the browser agree and the right clip starts downloading at once.
   The deploy workflow rebuilds every 6 hours, so the tree loop comes on about 17 minutes after
   midnight on Dec 1 and the drift loop is back about 17 minutes after midnight on Jan 7. */
const tx = new Date(new Date().toLocaleString("en-US", { timeZone: "America/Chicago" }));

export default defineConfig({ plugins: [react()], base: "/", define: { __XMAS_HERO__: JSON.stringify(isXmas(tx)) } });
