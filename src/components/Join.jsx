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
      const r = await fetch(site.joinEndpoint, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ json: { email: email.trim(), source, company } }) });
      if (r.ok) nav("/thanks/"); else setState("err");
    } catch { setState("err"); }
  };
  return (
    <form onSubmit={submit} noValidate>
      <div className="signup">
        <input type="email" inputMode="email" autoComplete="email" placeholder="Email address" aria-label="Email address" value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }} />
        <button className="btn" disabled={state === "busy"}>{state === "busy" ? "Sending…" : cta}</button>
      </div>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} style={{ position: "absolute", left: "-9999px" }} aria-hidden="true" />
      {state === "bad" && <p className="msg">Enter a valid email address.</p>}
      {state === "err" && <p className="msg">Couldn't send. Email us at <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.</p>}
      <p className="fine">Unsubscribe any time.</p>
    </form>
  );
}
