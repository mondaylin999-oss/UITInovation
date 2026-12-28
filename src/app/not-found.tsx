import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">University of Information Technology</p>
          <h1>Page not found</h1>
          <p>The page you requested is not part of this showcase.</p>
        </div>
        <Link className="button button-navy" href="/projects">
          Back to All Projects
        </Link>
      </div>
    </section>
  );
}
