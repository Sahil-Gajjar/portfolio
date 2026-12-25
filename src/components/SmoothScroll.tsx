"use client";

import Lenis from "lenis";
import { LazyMotion, domAnimation } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

/** Smooth wheel scrolling and section links. Turns off for reduced-motion visitors. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.1, autoRaf: true });

    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = (event.target as Element).closest?.<HTMLAnchorElement>("a[href*='#']");
      if (!link || link.dataset.native !== undefined) return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname) return;
      const target = document.getElementById(url.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      history.pushState(null, "", url.hash);
      lenis.scrollTo(target, { duration: 1.2 });
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };

    window.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("click", onClick, true);
      lenis.destroy();
    };
  }, []);

  // Start each .reveal animation when it first enters the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-seen", "");
          observer.unobserve(entry.target);
        }
      },
      // The large top margin also reveals anything skipped by a fast scroll.
      { rootMargin: "100000px 0px -10% 0px" },
    );
    document.querySelectorAll(".reveal:not([data-seen])").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // LazyMotion makes the m.* elements (photo, Experience line, progress bar) move.
  return <LazyMotion features={domAnimation} strict>{children}</LazyMotion>;
}
