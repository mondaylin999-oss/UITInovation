"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { getProject } from "@/data/projects";

type Crumb = {
  href?: string;
  label: string;
};

function crumbsFor(pathname: string, tech: string | null): Crumb[] {
  if (pathname === "/") return [];

  const crumbs: Crumb[] = [{ href: "/", label: "Home" }];

  if (pathname === "/projects") {
    crumbs.push(tech ? { href: "/projects", label: "Projects" } : { label: "Projects" });
    if (tech) crumbs.push({ label: tech });
    return crumbs;
  }

  if (pathname.startsWith("/projects/")) {
    const slug = pathname.slice("/projects/".length);
    const project = getProject(slug);
    crumbs.push({ href: "/projects", label: "Projects" });
    crumbs.push({ label: project?.title ?? "Project" });
    return crumbs;
  }

  if (pathname === "/about") {
    crumbs.push({ label: "About" });
    return crumbs;
  }

  if (pathname === "/foundations") {
    crumbs.push({ label: "Foundations" });
    return crumbs;
  }

  crumbs.push({ label: "Page not found" });
  return crumbs;
}

export function Breadcrumbs() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const crumbs = crumbsFor(pathname, searchParams.get("tech"));

  if (crumbs.length === 0) return null;

  return (
    <nav className="breadcrumbs container" aria-label="Breadcrumb">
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
