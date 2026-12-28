import type { Metadata } from "next";
import Link from "next/link";
import { ProjectGrid } from "@/components/ProjectGrid";
import { Reveal } from "@/components/Reveal";
import { getProjectsByTechnology } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse the NASA Space Apps Challenge projects presented by the University of Information Technology, Yangon.",
};

type ProjectsPageProps = {
  searchParams: Promise<{ tech?: string }>;
};

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const { tech } = await searchParams;
  const technology = tech?.trim() || "";
  const matches = technology ? getProjectsByTechnology(technology) : null;

  return (
    <>
      <section className="container page-head">
        <h1 className="heading-2">{technology ? `Projects using ${technology}` : "Four projects to explore"}</h1>
        <p className="page-lead body-8">
          {technology
            ? "These showcase projects list the same tool. Open a project page for screenshots, the demo, and the live website."
            : "Every project here was presented for the NASA Space Apps Challenge. Open a project page for the details, or use the live link to visit the team's own website."}
        </p>
        {technology ? (
          <p>
            <Link className="text-link title-4" href="/projects">
              Show all projects
            </Link>
          </p>
        ) : null}
      </section>
      <section className="section section-flush-top" aria-label="Project list">
        <div className="container">
          <Reveal>
            {matches && matches.length === 0 ? (
              <p className="body-7">No showcase project currently lists {technology}.</p>
            ) : (
              <ProjectGrid projects={matches ?? undefined} />
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
