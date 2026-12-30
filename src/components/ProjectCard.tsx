"use client";

import Link from "next/link";
import { ArrowRight, ArrowSquareOut } from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/LanguageProvider";
import { MediaImage } from "@/components/MediaImage";
import type { Project } from "@/data/projects";
import { localizeProject } from "@/lib/project-copy";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { lang, t } = useLanguage();
  const localized = localizeProject(project, lang);

  return (
    <article className="project-row" aria-labelledby={`project-${project.slug}`}>
      <span className="project-row-no" aria-hidden="true">
        {index}
      </span>

      <div className="project-row-copy">
        <p className="mission-award caption-1">{localized.award}</p>
        <h3 className="heading-4" id={`project-${project.slug}`}>
          <Link className="text-link" href={`/projects/${project.slug}`}>
            {project.title}
          </Link>
        </h3>
        <p className="mission-desc body-7">{localized.shortDescription}</p>
        {localized.teamName ? (
          <p className="caption-1 text-tertiary">
            {t("teamPrefix")} {localized.teamName}
          </p>
        ) : null}
      </div>

      <div className="project-row-meta glass-card">
        <p className="caption-4">{t("toolsLabel")}</p>
        <p className="body-6">
          {localized.technologies.length > 0 ? localized.technologies.slice(0, 4).join(" · ") : t("notSupplied")}
        </p>
        <div className="project-row-actions">
          <Link className="button button--tertiary button-md" href={`/projects/${project.slug}`}>
            {t("readProject")}
            <ArrowRight size={16} weight="regular" aria-hidden="true" />
          </Link>
          {project.liveDemoUrl ? (
            <a
              className="button button--primary button-md"
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("openLive")}
              <ArrowSquareOut size={16} weight="regular" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>

      <span className="project-row-arrow" aria-hidden="true">
        <ArrowRight size={18} weight="regular" />
      </span>

      <Link className="project-row-media" href={`/projects/${project.slug}`}>
        <MediaImage
          src={project.coverImage}
          alt={t("screenshotOf", { title: project.title })}
          width={1440}
          height={900}
        />
      </Link>
    </article>
  );
}
