import type { Metadata } from "next";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse the NASA Space Apps Challenge projects presented by the University of Information Technology, Yangon.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="container page-head">
        <h1 className="heading-2">Four projects to explore</h1>
        <p className="page-lead body-8">
          Every project here was presented for the NASA Space Apps Challenge. Open a project page for the details, or
          use the live link to visit the team&apos;s own website.
        </p>
      </section>
      <section className="section section-flush-top" aria-label="Project list">
        <div className="container">
          <Reveal>
            <ProjectGrid />
          </Reveal>
        </div>
      </section>
    </>
  );
}
