import type { Metadata } from "next";
import { ProjectGrid } from "@/components/ProjectGrid";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse the award-winning NASA Space Apps Challenge projects presented by the University of Information Technology.",
};

export default function ProjectsPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">University of Information Technology</p>
          <h1>Projects</h1>
          <p>Each card opens a dedicated project page with the award, overview, features, technologies, and live demonstration link.</p>
        </div>
        <ProjectGrid />
      </div>
    </section>
  );
}
