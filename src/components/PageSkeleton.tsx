"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function PageSkeleton({ variant = "page" }: { variant?: "page" | "projects" | "project" }) {
  const { t } = useLanguage();

  return (
    <div className={`page-skeleton page-skeleton-${variant}`} aria-busy="true" aria-live="polite">
      <span className="sr-only">{t("loading")}</span>
      <div className="container">
        <div className="skeleton skeleton-kicker" />
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-line" />
        <div className="skeleton skeleton-line short" />
        {variant !== "page" ? <div className="skeleton skeleton-media" /> : null}
        <div className="skeleton-grid">
          <div className="skeleton skeleton-card" />
          <div className="skeleton skeleton-card" />
        </div>
      </div>
    </div>
  );
}
