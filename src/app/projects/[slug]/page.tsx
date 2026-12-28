import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { getAdjacentProjects, getProject, projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    return { title: "Project not found" };
  }
  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <>
      <section className="container detail-hero">
        <div>
          <p className="award">{project.award}</p>
          <div className="detail-title-row">
            <Image src={project.projectLogo} alt="" width={56} height={56} className="detail-logo" />
            <h1>{project.title}</h1>
          </div>
          <p className="lead">{project.tagline}</p>
          {project.teamName ? <p>Team {project.teamName}</p> : null}
        </div>
        <div className="detail-cover">
          <Image src={project.coverImage} alt={`${project.title} cover`} width={800} height={500} priority />
        </div>
      </section>

      <div className="container detail-stack">
        <section className="detail-panel">
          <h2>Project overview</h2>
          <p>{project.fullDescription}</p>
        </section>

        <section className="detail-panel">
          <h2>The problem it addresses</h2>
          <p>{project.problemStatement}</p>
        </section>

        <section className="detail-panel">
          <h2>Objectives</h2>
          <ul>
            {project.objectives.map((objective) => (
              <li key={objective}>{objective}</li>
            ))}
          </ul>
        </section>

        <section className="detail-panel">
          <h2>Key features</h2>
          <div className="feature-grid">
            {project.keyFeatures.map((feature) => (
              <div className="feature-item" key={feature}>
                {feature}
              </div>
            ))}
          </div>
        </section>

        <section className="detail-panel">
          <h2>Technology stack</h2>
          {project.technologies.length > 0 ? (
            <div className="tech-list">
              {project.technologies.map((technology) => (
                <span className="tech-badge" key={technology}>
                  {technology}
                </span>
              ))}
            </div>
          ) : (
            <p className="pending-note">Technology details have not been supplied for this project yet.</p>
          )}
        </section>

        {project.teamMembers && project.teamMembers.length > 0 ? (
          <section className="detail-panel">
            <h2>Team</h2>
            <ul className="team-list">
              {project.teamMembers.map((member) => (
                <li key={member}>{member}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="demo-panel">
          <h2>Live demonstration</h2>
          {project.liveDemoUrl ? (
            <>
              <p>Open the team’s existing project website in a new tab.</p>
              <div className="hero-actions">
                <a className="button button-navy" href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer">
                  Explore Live Demo
                  <ExternalLink size={16} aria-hidden="true" />
                </a>
                {project.githubUrl ? (
                  <a className="button button-outline" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    View GitHub
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </>
          ) : (
            <p className="pending-note">
              The live website for this project will be linked here when the official URL is confirmed.
            </p>
          )}
        </section>
      </div>

      <nav className="container project-nav" aria-label="Project navigation">
        <Link className="button button-outline" href="/projects">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to All Projects
        </Link>
        <div className="hero-actions">
          {previous ? (
            <Link className="button button-outline" href={`/projects/${previous.slug}`}>
              <ArrowLeft size={16} aria-hidden="true" />
              Previous Project
            </Link>
          ) : null}
          {next ? (
            <Link className="button button-navy" href={`/projects/${next.slug}`}>
              Next Project
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </nav>
    </>
  );
}
