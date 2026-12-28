"use client";

import Link from "next/link";
import { ArrowRight, MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/LanguageProvider";

export default function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="section" aria-labelledby="not-found-title">
      <div className="container">
        <div className="not-found">
          <h1 className="heading-2" id="not-found-title">
            {t("notFoundTitle")}
          </h1>
          <p className="body-8">{t("notFoundBody")}</p>
          <div className="not-found-actions">
            <Link className="button button--primary button-md" href="/">
              {t("goHome")}
              <ArrowRight size={16} weight="regular" aria-hidden="true" />
            </Link>
            <Link className="button button--tertiary button-md" href="/projects">
              {t("browseProjects")}
            </Link>
            <button
              className="button button--tertiary button-md"
              type="button"
              onClick={() => window.dispatchEvent(new Event("uit-open-search"))}
            >
              <MagnifyingGlass size={16} weight="regular" aria-hidden="true" />
              {t("notFoundSearch")}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
