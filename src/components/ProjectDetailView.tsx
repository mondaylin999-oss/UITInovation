"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowSquareOut, Trophy } from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/LanguageProvider";
import { MediaImage } from "@/components/MediaImage";
import { Reveal } from "@/components/Reveal";
import { DemoCredentials } from "@/components/DemoCredentials";
import { ScreenshotGallery } from "@/components/ScreenshotGallery";
import { SectionNav } from "@/components/SectionNav";
import { ShareButton } from "@/components/ShareButton";
import { getProjectsByTechnology, type Project } from "@/data/projects";
import { localizeProject } from "@/lib/project-copy";

type Adjacent = {
  previous: Project | null;
  next: Project | null;
};

export function ProjectDetailView({ project, previous, next }: { project: Project } & Adjacent) {
  const { lang, t } = useLanguage();
  const localized = localizeProject(project, lang);

  return (
    <article className="project-detail">
      <nav className="project-corner-nav" aria-label={t("projectNav")}>
        <Link className="back-link title-4" href="/projects">
          <ArrowLeft size={16} weight="regular" aria-hidden="true" />
          {t("allProjects")}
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

      {localized.liveDemoUrl ? (
        <a
          className="sticky-demo button button--primary button-md"
          href={localized.liveDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="sticky-demo-label">{t("liveDemo")}</span>
          <span className="sticky-demo-label-short">{t("demoShort")}</span>
          <ArrowSquareOut size={16} weight="regular" aria-hidden="true" />
        </a>
      ) : null}

      <div className="container">
        <SectionNav hasCredentials={Boolean(localized.demoCredentials)} />
        <header className="detail-hero">
          <div className="detail-title-block">
            <p className={`achievement-kicker caption-1${localized.achievement.confirmed ? " is-award" : ""}`}>
              <Trophy size={16} weight="regular" aria-hidden="true" />
              {localized.achievement.confirmed ? t("award") : t("challengeEntry")}
            </p>
            <h1 className="heading-2">{localized.title}</h1>
            <p className="detail-tagline body-8">{localized.tagline}</p>
            <div className="detail-meta">
              {localized.teamName ? (
                <p className="caption-1 text-tertiary">
                  {t("teamPrefix")} {localized.teamName}
                </p>
              ) : null}
            </div>
            <ShareButton title={localized.title} text={localized.shortDescription} />
          </div>
          <figure className="detail-cover">
            <MediaImage
              src={localized.coverImage}
              alt={t("screenshotOf", { title: localized.title })}
              width={1440}
              height={900}
              priority
              loading="eager"
            />
          </figure>
        </header>

        <section className="achievement-banner" aria-labelledby="achievement-title">
          <p className="caption-4">{localized.achievement.event}</p>
          <h2 className="heading-3" id="achievement-title">
            {localized.achievement.title}
          </h2>
          <p className="body-7">{localized.achievement.detail}</p>
          <p className="caption-1">{localized.achievement.date}</p>
        </section>

        <div className="project-layout">
          <Reveal className="project-body">
            <section className="project-section" id="overview" aria-labelledby="overview-title">
              <h2 className="heading-5" id="overview-title">
                {t("overview")}
              </h2>
              <p className="body-7">{localized.fullDescription}</p>
            </section>

            <section className="story-grid" id="story" aria-label={`${t("problem")} ${t("solution")}`}>
              <article className="story-card story-card-problem">
                <p className="caption-4">{t("problem")}</p>
                <h2 className="heading-5" id="problem-title">
                  {t("problemTitle")}
                </h2>
                <p className="body-7">{localized.problemStatement}</p>
              </article>
              <article className="story-card story-card-solution">
                <p className="caption-4">{t("solution")}</p>
                <h2 className="heading-5" id="solution-title">
                  {t("solutionTitle")}
                </h2>
                <p className="body-7">{localized.solutionStatement}</p>
              </article>
            </section>

            <section className="project-section" aria-labelledby="objectives-title">
              <h2 className="heading-5" id="objectives-title">
                {t("objectives")}
              </h2>
              <ol className="objective-list">
                {localized.objectives.map((objective) => (
                  <li key={objective} className="body-7">
                    <span>{objective}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="project-section" aria-labelledby="features-title">
              <h2 className="heading-5" id="features-title">
                {t("features")}
              </h2>
              <div className="feature-grid">
                {localized.keyFeatures.map((feature) => (
                  <p className="feature-item body-3" key={feature}>
                    {feature}
                  </p>
                ))}
              </div>
            </section>

            <section className="project-section" id="gallery" aria-labelledby="gallery-title">
              <h2 className="heading-5" id="gallery-title">
                {t("gallery")}
              </h2>
              <p className="body-7">{t("galleryLead")}</p>
              <ScreenshotGallery screenshots={localized.screenshots} projectTitle={localized.title} />
            </section>

            {localized.demoCredentials ? (
              <section className="project-section" id="credentials" aria-labelledby="credentials-title">
                <h2 className="heading-5" id="credentials-title">
                  {t("credentials")}
                </h2>
                <DemoCredentials credentials={localized.demoCredentials} />
              </section>
            ) : null}

            <section className="project-section" id="demo" aria-labelledby="demo-title">
              <h2 className="heading-5" id="demo-title">
                {t("demoVideo")}
              </h2>
              <p className="body-7">{localized.demoVideo.note}</p>
              <video
                className="demo-video"
                controls
                preload="none"
                playsInline
                poster={localized.demoVideo.poster}
                width={1280}
                height={800}
              >
                <source src={localized.demoVideo.src} type="video/mp4" />
                <track
                  src={localized.demoVideo.captions}
                  kind="captions"
                  srcLang="en"
                  label="English"
                  default
                />
                {t("videoUnsupported")}
              </video>
            </section>

            <section className="project-section" id="timeline" aria-labelledby="timeline-title">
              <h2 className="heading-5" id="timeline-title">
                {t("timeline")}
              </h2>
              <ol className="timeline">
                {localized.timeline.map((event) => (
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
                {t("team")}
              </h2>
              {localized.teamName ? (
                <p className="body-7">
                  {t("teamPrefix")} {localized.teamName}
                </p>
              ) : null}
              {localized.teamMembers && localized.teamMembers.length > 0 ? (
                <ul className="team-grid">
                  {localized.teamMembers.map((member) => (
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
                <p className="body-7">{t("namesMissing")}</p>
              )}
              {localized.teamNote ? <p className="body-6 text-tertiary">{localized.teamNote}</p> : null}
            </section>

            <section className="project-section" id="tools" aria-labelledby="tools-title">
              <h2 className="heading-5" id="tools-title">
                {t("tools")}
              </h2>
              <p className="body-7">{t("toolsLead")}</p>
              <ul className="tech-badges">
                {localized.technologies.map((technology) => {
                  const matches = getProjectsByTechnology(technology);
                  return (
                    <li key={technology}>
                      <Link className="tech-badge title-4" href={`/projects?tech=${encodeURIComponent(technology)}`}>
                        {technology}
                        <span className="caption-1">
                          {matches.length} {matches.length === 1 ? t("projectCountOne") : t("projectCountMany")}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          </Reveal>

          <aside className="file-card" aria-label={t("projectFile")}>
            <h2 className="heading-6">{t("projectFile")}</h2>
            <dl className="file-list">
              <div>
                <dt className="caption-4">{t("award")}</dt>
                <dd className="title-3">{localized.award}</dd>
              </div>
              {localized.teamName ? (
                <div>
                  <dt className="caption-4">{t("team")}</dt>
                  <dd className="title-3">{localized.teamName}</dd>
                </div>
              ) : null}
              <div>
                <dt className="caption-4">{t("toolsLabel")}</dt>
                <dd className="title-3">
                  {localized.technologies.length > 0 ? localized.technologies.join(", ") : t("notSupplied")}
                </dd>
              </div>
              <div>
                <dt className="caption-4">{t("sourceCode")}</dt>
                <dd className="title-3">
                  {localized.githubUrl ? (
                    <a href={localized.githubUrl} target="_blank" rel="noopener noreferrer">
                      {t("githubRepo")}
                    </a>
                  ) : (
                    t("notListed")
                  )}
                </dd>
              </div>
            </dl>

            {localized.demoCredentials ? (
              <div className="file-credentials">
                <p className="caption-4">{t("credentials")}</p>
                <p className="body-6">{t("credentialsFileNote")}</p>
                <a className="title-4" href="#credentials">
                  {t("viewCredentials")}
                </a>
              </div>
            ) : null}

            {localized.liveDemoUrl ? (
              <div className="file-actions">
                <a
                  className="button button--primary button-md button--block"
                  href={localized.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("openLive")}
                  <ArrowSquareOut size={16} weight="regular" aria-hidden="true" />
                </a>
                {localized.githubUrl ? (
                  <a
                    className="button button--tertiary button-md button--block"
                    href={localized.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("viewGithub")}
                    <ArrowSquareOut size={16} weight="regular" aria-hidden="true" />
                  </a>
                ) : null}
                <ShareButton title={localized.title} text={localized.shortDescription} />
              </div>
            ) : (
              <p className="pending-note body-6">{t("livePending")}</p>
            )}
          </aside>
        </div>
      </div>
    </article>
  );
}
