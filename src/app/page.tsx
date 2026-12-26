import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Achievements } from "@/components/sections/Achievements";
import { ContactBanner } from "@/components/sections/ContactBanner";
import { CredoVerify } from "@/components/sections/CredoVerify";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Impact } from "@/components/sections/Impact";
import { ProjectStack } from "@/components/sections/ProjectStack";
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
      {/* The negative margin cancels scroll-padding, so the nav link lands where the scene starts. */}
      <div id="projects" className="-scroll-mt-24">
        <h2 className="sr-only">Projects</h2>
        <CredoVerify />
        <ProjectStack />
      </div>
      <About />
      <Experience />
      <Skills />
      <Achievements />
      <Education />
      <ContactBanner />
    </>
  );
}
