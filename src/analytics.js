import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/* Visitor counts: GoatCounter (cariboutuning.goatcounter.com). No cookies and nothing stored
   in the browser, so no consent banner is needed; the Privacy page says what it records.
   count.js is loaded in index.html and counts the first page of a visit by itself. The site
   then changes pages without a reload, so each later page is counted here. */
export function useCountPageviews() {
  const { pathname } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    try { window.goatcounter?.count?.({ path: pathname }); } catch { /* blocked or not loaded yet */ }
  }, [pathname]);
}
