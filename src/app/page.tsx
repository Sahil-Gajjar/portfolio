import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Achievements } from "@/components/sections/Achievements";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Impact } from "@/components/sections/Impact";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: { absolute: `${site.name} | ${site.role}` },
  description: site.description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <Impact />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <Achievements />
      <Education />
      <ContactBanner />
    </>
  );
}
