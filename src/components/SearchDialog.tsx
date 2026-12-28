"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { MagnifyingGlass, X } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { projects } from "@/data/projects";
import { localizeProject } from "@/lib/project-copy";

type SearchItem = {
  href: string;
  title: string;
  detail: string;
  haystack: string;
};

export function SearchDialog() {
  const router = useRouter();
  const { t, lang } = useLanguage();
  const titleId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const catalog = useMemo<SearchItem[]>(() => {
    const pages: SearchItem[] = [
      { href: "/", title: t("home"), detail: t("searchShowcase"), haystack: `${t("home")} home /` },
      { href: "/projects", title: t("projects"), detail: t("searchShowcase"), haystack: `${t("projects")} projects` },
      { href: "/about", title: t("about"), detail: t("searchShowcase"), haystack: `${t("about")} about` },
      { href: "/foundations", title: t("foundations"), detail: t("searchShowcase"), haystack: `${t("foundations")} foundations` },
    ];
    const projectItems = projects.map((project) => {
      const localized = localizeProject(project, lang);
      return {
        href: `/projects/${project.slug}`,
        title: project.title,
        detail: localized.award,
        haystack: [
          project.title,
          localized.tagline,
          localized.award,
          project.teamName ?? "",
          localized.shortDescription,
          ...project.technologies,
        ]
          .join(" ")
          .toLowerCase(),
      };
    });
    return [...pages, ...projectItems];
  }, [lang, t]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return catalog;
    return catalog.filter((item) => item.haystack.includes(needle));
  }, [catalog, query]);

  useEffect(() => {
    const openSearch = () => setOpen(true);
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
    };

    window.addEventListener("uit-open-search", openSearch);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("uit-open-search", openSearch);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      document.body.classList.remove("search-open");
      window.dispatchEvent(new Event("uit-chrome-change"));
      return;
    }

    document.body.classList.add("search-open");
    window.dispatchEvent(new Event("uit-chrome-change"));
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setQuery("");
    setActive(0);
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = [...dialogRef.current.querySelectorAll<HTMLElement>("a, button, input")];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove("search-open");
      window.dispatchEvent(new Event("uit-chrome-change"));
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  if (!open) return null;

  function go(href: string) {
    setOpen(false);
    router.push(href);
  }

  return (
    <div className="search-overlay" role="presentation" onClick={() => setOpen(false)}>
      <div
        ref={dialogRef}
        className="search-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="search-dialog-bar">
          <p className="title-3" id={titleId}>
            {t("searchShowcase")}
          </p>
          <button className="icon-button" type="button" aria-label={t("closeSearch")} onClick={() => setOpen(false)}>
            <X size={20} weight="regular" aria-hidden="true" />
          </button>
        </div>
        <label className="search-field">
          <MagnifyingGlass size={18} weight="regular" aria-hidden="true" />
          <span className="sr-only">{t("searchPlaceholder")}</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setActive((value) => Math.min(value + 1, Math.max(results.length - 1, 0)));
              }
              if (event.key === "ArrowUp") {
                event.preventDefault();
                setActive((value) => Math.max(value - 1, 0));
              }
              if (event.key === "Enter" && results[active]) {
                event.preventDefault();
                go(results[active].href);
              }
            }}
            placeholder={t("searchPlaceholder")}
            autoComplete="off"
          />
          <kbd className="caption-5">Esc</kbd>
        </label>
        {results.length === 0 ? (
          <div className="empty-state">
            <p className="title-2">{t("searchEmptyTitle")}</p>
            <p className="body-7">{t("searchEmptyBody")}</p>
            <Link className="button button--primary button-md" href="/projects" onClick={() => setOpen(false)}>
              {t("browseProjects")}
            </Link>
          </div>
        ) : (
          <ul className="search-results" role="listbox" aria-label={t("searchShowcase")}>
            {results.map((item, index) => (
              <li key={item.href}>
                <Link
                  className={`search-result${index === active ? " is-active" : ""}`}
                  href={item.href}
                  role="option"
                  aria-selected={index === active}
                  onMouseEnter={() => setActive(index)}
                  onClick={() => setOpen(false)}
                >
                  <span className="title-3">{item.title}</span>
                  <span className="caption-1 text-tertiary">{item.detail}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
