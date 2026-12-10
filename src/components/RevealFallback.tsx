"use client";

import { useEffect } from "react";

/**
 * Scroll reveals are pure CSS (`animation-timeline: view()`, see globals.css).
 * Browsers without scroll-driven animations (Firefox today) get the same
 * effect from an IntersectionObserver instead. Only elements that start
 * below the fold are hidden, so nothing already on screen ever flashes.
 */
export default function RevealFallback() {
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove("is-pending");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    for (const el of document.querySelectorAll<HTMLElement>(".reveal")) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("is-pending");
        observer.observe(el);
      }
    }
    return () => observer.disconnect();
  }, []);

  return null;
}
