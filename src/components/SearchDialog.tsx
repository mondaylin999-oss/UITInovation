"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { MagnifyingGlass, X } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { navLinks, secondaryLinks } from "@/lib/site";

type SearchItem = {
  href: string;
  title: string;
  detail: string;
  haystack: string;
};

const pages: SearchItem[] = [...navLinks, ...secondaryLinks].map((link) => ({
  href: link.href,
  title: link.label,
  detail: "Showcase page",
  haystack: `${link.label} ${link.href}`.toLowerCase(),
}));

const projectItems: SearchItem[] = projects.map((project) => ({
  href: `/projects/${project.slug}`,
  title: project.title,
  detail: project.award,
  haystack: [
    project.title,
    project.tagline,
    project.award,
    project.teamName ?? "",
    project.shortDescription,
    ...project.technologies,
  ]
    .join(" ")
    .toLowerCase(),
}));

const catalog = [...pages, ...projectItems];

export function SearchDialog() {
  const router = useRouter();
  const titleId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return catalog;
    return catalog.filter((item) => item.haystack.includes(needle));
  }, [query]);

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
        className="search-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="search-dialog-bar">
          <p className="title-3" id={titleId}>
            Search the showcase
          </p>
          <button className="icon-button" type="button" aria-label="Close search" onClick={() => setOpen(false)}>
            <X size={20} weight="regular" aria-hidden="true" />
          </button>
        </div>
        <label className="search-field">
          <MagnifyingGlass size={18} weight="regular" aria-hidden="true" />
          <span className="sr-only">Search projects and pages</span>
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
            placeholder="Search projects, awards, and tools"
            autoComplete="off"
          />
          <kbd className="caption-5">Esc</kbd>
        </label>
        <ul className="search-results" role="listbox" aria-label="Search results">
          {results.length === 0 ? (
            <li className="body-7">No matching pages or projects.</li>
          ) : (
            results.map((item, index) => (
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
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
