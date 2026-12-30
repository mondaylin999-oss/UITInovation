"use client";

import Link from "next/link";
import { Info, SquaresFour, Trophy } from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/LanguageProvider";

export function HomeShortcuts() {
  const { t } = useLanguage();

  return (
    <nav className="home-shortcuts" aria-label={t("explore")}>
      <div className="container home-shortcuts-grid">
        <Link href="/projects">
          <SquaresFour size={28} weight="regular" aria-hidden="true" />
          <span>{t("shortcutProjects")}</span>
        </Link>
        <Link href="/#awards">
          <Trophy size={28} weight="regular" aria-hidden="true" />
          <span>{t("shortcutAwards")}</span>
        </Link>
        <Link href="/about">
          <Info size={28} weight="regular" aria-hidden="true" />
          <span>{t("shortcutAbout")}</span>
        </Link>
      </div>
    </nav>
  );
}
