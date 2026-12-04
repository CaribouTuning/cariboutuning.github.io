import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="section"><div className="wrap" style={{ maxWidth: 640 }}>
      <p className="t-label">404</p>
      <h1 className="t-title" style={{ marginTop: 8 }}>This page doesn't exist.</h1>
      <p style={{ marginTop: 24 }}><Link className="more" to="/">Back to home</Link></p>
    </div></section>
  );
}
