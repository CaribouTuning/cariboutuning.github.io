import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="sec cream"><div className="wrap narrow">
      <p className="lab-mark ink">404</p>
      <h1 className="t-hero">This page doesn't exist.</h1>
      <div className="actions"><Link className="btn" to="/">Back to home</Link></div>
    </div></section>
  );
}
