import { useSyncExternalStore } from "react";
import { site } from "./config";

const KEY = "caribou_cart";
const product = (id) => site.products.find((p) => p.id === id);
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "[]").filter((l) => product(l.id)?.status === "live" && l.qty > 0); } catch { return []; } };
let state = { lines: typeof window === "undefined" ? [] : load(), open: false };
const subs = new Set();
const set = (next) => { state = { ...state, ...next }; if (next.lines) { try { localStorage.setItem(KEY, JSON.stringify(state.lines)); } catch {} } subs.forEach((f) => f()); };

export const cart = {
  subscribe: (f) => { subs.add(f); return () => subs.delete(f); },
  get: () => state,
  product,
  add(id, opt, qty = 1) {
    const p = product(id); if (!p || p.status !== "live") return;
    const k = JSON.stringify(opt);
    const lines = state.lines.map((l) => ({ ...l }));
    const ex = lines.find((l) => l.id === id && JSON.stringify(l.opt) === k);
    if (ex) ex.qty = Math.min(20, ex.qty + qty); else lines.push({ id, opt, qty });
    set({ lines, open: true });
  },
  setQty: (i, q) => set({ lines: state.lines.map((l, n) => (n === i ? { ...l, qty: Math.max(1, Math.min(20, q)) } : l)) }),
  remove: (i) => set({ lines: state.lines.filter((_, n) => n !== i) }),
  open: () => set({ open: true }),
  close: () => set({ open: false }),
  totals: () => ({ sub: state.lines.reduce((a, l) => a + (product(l.id)?.price ?? 0) * l.qty, 0), count: state.lines.reduce((a, l) => a + l.qty, 0) }),
};
export const useCart = () => useSyncExternalStore(cart.subscribe, cart.get, cart.get);
export const money = (n) => "$" + n.toFixed(2);
