"use client";

// Import GSAP from here, so plugins and defaults are always set up first.
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { duration, ease } from "./motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);
gsap.defaults({ duration: duration.base, ease: ease.out });

export { gsap, ScrollTrigger, useGSAP };
