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
