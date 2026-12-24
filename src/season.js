/*
  The Christmas season on the site: December 1 to January 6 (Twelfth Night), by the visitor's
  own clock. index.html sets data-season="xmas" on <html> before the page paints, so the CSS
  never flashes; components that need JavaScript (the snow) ask isXmas() themselves.
  Outside those dates nothing seasonal shows, so the theme switches itself off.
*/
export function isXmas(d = new Date()) {
  const m = d.getMonth();
  return m === 11 || (m === 0 && d.getDate() <= 6);
}

/* Caribou is in San Antonio, so dates on the site (video upload days, which meets are still
   upcoming) are worked out in Texas time, not UTC and not the visitor's zone. */
export const TZ = "America/Chicago";
/** Today's date in San Antonio as "YYYY-MM-DD". */
export const txDay = (d = new Date()) => d.toLocaleDateString("en-CA", { timeZone: TZ });
/** The time in San Antonio as "HH:MM", 24-hour. */
export const txTime = (d = new Date()) => d.toLocaleTimeString("en-GB", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
/** A meet stays listed until its end time on the day (or the end of the day if it has none). */
export const meetUpcoming = (m, now = new Date()) => { const t = txDay(now); return m.date > t || (m.date === t && txTime(now) < (m.end || "23:59")); };
