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
    <article className="container">
      <div className="project-top">
        <Link className="back-link" href="/projects">
          <ArrowLeft size={14} aria-hidden="true" />
          All projects
        </Link>
      </div>

      <header className="detail-hero">
        <div>
          <p className="detail-award">{project.award}</p>
          <h1>{project.title}</h1>
          <p className="detail-tagline">{project.tagline}</p>
          {project.teamName ? <p className="detail-team">Team {project.teamName}</p> : null}
        </div>
        <figure className="detail-cover">
          <Image src={project.coverImage} alt={`${project.title} cover`} width={800} height={500} priority />
        </figure>
      </header>

      <div className="project-layout">
        <div className="project-body">
          <section className="project-section">
            <h2>Overview</h2>
            <p>{project.fullDescription}</p>
          </section>

          <section className="project-section">
            <h2>Problem it addresses</h2>
            <p>{project.problemStatement}</p>
          </section>

          <section className="project-section">
            <h2>Objectives</h2>
            <ol className="objective-list">
              {project.objectives.map((objective) => (
                <li key={objective}>{objective}</li>
              ))}
            </ol>
          </section>

          <section className="project-section">
            <h2>Key features</h2>
            <div className="feature-grid">
              {project.keyFeatures.map((feature) => (
                <div className="feature-item" key={feature}>
                  {feature}
                </div>
              ))}
            </div>
          </section>

          {project.teamMembers && project.teamMembers.length > 0 ? (
            <section className="project-section">
              <h2>Team</h2>
              <ul className="team-list">
                {project.teamMembers.map((member) => (
                  <li key={member}>{member}</li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className="file-card" aria-label="Project file">
          <h2>Project file</h2>
          <dl className="file-list">
            <div>
              <dt>Award</dt>
              <dd>{project.award}</dd>
            </div>
            {project.teamName ? (
              <div>
                <dt>Team</dt>
                <dd>{project.teamName}</dd>
              </div>
            ) : null}
            <div>
              <dt>Tools</dt>
              <dd>{project.technologies.length > 0 ? project.technologies.join(", ") : "Not supplied yet"}</dd>
            </div>
            <div>
              <dt>Source code</dt>
              <dd>
                {project.githubUrl ? (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    GitHub repository
                  </a>
                ) : (
                  "Not listed"
                )}
              </dd>
            </div>
          </dl>
          {project.liveDemoUrl ? (
            <div className="file-actions">
              <a className="btn btn-light" href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer">
                Open live site
                <ExternalLink size={15} aria-hidden="true" />
              </a>
              {project.githubUrl ? (
                <a className="btn btn-ghost-light" href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  View on GitHub
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          ) : (
            <p className="pending-note">
              The live website for this project is not linked yet. The showcase will add it when the URL is confirmed.
            </p>
          )}
        </aside>
      </div>

      <nav className="project-nav" aria-label="Project navigation">
        {previous ? (
          <Link href={`/projects/${previous.slug}`}>
            <span className="nav-label">Previous project</span>
            <span className="nav-name">
              <ArrowLeft size={18} aria-hidden="true" />
              {previous.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link className="next" href={`/projects/${next.slug}`}>
            <span className="nav-label">Next project</span>
            <span className="nav-name">
              {next.title}
              <ArrowRight size={18} aria-hidden="true" />
            </span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
