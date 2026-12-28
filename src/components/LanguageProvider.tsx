"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { isLang, LANG_KEY, translate, type Lang, type MessageKey } from "@/lib/i18n";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: MessageKey, values?: Record<string, string>) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function applyLang(lang: Lang) {
  document.documentElement.lang = lang === "my" ? "my" : "en";
  document.documentElement.dataset.lang = lang;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(LANG_KEY);
    const next = isLang(stored) ? stored : "en";
    setLangState(next);
    applyLang(next);
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang: (next) => {
        setLangState(next);
        applyLang(next);
        try {
          window.localStorage.setItem(LANG_KEY, next);
        } catch {
          // Storage can be blocked. The language still changes for this page view.
        }
      },
      t: (key, values) => translate(lang, key, values),
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
