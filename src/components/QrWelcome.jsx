import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { site } from "../config";

/** Shown only to people who arrive by scanning the Caribou QR code (?ref=qr).
    Phones can't add a contact straight from a scan, so this card offers the one-tap save. */
export default function QrWelcome() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("ref") === "qr") setOpen(true);
  }, []);
  if (!open) return null;
  return (
    <aside className="qr-card" role="dialog" aria-label="Save Caribou Tuning to your contacts">
      <button className="qr-x" type="button" aria-label="Close" onClick={() => setOpen(false)}>×</button>
      <div className="qr-id">
        <img src="/crest.svg" alt="" width="44" height="47" />
        <p><b>Matthew Pease</b><span>Caribou Tuning · San Antonio, TX</span></p>
      </div>
      <a className="btn full" href="/contact.vcf" download="Caribou-Tuning.vcf">Save contact</a>
      <div className="qr-more">
        <a className="arrow" href={site.discordUrl}>Join the Discord</a>
        <Link className="arrow" to="/consulting/" onClick={() => setOpen(false)}>Book a consultation</Link>
      </div>
    </aside>
  );
}
