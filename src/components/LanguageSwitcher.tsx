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
      <button
        className={`lang-switch-btn${lang === "my" ? " is-active" : ""}`}
        type="button"
        aria-pressed={lang === "my"}
        onClick={() => setLang("my")}
      >
        မြန်
      </button>
    </div>
  );
}
