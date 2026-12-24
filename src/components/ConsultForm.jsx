import { useEffect, useRef, useState } from "react";
import { site } from "../config";

const FIELDS = [
  ["name", "Your name", "input", { autoComplete: "name", required: true }],
  ["email", "Email", "input", { type: "email", inputMode: "email", autoComplete: "email", required: true }],
  ["car", "Car (year, model, engine)", "input", { placeholder: "2006 350Z, VQ35DE", required: true }],
  ["budget", "Rough budget", "input", {}],
  ["mods", "What it has now", "textarea", { rows: 3, placeholder: "Mods, tune, anything that's been changed" }],
  ["goal", "What you want from it", "textarea", { rows: 3, placeholder: "More power, a reliable daily, track days, a problem fixed…" }],
  ["message", "Anything else", "textarea", { rows: 3 }],
];

export const consultMail = `mailto:${site.email}?subject=${encodeURIComponent("Consultation")}&body=${encodeURIComponent("Car (year, model, engine):\nWhat it has now:\nWhat you want from it:\nBudget:\n")}`;

/** Consultation request. Emailed to Caribou's inbox through the Floot relay; nothing is stored on this site. */
export default function ConsultForm() {
  const [v, setV] = useState({ company: "" });
  const [state, setState] = useState("idle"); // idle | busy | sent | err
  const [msg, setMsg] = useState("");
  const done = useRef(null);
  const set = (k) => (e) => { e.target.removeAttribute("aria-invalid"); setV((o) => ({ ...o, [k]: e.target.value })); if (state === "err") setState("idle"); };

  /* The "Got it" block is much shorter than the form, so on a phone the page shrinks under the
     visitor and they'd land on the FAQ. Bring the message into view and give it focus, so it's
     seen (and read out by screen readers) and nobody sends twice thinking it failed. */
  useEffect(() => {
    if (state !== "sent" || !done.current) return;
    const el = done.current, r = el.getBoundingClientRect();
    if (r.top < 80 || r.bottom > innerHeight) {
      el.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
    el.focus({ preventScroll: true });
  }, [state]);

  const submit = async (e) => {
    e.preventDefault();
    const val = (k) => (v[k] || "").trim();
    if (!val("name")) return fail("Add your name.", "name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val("email"))) return fail("Enter a valid email address so I can reply.", "email");
    if (!val("car")) return fail("Tell me what car it is.", "car");
    setState("busy");
    try {
      const body = Object.fromEntries(["name", "email", "car", "budget", "mods", "goal", "message", "company"].map((k) => [k, val(k)]).filter(([, x]) => x));
      const r = await fetch(site.consultEndpoint, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ json: { ...body, source: "consulting page" } }), signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined });
      if (r.ok) { setState("sent"); return; }
      let m = "";
      try { m = JSON.parse(await r.text())?.json?.error || ""; } catch { /* not JSON */ }
      fail(r.status === 400 && m ? m : "");
    } catch { fail(""); }
  };
  /* Show the message and, for a missing field, put the cursor in that field so it's on screen. */
  function fail(m, field) {
    setMsg(m); setState("err");
    if (field) { const el = document.querySelector(`.cf [name="${field}"]`); el?.setAttribute("aria-invalid", "true"); el?.focus(); }
  }

  if (state === "sent") {
    return (
      <div className="cf-done" role="status" tabIndex={-1} ref={done}>
        <p className="t-h3">Got it, {(v.name || "").trim().split(" ")[0]}.</p>
        <p className="t-body">Your request is in my inbox. I'll reply to {v.email.trim()} with whether I can help and what comes next.</p>
      </div>
    );
  }
  return (
    <form className="cf" onSubmit={submit} noValidate>
      {FIELDS.map(([k, label, tag, attrs]) => {
        const { required, ...rest } = attrs;
        const Tag = tag;
        return (
          <label key={k} className={`cf-f ${tag === "textarea" ? "wide" : ""}`}>
            <span>{label}{required ? "" : <em> (optional)</em>}</span>
            <Tag name={k} value={v[k] || ""} onChange={set(k)} aria-required={required || undefined} {...rest} />
          </label>
        );
      })}
      {/* Spam trap. The JSON key stays "company" for the relay, but the field's name is one that
          browser and contact-card autofill never match, so a real visitor can't fill it by accident. */}
      <input type="text" name="cf_x7" tabIndex={-1} autoComplete="off" data-1p-ignore="" data-lpignore="true" data-bwignore="" value={v.company} onChange={set("company")} style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} aria-hidden="true" />
      <div className="cf-foot">
        <button className="btn" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Send request"}</button>
        <p className="cf-note">Prefer email? <a className="link" href={consultMail}>{site.email}</a></p>
      </div>
      {state === "err" && (
        <p className="cf-err" role="alert">
          {msg || <>Couldn't send that. Email me instead at <a className="link" href={consultMail}>{site.email}</a>.</>}
        </p>
      )}
    </form>
  );
}
