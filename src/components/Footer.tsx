"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";
import { isNavActive } from "@/lib/nav";
import { navLinks, secondaryLinks, site } from "@/lib/site";

const exploreLinks = [...navLinks, ...secondaryLinks];

export function Footer() {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-mark">
              <Image src={site.logo} alt="University of Information Technology logo" width={40} height={40} />
              <strong className="title-1 text-on-strong">UIT Innovation</strong>
            </div>
            <p className="body-6">{t("footerBlurb")}</p>
          </div>

          <nav className="footer-col" aria-label={t("explore")}>
            <h2 className="title-4 text-muted-on-strong">{t("explore")}</h2>
            {exploreLinks.map((link) => {
              const active = isNavActive(link.href, pathname);
              const label = t(link.href === "/" ? "home" : link.href === "/projects" ? "projects" : link.href === "/about" ? "about" : "foundations");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`title-3${active ? " is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="footer-col">
            <h2 className="title-4 text-muted-on-strong">{t("university")}</h2>
            <a className="title-3" href={site.officialWebsite} target="_blank" rel="noopener noreferrer">
              uit.edu.mm
            </a>
            <a className="title-3" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <p className="body-6">{site.address}</p>
          </div>
        </div>

        <div className="footer-bottom">
          <hr className="rule rule--on-strong" />
          <p className="copyright caption-5 mono">
            © {new Date().getFullYear()} University of Information Technology
          </p>
        </div>
      </div>
    </footer>
  );
}
