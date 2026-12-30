import { projects, type Project } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export function ProjectGrid({ projects: visibleProjects = projects }: { projects?: Project[] }) {
  return (
    <ol className="project-index">
      {visibleProjects.map((project, index) => (
        <li key={project.id}>
          <ProjectCard project={project} index={index + 1} />
        </li>
      ))}
    </ol>
  );
}
