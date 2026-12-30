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
      <Link className="project-row-media" href={`/projects/${project.slug}`}>
        <MediaImage
          src={project.coverImage}
          alt={t("screenshotOf", { title: project.title })}
          width={1440}
          height={900}
        />
      </Link>

      <div className="project-row-copy">
        <p className="mission-award caption-1">
          <span className="project-row-no">{index}</span>
          {localized.award}
        </p>
        <h3 className="heading-4" id={`project-${project.slug}`}>
          <Link className="text-link" href={`/projects/${project.slug}`}>
            {project.title}
          </Link>
        </h3>
        <p className="mission-desc body-7">{localized.shortDescription}</p>
        <div className="project-row-actions">
          <Link className="read-more title-4" href={`/projects/${project.slug}`}>
            {t("readMore")}
            <ArrowRight size={16} weight="regular" aria-hidden="true" />
          </Link>
          {project.liveDemoUrl ? (
            <a
              className="read-more title-4"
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
    </article>
  );
}
