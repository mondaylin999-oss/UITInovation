import type { Metadata } from "next";
import { ProjectGrid } from "@/components/ProjectGrid";
import { ProjectsIntro } from "@/components/ProjectsIntro";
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
  const empty = Boolean(matches && matches.length === 0);

  return (
    <>
      <ProjectsIntro technology={technology} empty={empty} />
      {empty ? null : (
        <section className="section section-flush-top" aria-label="Project list">
          <div className="container">
            <Reveal>
              <ProjectGrid projects={matches ?? undefined} />
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
