import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="empty">
      <h1>404: Page not found</h1>
      <p className="muted">The page you are looking for doesn't exist.</p>
      <Link to="/" className="btn btn-primary">Go to products</Link>
    </section>
  );
}
