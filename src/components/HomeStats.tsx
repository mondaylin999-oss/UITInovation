"use client";

import { MapPin, Trophy, SquaresFour } from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/LanguageProvider";
import { getAwardProjects, projects } from "@/data/projects";

export function HomeStats() {
  const { t } = useLanguage();

  return (
    <section className="home-stats" aria-label={t("showcaseStats")}>
      <div className="container home-stats-grid">
        <div>
          <SquaresFour size={28} weight="regular" aria-hidden="true" />
          <strong>{projects.length}</strong>
          <span>{t("statProjects")}</span>
        </div>
        <div>
          <Trophy size={28} weight="regular" aria-hidden="true" />
          <strong>{getAwardProjects().length}</strong>
          <span>{t("statAwards")}</span>
        </div>
        <div>
          <MapPin size={28} weight="regular" aria-hidden="true" />
          <strong>{t("statPlaceValue")}</strong>
          <span>{t("statPlace")}</span>
        </div>
      </div>
    </section>
  );
}
