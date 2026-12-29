"use client";

import { useEffect, useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { projects, type Project } from "@/data/projects";
import { rotateDaily } from "@/lib/rotation";

export function ProjectGrid({ projects: visibleProjects = projects }: { projects?: Project[] }) {
  const [ordered, setOrdered] = useState<Project[]>(visibleProjects);

  useEffect(() => {
    setOrdered(rotateDaily(visibleProjects));
  }, [visibleProjects]);

  if (ordered.length <= 2) {
    return (
      <div className="mission-list">
        {ordered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    );
  }

  return (
    <div className="mission-marquee" role="region" aria-label="Projects carousel">
      <div className="mission-track">
        <div className="mission-group">
          {ordered.map((project) => (
            <div className="mission-slide" key={`a-${project.id}`}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
        <div className="mission-group" aria-hidden="true">
          {ordered.map((project) => (
            <div className="mission-slide" key={`b-${project.id}`}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
