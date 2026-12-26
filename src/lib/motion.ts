// One place for every motion value on the site. Times are in seconds.

export const duration = { fast: 0.25, base: 0.5, slow: 0.9, count: 1.4 } as const;

export const ease = {
  /** Things arriving on screen. */
  out: "power3.out",
  /** Things moving from one place to another. */
  move: "power2.inOut",
  /** Anything tied directly to scroll. */
  scroll: "none",
} as const;

export const stagger = { letters: 0.03, items: 0.08, cards: 0.12 } as const;

/** How long scroll-linked motion takes to catch up with the page. */
export const scrub = { tight: 0.3, soft: 0.6 } as const;

const motionOk = "(prefers-reduced-motion: no-preference)";

/** Conditions for gsap.matchMedia(). Reduced-motion visitors match none of them. */
export const media = {
  motion: motionOk,
  desktop: `${motionOk} and (min-width: 64rem)`,
  mobile: `${motionOk} and (max-width: 63.99rem)`,
  /** Room to hold the CredoVerify card in place. Same condition as .credo-track in globals.css. */
  scenePinned: `${motionOk} and (min-width: 80rem) and (min-height: 40rem)`,
  sceneFree: `${motionOk} and (max-width: 79.99rem), ${motionOk} and (max-height: 39.99rem)`,
  /** Room for the stacking project cards. Same condition as .stack-card in globals.css. */
  pinned: `${motionOk} and (min-width: 64rem) and (min-height: 40rem)`,
  /** Desktop with a real mouse or trackpad: smooth scroll and pointer effects. */
  pointer: `${motionOk} and (min-width: 64rem) and (hover: hover) and (pointer: fine)`,
} as const;

/**
 * Runs before the page is painted. CSS may hide content for an entrance only under
 * html[data-motion], so nothing is hidden without JavaScript. If the site's code has
 * not started after 4 seconds, the attribute is removed and everything is shown.
 */
export const motionGate = `(function(d){if(!matchMedia("${motionOk}").matches)return;d.motion="on";setTimeout(function(){if(!("ready" in d))delete d.motion},4000)})(document.documentElement.dataset)`;
