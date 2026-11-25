"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/messages";

type NavLabels = {
  home: string;
  about: string;
  privacy: string;
};

const navLinks = (nav: NavLabels) => [
  { href: "/", label: nav.home },
  { href: "/about", label: nav.about },
  { href: "/privacy", label: nav.privacy },
];

function toggleTheme() {
  const next = !document.documentElement.classList.contains("dark");
  document.documentElement.classList.toggle("dark", next);
  localStorage.setItem("lume-theme", next ? "dark" : "light");
}

export default function SiteNav({
  locale,
  nav,
}: {
  locale: Locale;
  nav: NavLabels;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const langToggle = (extraClass = "") => (
    <div
      className={`lang-toggle ${extraClass}`.trim()}
      role="group"
      aria-label="Language selector"
    >
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a
        href="/locale/en"
        className={locale === "en" ? "active" : ""}
        aria-label="Switch to English"
        aria-current={locale === "en" ? "true" : undefined}
      >
        EN
      </a>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a
        href="/locale/id"
        className={locale === "id" ? "active" : ""}
        aria-label="Ganti ke Bahasa Indonesia"
        aria-current={locale === "id" ? "true" : undefined}
      >
        ID
      </a>
    </div>
  );

  return (
    <>
      <nav
        className="navbar"
        id="navbar"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container navbar-inner">
          <Link href="/" className="navbar-logo" aria-label="Lume Style Home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/icons/app icon-iOS-Default-1024@1x.png"
              alt="Lume Style"
              width={40}
              height={40}
              className="navbar-logo-icon"
            />
            <span className="navbar-brand-name">Lume Style</span>
          </Link>

          <ul className="navbar-nav navbar-nav-wrap" role="list">
            {navLinks(nav).map(({ href, label }) => {
              const isActive = pathname === href;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={isActive ? "active" : ""}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="navbar-controls">
            {langToggle("desktop-only")}

            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
            >
              <span className="theme-icon" aria-hidden="true" />
            </button>

            <button
              type="button"
              className={`hamburger${menuOpen ? " is-active" : ""}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={
                menuOpen ? "Close mobile menu" : "Open mobile menu"
              }
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
            >
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`mobile-nav-backdrop${menuOpen ? " open" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`mobile-nav${menuOpen ? " open" : ""}`}
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <div className="mobile-nav-header">
          <div className="navbar-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/icons/app icon-iOS-Default-1024@1x.png"
              alt="Lume Style"
              width={38}
              height={38}
              className="navbar-logo-icon"
            />
            <span className="navbar-brand-name">Lume Style</span>
          </div>

          <button
            type="button"
            className="mobile-nav-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <nav aria-label="Mobile Primary" className="mobile-nav-links">
          {navLinks(nav).map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={isActive ? "active" : ""}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                <span>{label}</span>
                <span className="mobile-nav-arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="mobile-nav-footer">{langToggle()}</div>
      </aside>
    </>
  );
}
