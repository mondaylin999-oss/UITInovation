import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <Link href={`/projects/${project.slug}`} className="card-media" aria-label={`View ${project.title}`}>
        <Image src={project.coverImage} alt="" width={640} height={400} />
      </Link>
      <div className="card-body">
        <p className="award">{project.award}</p>
        <h3>{project.title}</h3>
        <p>{project.shortDescription}</p>
        <Link className="button button-navy" href={`/projects/${project.slug}`}>
          View Project
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
