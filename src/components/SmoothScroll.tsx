"use client";

import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { media } from "@/lib/motion";

/** Smooth wheel scrolling and section links, for desktop visitors who allow motion. */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useGSAP(() => {
    gsap.matchMedia().add(media.pointer, () => {
      let stop: (() => void) | undefined;
      let cancelled = false;

      // Loaded on demand, so phones never download it.
      import("lenis").then(({ default: Lenis }) => {
        if (cancelled) return;
        const lenis = new Lenis({ lerp: 0.1 });
        lenisRef.current = lenis;

        // One clock for both: Lenis moves the page, then ScrollTrigger reads it.
        const tick = (time: number) => lenis.raf(time * 1000);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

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

        stop = () => {
          window.removeEventListener("click", onClick, true);
          gsap.ticker.remove(tick);
          gsap.ticker.lagSmoothing(500, 33);
          lenis.destroy();
          lenisRef.current = null;
        };
      });

      return () => {
        cancelled = true;
        stop?.();
      };
    });
  });

  // Tells the motion gate that the site's code is running.
  useEffect(() => {
    document.documentElement.dataset.ready = "";
    // Text can change height when the fonts arrive.
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, []);

  useEffect(() => {
    // Measure the new page first, or Lenis limits the position to the last page's height.
    // Then drop any scroll that was still in progress.
    const lenis = lenisRef.current;
    lenis?.resize();
    lenis?.scrollTo(window.scrollY, { immediate: true, force: true });
    ScrollTrigger.refresh();

    // Start each .reveal animation when it first enters the screen.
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

  return null;
}
