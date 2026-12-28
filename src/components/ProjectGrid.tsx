import { projects, type Project } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export function ProjectGrid({ projects: visibleProjects = projects }: { projects?: Project[] }) {
  return (
    <div className="mission-list">
      {visibleProjects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
