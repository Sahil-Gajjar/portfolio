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
  /** Wheel movement is ignored until this time, while a new page opens. */
  const holdUntil = useRef(0);

  useGSAP(() => {
    gsap.matchMedia().add(media.pointer, () => {
      let stop: (() => void) | undefined;
      let cancelled = false;

      // Loaded on demand, so phones never download it.
      import("lenis").then(({ default: Lenis }) => {
        if (cancelled) return;
        const lenis = new Lenis({
          lerp: 0.1,
          virtualScroll: ({ event }) => {
            if (event.type !== "wheel" || performance.now() > holdUntil.current) return true;
            if (event.cancelable) event.preventDefault();
            return false;
          },
        });
        lenisRef.current = lenis;

        // One clock for both: Lenis moves the page, then ScrollTrigger reads it.
        const tick = (time: number) => lenis.raf(time * 1000);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        // Ends a glide at once, or it would carry on into the next page and pull it down.
        const settle = () => {
          lenis.stop();
          lenis.start();
        };

        const onClick = (event: MouseEvent) => {
          if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          const link = (event.target as Element).closest?.<HTMLAnchorElement>("a[href]");
          if (!link || link.target === "_blank" || link.hasAttribute("download") || link.dataset.native !== undefined) return;
          const url = new URL(link.href);
          if (url.origin !== location.origin) return;
          if (url.pathname !== location.pathname) {
            settle();
            holdUntil.current = performance.now() + 1000;
            return;
          }
          if (!url.hash) return;
          const target = document.getElementById(url.hash.slice(1));
          if (!target) return;
          event.preventDefault();
          history.pushState(null, "", url.hash);
          lenis.scrollTo(target, { duration: 1.2 });
          target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        };
        window.addEventListener("click", onClick, true);
        window.addEventListener("popstate", settle);

        stop = () => {
          window.removeEventListener("click", onClick, true);
          window.removeEventListener("popstate", settle);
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
    // The last movement of a wheel or trackpad can arrive after the page has changed.
    if (holdUntil.current) holdUntil.current = performance.now() + 350;
    lenis?.scrollTo(window.scrollY, { immediate: true, force: true });
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
