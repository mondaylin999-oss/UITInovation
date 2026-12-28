"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function SkipLink() {
  const { t } = useLanguage();
  return (
    <a className="skip-link button-md" href="#main">
      {t("skip")}
    </a>
  );
}
