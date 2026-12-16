import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section">
      <div className="w notfound">
        <span className="lbl">404 · Wrong stage door</span>
        <h1 className="page-title">This scene isn’t in the show.</h1>
        <Link to="/" className="btn btn--oxblood">
          Back to the main stage
        </Link>
      </div>
    </section>
  );
}
