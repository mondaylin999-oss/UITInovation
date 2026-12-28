"use client";

import { Moon, Sun } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

type Theme = "light" | "dark";

export function ThemeToggle() {
  const { t } = useLanguage();
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    setTheme(current);
  }, []);

  function toggleTheme() {
    const next: Theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("uit-theme", next);
    } catch {
      // Storage can be blocked. The theme still changes for this page view.
    }
    setTheme(next);
  }

  const label = theme === "dark" ? t("switchToLight") : t("switchToDark");

  return (
    <button type="button" className="icon-button theme-toggle" onClick={toggleTheme} aria-label={label} title={label}>
      <span className="theme-icon-moon" aria-hidden="true">
        <Moon size={20} weight="regular" />
      </span>
      <span className="theme-icon-sun" aria-hidden="true">
        <Sun size={20} weight="regular" />
      </span>
    </button>
  );
}
