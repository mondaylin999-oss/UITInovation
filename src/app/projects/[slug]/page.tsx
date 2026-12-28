import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowSquareOut } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/Reveal";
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
        <Link className="back-link title-4" href="/projects">
          <ArrowLeft size={16} weight="regular" aria-hidden="true" />
          All projects
        </Link>
      </div>

      <header className="detail-hero">
        <div className="detail-title-block">
          <h1 className="heading-2">{project.title}</h1>
          <p className="detail-tagline body-8">{project.tagline}</p>
          <div className="detail-meta">
            <p className="award caption-1">{project.award}</p>
            {project.teamName ? <p className="caption-1 text-tertiary">Team {project.teamName}</p> : null}
          </div>
        </div>
        <figure className="detail-cover">
          <Image src={project.coverImage} alt={`Cover art for ${project.title}`} width={800} height={500} priority />
        </figure>
      </header>

      <div className="project-layout">
        <Reveal className="project-body">
          <hr className="rule" />
          <section className="project-section" aria-labelledby="overview-title">
            <h2 className="heading-5" id="overview-title">
              Overview
            </h2>
            <p className="body-7">{project.fullDescription}</p>
          </section>

          <hr className="rule" />
          <section className="project-section" aria-labelledby="problem-title">
            <h2 className="heading-5" id="problem-title">
              Problem it addresses
            </h2>
            <p className="body-7">{project.problemStatement}</p>
          </section>

          <hr className="rule" />
          <section className="project-section" aria-labelledby="objectives-title">
            <h2 className="heading-5" id="objectives-title">
              Objectives
            </h2>
            <ol className="objective-list">
              {project.objectives.map((objective) => (
                <li key={objective} className="body-7">
                  <span>{objective}</span>
                </li>
              ))}
            </ol>
          </section>

          <hr className="rule" />
          <section className="project-section" aria-labelledby="features-title">
            <h2 className="heading-5" id="features-title">
              Key features
            </h2>
            <div className="feature-grid">
              {project.keyFeatures.map((feature) => (
                <p className="feature-item body-3" key={feature}>
                  {feature}
                </p>
              ))}
            </div>
          </section>

          {project.teamMembers && project.teamMembers.length > 0 ? (
            <>
              <hr className="rule" />
              <section className="project-section" aria-labelledby="team-title">
                <h2 className="heading-5" id="team-title">
                  Team
                </h2>
                <ul className="team-list">
                  {project.teamMembers.map((member) => (
                    <li key={member} className="title-3">
                      {member}
                    </li>
                  ))}
                </ul>
              </section>
            </>
          ) : null}
        </Reveal>

        <aside className="file-card" aria-label="Project file">
          <h2 className="heading-6">Project file</h2>
          <dl className="file-list">
            <div>
              <dt className="caption-4">Award</dt>
              <dd className="title-3">{project.award}</dd>
            </div>
            {project.teamName ? (
              <div>
                <dt className="caption-4">Team</dt>
                <dd className="title-3">{project.teamName}</dd>
              </div>
            ) : null}
            <div>
              <dt className="caption-4">Tools</dt>
              <dd className="title-3">
                {project.technologies.length > 0 ? project.technologies.join(", ") : "Not supplied yet"}
              </dd>
            </div>
            <div>
              <dt className="caption-4">Source code</dt>
              <dd className="title-3">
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
              <a
                className="button button--primary button-md button--block"
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open live site
                <ArrowSquareOut size={16} weight="regular" aria-hidden="true" />
              </a>
              {project.githubUrl ? (
                <a
                  className="button button--tertiary button-md button--block"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on GitHub
                  <ArrowSquareOut size={16} weight="regular" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          ) : (
            <p className="pending-note body-6">
              The live website for this project is not linked yet. The showcase will add it when the URL is confirmed.
            </p>
          )}
        </aside>
      </div>

      <nav className="project-nav" aria-label="Project navigation">
        {previous ? (
          <Link href={`/projects/${previous.slug}`}>
            <span className="nav-label caption-4 mono">Previous project</span>
            <span className="nav-name title-2">
              <ArrowLeft size={18} weight="regular" aria-hidden="true" />
              {previous.title}
            </span>
          </Link>
        ) : null}
        {next ? (
          <Link className="next" href={`/projects/${next.slug}`}>
            <span className="nav-label caption-4 mono">Next project</span>
            <span className="nav-name title-2">
              {next.title}
              <ArrowRight size={18} weight="regular" aria-hidden="true" />
            </span>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
