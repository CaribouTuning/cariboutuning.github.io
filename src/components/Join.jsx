import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { site } from "../config";

/** Email sign-up. Sent to Caribou's inbox through a small relay; nothing is stored on this site. */
export default function Join({ source = "website", cta = "Subscribe" }) {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [state, setState] = useState("idle");
  const submit = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setState("bad"); return; }
    setState("busy");
    try {
      const r = await fetch(site.joinEndpoint, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ json: { email: email.trim(), source, company } }), signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined });
      if (r.ok) nav("/thanks/"); else setState("err");
    } catch { setState("err"); }
  };
  return (
    <form onSubmit={submit} noValidate>
      <div className="signup">
        <input type="email" inputMode="email" autoComplete="email" placeholder="Email address" aria-label="Email address" value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }} />
        <button className="btn" disabled={state === "busy"}>{state === "busy" ? "Sending…" : cta}</button>
      </div>
      {/* Spam trap: JSON key "company" for the relay, a field name autofill never matches. */}
      <input type="text" name="j_x7" tabIndex={-1} autoComplete="off" data-1p-ignore="" data-lpignore="true" data-bwignore="" value={company} onChange={(e) => setCompany(e.target.value)} style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} aria-hidden="true" />
      {state === "bad" && <p className="msg" role="alert">Enter a valid email address.</p>}
      {state === "err" && <p className="msg" role="alert">Couldn't send. Email us at <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.</p>}
      <p className="fine">Unsubscribe any time.</p>
    </form>
  );
}
