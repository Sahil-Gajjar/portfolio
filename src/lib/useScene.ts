"use client";

import { useRef, type RefObject } from "react";
import { gsap, useGSAP } from "./gsap";
import { media } from "./motion";

type Query = keyof typeof media;
type Build = (root: HTMLElement) => void | (() => void);

/**
 * Sets up a section's animation only when the visitor is about one screen away from it,
 * and removes it on unmount or when the media query stops matching.
 */
export function useScene(root: RefObject<HTMLElement | null>, scenes: Partial<Record<Query, Build>>) {
  const builds = useRef(scenes);

  useGSAP(() => {
    const node = root.current;
    if (!node) return;
    let mm: gsap.MatchMedia | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      mm = gsap.matchMedia(node);
      for (const [query, build] of Object.entries(builds.current) as [Query, Build][]) {
        mm.add(media[query], () => build(node));
      }
    }, { rootMargin: "100% 0px" });
    observer.observe(node);
    return () => {
      observer.disconnect();
      mm?.revert();
    };
  });
}
