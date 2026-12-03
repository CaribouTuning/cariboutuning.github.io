import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { site } from "../config";

/** Email sign-up. Sends to Caribou's inbox through the small Floot relay; no address is stored on this site. */
export default function Join({ source = "website", cta = "Join" }) {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [state, setState] = useState("idle");
  const submit = async (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setState("bad"); return; }
    setState("busy");
    try {
      await fetch(site.joinEndpoint, {
        method: "POST", mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({ json: { email: email.trim(), source, company } }),
      });
      nav("/thanks");
    } catch { setState("err"); }
  };
  return (
    <form onSubmit={submit} noValidate>
      <div className="ct-email">
        <input type="email" inputMode="email" autoComplete="email" placeholder="you@email.com" aria-label="Email address" value={email} onChange={(e) => { setEmail(e.target.value); setState("idle"); }} />
        <button className="ct-btn red" disabled={state === "busy"}>{state === "busy" ? "Sending…" : cta}</button>
      </div>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} style={{ position: "absolute", left: "-9999px" }} aria-hidden="true" />
      {state === "bad" && <p className="ct-msg ct-red">That email doesn't look right.</p>}
      {state === "err" && <p className="ct-msg ct-red">Couldn't send. Email us instead: <a href={`mailto:${site.email}`}>{site.email}</a></p>}
      <p className="ct-fine">Drops, builds and meet dates. No spam, unsubscribe any time.</p>
    </form>
  );
}
