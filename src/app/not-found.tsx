import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export default function NotFound() {
  return (
    <section className="section" aria-labelledby="not-found-title">
      <div className="container">
        <div className="not-found">
          <h1 className="heading-2" id="not-found-title">
            This page is off the map
          </h1>
          <p className="body-8">
            The address you opened is not part of the showcase. Open the project list to find all four projects.
          </p>
          <Link className="button button--primary button-md" href="/projects">
            See the projects
            <ArrowRight size={16} weight="regular" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
