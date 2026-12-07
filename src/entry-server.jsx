import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App";
import { primeVideos } from "./pages/GarageLog";
export { metaFor, schemaFor, routesFor, ARTICLES } from "./seo";
export { site } from "./config";

export function render(url, videos) {
  primeVideos(videos);
  return renderToString(<StaticRouter location={url}><App /></StaticRouter>);
}
