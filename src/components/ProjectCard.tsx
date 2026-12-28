import Image from "next/image";
import Link from "next/link";
import { ArrowSquareOut, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="mission glass-card" aria-labelledby={`project-${project.slug}`}>
      <div className="mission-media">
        <Image src={project.coverImage} alt={`Live screenshot of ${project.title}`} width={1440} height={900} />
      </div>
      <div className="mission-body">
        <p className="mission-award caption-1">{project.award}</p>
        <h3 className="heading-4" id={`project-${project.slug}`}>
          <Link className="text-link" href={`/projects/${project.slug}`}>
            {project.title}
          </Link>
        </h3>
        <p className="mission-desc body-7">{project.shortDescription}</p>
        <div className="mission-actions">
          {project.liveDemoUrl ? (
            <a
              className="button button--primary button-md"
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open live site
              <ArrowSquareOut size={16} weight="regular" aria-hidden="true" />
            </a>
          ) : (
            <Link className="button button--tertiary button-md" href={`/projects/${project.slug}`}>
              Read the project
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
