"use client";

import Link from "next/link";
import { ArrowSquareOut, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/LanguageProvider";
import { MediaImage } from "@/components/MediaImage";
import type { Project } from "@/data/projects";
import { localizeProject } from "@/lib/project-copy";

export function ProjectCard({ project }: { project: Project }) {
  const { lang, t } = useLanguage();
  const localized = localizeProject(project, lang);

  return (
    <article className="mission glass-card" aria-labelledby={`project-${project.slug}`}>
      <div className="mission-media">
        <MediaImage
          src={project.coverImage}
          alt={t("screenshotOf", { title: project.title })}
          width={1440}
          height={900}
        />
      </div>
      <div className="mission-body">
        <p className="mission-award caption-1">{localized.award}</p>
        <h3 className="heading-4" id={`project-${project.slug}`}>
          <Link className="text-link" href={`/projects/${project.slug}`}>
            {project.title}
          </Link>
        </h3>
        <p className="mission-desc body-7">{localized.shortDescription}</p>
        <div className="mission-actions">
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
          ) : (
            <Link className="button button--tertiary button-md" href={`/projects/${project.slug}`}>
              {t("readProject")}
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
