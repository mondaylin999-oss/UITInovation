import type { Metadata } from "next";
import { ProjectGrid } from "@/components/ProjectGrid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse the award-winning NASA Space Apps Challenge projects presented by the University of Information Technology.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="container page-head">
        <p className="hero-kicker">Project index</p>
        <h1>Four projects to explore.</h1>
        <p className="page-lead">
          Every project here was presented for the NASA Space Apps Challenge. Open a page to read the details, or use
          the live link to visit the team&apos;s own website.
        </p>
      </section>
      <section className="section section-flush-top">
        <div className="container">
          <ProjectGrid />
        </div>
      </section>
    </>
  );
}
