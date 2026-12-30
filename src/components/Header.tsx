"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, MagnifyingGlass, X } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useRef, useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/components/LanguageProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { isNavActive } from "@/lib/nav";
import { navLinks, site } from "@/lib/site";

const links = navLinks;

export function Header() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpen = useRef(false);
  const [shortcut, setShortcut] = useState("Ctrl K");

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setShortcut("⌘K");
  }, []);

  useEffect(() => {
    if (!open) {
      document.body.classList.remove("nav-drawer-open");
      window.dispatchEvent(new Event("uit-chrome-change"));
      if (wasOpen.current) {
        wasOpen.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    wasOpen.current = true;
    document.body.classList.add("nav-drawer-open");
    window.dispatchEvent(new Event("uit-chrome-change"));
    firstLinkRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusable = [...drawerRef.current.querySelectorAll<HTMLElement>("a, button")].filter(
        (node) => !node.hasAttribute("disabled"),
      );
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
    const desktop = window.matchMedia("(min-width: 860px)");
    const onBreakpoint = () => {
      if (desktop.matches) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove("nav-drawer-open");
      window.dispatchEvent(new Event("uit-chrome-change"));
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`} style={{ viewTransitionName: "site-header" }}>
      <div className="nav-bar">
        <Link href="/" className="brand" aria-label={t("uitHome")} onClick={() => setOpen(false)}>
          <Image src={site.logo} alt="" width={44} height={44} className="brand-logo" loading="eager" />
          <span className="brand-copy">
            <span className="brand-university title-4">{t("universityName")}</span>
            <span className="brand-name caption-4">UIT Innovation</span>
            <span className="brand-short title-3">UIT</span>
          </span>
        </Link>
        <nav className="nav-desktop" aria-label={t("primaryNav")}>
          {links.map((link) => {
            const active = isNavActive(link.href, pathname);
            const label = t(link.href === "/" ? "home" : link.href === "/projects" ? "projects" : "about");
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link title-4${active ? " is-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="nav-actions">
          <button
            className="search-trigger"
            type="button"
            aria-label={t("searchShowcase")}
            onClick={() => window.dispatchEvent(new Event("uit-open-search"))}
          >
            <MagnifyingGlass size={18} weight="regular" aria-hidden="true" />
            <span className="search-trigger-label caption-1">{t("search")}</span>
            <kbd className="caption-5">{shortcut}</kbd>
          </button>
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            className="icon-button menu-button"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? t("closeMenu") : t("openMenu")}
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

      <div
        className={`mobile-drawer-backdrop${open ? " is-open" : ""}`}
        hidden={!open}
        onClick={() => setOpen(false)}
      />
      <div
        ref={drawerRef}
        id="mobile-navigation"
        className={`mobile-drawer${open ? " is-open" : ""}`}
        aria-hidden={!open}
      >
        <div className="mobile-drawer-head">
          <p className="title-3">{t("menu")}</p>
          <button className="icon-button" type="button" aria-label={t("closeMenu")} onClick={() => setOpen(false)}>
            <X size={20} weight="regular" aria-hidden="true" />
          </button>
        </div>
        <nav className="mobile-drawer-nav" aria-label={t("mobileNav")}>
          {links.map((link, index) => {
            const active = isNavActive(link.href, pathname);
            const label = t(link.href === "/" ? "home" : link.href === "/projects" ? "projects" : "about");
            return (
              <Link
                key={link.href}
                ref={index === 0 ? firstLinkRef : undefined}
                href={link.href}
                className={`mobile-drawer-link heading-5${active ? " is-active" : ""}`}
                aria-current={active ? "page" : undefined}
                tabIndex={open ? undefined : -1}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <LanguageSwitcher />
        <button
          className="button button--tertiary button-md"
          type="button"
          tabIndex={open ? undefined : -1}
          onClick={() => {
            setOpen(false);
            window.dispatchEvent(new Event("uit-open-search"));
          }}
        >
          <MagnifyingGlass size={16} weight="regular" aria-hidden="true" />
          {t("search")}
        </button>
        <p className="mobile-menu-note body-6">{t("universityYangon")}</p>
      </div>
    </header>
  );
}
