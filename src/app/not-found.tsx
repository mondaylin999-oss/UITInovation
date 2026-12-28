import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <div className="not-found">
          <h1>This page is off the map.</h1>
          <p>The address you opened is not part of the showcase. Go back to the project list to find all four projects.</p>
          <Link className="btn btn-solid" href="/projects">
            See all projects
          </Link>
        </div>
      </div>
    </section>
  );
}
