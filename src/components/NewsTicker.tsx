"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { getAwardProjects } from "@/data/projects";
import { localizeProject } from "@/lib/project-copy";

export function NewsTicker() {
  const { lang, t } = useLanguage();
  const awards = getAwardProjects().map((project) => localizeProject(project, lang));
  const items = [...awards, ...awards];

  return (
    <div className="news-ticker" aria-label={t("latestAwards")}>
      <p className="news-ticker-label">{t("latestAwards")}</p>
      <div className="news-ticker-track">
        <div className="news-ticker-move">
          {items.map((project, index) => (
            <Link key={`${project.slug}-${index}`} href={`/projects/${project.slug}`}>
              {project.title} — {project.achievement.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
