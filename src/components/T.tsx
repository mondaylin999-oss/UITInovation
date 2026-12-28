"use client";

import { useLanguage } from "@/components/LanguageProvider";
import type { MessageKey } from "@/lib/i18n";

export function T({ k, values }: { k: MessageKey; values?: Record<string, string> }) {
  const { t } = useLanguage();
  return <>{t(k, values)}</>;
}
