"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "story", label: "Problem" },
  { id: "gallery", label: "Gallery" },
  { id: "demo", label: "Demo" },
  { id: "timeline", label: "Timeline" },
  { id: "team", label: "Team" },
  { id: "tools", label: "Tools" },
];

export function SectionNav() {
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
  }, []);

  return (
    <nav className="section-nav" aria-label="Project sections">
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
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
