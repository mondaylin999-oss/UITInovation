import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowSquareOut, Trophy } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/Reveal";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { SectionNav } from "@/components/SectionNav";
import { ShareButton } from "@/components/ShareButton";
import { getAdjacentProjects, getProject, getProjectsByTechnology, projects } from "@/data/projects";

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
    <article className="project-detail">
      <nav className="project-corner-nav" aria-label="Project navigation">
        <Link className="back-link title-4" href="/projects">
          <ArrowLeft size={16} weight="regular" aria-hidden="true" />
          All projects
        </Link>
        {previous ? (
          <Link className="corner-nav-link caption-1" href={`/projects/${previous.slug}`}>
            <ArrowLeft size={14} weight="regular" aria-hidden="true" />
            {previous.title}
          </Link>
        ) : null}
        {next ? (
          <Link className="corner-nav-link caption-1" href={`/projects/${next.slug}`}>
            {next.title}
            <ArrowRight size={14} weight="regular" aria-hidden="true" />
          </Link>
        ) : null}
      </nav>

      {project.liveDemoUrl ? (
        <a
          className="sticky-demo button button--primary button-md"
          href={project.liveDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="sticky-demo-label">Live demo</span>
          <span className="sticky-demo-label-short">Demo</span>
          <ArrowSquareOut size={16} weight="regular" aria-hidden="true" />
        </a>
      ) : null}

      <div className="container">
        <SectionNav />
        <header className="detail-hero">
          <div className="detail-title-block">
            <p className={`achievement-kicker caption-1${project.achievement.confirmed ? " is-award" : ""}`}>
              <Trophy size={16} weight="regular" aria-hidden="true" />
              {project.achievement.confirmed ? "Award" : "Challenge entry"}
            </p>
            <h1 className="heading-2">{project.title}</h1>
            <p className="detail-tagline body-8">{project.tagline}</p>
            <div className="detail-meta">
              {project.teamName ? <p className="caption-1 text-tertiary">Team {project.teamName}</p> : null}
            </div>
            <ShareButton title={project.title} text={project.shortDescription} />
          </div>
          <figure className="detail-cover">
            <Image
              src={project.coverImage}
              alt={`Live screenshot of ${project.title}`}
              width={1440}
              height={900}
              priority
            />
          </figure>
        </header>

        <section className="achievement-banner" aria-labelledby="achievement-title">
          <p className="caption-4">{project.achievement.event}</p>
          <h2 className="heading-3" id="achievement-title">
            {project.achievement.title}
          </h2>
          <p className="body-7">{project.achievement.detail}</p>
          <p className="caption-1">{project.achievement.date}</p>
        </section>

        <div className="project-layout">
          <Reveal className="project-body">
            <section className="project-section" id="overview" aria-labelledby="overview-title">
              <h2 className="heading-5" id="overview-title">
                Overview
              </h2>
              <p className="body-7">{project.fullDescription}</p>
            </section>

            <section className="story-grid" id="story" aria-label="Problem and solution">
              <article className="story-card story-card-problem">
                <p className="caption-4">Problem</p>
                <h2 className="heading-5" id="problem-title">
                  What the team set out to address
                </h2>
                <p className="body-7">{project.problemStatement}</p>
              </article>
              <article className="story-card story-card-solution">
                <p className="caption-4">Solution</p>
                <h2 className="heading-5" id="solution-title">
                  How the live project responds
                </h2>
                <p className="body-7">{project.solutionStatement}</p>
              </article>
            </section>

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

            <section className="project-section" id="gallery" aria-labelledby="gallery-title">
              <h2 className="heading-5" id="gallery-title">
                Screenshot gallery
              </h2>
              <p className="body-7">Browse screenshots captured from the live project website. Open any image to inspect it full screen.</p>
              <ScreenshotGallery screenshots={project.screenshots} projectTitle={project.title} />
            </section>

            <section className="project-section" id="demo" aria-labelledby="demo-title">
              <h2 className="heading-5" id="demo-title">
                Demo video
              </h2>
              <p className="body-7">{project.demoVideo.note}</p>
              <video
                className="demo-video"
                controls
                preload="none"
                playsInline
                poster={project.demoVideo.poster}
                width={1280}
                height={800}
              >
                <source src={project.demoVideo.src} type="video/mp4" />
                <track
                  src={project.demoVideo.captions}
                  kind="captions"
                  srcLang="en"
                  label="English"
                  default
                />
                Your browser does not support the video tag.
              </video>
            </section>

            <section className="project-section" id="timeline" aria-labelledby="timeline-title">
              <h2 className="heading-5" id="timeline-title">
                Project timeline
              </h2>
              <ol className="timeline">
                {project.timeline.map((event) => (
                  <li key={`${event.date}-${event.title}`}>
                    <p className="caption-4">{event.date}</p>
                    <h3 className="title-2">{event.title}</h3>
                    <p className="body-7">{event.detail}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section className="project-section" id="team" aria-labelledby="team-title">
              <h2 className="heading-5" id="team-title">
                Team
              </h2>
              {project.teamName ? <p className="body-7">Team {project.teamName}</p> : null}
              {project.teamMembers && project.teamMembers.length > 0 ? (
                <ul className="team-grid">
                  {project.teamMembers.map((member) => (
                    <li key={member.name} className="team-card">
                      <span className="team-avatar" aria-hidden="true">
                        {member.name
                          .split(" ")
                          .slice(0, 2)
                          .map((part) => part[0])
                          .join("")}
                      </span>
                      <span>
                        <span className="title-3">{member.name}</span>
                        <span className="caption-1 text-tertiary">{member.role}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="body-7">Student names were not published for this project.</p>
              )}
              {project.teamNote ? <p className="body-6 text-tertiary">{project.teamNote}</p> : null}
            </section>

            <section className="project-section" id="tools" aria-labelledby="tools-title">
              <h2 className="heading-5" id="tools-title">
                Technologies
              </h2>
              <p className="body-7">Select a tool to see the other showcase projects that use it.</p>
              <ul className="tech-badges">
                {project.technologies.map((technology) => {
                  const matches = getProjectsByTechnology(technology);
                  return (
                    <li key={technology}>
                      <Link className="tech-badge title-4" href={`/projects?tech=${encodeURIComponent(technology)}`}>
                        {technology}
                        <span className="caption-1">
                          {matches.length} {matches.length === 1 ? "project" : "projects"}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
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
                <ShareButton title={project.title} text={project.shortDescription} />
              </div>
            ) : (
              <p className="pending-note body-6">
                The live website for this project is not linked yet. The showcase will add it when the URL is confirmed.
              </p>
            )}
          </aside>
        </div>
      </div>
    </article>
  );
}
