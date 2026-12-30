"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="lang-switch" role="group" aria-label={t("language")}>
      <button
        className={`lang-switch-btn${lang === "en" ? " is-active" : ""}`}
        type="button"
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
      >
        EN
      </button>
      <span className="lang-switch-sep" aria-hidden="true">
        |
      </span>
      <button
        className={`lang-switch-btn${lang === "my" ? " is-active" : ""}`}
        type="button"
        aria-pressed={lang === "my"}
        onClick={() => setLang("my")}
      >
        MY
      </button>
    </div>
  );
}
