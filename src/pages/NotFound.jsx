import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="ct-section"><div className="ct-wrap">
      <span className="ct-label red">404</span>
      <h1 className="ct-display" style={{ marginTop: 10 }}>Wrong turn</h1>
      <p className="ct-lead">That page doesn't exist.</p>
      <Link className="ct-btn red ct-arrow" to="/" style={{ marginTop: 22 }}>Back home</Link>
    </div></section>
  );
}
