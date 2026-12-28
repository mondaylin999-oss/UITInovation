"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";

export function ProjectsIntro({ technology, empty }: { technology: string; empty: boolean }) {
  const { t } = useLanguage();

  return (
    <section className="container page-head">
      <h1 className="heading-2">
        {technology ? t("projectsUsing", { tech: technology }) : t("projectsTitle")}
      </h1>
      <p className="page-lead body-8">{technology ? t("projectsUsingLead") : t("projectsLead")}</p>
      {technology ? (
        <p>
          <Link className="text-link title-4" href="/projects">
            {t("showAllProjects")}
          </Link>
        </p>
      ) : null}
      {empty ? (
        <div className="empty-state">
          <p className="title-2">{t("techEmptyTitle", { tech: technology })}</p>
          <p className="body-7">{t("techEmptyBody")}</p>
          <Link className="button button--primary button-md" href="/projects">
            {t("browseProjects")}
          </Link>
        </div>
      ) : null}
    </section>
  );
}
