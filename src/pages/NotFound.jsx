import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page-hero">
      <div className="container center-text" style={{ padding: "80px 0" }}>
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p className="muted">The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn" style={{ marginTop: 16 }}>
          Back to Home
        </Link>
      </div>
    </section>
  );
}
