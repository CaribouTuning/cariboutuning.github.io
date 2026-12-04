import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <section className="sec"><div className="wrap">
      <div className="kick">404</div>
      <h1 className="disp" style={{ marginTop: 14 }}>Wrong turn</h1>
      <p className="lead">That page doesn't exist.</p>
      <div className="row" style={{ marginTop: 28 }}><Link className="btn red arr" to="/">Back home</Link></div>
    </div></section>
  );
}
