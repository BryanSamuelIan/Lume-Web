"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const navHeight = () =>
  parseInt(
    getComputedStyle(document.documentElement).getPropertyValue("--nav-h") ||
      "74",
    10,
  );

export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const cleanups: Array<() => void> = [];

    // Navbar elevation on scroll
    const navbar = document.getElementById("navbar");
    if (navbar) {
      const onScroll = () => {
        navbar.classList.toggle("is-scrolled", window.scrollY > 12);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onScroll));
    }

    // IntersectionObserver for reveal animations
    const animEls = document.querySelectorAll(".animate-on-scroll");
    if ("IntersectionObserver" in window && animEls.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
      );
      animEls.forEach((el) => observer.observe(el));
      cleanups.push(() => observer.disconnect());
    } else {
      animEls.forEach((el) => el.classList.add("visible"));
    }

    // Privacy Policy table-of-contents active tracking
    const tocLinks = document.querySelectorAll(".privacy-toc a");
    if (tocLinks.length) {
      const sections =
        document.querySelectorAll<HTMLElement>(".privacy-block[id]");
      const onScroll = () => {
        let current = "";
        sections.forEach((section) => {
          if (window.scrollY >= section.offsetTop - navHeight() - 48) {
            current = section.id;
          }
        });
        tocLinks.forEach((link) =>
          link.classList.toggle(
            "toc-active",
            link.getAttribute("href") === `#${current}`,
          ),
        );
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onScroll));
    }

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  // Smooth scrolling for in-page hash links
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as Element | null)?.closest?.('a[href^="#"]');
      const href = anchor?.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;
      e.preventDefault();
      window.scrollTo({
        top: target.offsetTop - navHeight() - 16,
        behavior: "smooth",
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
