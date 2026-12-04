import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, useLocation } from "react-router-dom";
import "./styles.css";
import App from "./App";
import { metaFor } from "./seo";
import { useVideos } from "./pages/GarageLog";

/** Keeps the tab title and description right as people click around. */
function Meta() {
  const { pathname } = useLocation();
  const vids = useVideos();
  useEffect(() => {
    const m = metaFor(pathname, vids || []);
    document.title = m.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", m.description);
  }, [pathname, vids]);
  return null;
}

createRoot(document.getElementById("root")).render(
  <StrictMode><BrowserRouter><Meta /><App /></BrowserRouter></StrictMode>
);
