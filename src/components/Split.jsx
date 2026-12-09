import { Children, cloneElement, isValidElement } from "react";

/*
  Splits a headline into words so each one can rise out of its own mask (see .w in styles.css).
  Keeps nested elements such as <i> intact and numbers every word in reading order, so the
  stagger runs left to right across the whole line. The text and its order are unchanged, so
  screen readers and search engines read the heading exactly as written.
*/
function split(node, ctx) {
  if (typeof node === "string" || typeof node === "number") {
    return String(node).split(/(\s+)/).map((w) => (w === "" ? null : /^\s+$/.test(w) ? " " : (
      <span className="w" key={`w${ctx.k++}`}><span style={{ "--i": ctx.i++ }}>{w}</span></span>
    )));
  }
  if (isValidElement(node) && node.props.children != null) {
    return cloneElement(node, { key: node.key ?? `e${ctx.k++}` }, Children.map(node.props.children, (c) => split(c, ctx)));
  }
  return node;
}

export default function Split({ children }) {
  const ctx = { i: 0, k: 0 };
  return <>{Children.map(children, (c) => split(c, ctx))}</>;
}
