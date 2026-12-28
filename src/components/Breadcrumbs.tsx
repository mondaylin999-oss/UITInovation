"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";
import { getProject } from "@/data/projects";
import type { MessageKey } from "@/lib/i18n";

type Crumb = {
  href?: string;
  label: string;
};

function crumbsFor(pathname: string, tech: string | null, t: (key: MessageKey) => string): Crumb[] {
  if (pathname === "/") return [];

  const crumbs: Crumb[] = [{ href: "/", label: t("home") }];

  if (pathname === "/projects") {
    crumbs.push(tech ? { href: "/projects", label: t("projects") } : { label: t("projects") });
    if (tech) crumbs.push({ label: tech });
    return crumbs;
  }

  if (pathname.startsWith("/projects/")) {
    const slug = pathname.slice("/projects/".length);
    const project = getProject(slug);
    crumbs.push({ href: "/projects", label: t("projects") });
    crumbs.push({ label: project?.title ?? t("project") });
    return crumbs;
  }

  if (pathname === "/about") {
    crumbs.push({ label: t("about") });
    return crumbs;
  }

  if (pathname === "/foundations") {
    crumbs.push({ label: t("foundations") });
    return crumbs;
  }

  crumbs.push({ label: t("pageNotFound") });
  return crumbs;
}

export function Breadcrumbs() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { t } = useLanguage();
  const crumbs = crumbsFor(pathname, searchParams.get("tech"), t);

  if (crumbs.length === 0) return null;

  return (
    <nav className="breadcrumbs container" aria-label={t("breadcrumb")}>
      <ol>
        {crumbs.map((crumb, index) => {
          const last = index === crumbs.length - 1;
          return (
            <li key={`${crumb.label}-${index}`}>
              {crumb.href && !last ? (
                <Link href={crumb.href}>{crumb.label}</Link>
              ) : (
                <span aria-current={last ? "page" : undefined}>{crumb.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
