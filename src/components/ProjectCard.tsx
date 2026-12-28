import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="mission">
      <div className="mission-media">
        <Image src={project.coverImage} alt={`${project.title} cover`} width={800} height={500} />
      </div>
      <div className="mission-body">
        <p className="mission-award">{project.award}</p>
        <h3>
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>
        <p className="mission-desc">{project.shortDescription}</p>
        <div className="mission-links">
          <Link className="link-arrow" href={`/projects/${project.slug}`}>
            Read the project
          </Link>
          {project.liveDemoUrl ? (
            <a className="link-quiet" href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer">
              Open live site
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
