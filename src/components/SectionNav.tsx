"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import type { MessageKey } from "@/lib/i18n";

const baseSections: { id: string; key: MessageKey }[] = [
  { id: "overview", key: "overview" },
  { id: "story", key: "problem" },
  { id: "gallery", key: "gallery" },
  { id: "credentials", key: "credentials" },
  { id: "demo", key: "demoShort" },
  { id: "timeline", key: "timeline" },
  { id: "team", key: "team" },
  { id: "tools", key: "tools" },
];

export function SectionNav({ hasCredentials = false }: { hasCredentials?: boolean }) {
  const { t } = useLanguage();
  const sections = hasCredentials
    ? baseSections
    : baseSections.filter((section) => section.id !== "credentials");
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const nodes = sections
      .map((section) => document.getElementById(section.id))
      .filter((node): node is HTMLElement => Boolean(node));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0.15, 0.4, 0.7] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [hasCredentials]);

  return (
    <nav className="section-nav" aria-label={t("sections")}>
      <ul>
        {sections.map((section) => (
          <li key={section.id}>
            <a
              className={`section-nav-link caption-1${active === section.id ? " is-active" : ""}`}
              href={`#${section.id}`}
              aria-current={active === section.id ? "location" : undefined}
              onClick={(event) => {
                const target = document.getElementById(section.id);
                if (!target) return;
                event.preventDefault();
                const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
                window.history.replaceState(null, "", `#${section.id}`);
                setActive(section.id);
              }}
            >
              {t(section.key)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
