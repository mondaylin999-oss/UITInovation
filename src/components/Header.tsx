"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, X } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { navLinks, secondaryLinks, site } from "@/lib/site";

const links = [...navLinks, ...secondaryLinks];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      if (wasOpen.current) {
        wasOpen.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    wasOpen.current = true;
    firstLinkRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 860px)");
    const onBreakpoint = () => {
      if (desktop.matches) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="nav-pill">
        <Link href="/" className="brand" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
          <Image src={site.logo} alt="" width={32} height={32} className="brand-logo" priority />
          <span className="brand-name title-3">UIT Innovation</span>
        </Link>
        <nav className="nav-desktop" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link title-4"
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            className="icon-button menu-button"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-icon menu-icon-open" aria-hidden="true">
              <List size={22} weight="regular" />
            </span>
            <span className="menu-icon menu-icon-close" aria-hidden="true">
              <X size={22} weight="regular" />
            </span>
          </button>
        </div>
      </div>

      <div id="mobile-navigation" className={`mobile-menu${open ? " is-open" : ""}`} aria-hidden={!open}>
        <nav className="mobile-menu-inner" aria-label="Mobile">
          {links.map((link, index) => (
            <Link
              key={link.href}
              ref={index === 0 ? firstLinkRef : undefined}
              href={link.href}
              className="mobile-menu-link heading-4"
              aria-current={pathname === link.href ? "page" : undefined}
              style={{ transitionDelay: open ? `${Math.min(index * 60, 240)}ms` : "0ms" }}
              tabIndex={open ? undefined : -1}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <p className="mobile-menu-note body-6">University of Information Technology, Yangon</p>
        </nav>
      </div>
    </header>
  );
}
