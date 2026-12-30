"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/LanguageProvider";
import { getAdjacentProjects, getProject } from "@/data/projects";

export function PageBackNav() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const projectSlug = pathname.startsWith("/projects/") ? pathname.slice("/projects/".length) : "";
  const project = projectSlug ? getProject(projectSlug) : undefined;

  if (project) {
    const { previous, next } = getAdjacentProjects(project.slug);
    return (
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
    );
  }

  if (pathname === "/") {
    return (
      <nav className="project-corner-nav" aria-label={t("pageNav")}>
        <Link className="back-link title-4" href="/projects">
          {t("allProjects")}
          <ArrowRight size={16} weight="regular" aria-hidden="true" />
        </Link>
      </nav>
    );
  }

  return (
    <nav className="project-corner-nav" aria-label={t("pageNav")}>
      <Link className="back-link title-4" href="/">
        <ArrowLeft size={16} weight="regular" aria-hidden="true" />
        {t("home")}
      </Link>
      {pathname !== "/projects" ? (
        <Link className="corner-nav-link caption-1" href="/projects">
          {t("allProjects")}
          <ArrowRight size={14} weight="regular" aria-hidden="true" />
        </Link>
      ) : null}
    </nav>
  );
}
