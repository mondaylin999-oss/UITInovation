"use client";

import { ArrowUp } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

export function BackToTop() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const blocked =
        document.body.classList.contains("image-viewer-open") ||
        document.body.classList.contains("nav-drawer-open") ||
        document.body.classList.contains("search-open");
      setVisible(window.scrollY > 480 && !blocked);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("uit-chrome-change", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("uit-chrome-change", update);
    };
  }, []);

  if (!visible) return null;

  return (
    <button
      className="back-to-top icon-button"
      type="button"
      aria-label={t("backToTop")}
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
    >
      <ArrowUp size={20} weight="regular" aria-hidden="true" />
    </button>
  );
}
