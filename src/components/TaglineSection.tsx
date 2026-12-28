"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { TaglineReveal } from "@/components/TaglineReveal";

export function TaglineSection() {
  const { t } = useLanguage();
  return <TaglineReveal lines={[t("tagline1"), t("tagline2")]} />;
}
